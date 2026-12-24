import * as THREE from 'three';
import { SEAT_CONFIG } from '../../shared/constants.js';
import { getRailState } from '../../shared/railPath.js';
import {
  createBattleshipHull,
  createEnemyMeshByKind,
  createGiantCannonHull,
  createProjectileMesh,
} from './lowPolyModels.js';
import { WorldBuilder } from './worldBuilder.js';

export class GameScene {
  constructor(canvas) {
    this.canvas = canvas;
    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      powerPreference: 'high-performance',
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(window.innerWidth, window.innerHeight, false);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.12;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(64, window.innerWidth / window.innerHeight, 0.5, 4200);
    this.world = new WorldBuilder(this.scene);

    // Dynamic boss background hulls (synced to boss core/parts)
    this.battleshipHull = createBattleshipHull();
    this.battleshipHull.visible = false;
    this.scene.add(this.battleshipHull);

    this.cannonHull = createGiantCannonHull();
    this.cannonHull.visible = false;
    this.scene.add(this.cannonHull);

    // Active entity meshes
    this.enemyMeshes = new Map();
    this.projMeshes = new Map();
    this.lasers = [];
    this.particles = [];
    this.shockwaves = [];

    // Smooth camera & mission interpolation state
    this.missionTime = 0;
    this.duration = 300;
    this.targetMissionTime = 0;
    this.steerX = 0;
    this.steerY = 0;
    this.targetSteerX = 0;
    this.targetSteerY = 0;
    this.steerVx = 0;
    this.steerVy = 0;
    this.lookYaw = 0;   // ±80° (160° horizontal)
    this.lookPitch = 0; // ±45° (90° vertical)
    this.shakeIntensity = 0;
    this.elapsed = 0;
    this.active = false;
    this.cannonCharge = 0;

    // Reusable math objects
    this._vec = new THREE.Vector3();
    this._raycaster = new THREE.Raycaster();
    this._tempPos = new THREE.Vector3();
    this._lookEuler = new THREE.Euler(0, 0, 0, 'YXZ');
    this._lookQuat = new THREE.Quaternion();
    this._baseQuat = new THREE.Quaternion();

    window.addEventListener('resize', () => this.onResize());
  }

  onResize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h, false);
  }

  resetForMission(duration) {
    this.duration = duration || 300;
    this.missionTime = 0;
    this.targetMissionTime = 0;
    this.steerX = 0;
    this.steerY = 0;
    this.targetSteerX = 0;
    this.targetSteerY = 0;
    this.shakeIntensity = 0;
    this.cannonCharge = 0;
    this.active = true;

    for (const m of this.enemyMeshes.values()) this.scene.remove(m.mesh);
    this.enemyMeshes.clear();
    for (const m of this.projMeshes.values()) this.scene.remove(m.mesh);
    this.projMeshes.clear();

    this.battleshipHull.visible = false;
    this.cannonHull.visible = false;
  }

  applySnapshot(snap) {
    this.targetMissionTime = snap.missionTime;
    if (Math.abs(this.missionTime - snap.missionTime) > 1.5) {
      this.missionTime = snap.missionTime;
    }
    this.duration = snap.duration || this.duration;
    this.targetSteerX = snap.steerX || 0;
    this.targetSteerY = snap.steerY || 0;
    this.steerVx = snap.steerVx || 0;
    this.steerVy = snap.steerVy || 0;
    this.cannonCharge = snap.boss && snap.boss.charge != null ? snap.boss.charge : 0;

    // Sync enemy meshes
    const aliveEnemyIds = new Set();
    let shipCorePos = null;
    let cannonCorePos = null;

    for (const e of snap.enemies) {
      aliveEnemyIds.add(e.id);
      let entry = this.enemyMeshes.get(e.id);
      if (!entry) {
        const mesh = createEnemyMeshByKind(e.kind);
        mesh.position.set(e.x, e.y, e.z);
        this.scene.add(mesh);
        entry = { mesh, data: e, targetPos: new THREE.Vector3(e.x, e.y, e.z) };
        this.enemyMeshes.set(e.id, entry);
      } else {
        entry.data = e;
        entry.targetPos.set(e.x, e.y, e.z);
      }

      if (e.kind === 'boss_ship_core') shipCorePos = e;
      if (e.kind === 'boss_cannon_core') cannonCorePos = e;
    }

    for (const [id, entry] of this.enemyMeshes.entries()) {
      if (!aliveEnemyIds.has(id)) {
        this.scene.remove(entry.mesh);
        this.enemyMeshes.delete(id);
      }
    }

    // Show/position massive low-poly boss hulls right behind their weak points
    if (shipCorePos) {
      this.battleshipHull.visible = true;
      this.battleshipHull.position.set(shipCorePos.x, shipCorePos.y - 1, shipCorePos.z - 16);
    } else {
      this.battleshipHull.visible = false;
    }

    if (cannonCorePos) {
      this.cannonHull.visible = true;
      this.cannonHull.position.set(cannonCorePos.x, cannonCorePos.y - 3, cannonCorePos.z - 14);
    } else {
      this.cannonHull.visible = false;
    }

    // Sync incoming projectiles
    const aliveProjIds = new Set();
    for (const p of snap.projectiles) {
      aliveProjIds.add(p.id);
      let entry = this.projMeshes.get(p.id);
      if (!entry) {
        const mesh = createProjectileMesh(p.isHeavy);
        mesh.position.set(p.x, p.y, p.z);
        this.scene.add(mesh);
        entry = { mesh, data: p, targetPos: new THREE.Vector3(p.x, p.y, p.z) };
        this.projMeshes.set(p.id, entry);
      } else {
        entry.data = p;
        entry.targetPos.set(p.x, p.y, p.z);
      }
    }

    for (const [id, entry] of this.projMeshes.entries()) {
      if (!aliveProjIds.has(id)) {
        this.scene.remove(entry.mesh);
        this.projMeshes.delete(id);
      }
    }
  }

  /**
   * Finds the best enemy or incoming projectile under screen NDC (nx, ny) with generous arcade aim-assist.
   */
  pickTargetAt(nx, ny) {
    let bestProj = null;
    let bestProjDist = 0.12; // NDC cone radius

    for (const [id, entry] of this.projMeshes.entries()) {
      this._vec.copy(entry.mesh.position).project(this.camera);
      if (this._vec.z > 1) continue;
      const d = Math.hypot(this._vec.x - nx, this._vec.y - ny);
      if (d < bestProjDist) {
        bestProjDist = d;
        bestProj = { id, pos: entry.mesh.position.clone() };
      }
    }

    if (bestProj) {
      return {
        projId: bestProj.id,
        targetId: null,
        splashIds: [],
        hitPos: { x: bestProj.pos.x, y: bestProj.pos.y, z: bestProj.pos.z },
      };
    }

    let bestEnemy = null;
    let bestScore = Infinity;
    const splashCandidates = [];

    for (const [id, entry] of this.enemyMeshes.entries()) {
      const pos = entry.mesh.position;
      const worldDist = pos.distanceTo(this.camera.position);
      this._vec.copy(pos).project(this.camera);
      if (this._vec.z > 1 || this._vec.z < -1) continue;

      const d = Math.hypot(this._vec.x - nx, this._vec.y - ny);
      // Generous angular radius scaled by enemy size & distance
      const angularHit = Math.max(0.065, Math.min(0.22, ((entry.data.radius || 3.2) * 2.1) / Math.max(18, worldDist)));
      if (d < angularHit && d < bestScore) {
        bestScore = d;
        bestEnemy = { id, pos: pos.clone() };
      }
      if (d < 0.28) {
        splashCandidates.push({ id, d });
      }
    }

    splashCandidates.sort((a, b) => a.d - b.d);

    if (bestEnemy) {
      return {
        projId: null,
        targetId: bestEnemy.id,
        splashIds: splashCandidates.slice(0, 4).map((c) => c.id),
        hitPos: { x: bestEnemy.pos.x, y: bestEnemy.pos.y, z: bestEnemy.pos.z },
      };
    }

    // Compute world point along aim ray for laser visual when firing into open sky
    this._raycaster.setFromCamera(new THREE.Vector2(nx, ny), this.camera);
    const farPoint = new THREE.Vector3();
    this._raycaster.ray.at(135, farPoint);
    return {
      projId: null,
      targetId: null,
      splashIds: splashCandidates.slice(0, 4).map((c) => c.id),
      hitPos: { x: farPoint.x, y: farPoint.y, z: farPoint.z },
    };
  }

  spawnLaserVisual(seat, nx, ny, weapon, hitPos) {
    const cfg = SEAT_CONFIG[(seat - 1) % SEAT_CONFIG.length];
    const color = cfg ? cfg.hex : 0x22e5ff;

    // 6 distinct wing-mounted gun positions so all 6 players visibly fire from the same gunship!
    const mountOffsets = [
      [-3.8, -1.6],
      [3.8, -1.6],
      [-5.2, -0.5],
      [5.2, -0.5],
      [-2.2, -2.1],
      [2.2, -2.1],
    ];
    const [mx, my] = mountOffsets[(seat - 1) % 6];

    const start = new THREE.Vector3(mx, my, -2.2).applyMatrix4(this.camera.matrixWorld);
    let end;
    if (hitPos) {
      end = new THREE.Vector3(hitPos.x, hitPos.y, hitPos.z);
    } else {
      this._raycaster.setFromCamera(new THREE.Vector2(nx, ny), this.camera);
      end = new THREE.Vector3();
      this._raycaster.ray.at(130, end);
    }

    const dir = new THREE.Vector3().subVectors(end, start);
    const len = Math.max(2, dir.length());
    const radius = weapon === 'heavy' ? 0.36 : 0.085;

    const geo = new THREE.CylinderGeometry(radius * 0.7, radius * 1.15, len, 5);
    const mat = new THREE.MeshBasicMaterial({
      color: weapon === 'heavy' ? 0xffffff : color,
      transparent: true,
      opacity: 0.92,
    });
    const beam = new THREE.Mesh(geo, mat);
    beam.position.copy(start).addScaledVector(dir, 0.5);
    beam.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
    this.scene.add(beam);

    this.lasers.push({
      mesh: beam,
      life: weapon === 'heavy' ? 0.24 : 0.11,
      maxLife: weapon === 'heavy' ? 0.24 : 0.11,
    });

    if (weapon === 'heavy') {
      this.spawnExplosion(end.x, end.y, end.z, 2.0, color);
      this.addShake(0.28);
    }
  }

  spawnExplosion(x, y, z, scale = 1.4, colorHex = 0xff7b29) {
    const count = Math.min(24, Math.round(8 + scale * 4));
    const palette = [colorHex, 0xffd166, 0xff4d29, 0xffffff];

    for (let i = 0; i < count; i++) {
      const pGeo = new THREE.OctahedronGeometry((0.45 + Math.random() * 0.65) * scale, 0);
      const pMat = new THREE.MeshBasicMaterial({
        color: palette[i % palette.length],
        transparent: true,
        opacity: 1,
      });
      const mesh = new THREE.Mesh(pGeo, pMat);
      mesh.position.set(x, y, z);
      this.scene.add(mesh);

      const speed = (10 + Math.random() * 24) * Math.sqrt(scale);
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      this.particles.push({
        mesh,
        vx: Math.sin(phi) * Math.cos(theta) * speed,
        vy: Math.sin(phi) * Math.sin(theta) * speed,
        vz: Math.cos(phi) * speed,
        life: 0.45 + Math.random() * 0.45,
        maxLife: 0.9,
      });
    }

    // Expanding low-poly shockwave ring
    const ringGeo = new THREE.TorusGeometry(1.2 * scale, 0.28 * scale, 5, 12);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xffe066,
      transparent: true,
      opacity: 0.9,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.position.set(x, y, z);
    ring.lookAt(this.camera.position);
    this.scene.add(ring);
    this.shockwaves.push({
      mesh: ring,
      life: 0.45,
      maxLife: 0.45,
      growSpeed: 9.5 * scale,
    });

    if (scale >= 2.2) {
      this.addShake(Math.min(1.1, scale * 0.22));
    }
  }

  addShake(amount) {
    this.shakeIntensity = Math.min(1.4, this.shakeIntensity + amount);
  }

  setLookAngles(yawRad, pitchRad) {
    this.lookYaw = yawRad || 0;
    this.lookPitch = pitchRad || 0;
  }

  /**
   * Projects active enemies & incoming projectiles to screen coordinates,
   * including off-screen edge directions so players using 160°x90° gyro look can track flankers!
   */
  getScreenTargets() {
    const targets = [];
    const w = window.innerWidth;
    const h = window.innerHeight;
    const camInv = this.camera.matrixWorldInverse;

    for (const [id, entry] of this.enemyMeshes.entries()) {
      this._tempPos.copy(entry.mesh.position).applyMatrix4(camInv);
      const inFront = this._tempPos.z < -0.5;
      this._vec.copy(entry.mesh.position).project(this.camera);

      const onScreen = inFront && Math.abs(this._vec.x) <= 0.98 && Math.abs(this._vec.y) <= 0.98;
      if (onScreen) {
        targets.push({
          id,
          type: 'enemy',
          offscreen: false,
          kind: entry.data.kind,
          name: entry.data.name,
          hp: entry.data.hp,
          maxHp: entry.data.maxHp,
          sx: (this._vec.x * 0.5 + 0.5) * w,
          sy: (-this._vec.y * 0.5 + 0.5) * h,
          isBoss: entry.data.kind.startsWith('boss_'),
        });
      } else {
        // Compute directional angle in camera XY space for off-screen edge arrow
        const angle = Math.atan2(-this._tempPos.y, this._tempPos.x);
        targets.push({
          id,
          type: 'enemy',
          offscreen: true,
          angle,
          isBoss: entry.data.kind.startsWith('boss_'),
        });
      }
    }

    for (const [id, entry] of this.projMeshes.entries()) {
      this._vec.copy(entry.mesh.position).project(this.camera);
      if (this._vec.z > 1 || this._vec.z < -1) continue;
      if (Math.abs(this._vec.x) > 1.05 || Math.abs(this._vec.y) > 1.05) continue;
      targets.push({
        id,
        type: 'proj',
        offscreen: false,
        isHeavy: entry.data.isHeavy,
        sx: (this._vec.x * 0.5 + 0.5) * w,
        sy: (-this._vec.y * 0.5 + 0.5) * h,
      });
    }
    return targets;
  }

  render(dt) {
    this.elapsed += dt;

    if (this.active) {
      // Smoothly interpolate mission time & pilot steering between 20Hz server snapshots
      this.missionTime += (this.targetMissionTime - this.missionTime) * Math.min(1, dt * 10) + dt * 0.15;
      this.missionTime = Math.min(this.targetMissionTime + 0.12, Math.max(this.targetMissionTime - 0.12, this.missionTime));
      this.steerX += (this.targetSteerX - this.steerX) * Math.min(1, dt * 12);
      this.steerY += (this.targetSteerY - this.steerY) * Math.min(1, dt * 12);
    } else {
      // Idle scenic flyby in lobby!
      this.missionTime = (this.elapsed * 2.2) % 30;
      this.steerX = Math.sin(this.elapsed * 0.5) * 3;
      this.steerY = Math.cos(this.elapsed * 0.35) * 1.5;
    }

    const rail = getRailState(this.missionTime, this.duration);
    const ahead = getRailState(Math.min(this.duration, this.missionTime + 1.2), this.duration);

    // Camera shake decay
    let sx = 0;
    let sy = 0;
    if (this.shakeIntensity > 0.01) {
      sx = (Math.random() - 0.5) * this.shakeIntensity * 1.6;
      sy = (Math.random() - 0.5) * this.shakeIntensity * 1.6;
      this.shakeIntensity = Math.max(0, this.shakeIntensity - dt * 2.8);
    }

    this.camera.position.set(
      rail.x + this.steerX + sx,
      rail.y + this.steerY + sy,
      rail.z
    );

    this.camera.lookAt(
      ahead.x + this.steerX * 0.35,
      ahead.y + this.steerY * 0.35,
      ahead.z - 45
    );
    // Apply natural rail bank + pilot steering bank roll + wide-field gyro look (±80° yaw, ±45° pitch)
    this._baseQuat.copy(this.camera.quaternion);
    this._lookEuler.set(this.lookPitch, this.lookYaw, rail.bank - this.steerVx * 0.014, 'YXZ');
    this._lookQuat.setFromEuler(this._lookEuler);
    this.camera.quaternion.copy(this._baseQuat).multiply(this._lookQuat);

    // Update 6-phase world atmosphere & scenery
    this.world.update(rail, this.camera.position, dt, this.elapsed);

    // Animate enemies
    for (const entry of this.enemyMeshes.values()) {
      entry.mesh.position.lerp(entry.targetPos, Math.min(1, dt * 14));
      const kind = entry.data.kind;
      if (kind === 'meteor') {
        entry.mesh.rotation.x += dt * 1.8;
        entry.mesh.rotation.y += dt * 1.2;
      } else if (kind.startsWith('boss_')) {
        if (entry.mesh.userData.spinRing) {
          entry.mesh.userData.spinRing.rotation.z += dt * 2.4;
        }
      } else {
        entry.mesh.rotation.z = Math.sin(this.elapsed * 2.5 + entry.mesh.position.x) * 0.25;
      }

      // Hit flash visual feedback
      const flash = entry.data.hitFlash > 0;
      entry.mesh.scale.setScalar(flash ? 1.12 : 1.0);
    }

    // Animate Giant Cannon charge orb & rings
    if (this.cannonHull.visible && this.cannonHull.userData.chargeOrb) {
      const chargeFrac = this.cannonCharge / 100;
      const pulse = 1 + Math.sin(this.elapsed * (6 + chargeFrac * 18)) * 0.18;
      this.cannonHull.userData.chargeOrb.scale.setScalar((0.55 + chargeFrac * 1.8) * pulse);
      this.cannonHull.userData.chargeOrb.rotation.y += dt * (1.5 + chargeFrac * 5);
      for (const r of this.cannonHull.userData.chargeRings || []) {
        r.rotation.z += dt * (1.0 + chargeFrac * 4.5);
      }
    }

    // Animate incoming projectiles
    for (const entry of this.projMeshes.values()) {
      entry.mesh.position.lerp(entry.targetPos, Math.min(1, dt * 18));
      entry.mesh.rotation.x += dt * 5;
      entry.mesh.rotation.y += dt * 4;
      if (entry.mesh.userData.aura) {
        entry.mesh.userData.aura.scale.setScalar(1 + Math.sin(this.elapsed * 18) * 0.2);
      }
    }

    // Update lasers
    for (let i = this.lasers.length - 1; i >= 0; i--) {
      const l = this.lasers[i];
      l.life -= dt;
      if (l.life <= 0) {
        this.scene.remove(l.mesh);
        l.mesh.geometry.dispose();
        l.mesh.material.dispose();
        this.lasers.splice(i, 1);
      } else {
        l.mesh.material.opacity = l.life / l.maxLife;
      }
    }

    // Update explosion particles
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life -= dt;
      if (p.life <= 0) {
        this.scene.remove(p.mesh);
        p.mesh.geometry.dispose();
        p.mesh.material.dispose();
        this.particles.splice(i, 1);
      } else {
        p.mesh.position.x += p.vx * dt;
        p.mesh.position.y += p.vy * dt;
        p.mesh.position.z += p.vz * dt;
        p.mesh.rotation.x += dt * 5;
        p.mesh.rotation.y += dt * 4;
        const ratio = p.life / p.maxLife;
        p.mesh.material.opacity = ratio;
        p.mesh.scale.setScalar(ratio);
      }
    }

    // Update shockwaves
    for (let i = this.shockwaves.length - 1; i >= 0; i--) {
      const s = this.shockwaves[i];
      s.life -= dt;
      if (s.life <= 0) {
        this.scene.remove(s.mesh);
        s.mesh.geometry.dispose();
        s.mesh.material.dispose();
        this.shockwaves.splice(i, 1);
      } else {
        s.mesh.scale.addScalar(s.growSpeed * dt * 0.35);
        s.mesh.material.opacity = s.life / s.maxLife;
      }
    }

    this.renderer.render(this.scene, this.camera);
  }
}
