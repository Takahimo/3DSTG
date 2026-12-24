import './style.css';
import {
  PHASES,
  SEAT_CONFIG,
  STEER_LIMIT_X,
  STEER_LIMIT_Y,
} from '../shared/constants.js';
import { AudioEngine } from './audio/audioEngine.js';
import { GameScene } from './game/gameScene.js';
import { NetworkClient } from './net/networkClient.js';

// ==================== DOM ELEMENTS ====================
const glCanvas = document.getElementById('gl-canvas');
const hudCanvas = document.getElementById('hud-canvas');
const hudCtx = hudCanvas.getContext('2d');

const cockpitFrame = document.getElementById('cockpit-frame');
const damageFlash = document.getElementById('damage-flash');

const lobbyScreen = document.getElementById('lobby-screen');
const entryPanel = document.getElementById('entry-panel');
const roomPanel = document.getElementById('room-panel');
const inputCallsign = document.getElementById('input-callsign');
const inputRoomCode = document.getElementById('input-roomcode');
const entryStatus = document.getElementById('entry-status');
const roomCodeDisplay = document.getElementById('room-code-display');
const roomPlayerCount = document.getElementById('room-player-count');
const seatsGrid = document.getElementById('seats-grid');
const lobbyNotice = document.getElementById('lobby-notice');

const btnQuickJoin = document.getElementById('btn-quick-join');
const btnCreateRoom = document.getElementById('btn-create-room');
const btnJoinCode = document.getElementById('btn-join-code');
const btnCopyLink = document.getElementById('btn-copy-link');
const btnClaimPilot = document.getElementById('btn-claim-pilot');
const btnToggleDuration = document.getElementById('btn-toggle-duration');
const btnToggleAi = document.getElementById('btn-toggle-ai');
const btnLobbyBgm = document.getElementById('btn-lobby-bgm');
const btnLobbyVoice = document.getElementById('btn-lobby-voice');
const btnLeaveRoom = document.getElementById('btn-leave-room');
const btnStartMission = document.getElementById('btn-start-mission');

const gameHud = document.getElementById('game-hud');
const hudPhaseEn = document.getElementById('hud-phase-en');
const hudPhaseJp = document.getElementById('hud-phase-jp');
const hudTimeline = document.getElementById('hud-timeline');
const hudTimer = document.getElementById('hud-timer');
const hudTeamScore = document.getElementById('hud-team-score');
const btnHudBgm = document.getElementById('btn-hud-bgm');
const btnHudVoice = document.getElementById('btn-hud-voice');

const bossHud = document.getElementById('boss-hud');
const bossNameEl = document.getElementById('boss-name');
const bossPartsEl = document.getElementById('boss-parts');
const bossBarFill = document.getElementById('boss-bar-fill');
const bossChargeWrap = document.getElementById('boss-charge-wrap');
const bossChargeFill = document.getElementById('boss-charge-fill');
const bossChargePct = document.getElementById('boss-charge-pct');

const eventBanner = document.getElementById('event-banner');
const eventBannerTitle = document.getElementById('event-banner-title');
const eventBannerSub = document.getElementById('event-banner-sub');

const commsBar = document.getElementById('comms-bar');
const commsSpeaker = document.getElementById('comms-speaker');
const commsEn = document.getElementById('comms-en');
const commsJp = document.getElementById('comms-jp');

const hudHullPct = document.getElementById('hud-hull-pct');
const hudHullFill = document.getElementById('hud-hull-fill');
const hudCrewStrip = document.getElementById('hud-crew-strip');
const pilotRoleLabel = document.getElementById('pilot-role-label');
const pilotHint = document.getElementById('pilot-hint');
const helmDot = document.getElementById('helm-dot');

const resultScreen = document.getElementById('result-screen');
const resultTitle = document.getElementById('result-title');
const resultSubtitle = document.getElementById('result-subtitle');
const resTeamScore = document.getElementById('res-team-score');
const resHull = document.getElementById('res-hull');
const resTime = document.getElementById('res-time');
const rankingBody = document.getElementById('ranking-body');
const btnBackLobby = document.getElementById('btn-back-lobby');

// ==================== STATE ====================
const state = {
  screen: 'lobby', // 'lobby' | 'playing' | 'result'
  mySeat: 0,
  roomCode: null,
  lobbyState: null,
  pilotSeat: 1,
  latestSnap: null,
  aimNx: 0,
  aimNy: 0,
  firing: false,
  fireCooldown: 0,
  lastAimSent: 0,
  keys: new Set(),
  lastSteerSent: { ix: 0, iy: 0 },
  floatingPopups: [],
  bannerTimer: null,
  commsTimer: null,
};

// ==================== SUBSYSTEMS ====================
const scene = new GameScene(glCanvas);
const audio = new AudioEngine((cue) => showComms(cue));

function showComms(cue) {
  commsSpeaker.textContent = cue.speaker === 'AI' ? 'DRAGOON AI' : 'COMMANDER';
  commsSpeaker.className = `comms-speaker ${cue.speaker === 'AI' ? 'ai' : ''}`;
  commsEn.textContent = cue.en;
  commsJp.textContent = cue.jp;
  commsBar.classList.remove('hidden');
  clearTimeout(state.commsTimer);
  state.commsTimer = setTimeout(() => {
    commsBar.classList.add('hidden');
  }, 5600);
}

function showBanner(title, subtitle, tone = 'info', ms = 3200) {
  eventBannerTitle.textContent = title;
  eventBannerSub.textContent = subtitle || '';
  eventBanner.className = `event-banner ${tone}`;
  eventBanner.classList.remove('hidden');
  clearTimeout(state.bannerTimer);
  state.bannerTimer = setTimeout(() => {
    eventBanner.classList.add('hidden');
  }, ms);
}

function addPopup(text, sx, sy, color = '#ffd166') {
  state.floatingPopups.push({
    text,
    sx,
    sy,
    color,
    life: 0.9,
    maxLife: 0.9,
  });
}

function formatTime(sec) {
  const s = Math.max(0, Math.ceil(sec));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

function syncAudioButtons() {
  btnLobbyBgm.textContent = `BGM: ${audio.bgmEnabled ? 'ON' : 'OFF'}`;
  btnLobbyVoice.textContent = `英語音声: ${audio.voiceEnabled ? 'ON' : 'OFF'}`;
  btnHudBgm.classList.toggle('off', !audio.bgmEnabled);
  btnHudVoice.classList.toggle('off', !audio.voiceEnabled);
}

const net = new NetworkClient({
  onOpen() {
    entryStatus.textContent = 'オンライン接続完了 — クイック参加またはルーム作成ができます';
    // Auto-join if URL has ?room=XXXX
    const params = new URLSearchParams(window.location.search);
    const inviteRoom = params.get('room');
    if (inviteRoom && !state.roomCode) {
      inputRoomCode.value = inviteRoom.toUpperCase().slice(0, 4);
      net.send({
        type: 'join',
        roomCode: inputRoomCode.value,
        name: inputCallsign.value || '',
      });
    }
  },
  onClose() {
    entryStatus.textContent = 'サーバーへ再接続中...';
  },
  onMessage(msg) {
    handleServerMessage(msg);
  },
});

net.connect();

// ==================== SERVER MESSAGE HANDLING ====================
function handleServerMessage(msg) {
  if (msg.type === 'error') {
    entryStatus.textContent = msg.message;
    lobbyNotice.textContent = msg.message;
    return;
  }

  if (msg.type === 'joined') {
    state.mySeat = msg.seat;
    state.roomCode = msg.roomCode;
    entryPanel.classList.add('hidden');
    roomPanel.classList.remove('hidden');
    lobbyNotice.textContent = '';
    return;
  }

  if (msg.type === 'lobby_notice') {
    lobbyNotice.textContent = msg.text;
    audio.playWarning();
    return;
  }

  if (msg.type === 'lobby_state') {
    state.lobbyState = msg;
    state.pilotSeat = msg.pilotSeat;
    renderLobby(msg);
    if (state.screen !== 'lobby') {
      switchScreen('lobby');
    }
    return;
  }

  if (msg.type === 'mission_start') {
    state.pilotSeat = msg.pilotSeat;
    state.latestSnap = null;
    scene.resetForMission(msg.duration);
    switchScreen('playing');
    audio.unlock();
    audio.setBgmMode('launch');
    showBanner('LAUNCH SEQUENCE', '全砲手スタンバイ！宇宙母艦より発進！', 'info', 2800);
    return;
  }

  if (msg.type === 'snapshot') {
    state.latestSnap = msg;
    state.pilotSeat = msg.pilotSeat;
    scene.applySnapshot(msg);
    updateGameHud(msg);
    handleSnapshotEvents(msg.events || []);
  }
}

function handleSnapshotEvents(events) {
  for (const evt of events) {
    if (evt.type === 'phase') {
      audio.setBgmMode(evt.bgmMode);
      showBanner(evt.titleEn, evt.titleJp, evt.phaseIndex === 5 ? 'warning' : 'info', 3400);
    } else if (evt.type === 'bgm') {
      audio.setBgmMode(evt.mode);
    } else if (evt.type === 'voice') {
      audio.speakCue(evt.cueId);
    } else if (evt.type === 'banner') {
      showBanner(evt.title, evt.subtitle, evt.tone || 'info', 3400);
      if (evt.tone === 'warning') audio.playWarning();
    } else if (evt.type === 'laser') {
      scene.spawnLaserVisual(evt.seat, evt.nx, evt.ny, evt.weapon, evt.hitPos);
      if (evt.seat === state.mySeat) {
        audio.playLaser(evt.seat, evt.weapon === 'heavy');
      }
    } else if (evt.type === 'hit') {
      if (evt.seat === state.mySeat) {
        audio.playHit(evt.shielded);
      }
    } else if (evt.type === 'explosion') {
      const colorHex = evt.kind === 'intercept' ? 0x22e5ff : evt.kind === 'boss_core' ? 0xff4500 : 0xff9f1c;
      scene.spawnExplosion(evt.x, evt.y, evt.z, evt.scale || 1.4, colorHex);
      audio.playExplosion(evt.scale || 1.2);
      if (evt.seat === state.mySeat && evt.score > 0) {
        const px = (state.aimNx * 0.5 + 0.5) * window.innerWidth;
        const py = (-state.aimNy * 0.5 + 0.5) * window.innerHeight - 24;
        const tag = evt.kind === 'intercept' ? `INTERCEPT +${evt.score}` : `+${evt.score}`;
        addPopup(tag, px, py, evt.kind === 'intercept' ? '#22e5ff' : '#ffd166');
      }
    } else if (evt.type === 'damage') {
      audio.playDamage();
      scene.addShake(0.65);
      damageFlash.classList.add('active');
      setTimeout(() => damageFlash.classList.remove('active'), 190);
      addPopup(`HULL -${evt.amount}`, window.innerWidth * 0.5, window.innerHeight * 0.42, '#ff5c5c');
    } else if (evt.type === 'evade') {
      if (evt.seat === state.mySeat) {
        audio.playEvade();
        addPopup('EVADE! +150', window.innerWidth * 0.5, window.innerHeight * 0.65, '#34eb89');
      }
    } else if (evt.type === 'mission_end') {
      showMissionResult(evt);
    }
  }
}

function switchScreen(next) {
  state.screen = next;
  lobbyScreen.classList.toggle('hidden', next !== 'lobby');
  gameHud.classList.toggle('hidden', next !== 'playing');
  cockpitFrame.classList.toggle('hidden', next !== 'playing');
  resultScreen.classList.toggle('hidden', next !== 'result');
  document.body.classList.toggle('in-combat', next === 'playing');
  if (next === 'lobby') {
    scene.active = false;
    audio.setBgmMode('lobby');
  }
}

// ==================== LOBBY RENDERING ====================
function renderLobby(lobby) {
  roomCodeDisplay.textContent = lobby.roomCode;
  roomPlayerCount.textContent = `${lobby.playerCount} / ${lobby.maxPlayers} PLAYERS`;
  btnToggleDuration.textContent = lobby.durationMode === 'quick' ? '時間: 2分15秒（短縮）' : '時間: 5分（標準）';
  btnToggleAi.textContent = `AI砲手補充: ${lobby.aiWingmen ? 'ON' : 'OFF'}`;

  seatsGrid.innerHTML = '';
  for (const s of lobby.seats) {
    const card = document.createElement('div');
    card.className = `seat-card ${s.seat === state.mySeat ? 'is-self' : ''}`;
    card.innerHTML = `
      <div class="seat-top">
        <span class="seat-badge" style="color:${s.color}">${s.label} ${s.seat === state.mySeat ? '(YOU)' : ''}</span>
        ${s.isPilot ? '<span class="seat-role">PILOT 操舵</span>' : (s.occupied ? '<span class="seat-role" style="background:rgba(34,229,255,0.12);color:#93c5fd">GUNNER</span>' : '')}
      </div>
      <div class="seat-name ${s.occupied ? '' : 'is-empty'}">${escapeHtml(s.name)}</div>
    `;
    seatsGrid.appendChild(card);
  }

  const amPilot = lobby.pilotSeat === state.mySeat;
  btnClaimPilot.textContent = amPilot ? '現在あなたが操舵役（PILOT）です' : '自分が操舵役（パイロット）になる';
  btnClaimPilot.disabled = amPilot;
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
}

// ==================== GAME HUD UPDATE ====================
function updateGameHud(snap) {
  const phase = PHASES[snap.phaseIndex] || PHASES[0];
  hudPhaseEn.textContent = phase.titleEn;
  hudPhaseJp.textContent = phase.titleJp;

  const remaining = Math.max(0, snap.duration - snap.missionTime);
  hudTimer.textContent = formatTime(remaining);
  hudTeamScore.textContent = String(snap.teamScore).padStart(6, '0');

  // Update 6-phase stepper
  const steps = hudTimeline.querySelectorAll('.tl-step');
  steps.forEach((el) => {
    const idx = Number(el.dataset.phase);
    el.classList.toggle('active', idx === snap.phaseIndex);
    el.classList.toggle('done', idx < snap.phaseIndex);
  });

  // Hull bar
  const hullPct = Math.max(0, Math.round((snap.hull / Math.max(1, snap.maxHull)) * 100));
  hudHullPct.textContent = `${hullPct}%`;
  hudHullFill.style.width = `${hullPct}%`;
  hudHullFill.className = `hull-fill ${hullPct <= 28 ? 'danger' : hullPct <= 55 ? 'warn' : ''}`;

  // Boss HUD
  if (snap.boss) {
    bossHud.classList.remove('hidden');
    bossNameEl.textContent = `${snap.boss.name} // ${snap.boss.nameJp}`;
    bossPartsEl.textContent = snap.boss.partsLeft > 0 ? `SUB-PARTS: ${snap.boss.partsLeft}` : 'CORE EXPOSED!';
    const pct = Math.max(0, Math.min(100, (snap.boss.hp / Math.max(1, snap.boss.maxHp)) * 100));
    bossBarFill.style.width = `${pct}%`;

    if (snap.boss.charge !== null) {
      bossChargeWrap.classList.remove('hidden');
      bossChargeFill.style.width = `${snap.boss.charge}%`;
      bossChargePct.textContent = `${snap.boss.charge}%`;
    } else {
      bossChargeWrap.classList.add('hidden');
    }
  } else {
    bossHud.classList.add('hidden');
  }

  // Pilot Helm Scope
  const amPilot = snap.pilotSeat === state.mySeat;
  pilotRoleLabel.textContent = amPilot ? 'PILOT HELM' : `PILOT P${snap.pilotSeat}`;
  pilotHint.textContent = amPilot ? 'WASD / ↑↓←→' : 'LOCKED';
  const dotX = 50 + (snap.steerX / STEER_LIMIT_X) * 42;
  const dotY = 50 - (snap.steerY / STEER_LIMIT_Y) * 38;
  helmDot.style.left = `${dotX}%`;
  helmDot.style.top = `${dotY}%`;

  // 6-Player Crew Strip
  const bySeat = new Map();
  for (const r of snap.reticles) bySeat.set(r.seat, r);

  hudCrewStrip.innerHTML = '';
  for (const cfg of SEAT_CONFIG) {
    const r = bySeat.get(cfg.seat);
    const slot = document.createElement('div');
    slot.className = `crew-slot ${cfg.seat === state.mySeat ? 'is-self' : ''}`;
    const scoreStr = r ? String(r.score).padStart(5, '0') : '-----';
    const charge = r ? r.charge : 0;
    slot.innerHTML = `
      <div class="crew-head">
        <span style="color:${cfg.color}">${cfg.label}${snap.pilotSeat === cfg.seat ? ' ★' : ''}</span>
        <span style="color:${r && r.combo >= 3 ? '#ffb82e' : '#64748b'}">${r && r.combo >= 2 ? `${r.combo}x` : ''}</span>
      </div>
      <div class="crew-score">${scoreStr}</div>
      <div class="crew-charge-track">
        <div class="crew-charge-fill ${charge >= 100 ? 'ready' : ''}" style="width:${charge}%"></div>
      </div>
    `;
    hudCrewStrip.appendChild(slot);
  }
}

function showMissionResult(evt) {
  switchScreen('result');
  scene.active = false;
  const win = evt.result === 'victory';
  resultTitle.textContent = win ? 'MISSION ACCOMPLISHED' : 'MISSION FAILED';
  resultTitle.style.color = win ? '#34eb89' : '#ff5c5c';
  resultSubtitle.textContent = win
    ? '敵巨大砲台を完全撃破！ドラグーン6の全作戦目標を達成しました！'
    : 'ドラグーン6の損傷が限界に達しました。ハンガーへ帰還し再出撃してください。';

  resTeamScore.textContent = evt.teamScore.toLocaleString();
  resHull.textContent = `${evt.hullRemaining}%`;
  resTime.textContent = formatTime(evt.elapsedSeconds);

  rankingBody.innerHTML = '';
  evt.rankings.forEach((row, idx) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>#${idx + 1}</td>
      <td style="color:${row.color}">
        P${row.seat} ${escapeHtml(row.name)}
        ${idx === 0 ? '<span class="mvp-tag">MVP</span>' : ''}
        ${row.isPilot ? '<span class="mvp-tag" style="background:rgba(34,229,255,0.16);color:#22e5ff">PILOT</span>' : ''}
      </td>
      <td>${row.score.toLocaleString()}</td>
      <td>${row.kills}</td>
      <td>${row.accuracy}%</td>
      <td>${row.bossDamage.toLocaleString()}</td>
      <td>${row.evades} / ${row.intercepts}</td>
    `;
    rankingBody.appendChild(tr);
  });
}

// ==================== 2D OVERLAY CANVAS (RETICLES & LOCKS) ====================
function resizeHudCanvas() {
  hudCanvas.width = window.innerWidth;
  hudCanvas.height = window.innerHeight;
}
resizeHudCanvas();
window.addEventListener('resize', resizeHudCanvas);

function drawHudCanvas(dt) {
  const w = hudCanvas.width;
  const h = hudCanvas.height;
  hudCtx.clearRect(0, 0, w, h);

  if (state.screen !== 'playing') return;

  // 1. Enemy & Incoming Projectile Lock-On Brackets
  const targets = scene.getScreenTargets();
  for (const t of targets) {
    if (t.type === 'proj') {
      // Flashing warning diamond on incoming shootable plasma orbs
      const r = t.isHeavy ? 18 : 13;
      hudCtx.save();
      hudCtx.translate(t.sx, t.sy);
      hudCtx.strokeStyle = t.isHeavy ? '#ff4500' : '#ffb82e';
      hudCtx.lineWidth = 2;
      hudCtx.beginPath();
      hudCtx.moveTo(0, -r);
      hudCtx.lineTo(r, 0);
      hudCtx.lineTo(0, r);
      hudCtx.lineTo(-r, 0);
      hudCtx.closePath();
      hudCtx.stroke();
      hudCtx.font = '700 10px Orbitron, sans-serif';
      hudCtx.fillStyle = '#ffb82e';
      hudCtx.textAlign = 'center';
      hudCtx.fillText('INCOMING', 0, -r - 5);
      hudCtx.restore();
    } else {
      const sz = t.isBoss ? 26 : 16;
      hudCtx.save();
      hudCtx.translate(t.sx, t.sy);
      hudCtx.strokeStyle = t.isBoss ? '#ff5c5c' : 'rgba(52, 235, 137, 0.78)';
      hudCtx.lineWidth = t.isBoss ? 2.2 : 1.5;

      // Corner tactical brackets
      const b = sz * 0.45;
      hudCtx.beginPath();
      hudCtx.moveTo(-sz, -sz + b); hudCtx.lineTo(-sz, -sz); hudCtx.lineTo(-sz + b, -sz);
      hudCtx.moveTo(sz - b, -sz); hudCtx.lineTo(sz, -sz); hudCtx.lineTo(sz, -sz + b);
      hudCtx.moveTo(-sz, sz - b); hudCtx.lineTo(-sz, sz); hudCtx.lineTo(-sz + b, sz);
      hudCtx.moveTo(sz - b, sz); hudCtx.lineTo(sz, sz); hudCtx.lineTo(sz, sz - b);
      hudCtx.stroke();

      // Mini HP bar for multi-hit enemies & boss weakpoints
      if (t.maxHp > 50) {
        const bw = t.isBoss ? 52 : 34;
        const frac = Math.max(0, t.hp / Math.max(1, t.maxHp));
        hudCtx.fillStyle = 'rgba(0, 0, 0, 0.65)';
        hudCtx.fillRect(-bw / 2, sz + 5, bw, 4);
        hudCtx.fillStyle = t.isBoss ? '#ff5c5c' : '#34eb89';
        hudCtx.fillRect(-bw / 2, sz + 5, bw * frac, 4);
      }

      if (t.isBoss) {
        hudCtx.font = '700 10px Orbitron, sans-serif';
        hudCtx.fillStyle = '#ffd166';
        hudCtx.textAlign = 'center';
        hudCtx.fillText(t.kind.endsWith('_core') ? 'CORE' : 'LOCK', 0, -sz - 6);
      }
      hudCtx.restore();
    }
  }

  // 2. All 6 Players' Color-Coded Reticles
  const reticles = state.latestSnap ? state.latestSnap.reticles : [];
  for (const r of reticles) {
    if (r.seat === state.mySeat) continue;
    const sx = (r.nx * 0.5 + 0.5) * w;
    const sy = (-r.ny * 0.5 + 0.5) * h;
    const cfg = SEAT_CONFIG[(r.seat - 1) % SEAT_CONFIG.length];
    drawReticle(sx, sy, cfg.color, cfg.label, false, r.isAi);
  }

  // Draw own reticle crisp & lag-free at local cursor position
  const myCfg = SEAT_CONFIG[((state.mySeat || 1) - 1) % SEAT_CONFIG.length];
  const mySx = (state.aimNx * 0.5 + 0.5) * w;
  const mySy = (-state.aimNy * 0.5 + 0.5) * h;
  const mySnapRet = reticles.find((r) => r.seat === state.mySeat);
  const heavyReady = mySnapRet && mySnapRet.charge >= 100;
  drawReticle(mySx, mySy, myCfg.color, `${myCfg.label}${heavyReady ? ' [READY]' : ''}`, true, false, heavyReady);

  // 3. Floating Score & Evade Popups
  for (let i = state.floatingPopups.length - 1; i >= 0; i--) {
    const p = state.floatingPopups[i];
    p.life -= dt;
    p.sy -= 42 * dt;
    if (p.life <= 0) {
      state.floatingPopups.splice(i, 1);
      continue;
    }
    hudCtx.save();
    hudCtx.globalAlpha = Math.min(1, p.life / p.maxLife);
    hudCtx.font = '800 15px Orbitron, sans-serif';
    hudCtx.fillStyle = p.color;
    hudCtx.textAlign = 'center';
    hudCtx.fillText(p.text, p.sx, p.sy);
    hudCtx.restore();
  }
}

function drawReticle(x, y, color, label, isSelf, isAi, heavyReady = false) {
  const r = isSelf ? 22 : 14;
  hudCtx.save();
  hudCtx.translate(x, y);
  hudCtx.globalAlpha = isSelf ? 0.96 : isAi ? 0.48 : 0.78;
  hudCtx.strokeStyle = color;
  hudCtx.lineWidth = isSelf ? 2.2 : 1.6;

  // Outer reticle ring
  hudCtx.beginPath();
  hudCtx.arc(0, 0, r, 0, Math.PI * 2);
  hudCtx.stroke();

  if (heavyReady) {
    hudCtx.strokeStyle = '#34eb89';
    hudCtx.lineWidth = 1.6;
    hudCtx.beginPath();
    hudCtx.arc(0, 0, r + 6, 0, Math.PI * 2);
    hudCtx.stroke();
  }

  // Crosshair ticks
  hudCtx.strokeStyle = color;
  hudCtx.beginPath();
  hudCtx.moveTo(-r - 7, 0); hudCtx.lineTo(-r + 5, 0);
  hudCtx.moveTo(r - 5, 0); hudCtx.lineTo(r + 7, 0);
  hudCtx.moveTo(0, -r - 7); hudCtx.lineTo(0, -r + 5);
  hudCtx.moveTo(0, r - 5); hudCtx.lineTo(0, r + 7);
  hudCtx.stroke();

  // Center dot
  hudCtx.fillStyle = '#ffffff';
  hudCtx.beginPath();
  hudCtx.arc(0, 0, isSelf ? 2.5 : 1.8, 0, Math.PI * 2);
  hudCtx.fill();

  hudCtx.font = isSelf ? '700 11px Orbitron, sans-serif' : '600 10px Orbitron, sans-serif';
  hudCtx.fillStyle = color;
  hudCtx.textAlign = 'center';
  hudCtx.fillText(label, 0, r + 15);
  hudCtx.restore();
}

// ==================== INPUT HANDLING ====================
function updateAimFromClientCoords(clientX, clientY) {
  state.aimNx = Math.max(-1, Math.min(1, (clientX / window.innerWidth) * 2 - 1));
  state.aimNy = Math.max(-1, Math.min(1, -(clientY / window.innerHeight) * 2 + 1));
}

function fireWeapon(weapon = 'laser') {
  if (state.screen !== 'playing') return;
  audio.unlock();
  const picked = scene.pickTargetAt(state.aimNx, state.aimNy);
  net.send({
    type: 'fire',
    nx: state.aimNx,
    ny: state.aimNy,
    weapon,
    targetId: picked.targetId,
    projId: picked.projId,
    splashIds: picked.splashIds,
    hitPos: picked.hitPos,
  });
}

window.addEventListener('pointermove', (e) => {
  updateAimFromClientCoords(e.clientX, e.clientY);
});

window.addEventListener('pointerdown', (e) => {
  if (state.screen !== 'playing') return;
  if (e.target.closest('button')) return;
  updateAimFromClientCoords(e.clientX, e.clientY);
  if (e.button === 2) {
    fireWeapon('heavy');
  } else {
    state.firing = true;
    fireWeapon('laser');
    state.fireCooldown = 0.14;
  }
});

window.addEventListener('pointerup', () => {
  state.firing = false;
});

window.addEventListener('contextmenu', (e) => {
  if (state.screen === 'playing') e.preventDefault();
});

window.addEventListener('keydown', (e) => {
  if (state.screen !== 'playing') return;
  const code = e.code;
  if (['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(code)) {
    state.keys.add(code);
    e.preventDefault();
  } else if (code === 'Space') {
    e.preventDefault();
    fireWeapon('heavy');
  }
});

window.addEventListener('keyup', (e) => {
  state.keys.delete(e.code);
});

function pollPilotSteering() {
  if (state.screen !== 'playing' || state.pilotSeat !== state.mySeat) return;
  let ix = 0;
  let iy = 0;
  if (state.keys.has('KeyA') || state.keys.has('ArrowLeft')) ix -= 1;
  if (state.keys.has('KeyD') || state.keys.has('ArrowRight')) ix += 1;
  if (state.keys.has('KeyW') || state.keys.has('ArrowUp')) iy += 1;
  if (state.keys.has('KeyS') || state.keys.has('ArrowDown')) iy -= 1;

  if (ix !== state.lastSteerSent.ix || iy !== state.lastSteerSent.iy) {
    state.lastSteerSent = { ix, iy };
    net.send({ type: 'steer', ix, iy });
  }
}

// ==================== UI BUTTON BINDINGS ====================
btnQuickJoin.addEventListener('click', () => {
  audio.unlock();
  net.send({ type: 'join', mode: 'quick', name: inputCallsign.value });
});

btnCreateRoom.addEventListener('click', () => {
  audio.unlock();
  net.send({ type: 'join', mode: 'create', name: inputCallsign.value });
});

btnJoinCode.addEventListener('click', () => {
  audio.unlock();
  const code = inputRoomCode.value.trim().toUpperCase();
  if (!code) {
    entryStatus.textContent = '4文字のルームコードを入力してください。';
    return;
  }
  net.send({ type: 'join', roomCode: code, name: inputCallsign.value });
});

btnCopyLink.addEventListener('click', async () => {
  if (!state.roomCode) return;
  const url = `${window.location.origin}/?room=${state.roomCode}`;
  try {
    await navigator.clipboard.writeText(url);
    lobbyNotice.textContent = `招待リンクをコピーしました: ${url}`;
  } catch {
    lobbyNotice.textContent = `ルームコード「${state.roomCode}」を仲間に共有してください`;
  }
});

btnClaimPilot.addEventListener('click', () => {
  audio.unlock();
  net.send({ type: 'claim_pilot' });
});

btnToggleDuration.addEventListener('click', () => {
  if (!state.lobbyState) return;
  const next = state.lobbyState.durationMode === 'quick' ? 'standard' : 'quick';
  net.send({ type: 'update_settings', durationMode: next });
});

btnToggleAi.addEventListener('click', () => {
  if (!state.lobbyState) return;
  net.send({ type: 'update_settings', aiWingmen: !state.lobbyState.aiWingmen });
});

function toggleBgm() {
  audio.unlock();
  audio.setBgmEnabled(!audio.bgmEnabled);
  syncAudioButtons();
}

function toggleVoice() {
  audio.unlock();
  audio.setVoiceEnabled(!audio.voiceEnabled);
  syncAudioButtons();
}

btnLobbyBgm.addEventListener('click', toggleBgm);
btnHudBgm.addEventListener('click', toggleBgm);
btnLobbyVoice.addEventListener('click', toggleVoice);
btnHudVoice.addEventListener('click', toggleVoice);

btnLeaveRoom.addEventListener('click', () => {
  net.send({ type: 'leave' });
  state.roomCode = null;
  state.mySeat = 0;
  roomPanel.classList.add('hidden');
  entryPanel.classList.remove('hidden');
});

btnStartMission.addEventListener('click', () => {
  audio.unlock();
  net.send({ type: 'start_game' });
});

btnBackLobby.addEventListener('click', () => {
  net.send({ type: 'return_lobby' });
});

syncAudioButtons();

// ==================== MAIN 60FPS LOOP ====================
let lastFrame = performance.now();

function animate(now) {
  requestAnimationFrame(animate);
  const dt = Math.min(0.05, Math.max(0.001, (now - lastFrame) / 1000));
  lastFrame = now;

  if (state.screen === 'playing') {
    pollPilotSteering();

    // Throttle aim broadcasts to ~20Hz
    if (now - state.lastAimSent > 50) {
      state.lastAimSent = now;
      net.send({ type: 'aim', nx: state.aimNx, ny: state.aimNy });
    }

    // Hold-to-fire rapid twin laser
    if (state.firing) {
      state.fireCooldown -= dt;
      if (state.fireCooldown <= 0) {
        state.fireCooldown = 0.14;
        fireWeapon('laser');
      }
    }
  }

  scene.render(dt);
  drawHudCanvas(dt);
}

requestAnimationFrame(animate);
