import {
  DEFAULT_MISSION_DURATION,
  ENEMY_TYPES,
  SEAT_CONFIG,
  STEER_LIMIT_X,
  STEER_LIMIT_Y,
} from '../shared/constants.js';
import { getRailState } from '../shared/railPath.js';

export class GameSimulation {
  constructor(room) {
    this.room = room;
    this.duration = room.duration || DEFAULT_MISSION_DURATION;
    this.state = 'playing'; // 'playing' | 'victory_sequence' | 'ended'
    this.missionTime = 0;
    this.victoryTimer = 0;
    this.result = null; // 'victory' | 'defeat'

    this.maxHull = 1000;
    this.hull = 1000;
    this.teamScore = 0;
    this.lastPhaseIndex = -1;
    this.triggeredCues = new Set();
    this.criticalWarned = false;

    // Pilot steering state (offset in ship local plane)
    this.steerX = 0;
    this.steerY = 0;
    this.steerVx = 0;
    this.steerVy = 0;
    this.pilotInputX = 0;
    this.pilotInputY = 0;

    // Entities
    this.nextEntityId = 1;
    this.enemies = new Map();
    this.projectiles = new Map();
    this.pendingEvents = [];

    // Spawning timers
    this.waveTimer = 1.5;
    this.battleshipSpawned = false;
    this.battleshipDefeated = false;
    this.cannonSpawned = false;
    this.cannonDefeated = false;
    this.cannonCharge = 0;
    this.aiFireTimer = 0.5;

    // Track per-seat stats
    this.stats = new Map();
    for (let s = 1; s <= 6; s++) {
      this.stats.set(s, {
        seat: s,
        score: 0,
        kills: 0,
        shots: 0,
        hits: 0,
        bossDamage: 0,
        evades: 0,
        intercepts: 0,
        combo: 0,
        maxCombo: 0,
        charge: 0, // 0..100 for heavy plasma burst
      });
    }

    // AI reticles for visual liveliness when AI wingmen enabled
    this.aiReticles = new Map();
  }

  getActivePowerScale() {
    const humans = Math.max(1, this.room.getHumanCount());
    const aiSeats = this.room.aiWingmen ? Math.max(0, 6 - humans) : 0;
    const effective = humans + aiSeats * 0.42;
    return 0.65 + effective * 0.28;
  }

  emitEvent(evt) {
    this.pendingEvents.push(evt);
  }

  triggerVoice(cueId) {
    if (this.triggeredCues.has(cueId)) return;
    this.triggeredCues.add(cueId);
    this.emitEvent({ type: 'voice', cueId });
  }

  setPilotInput(ix, iy) {
    this.pilotInputX = Math.max(-1, Math.min(1, Number(ix) || 0));
    this.pilotInputY = Math.max(-1, Math.min(1, Number(iy) || 0));
  }

  handlePlayerFire(seat, payload) {
    if (this.state !== 'playing') return;
    const st = this.stats.get(seat);
    if (!st) return;

    const isHeavy = payload.weapon === 'heavy' && st.charge >= 100;
    if (isHeavy) {
      st.charge = 0;
    }

    st.shots += 1;
    const baseDamage = isHeavy ? 115 : 24;

    this.emitEvent({
      type: 'laser',
      seat,
      nx: payload.nx,
      ny: payload.ny,
      weapon: isHeavy ? 'heavy' : 'laser',
      hitPos: payload.hitPos || null,
    });

    // Check incoming projectile hit first
    if (payload.projId && this.projectiles.has(payload.projId)) {
      const proj = this.projectiles.get(payload.projId);
      proj.hp -= baseDamage;
      st.hits += 1;
      if (proj.hp <= 0) {
        this.projectiles.delete(payload.projId);
        st.intercepts += 1;
        st.combo += 1;
        st.maxCombo = Math.max(st.maxCombo, st.combo);
        const pts = 120 + Math.min(200, st.combo * 10);
        st.score += pts;
        st.charge = Math.min(100, st.charge + 10);
        this.teamScore += pts;
        this.emitEvent({
          type: 'explosion',
          x: proj.x,
          y: proj.y,
          z: proj.z,
          scale: 0.9,
          kind: 'intercept',
          seat,
          score: pts,
        });
      }
      return;
    }

    // Check enemy hit
    const targetIds = isHeavy && Array.isArray(payload.splashIds) && payload.splashIds.length > 0
      ? payload.splashIds.slice(0, 4)
      : (payload.targetId ? [payload.targetId] : []);

    let hitAny = false;
    for (const eid of targetIds) {
      const enemy = this.enemies.get(eid);
      if (!enemy || enemy.hp <= 0) continue;
      hitAny = true;

      let dmg = baseDamage;
      let shielded = false;

      // Boss cores take reduced damage while their sub-parts are still active
      if (enemy.kind === 'boss_ship_core') {
        const remainingParts = this.countByKind('boss_ship_part');
        if (remainingParts > 0) {
          dmg = Math.round(dmg * 0.35);
          shielded = true;
        }
      } else if (enemy.kind === 'boss_cannon_core') {
        const remainingParts = this.countByKind('boss_cannon_part');
        if (remainingParts > 0) {
          dmg = Math.round(dmg * 0.3);
          shielded = true;
        } else {
          // Damaging exposed cannon core pushes back charge slightly!
          this.cannonCharge = Math.max(0, this.cannonCharge - (isHeavy ? 3.5 : 0.7));
        }
      }

      enemy.hp -= dmg;
      enemy.hitFlash = 0.14;

      if (enemy.kind.startsWith('boss_')) {
        st.bossDamage += dmg;
      }

      this.emitEvent({
        type: 'hit',
        enemyId: enemy.id,
        seat,
        dmg,
        shielded,
        x: enemy.x,
        y: enemy.y,
        z: enemy.z,
      });

      if (enemy.hp <= 0) {
        this.destroyEnemy(enemy, seat);
      }
    }

    if (hitAny) {
      st.hits += 1;
      if (!isHeavy) {
        st.charge = Math.min(100, st.charge + 5.5);
      }
    } else {
      st.combo = 0;
    }
  }

  countByKind(kind) {
    let c = 0;
    for (const e of this.enemies.values()) {
      if (e.kind === kind && e.hp > 0) c++;
    }
    return c;
  }

  destroyEnemy(enemy, killerSeat) {
    this.enemies.delete(enemy.id);
    const cfg = ENEMY_TYPES[enemy.kind] || ENEMY_TYPES.scout;
    const st = this.stats.get(killerSeat);
    let pts = cfg.score;

    if (st) {
      st.kills += 1;
      st.combo += 1;
      st.maxCombo = Math.max(st.maxCombo, st.combo);
      pts = Math.round(cfg.score * (1 + Math.min(1.5, st.combo * 0.08)));
      st.score += pts;
      st.charge = Math.min(100, st.charge + 14);
    }
    this.teamScore += pts;

    const isBossCore = enemy.kind === 'boss_ship_core' || enemy.kind === 'boss_cannon_core';
    const isBossPart = enemy.kind === 'boss_ship_part' || enemy.kind === 'boss_cannon_part';

    this.emitEvent({
      type: 'explosion',
      x: enemy.x,
      y: enemy.y,
      z: enemy.z,
      scale: isBossCore ? 5.5 : isBossPart ? 2.6 : enemy.kind === 'cruiser' ? 2.4 : 1.3,
      kind: isBossCore ? 'boss_core' : isBossPart ? 'boss_part' : 'enemy',
      seat: killerSeat,
      score: pts,
      label: cfg.name,
    });

    if (enemy.kind === 'boss_ship_core') {
      this.battleshipDefeated = true;
      // Destroy remaining battleship parts cleanly
      for (const [id, other] of this.enemies.entries()) {
        if (other.kind === 'boss_ship_part') {
          this.enemies.delete(id);
          this.emitEvent({ type: 'explosion', x: other.x, y: other.y, z: other.z, scale: 2.8, kind: 'boss_part', seat: killerSeat, score: 0 });
        }
      }
      this.teamScore += 5000;
      this.hull = Math.min(this.maxHull, this.hull + 150);
      this.triggerVoice('battleship_down');
      this.emitEvent({ type: 'banner', title: 'DREADNOUGHT DESTROYED!', subtitle: '敵巨大戦艦を撃破！ +5,000 BONUS', tone: 'success' });
    } else if (enemy.kind === 'boss_cannon_core') {
      this.cannonDefeated = true;
      for (const [id, other] of this.enemies.entries()) {
        if (other.kind === 'boss_cannon_part') {
          this.enemies.delete(id);
          this.emitEvent({ type: 'explosion', x: other.x, y: other.y, z: other.z, scale: 3.0, kind: 'boss_part', seat: killerSeat, score: 0 });
        }
      }
      this.projectiles.clear();
      this.teamScore += 15000;
      this.triggerVoice('cannon_destroyed');
      this.emitEvent({ type: 'banner', title: 'GIANT CANNON CRITICAL!', subtitle: '敵巨大砲台を撃破！離脱せよ！', tone: 'success' });
      this.state = 'victory_sequence';
      this.victoryTimer = 4.2;
    }
  }

  spawnEnemy(kind, relX, relY, dist, opts = {}) {
    const cfg = ENEMY_TYPES[kind] || ENEMY_TYPES.scout;
    const scale = kind.startsWith('boss_') || kind === 'cruiser' ? this.getActivePowerScale() : 1;
    const rail = getRailState(this.missionTime, this.duration);
    const id = `e_${this.nextEntityId++}`;

    const maxHp = Math.round(cfg.hp * scale);
    const enemy = {
      id,
      kind,
      name: cfg.name,
      relX,
      relY,
      dist,
      x: rail.x + relX,
      y: rail.y + relY,
      z: rail.z - dist,
      vx: opts.vx || 0,
      vy: opts.vy || 0,
      vz: opts.vz || 0,
      phaseSeed: Math.random() * Math.PI * 2,
      swayAmpX: opts.swayAmpX ?? (kind === 'scout' ? 8 : kind === 'interceptor' ? 12 : 2.5),
      swayAmpY: opts.swayAmpY ?? (kind === 'scout' ? 4 : kind === 'interceptor' ? 5 : 1.5),
      swaySpeed: opts.swaySpeed ?? (1.1 + Math.random() * 0.9),
      hp: maxHp,
      maxHp,
      radius: cfg.radius,
      age: 0,
      ttl: opts.ttl || 16,
      fireCooldown: 1.4 + Math.random() * cfg.fireInterval,
      fireInterval: cfg.fireInterval,
      hitFlash: 0,
      partSlot: opts.partSlot || null,
      targetSteerX: opts.targetSteerX ?? 0,
      targetSteerY: opts.targetSteerY ?? 0,
    };

    this.enemies.set(id, enemy);
    return enemy;
  }

  spawnProjectile(enemy, rail, speed = 42, damage = 48, isHeavy = false) {
    const id = `p_${this.nextEntityId++}`;
    // Aim near the current pilot steering position so pilot can actively dodge!
    const jitterX = (Math.random() - 0.5) * 3.8;
    const jitterY = (Math.random() - 0.5) * 2.6;
    const targetSteerX = Math.max(-STEER_LIMIT_X * 0.85, Math.min(STEER_LIMIT_X * 0.85, this.steerX + jitterX));
    const targetSteerY = Math.max(-STEER_LIMIT_Y * 0.85, Math.min(STEER_LIMIT_Y * 0.85, this.steerY + jitterY));

    const startDist = Math.max(25, rail.z - enemy.z);
    const travelTime = Math.max(1.8, Math.min(3.4, startDist / speed));

    const proj = {
      id,
      startRelX: enemy.relX,
      startRelY: enemy.relY,
      startDist,
      targetSteerX,
      targetSteerY,
      x: enemy.x,
      y: enemy.y,
      z: enemy.z,
      progress: 0,
      travelTime,
      hp: isHeavy ? 36 : 16,
      damage,
      isHeavy,
    };
    this.projectiles.set(id, proj);
  }

  spawnBattleship(rail) {
    this.battleshipSpawned = true;
    this.emitEvent({
      type: 'banner',
      title: 'WARNING // ENEMY DREADNOUGHT',
      subtitle: '敵大型戦艦「ZOL-DREADNOUGHT」接近中！',
      tone: 'warning',
    });
    this.emitEvent({ type: 'bgm', mode: 'boss_ship' });

    const dist = 96;
    const slots = [
      { slot: 'TL', rx: -18, ry: 7 },
      { slot: 'TR', rx: 18, ry: 7 },
      { slot: 'BL', rx: -15, ry: -6 },
      { slot: 'BR', rx: 15, ry: -6 },
    ];
    for (const s of slots) {
      this.spawnEnemy('boss_ship_part', s.rx, s.ry, dist - 4, {
        swayAmpX: 0,
        swayAmpY: 0,
        ttl: 90,
        partSlot: s.slot,
      });
    }
    this.spawnEnemy('boss_ship_core', 0, 1, dist, {
      swayAmpX: 0,
      swayAmpY: 0,
      ttl: 90,
      partSlot: 'CORE',
    });
  }

  spawnGiantCannon(rail) {
    this.cannonSpawned = true;
    this.emitEvent({
      type: 'banner',
      title: 'FINAL TARGET // GIANT CANNON',
      subtitle: '敵超巨大砲台を確認！冷却ダクトと中央コアを破壊せよ！',
      tone: 'warning',
    });
    this.emitEvent({ type: 'bgm', mode: 'boss_final' });

    const dist = 112;
    const slots = [
      { slot: 'TL', rx: -22, ry: 11 },
      { slot: 'TR', rx: 22, ry: 11 },
      { slot: 'BL', rx: -20, ry: -7 },
      { slot: 'BR', rx: 20, ry: -7 },
    ];
    for (const s of slots) {
      this.spawnEnemy('boss_cannon_part', s.rx, s.ry, dist - 5, {
        swayAmpX: 0,
        swayAmpY: 0,
        ttl: 120,
        partSlot: s.slot,
      });
    }
    this.spawnEnemy('boss_cannon_core', 0, 3, dist, {
      swayAmpX: 0,
      swayAmpY: 0,
      ttl: 120,
      partSlot: 'CORE',
    });
  }

  step(dt) {
    if (this.state === 'ended') return;

    if (this.state === 'victory_sequence') {
      this.victoryTimer -= dt;
      this.missionTime += dt * 0.35;
      if (this.victoryTimer <= 0) {
        this.finishMission('victory');
      }
      return;
    }

    this.missionTime += dt;
    const rail = getRailState(this.missionTime, this.duration);

    // 1. Update Pilot Steering (bounded slight maneuverability)
    const accel = 34;
    const drag = 5.4;
    this.steerVx += (this.pilotInputX * accel - this.steerVx * drag) * dt;
    this.steerVy += (this.pilotInputY * accel - this.steerVy * drag) * dt;
    this.steerX = Math.max(-STEER_LIMIT_X, Math.min(STEER_LIMIT_X, this.steerX + this.steerVx * dt));
    this.steerY = Math.max(-STEER_LIMIT_Y, Math.min(STEER_LIMIT_Y, this.steerY + this.steerVy * dt));
    if (Math.abs(this.steerX) >= STEER_LIMIT_X) this.steerVx *= 0.2;
    if (Math.abs(this.steerY) >= STEER_LIMIT_Y) this.steerVy *= 0.2;

    // 2. Phase transitions & scripted cues
    if (rail.phaseIndex !== this.lastPhaseIndex) {
      const prev = this.lastPhaseIndex;
      this.lastPhaseIndex = rail.phaseIndex;
      if (prev >= 0) {
        // Shield recharge on advancing to a new phase
        this.hull = Math.min(this.maxHull, this.hull + 140);
      }
      this.emitEvent({
        type: 'phase',
        phaseIndex: rail.phaseIndex,
        titleEn: rail.phase.titleEn,
        titleJp: rail.phase.titleJp,
        bgmMode: rail.phase.bgmMode,
      });
      this.onPhaseStart(rail.phaseIndex);
    }

    this.updatePhaseScript(rail, dt);
    this.updateEnemies(rail, dt);
    this.updateProjectiles(rail, dt);

    if (this.room.aiWingmen) {
      this.updateAiWingmen(rail, dt);
    }

    // Hull critical warning
    if (this.hull <= this.maxHull * 0.28 && !this.criticalWarned) {
      this.criticalWarned = true;
      this.triggerVoice('hull_critical');
    }

    if (this.hull <= 0) {
      this.hull = 0;
      this.triggerVoice('mission_failed');
      this.finishMission('defeat');
      return;
    }

    // End of timeline handling
    if (this.missionTime >= this.duration) {
      if (this.cannonDefeated) {
        this.finishMission('victory');
      } else {
        // If cannon survived past time limit, fire catastrophic beam -> defeat
        this.hull = 0;
        this.triggerVoice('mission_failed');
        this.finishMission('defeat');
      }
    }
  }

  onPhaseStart(phaseIndex) {
    if (phaseIndex === 0) {
      this.triggerVoice('launch_init');
    } else if (phaseIndex === 1) {
      this.triggerVoice('space_scouts');
    } else if (phaseIndex === 2) {
      // Clear leftover space battleship if it escaped
      for (const [id, e] of this.enemies.entries()) {
        if (e.kind.startsWith('boss_ship')) this.enemies.delete(id);
      }
      this.triggerVoice('reentry_start');
    } else if (phaseIndex === 3) {
      this.triggerVoice('city_enter');
    } else if (phaseIndex === 4) {
      this.triggerVoice('mountain_enter');
    } else if (phaseIndex === 5) {
      this.triggerVoice('cannon_sight');
    }
  }

  updatePhaseScript(rail, dt) {
    const p = rail.phaseIndex;
    const lp = rail.localProgress;

    this.waveTimer -= dt;

    if (p === 0) {
      // Phase 1: Carrier Launch
      if (lp >= 0.17) this.triggerVoice('launch_go');
      if (lp >= 0.4 && this.waveTimer <= 0 && this.enemies.size < 6) {
        this.waveTimer = 2.8;
        const count = 3;
        for (let i = 0; i < count; i++) {
          const rx = (i - 1) * 14 + (Math.random() - 0.5) * 5;
          const ry = (Math.random() - 0.5) * 10 + 3;
          this.spawnEnemy('scout', rx, ry, 105 + i * 12, { ttl: 12 });
        }
      }
    } else if (p === 1) {
      // Phase 2: Deep Space & Enemy Battleship
      if (lp < 0.30) {
        if (this.waveTimer <= 0 && this.enemies.size < 8) {
          this.waveTimer = 2.6;
          for (let i = 0; i < 4; i++) {
            const side = i % 2 === 0 ? -1 : 1;
            this.spawnEnemy(i === 0 ? 'interceptor' : 'scout', side * (10 + i * 5), (Math.random() - 0.5) * 14, 115 + i * 10, { ttl: 13 });
          }
        }
      } else {
        if (lp >= 0.30) this.triggerVoice('battleship_warn');
        if (lp >= 0.34 && !this.battleshipSpawned) {
          this.spawnBattleship(rail);
        }
        if (lp >= 0.42 && !this.battleshipDefeated) {
          this.triggerVoice('battleship_target');
        }
        // Spawn escort fighters while battleship is alive
        if (!this.battleshipDefeated && this.waveTimer <= 0 && this.enemies.size < 9) {
          this.waveTimer = 3.8;
          this.spawnEnemy('scout', -24 + Math.random() * 12, 8 + Math.random() * 6, 85, { ttl: 11 });
          this.spawnEnemy('scout', 12 + Math.random() * 12, -4 + Math.random() * 10, 88, { ttl: 11 });
        }
        // Once battleship is defeated, light celebratory scout cleanup
        if (this.battleshipDefeated && this.waveTimer <= 0 && this.enemies.size < 4) {
          this.waveTimer = 3.4;
          this.spawnEnemy('scout', (Math.random() - 0.5) * 30, (Math.random() - 0.5) * 12, 110, { ttl: 10 });
        }
      }
    } else if (p === 2) {
      // Phase 3: Atmospheric Re-entry
      if (lp >= 0.16) this.triggerVoice('reentry_steer');
      if (this.waveTimer <= 0 && this.enemies.size < 8) {
        this.waveTimer = 2.2;
        // Flaming debris aimed near the ship's steering zone
        const meteorCount = 2;
        for (let i = 0; i < meteorCount; i++) {
          const tx = (Math.random() - 0.5) * STEER_LIMIT_X * 1.4;
          const ty = (Math.random() - 0.5) * STEER_LIMIT_Y * 1.4;
          this.spawnEnemy('meteor', tx * 2.2, ty * 2.2 + 4, 125 + i * 18, {
            swayAmpX: 0.4,
            swayAmpY: 0.4,
            targetSteerX: tx,
            targetSteerY: ty,
            ttl: 9,
          });
        }
        this.spawnEnemy('interceptor', (Math.random() - 0.5) * 34, (Math.random() - 0.5) * 14, 108, { ttl: 11 });
      }
    } else if (p === 3) {
      // Phase 4: Metropolis Air Combat
      if (lp >= 0.42) this.triggerVoice('city_heavy');
      if (this.waveTimer <= 0 && this.enemies.size < 9) {
        this.waveTimer = 2.5;
        this.spawnEnemy('interceptor', -18 + Math.random() * 10, 4 + Math.random() * 10, 110, { ttl: 12 });
        this.spawnEnemy('interceptor', 10 + Math.random() * 10, -2 + Math.random() * 10, 118, { ttl: 12 });
        if (Math.random() < 0.55) {
          const side = Math.random() < 0.5 ? -1 : 1;
          this.spawnEnemy('turret', side * 20, -9, 105, { swayAmpX: 0, swayAmpY: 0, ttl: 10 });
        }
        if (lp >= 0.35 && this.countByKind('cruiser') < 1) {
          this.spawnEnemy('cruiser', (Math.random() - 0.5) * 18, 6, 98, { swayAmpX: 6, swayAmpY: 2.5, ttl: 18 });
        }
      }
    } else if (p === 4) {
      // Phase 5: Mountain Canyon Run
      if (lp >= 0.30) this.triggerVoice('mountain_canyon');
      if (this.waveTimer <= 0 && this.enemies.size < 9) {
        this.waveTimer = 2.3;
        const side = Math.random() < 0.5 ? -1 : 1;
        this.spawnEnemy('turret', side * (16 + Math.random() * 8), -7 + Math.random() * 5, 112, { swayAmpX: 0, swayAmpY: 0, ttl: 10 });
        this.spawnEnemy('interceptor', -side * 12, 5 + Math.random() * 8, 104, { ttl: 11 });
        this.spawnEnemy('scout', (Math.random() - 0.5) * 24, 2 + Math.random() * 8, 120, { ttl: 10 });
      }
    } else if (p === 5) {
      // Phase 6: Giant Cannon Fortress Finale
      if (lp >= 0.06 && !this.cannonSpawned) {
        this.spawnGiantCannon(rail);
      }
      if (lp >= 0.14) this.triggerVoice('cannon_weakpoints');
      if (this.cannonSpawned && !this.cannonDefeated) {
        // Charge cannon slowly from 0 to 100% across Phase 6
        const baseChargeRate = 100 / Math.max(25, this.duration * (50 / 300) * 0.92);
        this.cannonCharge = Math.min(100, this.cannonCharge + baseChargeRate * dt);
        if (this.cannonCharge >= 78) {
          this.triggerVoice('cannon_charge');
        }
        if (this.waveTimer <= 0 && this.enemies.size < 8) {
          this.waveTimer = 4.0;
          this.spawnEnemy('interceptor', (Math.random() - 0.5) * 38, 8 + Math.random() * 6, 88, { ttl: 10 });
        }
      }
    }
  }

  updateEnemies(rail, dt) {
    const bossShipSwayX = Math.sin(this.missionTime * 0.55) * 7.5;
    const bossShipSwayY = Math.cos(this.missionTime * 0.42) * 3.2;
    const cannonSwayX = Math.sin(this.missionTime * 0.38) * 5.0;

    for (const [id, e] of this.enemies.entries()) {
      e.age += dt;
      if (e.hitFlash > 0) e.hitFlash = Math.max(0, e.hitFlash - dt);

      if (e.kind === 'boss_ship_part' || e.kind === 'boss_ship_core') {
        const offsets = {
          TL: [-18, 7, 92],
          TR: [18, 7, 92],
          BL: [-15, -6, 92],
          BR: [15, -6, 92],
          CORE: [0, 1, 96],
        };
        const [ox, oy, od] = offsets[e.partSlot] || [0, 0, 96];
        e.relX = ox + bossShipSwayX;
        e.relY = oy + bossShipSwayY;
        e.dist = od;
      } else if (e.kind === 'boss_cannon_part' || e.kind === 'boss_cannon_core') {
        const offsets = {
          TL: [-22, 11, 108],
          TR: [22, 11, 108],
          BL: [-20, -7, 108],
          BR: [20, -7, 108],
          CORE: [0, 3, 113],
        };
        const [ox, oy, od] = offsets[e.partSlot] || [0, 0, 113];
        e.relX = ox + cannonSwayX;
        e.relY = oy;
        e.dist = od;
      } else if (e.kind === 'meteor') {
        // Plummets steadily toward the ship's steering plane!
        e.dist -= 32 * dt;
        const approach = Math.max(0, Math.min(1, 1 - e.dist / 125));
        e.relX = e.relX * (1 - dt * 1.4) + e.targetSteerX * (dt * 1.4) + Math.sin(e.age * 3 + e.phaseSeed) * 0.3 * (1 - approach);
        e.relY = e.relY * (1 - dt * 1.4) + e.targetSteerY * (dt * 1.4);

        if (e.dist <= 6) {
          const dx = e.relX - this.steerX;
          const dy = e.relY - this.steerY;
          const hitDist = Math.hypot(dx, dy);
          if (hitDist < 4.2) {
            this.applyHullDamage(65, 'RE-ENTRY DEBRIS IMPACT');
          } else {
            this.awardPilotEvade(e.x, e.y, e.z);
          }
          this.enemies.delete(id);
          continue;
        }
      } else if (e.kind === 'turret') {
        e.dist -= 14 * dt;
      } else {
        // Dynamic flying enemies swoop into combat distance, linger, then exit
        if (e.dist > 52 && e.age < e.ttl * 0.65) {
          e.dist -= 16 * dt;
        } else if (e.age >= e.ttl * 0.72) {
          e.dist -= 26 * dt;
        }
        e.relX += Math.cos(e.age * e.swaySpeed + e.phaseSeed) * e.swayAmpX * dt;
        e.relY += Math.sin(e.age * e.swaySpeed * 0.8 + e.phaseSeed) * e.swayAmpY * dt;
      }

      e.x = rail.x + e.relX;
      e.y = rail.y + e.relY;
      e.z = rail.z - e.dist;

      // Enemy firing logic
      e.fireCooldown -= dt;
      if (e.fireCooldown <= 0 && e.dist > 26 && e.dist < 125 && this.projectiles.size < 10) {
        e.fireCooldown = e.fireInterval * (0.8 + Math.random() * 0.5);
        const isHeavy = e.kind.startsWith('boss_') || e.kind === 'cruiser';
        this.spawnProjectile(e, rail, isHeavy ? 38 : 44, isHeavy ? 62 : 38, isHeavy);
      }

      if (e.age >= e.ttl || e.dist < 4) {
        this.enemies.delete(id);
      }
    }
  }

  updateProjectiles(rail, dt) {
    for (const [id, p] of this.projectiles.entries()) {
      p.progress += dt / p.travelTime;
      const t = Math.min(1, p.progress);
      const relX = p.startRelX * (1 - t) + p.targetSteerX * t;
      const relY = p.startRelY * (1 - t) + p.targetSteerY * t;
      const dist = p.startDist * (1 - t) + 3 * t;

      p.x = rail.x + relX;
      p.y = rail.y + relY;
      p.z = rail.z - dist;

      if (p.progress >= 1) {
        this.projectiles.delete(id);
        const dx = p.targetSteerX - this.steerX;
        const dy = p.targetSteerY - this.steerY;
        const hitDist = Math.hypot(dx, dy);
        if (hitDist < (p.isHeavy ? 4.4 : 3.5)) {
          this.applyHullDamage(p.damage, p.isHeavy ? 'PLASMA CANNON HIT' : 'ENEMY FIRE');
        } else {
          this.awardPilotEvade(p.x, p.y, p.z);
        }
      }
    }
  }

  applyHullDamage(amount, reason) {
    this.hull = Math.max(0, this.hull - amount);
    this.emitEvent({
      type: 'damage',
      amount,
      reason,
      hull: this.hull,
    });
  }

  awardPilotEvade(x, y, z) {
    const pilotSeat = this.room.pilotSeat || 1;
    const st = this.stats.get(pilotSeat);
    if (st) {
      st.evades += 1;
      st.score += 150;
      this.teamScore += 150;
    }
    this.emitEvent({
      type: 'evade',
      seat: pilotSeat,
      score: 150,
      x,
      y,
      z,
    });
  }

  updateAiWingmen(rail, dt) {
    this.aiFireTimer -= dt;
    if (this.aiFireTimer > 0) return;
    this.aiFireTimer = 0.42;

    const enemiesArr = Array.from(this.enemies.values());
    if (enemiesArr.length === 0) return;

    const occupied = this.room.getOccupiedSeats();
    for (let seat = 1; seat <= 6; seat++) {
      if (occupied.has(seat)) continue;
      if (Math.random() > 0.45) continue;

      const target = enemiesArr[Math.floor(Math.random() * enemiesArr.length)];
      if (!target || target.hp <= 0) continue;

      // Approximate screen-space NDC for visual AI reticle & laser
      const nx = Math.max(-0.88, Math.min(0.88, (target.relX - this.steerX) / Math.max(22, target.dist * 0.55)));
      const ny = Math.max(-0.82, Math.min(0.82, (target.relY - this.steerY) / Math.max(16, target.dist * 0.36)));
      this.aiReticles.set(seat, { seat, nx, ny, isAi: true });

      // Light supportive damage (keeps human players as the stars!)
      const st = this.stats.get(seat);
      if (st) st.shots += 1;
      const dmg = 11;
      target.hp -= dmg;
      target.hitFlash = 0.1;
      if (st) st.hits += 1;

      this.emitEvent({
        type: 'laser',
        seat,
        nx,
        ny,
        weapon: 'laser',
        hitPos: { x: target.x, y: target.y, z: target.z },
      });

      if (target.hp <= 0) {
        this.destroyEnemy(target, seat);
      }
    }
  }

  finishMission(result) {
    if (this.state === 'ended') return;
    this.state = 'ended';
    this.result = result;
    if (result === 'victory') {
      this.triggerVoice('mission_complete');
      this.emitEvent({ type: 'bgm', mode: 'victory' });
    } else {
      this.emitEvent({ type: 'bgm', mode: 'lobby' });
    }

    const rankings = [];
    for (let seat = 1; seat <= 6; seat++) {
      const player = this.room.getPlayerBySeat(seat);
      const st = this.stats.get(seat);
      const isAi = !player && this.room.aiWingmen;
      if (!player && !isAi) continue;
      rankings.push({
        seat,
        name: player ? player.name : `${SEAT_CONFIG[seat - 1].callsign} (AI)`,
        isAi,
        isPilot: this.room.pilotSeat === seat,
        color: SEAT_CONFIG[seat - 1].color,
        score: st.score,
        kills: st.kills,
        accuracy: st.shots > 0 ? Math.round((st.hits / st.shots) * 100) : 0,
        bossDamage: st.bossDamage,
        evades: st.evades,
        intercepts: st.intercepts,
        maxCombo: st.maxCombo,
      });
    }
    rankings.sort((a, b) => b.score - a.score);

    this.emitEvent({
      type: 'mission_end',
      result,
      teamScore: this.teamScore,
      hullRemaining: Math.round((this.hull / this.maxHull) * 100),
      elapsedSeconds: Math.round(this.missionTime),
      rankings,
    });
  }

  getSnapshot() {
    const rail = getRailState(this.missionTime, this.duration);
    const events = this.pendingEvents;
    this.pendingEvents = [];

    const enemies = [];
    for (const e of this.enemies.values()) {
      enemies.push({
        id: e.id,
        kind: e.kind,
        name: e.name,
        x: Number(e.x.toFixed(2)),
        y: Number(e.y.toFixed(2)),
        z: Number(e.z.toFixed(2)),
        relX: Number(e.relX.toFixed(2)),
        relY: Number(e.relY.toFixed(2)),
        dist: Number(e.dist.toFixed(2)),
        hp: e.hp,
        maxHp: e.maxHp,
        radius: e.radius,
        hitFlash: Number(e.hitFlash.toFixed(2)),
        partSlot: e.partSlot,
      });
    }

    const projectiles = [];
    for (const p of this.projectiles.values()) {
      projectiles.push({
        id: p.id,
        x: Number(p.x.toFixed(2)),
        y: Number(p.y.toFixed(2)),
        z: Number(p.z.toFixed(2)),
        isHeavy: p.isHeavy,
        progress: Number(p.progress.toFixed(3)),
      });
    }

    // Active boss HUD info
    let boss = null;
    if (rail.phaseIndex === 1 && this.battleshipSpawned && !this.battleshipDefeated) {
      let hp = 0;
      let maxHp = 0;
      let partsLeft = 0;
      for (const e of this.enemies.values()) {
        if (e.kind === 'boss_ship_part' || e.kind === 'boss_ship_core') {
          hp += Math.max(0, e.hp);
          maxHp += e.maxHp;
          if (e.kind === 'boss_ship_part') partsLeft++;
        }
      }
      if (maxHp > 0) {
        boss = {
          name: 'ZOL-DREADNOUGHT BATTLESHIP',
          nameJp: '敵大型戦艦',
          hp,
          maxHp,
          partsLeft,
          charge: null,
        };
      }
    } else if (rail.phaseIndex === 5 && this.cannonSpawned && !this.cannonDefeated) {
      let hp = 0;
      let maxHp = 0;
      let partsLeft = 0;
      for (const e of this.enemies.values()) {
        if (e.kind === 'boss_cannon_part' || e.kind === 'boss_cannon_core') {
          hp += Math.max(0, e.hp);
          maxHp += e.maxHp;
          if (e.kind === 'boss_cannon_part') partsLeft++;
        }
      }
      if (maxHp > 0) {
        boss = {
          name: 'COLOSSAL FORTRESS CANNON',
          nameJp: '敵超巨大砲台',
          hp,
          maxHp,
          partsLeft,
          charge: Math.round(this.cannonCharge),
        };
      }
    }

    const reticles = [];
    for (const p of this.room.players.values()) {
      const st = this.stats.get(p.seat);
      reticles.push({
        seat: p.seat,
        name: p.name,
        nx: Number(p.nx.toFixed(3)),
        ny: Number(p.ny.toFixed(3)),
        score: st ? st.score : 0,
        charge: st ? Math.round(st.charge) : 0,
        combo: st ? st.combo : 0,
        isPilot: this.room.pilotSeat === p.seat,
        isAi: false,
      });
    }
    if (this.room.aiWingmen) {
      for (const [seat, r] of this.aiReticles.entries()) {
        if (!this.room.getPlayerBySeat(seat)) {
          const st = this.stats.get(seat);
          reticles.push({
            seat,
            name: `${SEAT_CONFIG[seat - 1].label} AI`,
            nx: Number(r.nx.toFixed(3)),
            ny: Number(r.ny.toFixed(3)),
            score: st ? st.score : 0,
            charge: 0,
            combo: 0,
            isPilot: false,
            isAi: true,
          });
        }
      }
    }

    return {
      type: 'snapshot',
      state: this.state,
      missionTime: Number(this.missionTime.toFixed(3)),
      duration: this.duration,
      phaseIndex: rail.phaseIndex,
      phaseProgress: Number(rail.localProgress.toFixed(3)),
      hull: Math.round(this.hull),
      maxHull: this.maxHull,
      teamScore: this.teamScore,
      steerX: Number(this.steerX.toFixed(3)),
      steerY: Number(this.steerY.toFixed(3)),
      steerVx: Number(this.steerVx.toFixed(2)),
      steerVy: Number(this.steerVy.toFixed(2)),
      pilotSeat: this.room.pilotSeat,
      boss,
      enemies,
      projectiles,
      reticles,
      events,
    };
  }
}
