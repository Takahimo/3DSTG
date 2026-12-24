import './style.css';
import {
  PHASES,
  SEAT_CONFIG,
  STEER_LIMIT_X,
  STEER_LIMIT_Y,
} from '../shared/constants.js';
import { AudioEngine } from './audio/audioEngine.js';
import { GameScene } from './game/gameScene.js';
import { GyroController, MAX_PITCH_DEG, MAX_YAW_DEG } from './game/gyroController.js';
import { NetworkClient } from './net/networkClient.js';

// ==================== DOM ELEMENTS ====================
const glCanvas = document.getElementById('gl-canvas');
const hudCanvas = document.getElementById('hud-canvas');
const hudCtx = hudCanvas.getContext('2d');

const rotateHint = document.getElementById('rotate-hint');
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
const lobbyPilotText = document.getElementById('lobby-pilot-text');
const seatsGrid = document.getElementById('seats-grid');
const lobbyNotice = document.getElementById('lobby-notice');

const btnQuickJoin = document.getElementById('btn-quick-join');
const btnCreateRoom = document.getElementById('btn-create-room');
const btnJoinCode = document.getElementById('btn-join-code');
const btnCopyLink = document.getElementById('btn-copy-link');
const btnClaimPilot = document.getElementById('btn-claim-pilot');
const btnToggleDuration = document.getElementById('btn-toggle-duration');
const btnToggleAi = document.getElementById('btn-toggle-ai');
const btnLobbyGyro = document.getElementById('btn-lobby-gyro');
const btnLobbyBgm = document.getElementById('btn-lobby-bgm');
const btnLobbyVoice = document.getElementById('btn-lobby-voice');
const btnLeaveRoom = document.getElementById('btn-leave-room');
const btnStartMission = document.getElementById('btn-start-mission');

const gameHud = document.getElementById('game-hud');
const hudPhaseEn = document.getElementById('hud-phase-en');
const hudPhaseJp = document.getElementById('hud-phase-jp');
const hudTimer = document.getElementById('hud-timer');
const hudTeamScore = document.getElementById('hud-team-score');
const btnHudGyro = document.getElementById('btn-hud-gyro');
const btnHudRecenter = document.getElementById('btn-hud-recenter');
const btnHudBgm = document.getElementById('btn-hud-bgm');
const btnHudVoice = document.getElementById('btn-hud-voice');

const roleIndicator = document.getElementById('role-indicator');
const roleTitle = document.getElementById('role-title');
const roleSub = document.getElementById('role-sub');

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
const gyroAngleReadout = document.getElementById('gyro-angle-readout');
const helmDot = document.getElementById('helm-dot');

const pilotStickWrap = document.getElementById('pilot-stick-wrap');
const pilotStickPad = document.getElementById('pilot-stick-pad');
const pilotStickKnob = document.getElementById('pilot-stick-knob');
const btnFireLeft = document.getElementById('btn-fire-left');
const btnFireRight = document.getElementById('btn-fire-right');
const btnPlasmaFire = document.getElementById('btn-plasma-fire');
const plasmaPctLabel = document.getElementById('plasma-pct-label');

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
  screen: 'lobby',
  mySeat: 0,
  roomCode: null,
  lobbyState: null,
  pilotSeat: 1,
  latestSnap: null,
  // In Gyro / Landscape mobile mode, aim stays at screen center (0, 0) while the camera pans ±80° x ±45°!
  aimNx: 0,
  aimNy: 0,
  leftFirePointers: new Set(),
  rightFirePointers: new Set(),
  fireCooldown: 0,
  lastAimSent: 0,
  keys: new Set(),
  touchSteer: { ix: 0, iy: 0, pointerId: null },
  dragLook: { pointerId: null, lastX: 0, lastY: 0 },
  lastSteerSent: { ix: 0, iy: 0 },
  autoEnableGyro: true,
  floatingPopups: [],
  bannerTimer: null,
  commsTimer: null,
  myCharge: 0,
};

// ==================== SUBSYSTEMS ====================
const scene = new GameScene(glCanvas);
const gyro = new GyroController();
const audio = new AudioEngine((cue) => showComms(cue));

function updateOrientationHint() {
  const isPortrait = window.innerHeight > window.innerWidth && window.innerWidth < 900;
  rotateHint.classList.toggle('hidden', !isPortrait);
}
updateOrientationHint();
window.addEventListener('resize', updateOrientationHint);
window.addEventListener('orientationchange', () => {
  setTimeout(() => {
    updateOrientationHint();
    if (gyro.enabled) gyro.recenter();
  }, 200);
});

function showComms(cue) {
  commsSpeaker.textContent = cue.speaker === 'AI' ? 'DRAGOON AI' : 'COMMANDER';
  commsSpeaker.className = `comms-speaker ${cue.speaker === 'AI' ? 'ai' : ''}`;
  commsEn.textContent = cue.en;
  commsJp.textContent = cue.jp;
  commsBar.classList.remove('hidden');
  clearTimeout(state.commsTimer);
  state.commsTimer = setTimeout(() => commsBar.classList.add('hidden'), 5400);
}

function showBanner(title, subtitle, tone = 'info', ms = 3200) {
  eventBannerTitle.textContent = title;
  eventBannerSub.textContent = subtitle || '';
  eventBanner.className = `event-banner ${tone}`;
  eventBanner.classList.remove('hidden');
  clearTimeout(state.bannerTimer);
  state.bannerTimer = setTimeout(() => eventBanner.classList.add('hidden'), ms);
}

function addPopup(text, sx, sy, color = '#ffd166') {
  state.floatingPopups.push({ text, sx, sy, color, life: 0.9, maxLife: 0.9 });
}

function formatTime(sec) {
  const s = Math.max(0, Math.ceil(sec));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

function syncAudioAndGyroButtons() {
  btnLobbyBgm.textContent = `BGM: ${audio.bgmEnabled ? 'ON' : 'OFF'}`;
  btnLobbyVoice.textContent = `英語音声: ${audio.voiceEnabled ? 'ON' : 'OFF'}`;
  btnLobbyGyro.textContent = `ジャイロ: ${state.autoEnableGyro ? '発進時ON' : 'OFF'}`;
  btnHudBgm.classList.toggle('off', !audio.bgmEnabled);
  btnHudVoice.classList.toggle('off', !audio.voiceEnabled);
  btnHudGyro.classList.toggle('active-amber', gyro.enabled);
  btnHudGyro.classList.toggle('off', !gyro.enabled);
}

const net = new NetworkClient({
  onOpen() {
    entryStatus.textContent = 'オンライン接続完了 — クイック参加またはルーム作成ができます';
    const params = new URLSearchParams(window.location.search);
    const inviteRoom = params.get('room');
    if (inviteRoom && !state.roomCode) {
      inputRoomCode.value = inviteRoom.toUpperCase().slice(0, 4);
      net.send({ type: 'join', roomCode: inputRoomCode.value, name: inputCallsign.value || '' });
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
    if (state.screen !== 'lobby') switchScreen('lobby');
    return;
  }

  if (msg.type === 'mission_start') {
    state.pilotSeat = msg.pilotSeat;
    state.latestSnap = null;
    state.aimNx = 0;
    state.aimNy = 0;
    gyro.recenter();
    scene.resetForMission(msg.duration);
    switchScreen('playing');
    updatePilotRoleUI(msg.pilotSeat, msg.seats);
    audio.unlock();
    audio.setBgmMode('launch');

    const amPilot = msg.pilotSeat === state.mySeat;
    showBanner(
      amPilot ? '★ YOU ARE THE PILOT' : 'LAUNCH SEQUENCE',
      amPilot ? 'あなたが操縦者（PILOT）です！左パッドで回避操舵＋両側ボタンで射撃！' : `操縦者: P${msg.pilotSeat} / 全砲手スタンバイ！`,
      amPilot ? 'warning' : 'info',
      3400
    );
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
      if (evt.seat === state.mySeat) audio.playLaser(evt.seat, evt.weapon === 'heavy');
    } else if (evt.type === 'hit') {
      if (evt.seat === state.mySeat) audio.playHit(evt.shielded);
    } else if (evt.type === 'explosion') {
      const colorHex = evt.kind === 'intercept' ? 0x22e5ff : evt.kind === 'boss_core' ? 0xff4500 : 0xff9f1c;
      scene.spawnExplosion(evt.x, evt.y, evt.z, evt.scale || 1.4, colorHex);
      audio.playExplosion(evt.scale || 1.2);
      if (evt.seat === state.mySeat && evt.score > 0) {
        const px = (state.aimNx * 0.5 + 0.5) * window.innerWidth;
        const py = (-state.aimNy * 0.5 + 0.5) * window.innerHeight - 28;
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
        addPopup('PILOT EVADE! +150', window.innerWidth * 0.5, window.innerHeight * 0.62, '#34eb89');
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
  if (next === 'lobby') {
    scene.active = false;
    state.leftFirePointers.clear();
    state.rightFirePointers.clear();
    audio.setBgmMode('lobby');
  }
}

// ==================== LOBBY RENDERING ====================
function renderLobby(lobby) {
  roomCodeDisplay.textContent = lobby.roomCode;
  roomPlayerCount.textContent = `${lobby.playerCount} / ${lobby.maxPlayers} PLAYERS`;
  btnToggleDuration.textContent = lobby.durationMode === 'quick' ? '時間: 2分15秒（短縮）' : '時間: 5分（標準）';
  btnToggleAi.textContent = `AI補充: ${lobby.aiWingmen ? 'ON' : 'OFF'}`;

  const pilotSeatObj = lobby.seats.find((s) => s.seat === lobby.pilotSeat);
  const amPilot = lobby.pilotSeat === state.mySeat;
  lobbyPilotText.textContent = amPilot
    ? `現在の操縦者（PILOT）：P${lobby.pilotSeat} ${pilotSeatObj ? pilotSeatObj.name : ''} — ★あなたが操縦者です！`
    : `現在の操縦者（PILOT）：P${lobby.pilotSeat} ${pilotSeatObj ? pilotSeatObj.name : ''}`;

  seatsGrid.innerHTML = '';
  for (const s of lobby.seats) {
    const card = document.createElement('div');
    card.className = `seat-card ${s.seat === state.mySeat ? 'is-self' : ''} ${s.isPilot ? 'is-pilot-seat' : ''}`;
    card.innerHTML = `
      <div class="seat-top">
        <span class="seat-badge" style="color:${s.color}">${s.label}${s.seat === state.mySeat ? ' (YOU)' : ''}</span>
        ${s.isPilot ? '<span class="seat-role">★ PILOT 操縦者</span>' : (s.occupied ? '<span class="seat-role" style="background:rgba(34,229,255,0.12);color:#93c5fd">GUNNER</span>' : '')}
      </div>
      <div class="seat-name ${s.occupied ? '' : 'is-empty'}">${escapeHtml(s.name)}</div>
    `;
    seatsGrid.appendChild(card);
  }

  btnClaimPilot.textContent = amPilot ? '★ あなたが操縦者（PILOT）です' : '自分が操縦者（PILOT）になる';
  btnClaimPilot.disabled = amPilot;
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
}

// ==================== PILOT ROLE UI & GAME HUD ====================
function updatePilotRoleUI(pilotSeat, seatsOrReticles) {
  const amPilot = pilotSeat === state.mySeat;
  const pilotEntry = (seatsOrReticles || []).find((r) => r.seat === pilotSeat);
  const pilotName = pilotEntry ? pilotEntry.name : `DRAGOON-${pilotSeat}`;

  roleIndicator.classList.toggle('is-pilot', amPilot);
  if (amPilot) {
    roleTitle.textContent = `PILOT // 操縦者（P${pilotSeat} あなた）`;
    roleSub.textContent = '左パッド（PCはWASD）で機体を上下左右に操舵';
  } else {
    roleTitle.textContent = `GUNNER // 砲手（P${state.mySeat}）`;
    roleSub.textContent = `★操縦者: P${pilotSeat} ${pilotName} が機体を操縦中`;
  }

  // Only show the Pilot virtual steering stick to the Pilot!
  pilotStickWrap.classList.toggle('hidden', !amPilot);
}

function updateGameHud(snap) {
  const phase = PHASES[snap.phaseIndex] || PHASES[0];
  hudPhaseEn.textContent = phase.titleEn;
  hudPhaseJp.textContent = phase.titleJp;

  const remaining = Math.max(0, snap.duration - snap.missionTime);
  hudTimer.textContent = formatTime(remaining);
  hudTeamScore.textContent = String(snap.teamScore).padStart(6, '0');

  updatePilotRoleUI(snap.pilotSeat, snap.reticles);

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
    bossBarFill.style.width = `${Math.max(0, Math.min(100, (snap.boss.hp / Math.max(1, snap.boss.maxHp)) * 100))}%`;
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

  // Pilot Helm Scope & Gyro Angle
  pilotRoleLabel.textContent = `★ PILOT P${snap.pilotSeat}`;
  gyroAngleReadout.textContent = `${gyro.getYawDeg()}° / ${gyro.getPitchDeg()}°`;
  const dotX = 50 + (snap.steerX / STEER_LIMIT_X) * 42;
  const dotY = 50 - (snap.steerY / STEER_LIMIT_Y) * 38;
  helmDot.style.left = `${dotX}%`;
  helmDot.style.top = `${dotY}%`;

  // 6-Player Crew Strip & own Heavy Plasma button state
  const bySeat = new Map();
  for (const r of snap.reticles) bySeat.set(r.seat, r);
  const myRet = bySeat.get(state.mySeat);
  state.myCharge = myRet ? myRet.charge : 0;
  plasmaPctLabel.textContent = state.myCharge >= 100 ? 'READY!' : `${state.myCharge}%`;
  btnPlasmaFire.classList.toggle('ready', state.myCharge >= 100);

  hudCrewStrip.innerHTML = '';
  for (const cfg of SEAT_CONFIG) {
    const r = bySeat.get(cfg.seat);
    const isPilot = snap.pilotSeat === cfg.seat;
    const slot = document.createElement('div');
    slot.className = `crew-slot ${cfg.seat === state.mySeat ? 'is-self' : ''} ${isPilot ? 'is-pilot-slot' : ''}`;
    const scoreStr = r ? String(r.score).padStart(5, '0') : '-----';
    const charge = r ? r.charge : 0;
    slot.innerHTML = `
      <div class="crew-head">
        <span style="color:${cfg.color}">${cfg.label}${isPilot ? ' ★' : ''}</span>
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
        ${row.isPilot ? '<span class="mvp-tag" style="background:rgba(251,191,36,0.25);color:#fbbf24">★ PILOT</span>' : ''}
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

// ==================== 2D OVERLAY CANVAS (GYRO COMPASS, HORIZON, RETICLES) ====================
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

  // 1. Wide-Field Gyro Compass Arcs (160° horizontal yaw, 90° vertical pitch)
  drawGyroGuides(w, h);

  // 2. Pilot Artificial Horizon (gives the Pilot unmistakable flight cockpit instrumentation!)
  if (state.pilotSeat === state.mySeat && state.latestSnap) {
    drawPilotHorizon(w, h, state.latestSnap.steerX, state.latestSnap.steerY, state.latestSnap.steerVx);
  }

  // 3. Enemy Lock-On Brackets & Off-Screen Edge Arrows
  const targets = scene.getScreenTargets();
  for (const t of targets) {
    if (t.offscreen) {
      drawOffscreenArrow(w, h, t.angle, t.isBoss);
    } else if (t.type === 'proj') {
      const r = t.isHeavy ? 17 : 12;
      hudCtx.save();
      hudCtx.translate(t.sx, t.sy);
      hudCtx.strokeStyle = t.isHeavy ? '#ff4500' : '#ffb82e';
      hudCtx.lineWidth = 2;
      hudCtx.beginPath();
      hudCtx.moveTo(0, -r); hudCtx.lineTo(r, 0); hudCtx.lineTo(0, r); hudCtx.lineTo(-r, 0);
      hudCtx.closePath();
      hudCtx.stroke();
      hudCtx.font = '700 9px Orbitron, sans-serif';
      hudCtx.fillStyle = '#ffb82e';
      hudCtx.textAlign = 'center';
      hudCtx.fillText('SHOOT', 0, -r - 4);
      hudCtx.restore();
    } else {
      const sz = t.isBoss ? 24 : 15;
      hudCtx.save();
      hudCtx.translate(t.sx, t.sy);
      hudCtx.strokeStyle = t.isBoss ? '#ff5c5c' : 'rgba(52, 235, 137, 0.8)';
      hudCtx.lineWidth = t.isBoss ? 2.2 : 1.5;
      const b = sz * 0.45;
      hudCtx.beginPath();
      hudCtx.moveTo(-sz, -sz + b); hudCtx.lineTo(-sz, -sz); hudCtx.lineTo(-sz + b, -sz);
      hudCtx.moveTo(sz - b, -sz); hudCtx.lineTo(sz, -sz); hudCtx.lineTo(sz, -sz + b);
      hudCtx.moveTo(-sz, sz - b); hudCtx.lineTo(-sz, sz); hudCtx.lineTo(-sz + b, sz);
      hudCtx.moveTo(sz - b, sz); hudCtx.lineTo(sz, sz); hudCtx.lineTo(sz, sz - b);
      hudCtx.stroke();

      if (t.maxHp > 50) {
        const bw = t.isBoss ? 48 : 32;
        const frac = Math.max(0, t.hp / Math.max(1, t.maxHp));
        hudCtx.fillStyle = 'rgba(0,0,0,0.65)';
        hudCtx.fillRect(-bw / 2, sz + 4, bw, 4);
        hudCtx.fillStyle = t.isBoss ? '#ff5c5c' : '#34eb89';
        hudCtx.fillRect(-bw / 2, sz + 4, bw * frac, 4);
      }
      if (t.isBoss) {
        hudCtx.font = '700 9px Orbitron, sans-serif';
        hudCtx.fillStyle = '#ffd166';
        hudCtx.textAlign = 'center';
        hudCtx.fillText(t.kind.endsWith('_core') ? 'CORE' : 'LOCK', 0, -sz - 5);
      }
      hudCtx.restore();
    }
  }

  // 4. All 6 Players' Reticles (highlighting Pilot with ★)
  const reticles = state.latestSnap ? state.latestSnap.reticles : [];
  for (const r of reticles) {
    if (r.seat === state.mySeat) continue;
    const sx = (r.nx * 0.5 + 0.5) * w;
    const sy = (-r.ny * 0.5 + 0.5) * h;
    const cfg = SEAT_CONFIG[(r.seat - 1) % SEAT_CONFIG.length];
    const tag = `${cfg.label}${r.isPilot ? ' ★PILOT' : ''}`;
    drawReticle(sx, sy, cfg.color, tag, false, r.isAi);
  }

  // Own reticle centered in Gyro / Drag view
  const myCfg = SEAT_CONFIG[((state.mySeat || 1) - 1) % SEAT_CONFIG.length];
  const mySx = (state.aimNx * 0.5 + 0.5) * w;
  const mySy = (-state.aimNy * 0.5 + 0.5) * h;
  const amPilot = state.pilotSeat === state.mySeat;
  const heavyReady = state.myCharge >= 100;
  drawReticle(
    mySx,
    mySy,
    myCfg.color,
    `${myCfg.label}${amPilot ? ' ★PILOT' : ''}${heavyReady ? ' [PLASMA]' : ''}`,
    true,
    false,
    heavyReady
  );

  // 5. Floating Score / Evade Popups
  for (let i = state.floatingPopups.length - 1; i >= 0; i--) {
    const p = state.floatingPopups[i];
    p.life -= dt;
    p.sy -= 38 * dt;
    if (p.life <= 0) {
      state.floatingPopups.splice(i, 1);
      continue;
    }
    hudCtx.save();
    hudCtx.globalAlpha = Math.min(1, p.life / p.maxLife);
    hudCtx.font = '800 14px Orbitron, sans-serif';
    hudCtx.fillStyle = p.color;
    hudCtx.textAlign = 'center';
    hudCtx.fillText(p.text, p.sx, p.sy);
    hudCtx.restore();
  }
}

function drawGyroGuides(w, h) {
  const yawDeg = gyro.getYawDeg();
  const pitchDeg = gyro.getPitchDeg();

  // Horizontal 160° Yaw Bar (-80° .. +80°)
  const barW = Math.min(240, w * 0.34);
  const bx = w * 0.5 - barW * 0.5;
  const by = 56;
  hudCtx.save();
  hudCtx.strokeStyle = 'rgba(34, 229, 255, 0.32)';
  hudCtx.lineWidth = 1.5;
  hudCtx.beginPath();
  hudCtx.moveTo(bx, by);
  hudCtx.lineTo(bx + barW, by);
  hudCtx.stroke();

  // Center & ±80° end ticks
  for (const frac of [0, 0.25, 0.5, 0.75, 1]) {
    const tx = bx + barW * frac;
    hudCtx.beginPath();
    hudCtx.moveTo(tx, by - 4);
    hudCtx.lineTo(tx, by + 4);
    hudCtx.stroke();
  }
  const yawPos = bx + barW * (0.5 - yawDeg / (MAX_YAW_DEG * 2));
  hudCtx.fillStyle = '#22e5ff';
  hudCtx.beginPath();
  hudCtx.moveTo(yawPos, by + 2);
  hudCtx.lineTo(yawPos - 5, by + 9);
  hudCtx.lineTo(yawPos + 5, by + 9);
  hudCtx.closePath();
  hudCtx.fill();

  // Vertical 90° Pitch Bar (+45° .. -45°) on right edge
  const barH = Math.min(130, h * 0.32);
  const px = w - 20;
  const py = h * 0.5 - barH * 0.5;
  hudCtx.beginPath();
  hudCtx.moveTo(px, py);
  hudCtx.lineTo(px, py + barH);
  hudCtx.stroke();

  const pitchPos = py + barH * (0.5 - pitchDeg / (MAX_PITCH_DEG * 2));
  hudCtx.fillStyle = '#22e5ff';
  hudCtx.fillRect(px - 6, pitchPos - 2, 10, 4);
  hudCtx.restore();
}

function drawPilotHorizon(w, h, steerX, steerY, steerVx) {
  const cx = w * 0.5 + (steerX / STEER_LIMIT_X) * 44;
  const cy = h * 0.5 - (steerY / STEER_LIMIT_Y) * 28;
  const roll = -(steerVx || 0) * 0.018;

  hudCtx.save();
  hudCtx.translate(cx, cy);
  hudCtx.rotate(roll);
  hudCtx.strokeStyle = 'rgba(251, 191, 36, 0.45)';
  hudCtx.lineWidth = 1.6;
  // Left & right artificial horizon wings
  hudCtx.beginPath();
  hudCtx.moveTo(-78, 0); hudCtx.lineTo(-40, 0); hudCtx.lineTo(-40, 8);
  hudCtx.moveTo(78, 0); hudCtx.lineTo(40, 0); hudCtx.lineTo(40, 8);
  hudCtx.stroke();
  hudCtx.restore();
}

function drawOffscreenArrow(w, h, angle, isBoss) {
  const rx = w * 0.42;
  const ry = h * 0.38;
  const ax = w * 0.5 + Math.cos(angle) * rx;
  const ay = h * 0.5 + Math.sin(angle) * ry;

  hudCtx.save();
  hudCtx.translate(ax, ay);
  hudCtx.rotate(angle);
  hudCtx.fillStyle = isBoss ? '#ff5c5c' : '#ffb82e';
  hudCtx.beginPath();
  hudCtx.moveTo(12, 0);
  hudCtx.lineTo(-6, -7);
  hudCtx.lineTo(-3, 0);
  hudCtx.lineTo(-6, 7);
  hudCtx.closePath();
  hudCtx.fill();
  hudCtx.restore();
}

function drawReticle(x, y, color, label, isSelf, isAi, heavyReady = false) {
  const r = isSelf ? 22 : 13;
  hudCtx.save();
  hudCtx.translate(x, y);
  hudCtx.globalAlpha = isSelf ? 0.96 : isAi ? 0.44 : 0.78;
  hudCtx.strokeStyle = color;
  hudCtx.lineWidth = isSelf ? 2.2 : 1.5;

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

  hudCtx.strokeStyle = color;
  hudCtx.beginPath();
  hudCtx.moveTo(-r - 7, 0); hudCtx.lineTo(-r + 5, 0);
  hudCtx.moveTo(r - 5, 0); hudCtx.lineTo(r + 7, 0);
  hudCtx.moveTo(0, -r - 7); hudCtx.lineTo(0, -r + 5);
  hudCtx.moveTo(0, r - 5); hudCtx.lineTo(0, r + 7);
  hudCtx.stroke();

  hudCtx.fillStyle = '#ffffff';
  hudCtx.beginPath();
  hudCtx.arc(0, 0, isSelf ? 2.4 : 1.6, 0, Math.PI * 2);
  hudCtx.fill();

  hudCtx.font = isSelf ? '700 10px Orbitron, sans-serif' : '600 9px Orbitron, sans-serif';
  hudCtx.fillStyle = color;
  hudCtx.textAlign = 'center';
  hudCtx.fillText(label, 0, r + 14);
  hudCtx.restore();
}

// ==================== WEAPON FIRE & MULTI-TOUCH CONTROLS ====================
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

function bindFireButton(el, pointerSet) {
  el.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    e.stopPropagation();
    el.setPointerCapture(e.pointerId);
    pointerSet.add(e.pointerId);
    el.classList.add('pressed');

    // Pressing BOTH Left + Right triggers together at 100% charge fires Heavy Plasma!
    if (state.leftFirePointers.size > 0 && state.rightFirePointers.size > 0 && state.myCharge >= 100) {
      fireWeapon('heavy');
    } else {
      fireWeapon('laser');
      state.fireCooldown = 0.13;
    }
  });

  const release = (e) => {
    pointerSet.delete(e.pointerId);
    if (pointerSet.size === 0) el.classList.remove('pressed');
  };
  el.addEventListener('pointerup', release);
  el.addEventListener('pointercancel', release);
}

bindFireButton(btnFireLeft, state.leftFirePointers);
bindFireButton(btnFireRight, state.rightFirePointers);

btnPlasmaFire.addEventListener('pointerdown', (e) => {
  e.preventDefault();
  e.stopPropagation();
  if (state.myCharge >= 100) {
    fireWeapon('heavy');
  }
});

// Pilot Virtual Steering Stick (Multi-touch safe!)
function updatePilotStickFromPoint(clientX, clientY) {
  const rect = pilotStickPad.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  const maxR = rect.width * 0.36;
  let dx = clientX - cx;
  let dy = clientY - cy;
  const len = Math.hypot(dx, dy);
  if (len > maxR) {
    dx = (dx / len) * maxR;
    dy = (dy / len) * maxR;
  }
  pilotStickKnob.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px))`;
  state.touchSteer.ix = Number((dx / maxR).toFixed(2));
  state.touchSteer.iy = Number((-dy / maxR).toFixed(2));
}

pilotStickPad.addEventListener('pointerdown', (e) => {
  e.preventDefault();
  e.stopPropagation();
  pilotStickPad.setPointerCapture(e.pointerId);
  state.touchSteer.pointerId = e.pointerId;
  updatePilotStickFromPoint(e.clientX, e.clientY);
});

pilotStickPad.addEventListener('pointermove', (e) => {
  if (state.touchSteer.pointerId !== e.pointerId) return;
  updatePilotStickFromPoint(e.clientX, e.clientY);
});

const resetPilotStick = (e) => {
  if (state.touchSteer.pointerId !== e.pointerId) return;
  state.touchSteer.pointerId = null;
  state.touchSteer.ix = 0;
  state.touchSteer.iy = 0;
  pilotStickKnob.style.transform = 'translate(-50%, -50%)';
};
pilotStickPad.addEventListener('pointerup', resetPilotStick);
pilotStickPad.addEventListener('pointercancel', resetPilotStick);

// Open-screen drag fallback to pan the 160° x 90° cockpit camera when gyro is off
glCanvas.addEventListener('pointerdown', (e) => {
  if (state.screen !== 'playing') return;
  state.dragLook.pointerId = e.pointerId;
  state.dragLook.lastX = e.clientX;
  state.dragLook.lastY = e.clientY;
});

glCanvas.addEventListener('pointermove', (e) => {
  if (state.screen !== 'playing') return;
  if (state.dragLook.pointerId === e.pointerId) {
    const dx = e.clientX - state.dragLook.lastX;
    const dy = e.clientY - state.dragLook.lastY;
    state.dragLook.lastX = e.clientX;
    state.dragLook.lastY = e.clientY;
    gyro.addManualDelta(-dx * 0.0042, -dy * 0.0042);
  }
});

const endDragLook = (e) => {
  if (state.dragLook.pointerId === e.pointerId) {
    state.dragLook.pointerId = null;
  }
};
glCanvas.addEventListener('pointerup', endDragLook);
glCanvas.addEventListener('pointercancel', endDragLook);

// Keyboard support (Desktop testing convenience)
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
window.addEventListener('keyup', (e) => state.keys.delete(e.code));

function pollPilotSteering() {
  if (state.screen !== 'playing' || state.pilotSeat !== state.mySeat) return;
  let ix = state.touchSteer.ix;
  let iy = state.touchSteer.iy;
  if (state.keys.has('KeyA') || state.keys.has('ArrowLeft')) ix = -1;
  if (state.keys.has('KeyD') || state.keys.has('ArrowRight')) ix = 1;
  if (state.keys.has('KeyW') || state.keys.has('ArrowUp')) iy = 1;
  if (state.keys.has('KeyS') || state.keys.has('ArrowDown')) iy = -1;

  if (Math.abs(ix - state.lastSteerSent.ix) > 0.04 || Math.abs(iy - state.lastSteerSent.iy) > 0.04) {
    state.lastSteerSent = { ix, iy };
    net.send({ type: 'steer', ix, iy });
  }
}

// ==================== LOBBY & HUD BUTTON BINDINGS ====================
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

btnLobbyGyro.addEventListener('click', () => {
  state.autoEnableGyro = !state.autoEnableGyro;
  syncAudioAndGyroButtons();
});

async function toggleHudGyro() {
  audio.unlock();
  if (gyro.enabled) {
    gyro.disable();
    showBanner('GYRO OFF', '画面ドラッグで横160°×上下90°を操作できます', 'info', 2000);
  } else {
    const res = await gyro.enable();
    if (res.ok) {
      showBanner('GYRO ON', 'スマホを傾けて照準（横160° × 上下90°）', 'success', 2200);
    } else {
      showBanner('GYRO UNAVAILABLE', res.reason, 'warning', 2800);
    }
  }
  syncAudioAndGyroButtons();
}

btnHudGyro.addEventListener('click', toggleHudGyro);
btnHudRecenter.addEventListener('click', () => {
  gyro.recenter();
  addPopup('RECENTERED', window.innerWidth * 0.5, window.innerHeight * 0.45, '#22e5ff');
});

function toggleBgm() {
  audio.unlock();
  audio.setBgmEnabled(!audio.bgmEnabled);
  syncAudioAndGyroButtons();
}

function toggleVoice() {
  audio.unlock();
  audio.setVoiceEnabled(!audio.voiceEnabled);
  syncAudioAndGyroButtons();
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

btnStartMission.addEventListener('click', async () => {
  audio.unlock();
  // Request iOS / Android gyro permission right inside the user gesture!
  if (state.autoEnableGyro && !gyro.enabled) {
    await gyro.enable();
    syncAudioAndGyroButtons();
  }
  net.send({ type: 'start_game' });
});

btnBackLobby.addEventListener('click', () => {
  net.send({ type: 'return_lobby' });
});

syncAudioAndGyroButtons();

// ==================== MAIN 60FPS LOOP ====================
let lastFrame = performance.now();

function animate(now) {
  requestAnimationFrame(animate);
  const dt = Math.min(0.05, Math.max(0.001, (now - lastFrame) / 1000));
  lastFrame = now;

  gyro.update(dt);
  scene.setLookAngles(gyro.yaw, gyro.pitch);

  if (state.screen === 'playing') {
    pollPilotSteering();

    if (now - state.lastAimSent > 50) {
      state.lastAimSent = now;
      // Broadcast approximate forward aim offset so teammates see where you're looking across 160°x90°
      const broadNx = Math.max(-0.95, Math.min(0.95, -gyro.getYawDeg() / MAX_YAW_DEG));
      const broadNy = Math.max(-0.95, Math.min(0.95, gyro.getPitchDeg() / MAX_PITCH_DEG));
      net.send({ type: 'aim', nx: broadNx, ny: broadNy });
    }

    const firing = state.leftFirePointers.size > 0 || state.rightFirePointers.size > 0;
    if (firing) {
      state.fireCooldown -= dt;
      if (state.fireCooldown <= 0) {
        state.fireCooldown = 0.13;
        fireWeapon('laser');
      }
    }
  }

  scene.render(dt);
  drawHudCanvas(dt);
}

requestAnimationFrame(animate);
