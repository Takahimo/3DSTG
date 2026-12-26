// STAR DRAGOON 6 — 単体モード（宇宙戦スライス）エントリ
// サーバー/マルチプレイは今回は分離し、クライアント単体で遊べる形を本線にする。
import './style.css';
import { AudioEngine } from './audio/audioEngine.js';
import { GyroController, MAX_PITCH_DEG, MAX_YAW_DEG } from './game/gyroController.js';
import { SpaceSlice, CUTS, TOTAL_TIME } from './game/spaceSlice.js';
import { SEAT_CONFIG } from '../shared/constants.js';

const $ = (id) => document.getElementById(id);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const params = new URLSearchParams(location.search);

const audio = new AudioEngine((cue) => showComms(cue));
const gyro = new GyroController();
let gyroWanted = true;
let bgmOn = true;
let voiceOn = true;

let bannerTimer = null;
// 画面中央の情報表示は出さない。カット名等のバナーは無視し、
// ジャイロ警告のような操作上の通知だけ左端に小さく出す。
function showBanner(title, subtitle) {
  if (title !== 'GYRO OFF') return;
  $('event-banner-title').textContent = title;
  $('event-banner-sub').textContent = subtitle || '';
  $('event-banner').classList.remove('hidden');
  clearTimeout(bannerTimer);
  bannerTimer = setTimeout(() => $('event-banner').classList.add('hidden'), 3400);
}
let commsTimer = null;
function showComms(cue) {
  if (!cue) return;
  $('comms-speaker').textContent = cue.speaker;
  $('comms-en').textContent = cue.en;
  $('comms-jp').textContent = cue.jp;
  $('comms-bar').classList.remove('hidden');
  clearTimeout(commsTimer);
  commsTimer = setTimeout(() => $('comms-bar').classList.add('hidden'), 4600);
}

// スコアポップアップ
const popups = [];
// スコアポップアップは中央に出さない（スコアは右上のHUDで確認できる）
function addPopup() {}

const game = new SpaceSlice($('gl-canvas'), {
  onBanner: showBanner,
  onCue: (id) => audio.speakCue(id),
  onBgm: (mode) => audio.setBgmMode(mode),
  onPopup: addPopup,
  onDamage: () => {
    const f = $('damage-flash');
    f.style.opacity = '1';
    setTimeout(() => { f.style.opacity = '0'; }, 90);
  },
  sfx: (name, arg) => {
    if (name === 'laser') audio.playLaser(1, false);
    else if (name === 'plasma') audio.playLaser(1, true);
    else if (name === 'hit') audio.playHit(false);
    else if (name === 'explosion') audio.playExplosion(arg || 1);
    else if (name === 'damage') audio.playDamage();
    else if (name === 'catapultCharge') audio.playCatapultCharge();
    else if (name === 'catapultLaunch') audio.playCatapultLaunch();
    else if (name === 'warp') audio.playWarp();
  },
  onWind: (rush, inside) => audio.setWind(rush, inside),
  onHud: updateHud,
  onFinish: showResult,
});
window.__sd6 = { game, CUTS, TOTAL_TIME };

// ---------- ブラウザ拡大（ピンチ/ダブルタップズーム）防止 ----------
// iOS Safariは user-scalable=no を無視するため、ジェスチャイベントと
// マルチタッチ移動を止める。両手で発射ボタンを押す操作がピンチと
// 誤認されて画面が拡大し、戻せなくなるのを防ぐ。
for (const type of ['gesturestart', 'gesturechange', 'gestureend']) {
  document.addEventListener(type, (e) => e.preventDefault(), { passive: false });
}
document.addEventListener('touchmove', (e) => {
  if (e.touches.length > 1) e.preventDefault();
}, { passive: false });
document.addEventListener('dblclick', (e) => e.preventDefault(), { passive: false });
// ダブルタップズーム防止（ゲーム画面上のみ。ロビーのボタン連打は妨げない）
let lastTapEnd = 0;
document.addEventListener('touchend', (e) => {
  if (game.mode !== 'playing') return;
  const now = performance.now();
  if (now - lastTapEnd < 320) e.preventDefault();
  lastTapEnd = now;
}, { passive: false });



// ---------- HUD ----------
const crewStrip = $('hud-crew-strip');
crewStrip.innerHTML = SEAT_CONFIG.map((s, i) => `
  <div class="crew-chip ${i === 0 ? 'is-pilot-chip' : ''}" style="--seat:${s.color}">
    <span class="crew-label">${i === 0 ? '★' : ''}${s.label}</span>
    <span class="crew-score" id="crew-score-${i}">0</span>
  </div>`).join('');

function fmtTime(sec) {
  const m = Math.floor(sec / 60), s = Math.floor(sec % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}
let lastHud = null;
function updateHud(st) {
  lastHud = st;
  $('hud-phase-en').textContent = st.cut.en;
  $('hud-phase-jp').textContent = st.cut.jp;
  $('hud-timer').textContent = fmtTime(st.timeLeft);
  $('hud-team-score').textContent = String(st.score).padStart(6, '0');
  $('hud-hull-pct').textContent = `${st.hull}%`;
  const fill = $('hud-hull-fill');
  fill.style.width = `${st.hull}%`;
  fill.style.background = st.hull > 50 ? '' : st.hull > 25 ? '#EEC448' : '#FF705D';
  $('plasma-pct-label').textContent = `${Math.round(st.plasma * 100)}%`;
  $('btn-plasma-fire').classList.toggle('charged', st.plasma > 0.25);
  st.crewScores.forEach((v, i) => {
    const el = $(`crew-score-${i}`);
    if (el) el.textContent = v.toLocaleString();
  });
  const bossHud = $('boss-hud');
  if (st.boss) {
    bossHud.classList.remove('hidden');
    $('boss-name').textContent = st.boss.name;
    $('boss-parts').textContent = st.boss.parts;
    $('boss-bar-fill').style.width = `${Math.max(0, st.boss.frac * 100)}%`;
  } else bossHud.classList.add('hidden');
  $('gyro-angle-readout').textContent =
    `${Math.round(st.aimYaw * 180 / Math.PI)}° / ${Math.round(st.aimPitch * 180 / Math.PI)}°`;
  const dot = $('helm-dot');
  if (dot) {
    dot.style.left = `${50 + st.steerX * 42}%`;
    dot.style.top = `${50 - st.steerY * 42}%`;
  }
}

// HUDキャンバス（照準・AI照準・ポップアップ）
const hudCanvas = $('hud-canvas');
const hudCtx = hudCanvas.getContext('2d');
function resizeHud() {
  hudCanvas.width = innerWidth * devicePixelRatio;
  hudCanvas.height = innerHeight * devicePixelRatio;
  hudCanvas.style.width = `${innerWidth}px`;
  hudCanvas.style.height = `${innerHeight}px`;
}
const aiReticles = SEAT_CONFIG.slice(1).map((s, i) => ({
  color: s.color, phase: i * 1.37, x: 0, y: 0,
}));
// 画面端スピードライン（中央は空ける。疾走度rushに連動）
const speedStreaks = Array.from({ length: 96 }, (_, i) => ({
  angle: (i / 96) * Math.PI * 2 + Math.sin(i * 12.9898) * 0.09,
  seed: (Math.sin(i * 78.233) * 43758.5453) % 1,
  width: 1 + (i % 3) * 0.7,
}));
function drawSpeedLines(w, h, rush, t) {
  if (rush < 0.07) return;
  const cx = w / 2, cy = h / 2;
  const maxR = Math.hypot(cx, cy);
  hudCtx.lineCap = 'round';
  for (const st of speedStreaks) {
    const off = ((st.seed + t * (0.14 + rush * 0.85)) % 1 + 1) % 1;
    const r0 = (0.36 + off * 0.62) * maxR; // 中央36%は空ける
    const len = (0.035 + rush * 0.13) * maxR * (0.4 + off);
    const alpha = rush * Math.sin(off * Math.PI) * 0.36;
    if (alpha < 0.02) continue;
    const dx = Math.cos(st.angle), dy = Math.sin(st.angle) * (h / w) * 1.35;
    const dl = Math.hypot(dx, dy) || 1;
    hudCtx.strokeStyle = `rgba(165,224,255,${alpha.toFixed(3)})`;
    hudCtx.lineWidth = st.width * devicePixelRatio;
    hudCtx.beginPath();
    hudCtx.moveTo(cx + dx / dl * r0, cy + dy / dl * r0);
    hudCtx.lineTo(cx + dx / dl * (r0 + len), cy + dy / dl * (r0 + len));
    hudCtx.stroke();
  }
}
function drawHud() {
  requestAnimationFrame(drawHud);
  const w = hudCanvas.width, h = hudCanvas.height;
  hudCtx.clearRect(0, 0, w, h);
  if (game.mode !== 'playing' || !lastHud) return;
  const dpr = devicePixelRatio;
  drawSpeedLines(w, h, lastHud.rush || 0, performance.now() / 1000);
  const fovY = game.camera.fov * Math.PI / 180;
  const fovX = 2 * Math.atan(Math.tan(fovY / 2) * game.camera.aspect);
  const cx = w / 2 + Math.tan(lastHud.aimYaw) / Math.tan(fovX / 2) * (w / 2);
  const cy = h / 2 - Math.tan(lastHud.aimPitch) / Math.tan(fovY / 2) * (h / 2);
  drawReticle(cx, cy, 26 * dpr, '#85D5E9', '');
  const t = performance.now() / 1000;
  aiReticles.forEach((r, i) => {
    const tx = cx + Math.sin(t * 0.9 + r.phase) * w * 0.16;
    const ty = cy + Math.cos(t * 0.7 + r.phase * 1.3) * h * 0.13;
    r.x += (tx - r.x) * 0.06; r.y += (ty - r.y) * 0.06;
    if (r.x) drawReticle(r.x, r.y, 12 * dpr, r.color, '', true);
  });
  const now = performance.now();
  for (let i = popups.length - 1; i >= 0; i--) {
    const p = popups[i];
    const age = (now - p.born) / 1000;
    if (age > 1.15) { popups.splice(i, 1); continue; }
    hudCtx.globalAlpha = 1 - age / 1.15;
    hudCtx.fillStyle = p.color;
    hudCtx.font = `700 ${17 * dpr}px Orbitron, sans-serif`;
    hudCtx.textAlign = 'center';
    hudCtx.fillText(p.text, p.x * dpr, (p.y - age * 44) * dpr);
  }
  hudCtx.globalAlpha = 1;
}
function drawReticle(x, y, r, color, label, small = false) {
  hudCtx.strokeStyle = color;
  hudCtx.lineWidth = (small ? 1.4 : 2.2) * devicePixelRatio;
  hudCtx.beginPath();
  hudCtx.arc(x, y, r, 0, Math.PI * 2);
  hudCtx.stroke();
  const g = r * 0.45, l = r * 1.35;
  hudCtx.beginPath();
  hudCtx.moveTo(x - l, y); hudCtx.lineTo(x - g, y);
  hudCtx.moveTo(x + g, y); hudCtx.lineTo(x + l, y);
  hudCtx.moveTo(x, y - l); hudCtx.lineTo(x, y - g);
  hudCtx.moveTo(x, y + g); hudCtx.lineTo(x, y + l);
  hudCtx.stroke();
  hudCtx.fillStyle = color;
  hudCtx.font = `700 ${10 * devicePixelRatio}px Orbitron, sans-serif`;
  hudCtx.textAlign = 'center';
  hudCtx.fillText(label, x, y + r + 13 * devicePixelRatio);
}
requestAnimationFrame(drawHud);

// ---------- 画面遷移 ----------
function showScreen(name) {
  $('lobby-screen').classList.toggle('hidden', name !== 'lobby');
  $('game-hud').classList.toggle('hidden', name !== 'game');
  $('result-screen').classList.toggle('hidden', name !== 'result');
  $('cockpit-frame').classList.toggle('hidden', name !== 'game');
}
async function launch(fromCut = 0, offsetSec = 0) {
  audio.unlock();
  audio.setBgmEnabled(bgmOn);
  audio.setVoiceEnabled(voiceOn);
  if (gyroWanted && gyro.supported) {
    const res = await gyro.enable();
    if (!res.ok) showBanner('GYRO OFF', res.reason);
  }
  showScreen('game');
  game.start(fromCut, offsetSec);
}
function showResult(stats) {
  audio.setBgmMode(stats.cleared ? 'victory' : 'lobby');
  $('result-title').textContent = stats.cleared ? 'MISSION ACCOMPLISHED' : 'MISSION FAILED';
  $('result-subtitle').textContent = stats.cleared
    ? `敵ドレッドノートを撃破！ 船体ボーナス +${stats.hullBonus.toLocaleString()}`
    : '機体が限界に達しました。緊急離脱します。';
  $('res-team-score').textContent = stats.score.toLocaleString();
  $('res-hull').textContent = `${stats.hull}%`;
  $('res-time').textContent = fmtTime(stats.time);
  const callsign = ($('input-callsign').value || 'DRAGOON-1').toUpperCase();
  const rows = SEAT_CONFIG.map((s, i) => ({
    label: s.label, name: i === 0 ? callsign : `${s.callsign} (AI)`,
    score: stats.crewScores[i], color: s.color, pilot: i === 0,
  })).sort((a, b) => b.score - a.score);
  $('ranking-body').innerHTML = rows.map((r, i) => `
    <tr>
      <td>${i + 1}</td>
      <td style="color:${r.color}">${r.pilot ? '★ ' : ''}${r.label} ${r.name}</td>
      <td>${r.score.toLocaleString()}</td>
      <td>${r.pilot ? stats.kills : '-'}</td>
      <td>${r.pilot ? stats.accuracy + '%' : '-'}</td>
      <td>-</td><td>-</td>
    </tr>`).join('');
  setTimeout(() => showScreen('result'), 900);
}
$('btn-start-mission').addEventListener('click', () => launch());
$('btn-retry').addEventListener('click', () => launch());
$('btn-back-lobby').addEventListener('click', () => {
  game.mode = 'attract';
  audio.setWind(0);
  audio.setBgmMode('lobby');
  showScreen('lobby');
});

// ---------- トグル ----------
function syncToggles() {
  $('btn-lobby-gyro').textContent = `ジャイロ: ${gyroWanted ? '発進時ON' : 'OFF'}`;
  $('btn-lobby-bgm').textContent = `BGM: ${bgmOn ? 'ON' : 'OFF'}`;
  $('btn-lobby-voice').textContent = `英語音声: ${voiceOn ? 'ON' : 'OFF'}`;
  $('btn-hud-gyro').classList.toggle('off', !gyro.enabled);
  $('btn-hud-bgm').classList.toggle('off', !bgmOn);
  $('btn-hud-voice').classList.toggle('off', !voiceOn);
}
$('btn-lobby-gyro').addEventListener('click', () => { gyroWanted = !gyroWanted; syncToggles(); });
$('btn-lobby-bgm').addEventListener('click', () => { bgmOn = !bgmOn; audio.unlock(); audio.setBgmEnabled(bgmOn); syncToggles(); });
$('btn-lobby-voice').addEventListener('click', () => { voiceOn = !voiceOn; audio.setVoiceEnabled(voiceOn); syncToggles(); });
$('btn-hud-gyro').addEventListener('click', async () => {
  if (gyro.enabled) gyro.disable();
  else { const r = await gyro.enable(); if (!r.ok) showBanner('GYRO OFF', r.reason); }
  syncToggles();
});
$('btn-hud-recenter').addEventListener('click', () => gyro.recenter());
$('btn-hud-bgm').addEventListener('click', () => { bgmOn = !bgmOn; audio.setBgmEnabled(bgmOn); syncToggles(); });
$('btn-hud-voice').addEventListener('click', () => { voiceOn = !voiceOn; audio.setVoiceEnabled(voiceOn); syncToggles(); });
syncToggles();

// ---------- 入力 ----------
const keys = new Set();
const touchFiring = new Set();
let mouseFiring = false;
let plasmaTouch = false;
addEventListener('keydown', (e) => {
  keys.add(e.code);
  if (e.code === 'Space') { game.input.firing = true; e.preventDefault(); }
  if (e.code === 'KeyF') game.input.plasmaHeld = true;
  if (e.code === 'KeyC') gyro.recenter();
});
addEventListener('keyup', (e) => {
  keys.delete(e.code);
  if (e.code === 'Space') game.input.firing = mouseFiring || touchFiring.size > 0;
  if (e.code === 'KeyF') game.input.plasmaHeld = plasmaTouch;
});

// マウス照準（PC）
let mouseAim = null;
addEventListener('mousemove', (e) => {
  if (game.mode !== 'playing' || gyro.enabled) return;
  const nx = (e.clientX / innerWidth - 0.5) * 2;
  const ny = (e.clientY / innerHeight - 0.5) * 2;
  mouseAim = {
    yaw: nx * (MAX_YAW_DEG * 0.62) * Math.PI / 180,
    pitch: -ny * (MAX_PITCH_DEG * 0.72) * Math.PI / 180,
  };
});
$('gl-canvas').addEventListener('mousedown', (e) => {
  if (game.mode !== 'playing') return;
  if (e.button === 2) game.input.plasmaHeld = true;
  else { mouseFiring = true; game.input.firing = true; }
});
addEventListener('mouseup', (e) => {
  if (e.button === 2) game.input.plasmaHeld = plasmaTouch;
  else { mouseFiring = false; if (!keys.has('Space') && touchFiring.size === 0) game.input.firing = false; }
});
addEventListener('contextmenu', (e) => e.preventDefault());

// タッチドラッグ照準
const clampAim = (v, deg) => clamp(v * 180 / Math.PI, -deg, deg) * Math.PI / 180;
let dragId = null, dragLast = null;
$('gl-canvas').addEventListener('pointerdown', (e) => {
  if (game.mode !== 'playing' || e.pointerType === 'mouse') return;
  dragId = e.pointerId; dragLast = { x: e.clientX, y: e.clientY };
});
addEventListener('pointermove', (e) => {
  if (e.pointerId !== dragId || gyro.enabled) return;
  const dx = e.clientX - dragLast.x, dy = e.clientY - dragLast.y;
  dragLast = { x: e.clientX, y: e.clientY };
  game.input.aimYaw = clampAim(game.input.aimYaw + dx * 0.0032, MAX_YAW_DEG);
  game.input.aimPitch = clampAim(game.input.aimPitch - dy * 0.0032, MAX_PITCH_DEG);
});
addEventListener('pointerup', (e) => { if (e.pointerId === dragId) dragId = null; });

// 発射ボタン（左下・右下）/ PLASMA
function bindHold(el, on, off) {
  const start = (e) => { e.preventDefault(); el.classList.add('active'); on(); };
  const end = (e) => { e.preventDefault(); el.classList.remove('active'); off(); };
  el.addEventListener('pointerdown', start);
  el.addEventListener('pointerup', end);
  el.addEventListener('pointercancel', end);
  el.addEventListener('pointerleave', end);
}
for (const id of ['btn-fire-left', 'btn-fire-right']) {
  bindHold($(id),
    () => { touchFiring.add(id); game.input.firing = true; },
    () => {
      touchFiring.delete(id);
      if (touchFiring.size === 0 && !mouseFiring && !keys.has('Space')) game.input.firing = false;
    });
}
bindHold($('btn-plasma-fire'),
  () => { plasmaTouch = true; game.input.plasmaHeld = true; },
  () => { plasmaTouch = false; if (!keys.has('KeyF')) game.input.plasmaHeld = false; });

// 操縦パッド
const stickPad = $('pilot-stick-pad');
const stickKnob = $('pilot-stick-knob');
let stickId = null;
let stickInput = { x: 0, y: 0 };
function stickUpdate(e) {
  const r = stickPad.getBoundingClientRect();
  const dx = clamp((e.clientX - (r.left + r.width / 2)) / (r.width / 2), -1, 1);
  const dy = clamp((e.clientY - (r.top + r.height / 2)) / (r.height / 2), -1, 1);
  stickInput = { x: dx, y: -dy };
  stickKnob.style.left = `${50 + dx * 36}%`;
  stickKnob.style.top = `${50 + dy * 36}%`;
}
stickPad.addEventListener('pointerdown', (e) => { stickId = e.pointerId; stickUpdate(e); e.preventDefault(); });
addEventListener('pointermove', (e) => { if (e.pointerId === stickId) stickUpdate(e); });
addEventListener('pointerup', (e) => {
  if (e.pointerId !== stickId) return;
  stickId = null; stickInput = { x: 0, y: 0 };
  stickKnob.style.left = '50%'; stickKnob.style.top = '50%';
});

// 入力統合ループ
let lastInputT = performance.now();
function inputLoop(now) {
  requestAnimationFrame(inputLoop);
  const dt = Math.min(0.05, (now - lastInputT) / 1000);
  lastInputT = now;
  if (gyro.enabled) {
    gyro.update(dt);
    game.input.aimYaw = -gyro.yaw;
    game.input.aimPitch = gyro.pitch;
  } else if (mouseAim && game.mode === 'playing' && !game.autoplay) {
    game.input.aimYaw += (mouseAim.yaw - game.input.aimYaw) * Math.min(1, dt * 14);
    game.input.aimPitch += (mouseAim.pitch - game.input.aimPitch) * Math.min(1, dt * 14);
  }
  let sx = stickInput.x, sy = stickInput.y;
  if (keys.has('KeyA') || keys.has('ArrowLeft')) sx -= 1;
  if (keys.has('KeyD') || keys.has('ArrowRight')) sx += 1;
  if (keys.has('KeyW') || keys.has('ArrowUp')) sy += 1;
  if (keys.has('KeyS') || keys.has('ArrowDown')) sy -= 1;
  if (!game.autoplay) {
    game.input.steerX = clamp(sx, -1, 1);
    game.input.steerY = clamp(sy, -1, 1);
  }
  $('rotate-hint').classList.toggle('hidden', !(innerHeight > innerWidth && game.mode === 'playing'));
}
requestAnimationFrame(inputLoop);

// ---------- リサイズ / デバッグ用URLパラメータ ----------
function onResize() { game.resize(); resizeHud(); }
addEventListener('resize', onResize);
onResize();
showScreen('lobby');
audio.setBgmMode('lobby');

if (params.has('cut') || params.has('auto')) {
  const cut = clamp(parseInt(params.get('cut') || '1', 10) - 1, 0, CUTS.length - 1);
  const offset = parseFloat(params.get('t') || '0');
  game.autoplay = params.has('auto');
  game.speedMul = parseFloat(params.get('speed') || '1');
  gyroWanted = false;
  launch(cut, offset);
}
