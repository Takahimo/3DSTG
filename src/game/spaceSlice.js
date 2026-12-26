// STAR DRAGOON 6 — 宇宙戦スライス（約3分・12カット）
// Three.js本線・単体モード。レールはウェイポイント列（CatmullRom）、
// バンク/ピッチは経路曲率から自動生成。
// 味方母艦カタパルトから発進し、青色系の味方艦隊に見送られ、進むにつれ
// 敵密度が増す宙域を抜けて中型敵母艦の艦隊を表面スレスレに通り抜ける。
// 巨大母船（自機比約549倍。象とアリの対比）は最初見せず、カット4終盤に
// ワープアウトして絶望感を出す。侵入は巨大な壁の小さな通気口（直径約90）
// の格子を撃ち壊し、排気ダクト→格納庫→内部ハッチ破壊→船内工場→
// エネルギーコア破壊→脱出する。速度感はレール速度連動FOV・画面端
// スピードライン・塵ストリーク・風切り音・微振動で出す。
import * as THREE from 'three';
import {
  createPlayerShip, createAllyFighter, createEnemyFighter, createDefenseDrone,
  createZako, ZAKO_TYPES, ZAKO_COLORS,
  createEnemyCruiser, createEnemyMediumCarrier, createEnemyDreadnought, createAllyBattleship,
} from './enemyModels.js';
import { mat, glow, part, box, cyl, cone, turret, mergeStatic, rng, countTriangles } from './modelBuilder.js';

export const CUTS = [
  { id: 1, dur: 14, en: 'CUT 01 // LAUNCH', jp: '味方母艦カタパルトから発進', bgm: 'launch', cue: 'slice_launch' },
  { id: 2, dur: 16, en: 'CUT 02 // ALLIED FLEET', jp: '味方艦隊に見送られて — 敵影の濃い宙域へ', bgm: 'space', cue: 'slice_fleet' },
  { id: 3, dur: 14, en: 'CUT 03 // BANDITS INBOUND', jp: '敵編隊 第1波', bgm: 'space', cue: 'slice_bandits' },
  { id: 4, dur: 22, en: 'CUT 04 // CARRIER FLEET BREAKTHROUGH', jp: '中型敵母艦の艦隊を通り抜けろ', bgm: 'space', cue: 'slice_carrier_fleet' },
  { id: 5, dur: 20, en: 'CUT 05 // MOTHERSHIP', jp: '敵母船 — 通気口シールド発生器を破壊せよ', bgm: 'boss_ship', cue: 'slice_shield' },
  { id: 6, dur: 10, en: 'CUT 06 // VENT DUCT BREACH', jp: '通気口の格子を壊してダクトへ突入', bgm: 'boss_ship', cue: 'slice_bay' },
  { id: 7, dur: 16, en: 'CUT 07 // HANGAR DECK', jp: '格納庫デッキ — 駐機中の敵機を叩け', bgm: 'reentry', cue: 'slice_hangar_deck' },
  { id: 8, dur: 12, en: 'CUT 08 // INNER HATCH', jp: '内部ハッチを撃って破壊せよ', bgm: 'reentry', cue: 'slice_inner_hatch' },
  { id: 9, dur: 20, en: 'CUT 09 // FACTORY DECK', jp: '船内工場 — 生産ラインを破壊せよ', bgm: 'reentry', cue: 'slice_factory' },
  { id: 10, dur: 18, en: 'CUT 10 // REACTOR CORE', jp: 'エネルギーコア・弱点', bgm: 'boss_final', cue: 'slice_core' },
  { id: 11, dur: 10, en: 'CUT 11 // ESCAPE', jp: '爆発から脱出', bgm: 'boss_final', cue: 'slice_escape' },
  { id: 12, dur: 8, en: 'CUT 12 // TARGET DESTROYED', jp: '母船大爆発・帰還', bgm: 'victory', cue: 'slice_victory' },
];
export const TOTAL_TIME = CUTS.reduce((a, c) => a + c.dur, 0); // 180s

const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const smoothstep = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
// カット境界で値が跳ねないよう、前後数秒かけて滑らかに入って滑らかに抜ける包絡
const cutEnvelope = (localSec, dur, fade = 2.4) =>
  smoothstep(0, fade, localSec) * (1 - smoothstep(dur - fade, dur, localSec));

// ウェイポイント列（カット境界のインデックス付き）
const WAYPOINTS = [
  // cut1 味方母艦から発進（ドック内→星空。出口の先に味方母艦群が見える）
  [0, 0, 300], [0, 0, 120], [0, 3, -80],
  // cut2 味方艦隊に見送られて敵宙域へ（味方母艦の表面スレスレを抜ける）
  [-70, 18, -320], [-185, 42, -600], [-95, 20, -780], [45, 4, -905],
  // cut3 敵編隊
  [25, 2, -1030], [-30, 8, -1160],
  // cut4 中型敵母艦の艦隊を通り抜ける（各母艦の側面カタパルトをスレスレに通過）
  [-104, 22, -1348], [107, -64, -1472], [-111, -54, -1592], [126, 40, -1698], [150, 105, -1835],
  // cut5 巨大母船の正面を大きくスイープ（中心 0,0,-2171 / 直径約2032。
  // リング面から約450〜650手前を横切り、象のような巨体が視界を覆う）
  [1050, 460, -1380], [460, 1080, -1320], [-980, 580, -1380], [-700, -860, -1340], [600, -920, -1300],
  // cut6 通気口へ突入（格子前面 z≒-1924。小さな穴へ吸い込まれる）
  [90, -60, -1780], [0, 0, -1900], [0, 0, -2040],
  // cut7 格納庫デッキ
  [6, 3, -2210], [-7, -2, -2370], [0, 0, -2480],
  // cut8 内部ハッチ（扉 z=-2560）
  [4, 2, -2520], [0, 0, -2620],
  // cut9 船内工場
  [8, 4, -2780], [-8, -4, -2930], [0, 0, -3040],
  // cut10 リアクター室（中心 0,0,-3180）を弧で回る
  [58, 26, -3120], [66, -12, -3220], [8, -26, -3290],
  // cut11 脱出トンネル
  [-14, 10, -3460], [16, -12, -3620], [0, 0, -3780],
  // cut12 帰還（右へ旋回）
  [130, 55, -3960], [300, 95, -4140],
];
// 各カット開始時点のウェイポイント index
const CUT_WP_START = [0, 2, 6, 8, 13, 18, 21, 24, 26, 29, 32, 35];

const DREAD_POS = V3(0, 0, -2171); // 通気口格子前面 z≒-1924 に合わせた中心位置
// 巨大母船ワープアウト時刻（カット4終盤〜カット5序盤。カット4は44〜66秒）
const WARP_T0 = 57.5, WARP_T1 = 64.5;
// 中型敵母艦の艦隊（カット4でこの間を通り抜ける）
const MEDIUM_CARRIERS = [
  { pos: V3(-186, 46, -1348), rotY: 0.28, scale: 1.28 },
  { pos: V3(190, -40, -1472), rotY: -0.32, scale: 1.42 },
  { pos: V3(-194, -30, -1592), rotY: 0.16, scale: 1.32 },
  { pos: V3(208, 66, -1698), rotY: -0.48, scale: 1.16 },
  { pos: V3(-545, 235, -1760), rotY: 0.55, scale: 1.02 },
];
const CORE_POS = V3(0, 0, -3180);
const BAY_POS = V3(0, 0, -1924);      // 通気口の格子前面（直径約90。母船×6スケール時）
const VENT_R = 43;                    // 通気口半径（旧ポート半径144から大幅縮小）
const INNER_DOOR_Z = -2560;           // 内部ハッチ（破壊可能な扉）
export const DREAD_SCALE = 6.0;       // 母船直径 339×6≒2032（自機全長3.7の約549倍。象とアリ）

export class SpaceSlice {
  constructor(canvas, hooks = {}) {
    this.canvas = canvas;
    this.hooks = hooks;
    this.mode = 'attract'; // attract | playing | done
    this.time = 0;
    this.cutIndex = -1;
    this.score = 0; this.hull = 100; this.plasma = 0;
    this.kills = 0; this.shots = 0; this.hits = 0;
    this.crewScores = [0, 0, 0, 0, 0, 0];
    this.input = { aimYaw: 0, aimPitch: 0, firing: false, plasmaHeld: false, steerX: 0, steerY: 0 };
    this.autoplay = false;
    this.speedMul = 1;
    this.shake = 0;
    this.fireTimer = 0; this.gunSide = 1;
    this.plasmaCharging = false;
    this.targets = [];
    this.bullets = [];
    this.spawnQueue = [];
    this.rand = rng(20261224);

    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x04060c);
    this.scene.fog = new THREE.Fog(0x04060c, 1700, 10500); // 巨大母船が遠くから見える距離まで
    // コックピット視点（自機モデルは表示しない一人称）。FOVは縦64°基準
    this.camera = new THREE.PerspectiveCamera(64, 16 / 9, 0.1, 22000);
    this.rig = new THREE.Group();          // レール上の自機位置・姿勢
    this.rig.add(this.camera);
    this.scene.add(this.rig);

    this._buildLights();
    this._buildRail();
    this._faders = [];
    this._enemyDensity = 0;
    this._carrierReveal = 0;
    this._warpFactor = 0;
    this._speedSmooth = 0;
    this._rush = 0;
    this._catapultClock = 0;
    this._buildEnvironment();
    this._buildShips();
    this._buildSwarm();
    this._buildInterior();
    this._buildEffects();
    this._buildPlayerAndWingmen();
    this._buildSpeedFx();
    this._buildWarpFx();
    this._registerFaders();

    this._last = performance.now();
    this._raf = requestAnimationFrame((t) => this._loop(t));
    this.resize();
  }

  // ---------------------------------------------------------- 構築
  _buildLights() {
    this.scene.add(new THREE.HemisphereLight(0xbdd3ff, 0x1a2030, 0.85));
    const sun = new THREE.DirectionalLight(0xffffff, 2.4);
    sun.position.set(600, 900, 400);
    this.scene.add(sun);
    const fill = new THREE.DirectionalLight(0x88aaff, 0.5);
    fill.position.set(-700, -300, -500);
    this.scene.add(fill);
    this.interiorLight = new THREE.PointLight(0xffa050, 0, 420, 1.2);
    this.scene.add(this.interiorLight);
    this.coreLight = new THREE.PointLight(0xff5a1a, 0, 520, 1.1);
    this.coreLight.position.copy(CORE_POS);
    this.scene.add(this.coreLight);
  }

  _buildRail() {
    const pts = WAYPOINTS.map(p => V3(...p));
    this.curve = new THREE.CatmullRomCurve3(pts, false, 'centripetal', 0.5);
    this.curve.arcLengthDivisions = 1200;
    const total = this.curve.getLength();
    // カット境界の弧長比率（サンプリングで最近傍を探す）
    const samples = this.curve.getSpacedPoints(2400);
    this.cutU = CUT_WP_START.map(wi => {
      const wp = pts[wi];
      let best = 0, bd = 1e18;
      samples.forEach((s, i) => { const d = s.distanceToSquared(wp); if (d < bd) { bd = d; best = i; } });
      return best / 2400;
    });
    this.cutU.push(1);
    this.railLength = total;
    // カット開始時刻
    this.cutStartTime = [];
    let acc = 0;
    for (const c of CUTS) { this.cutStartTime.push(acc); acc += c.dur; }
    this.cutStartTime.push(acc);
    // 時刻→レール位置は単調3次Hermite補間にする。
    // カットごとの平均速度は最大約3倍違うため、線形補間だと境界で
    // 速度が瞬時に跳ねて「急に場面が変わる」感覚になる。境界の時刻と
    // 位置はそのままに、速度だけを連続（C1）にして滑らかに繋ぐ。
    const seg = CUTS.map((c, i) => (this.cutU[i + 1] - this.cutU[i]) / c.dur);
    this.cutSlope = seg.map((d, i) => {
      if (i === 0) return d;
      const prev = seg[i - 1], hPrev = CUTS[i - 1].dur, h = CUTS[i].dur;
      // Fritsch–Carlson の重み付き調和平均（単調性を保つ）
      const w1 = 2 * h + hPrev, w2 = h + 2 * hPrev;
      return (w1 + w2) / (w1 / prev + w2 / d);
    });
    this.cutSlope.push(seg[seg.length - 1]);
  }

  _uAtTime(t) {
    let ci = CUTS.length - 1;
    for (let i = 0; i < CUTS.length; i++) {
      if (t < this.cutStartTime[i] + CUTS[i].dur) { ci = i; break; }
    }
    const h = CUTS[ci].dur;
    const localRaw = clamp((t - this.cutStartTime[ci]) / h, 0, 1);
    // カット内の時間ワープ（溜め→一気の加速）。sin² の bump は両端で
    // 値も微分も0なので、カット境界の位置・速度は跳ねない。
    // cut1カタパルト: 序盤は低速（充填）→後半で速度約1.5倍。
    // cut6通気口: 狙いを定めて減速→格子を抜けて吸い込まれる加速。
    const warpA = ci === 0 ? -0.16 : ci === 5 ? -0.10 : 0;
    const local = warpA === 0 ? localRaw
      : clamp(localRaw + warpA * Math.sin(Math.PI * localRaw) ** 2, 0, 1);
    const u0 = this.cutU[ci], u1 = this.cutU[ci + 1];
    const m0 = this.cutSlope[ci] * h, m1 = this.cutSlope[ci + 1] * h;
    const t2 = local * local, t3 = t2 * local;
    const u = (2 * t3 - 3 * t2 + 1) * u0 + (t3 - 2 * t2 + local) * m0
      + (-2 * t3 + 3 * t2) * u1 + (t3 - t2) * m1;
    return { u: clamp(u, 0, 1), cut: ci, local: localRaw };
  }

  _buildEnvironment() {
    // 星空
    const starGeo = new THREE.BufferGeometry();
    const N = 2600, pos = new Float32Array(N * 3), col = new Float32Array(N * 3);
    const r = rng(777);
    for (let i = 0; i < N; i++) {
      const th = r() * Math.PI * 2, ph = Math.acos(2 * r() - 1), R = 3800;
      pos[i * 3] = R * Math.sin(ph) * Math.cos(th);
      pos[i * 3 + 1] = R * Math.cos(ph);
      pos[i * 3 + 2] = -2000 + R * Math.sin(ph) * Math.sin(th);
      const c = 0.55 + r() * 0.45, warm = r() < 0.25;
      col[i * 3] = c; col[i * 3 + 1] = c * (warm ? 0.85 : 0.95); col[i * 3 + 2] = c * (warm ? 0.7 : 1);
    }
    starGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    starGeo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    this.stars = new THREE.Points(starGeo, new THREE.PointsMaterial({
      size: 1.7, sizeAttenuation: false, vertexColors: true, fog: false, depthWrite: false,
    }));
    this.scene.add(this.stars);
    // 惑星（遠景）
    const planet = new THREE.Group();
    planet.position.set(-2700, -1350, -4600);
    part(planet, new THREE.SphereGeometry(620, 28, 20),
      mat(0x3d5a78, { metalness: 0.05, roughness: 0.95 }));
    part(planet, new THREE.SphereGeometry(636, 28, 20),
      mat(0x6fb7ff, { emissive: 0x2a6aff, emissiveIntensity: 0.35, opacity: 0.16 }));
    const ringP = part(planet, new THREE.RingGeometry(760, 1150, 48),
      mat(0x9db8cc, { opacity: 0.28, doubleSide: true, metalness: 0, roughness: 1 }));
    ringP.rotation.x = Math.PI / 2.35;
    planet.traverse(o => { if (o.isMesh) { o.material = o.material.clone(); o.material.fog = false; } });
    this.scene.add(planet);
    // 小惑星帯（背景の奥行き）
    const rockGeo = new THREE.IcosahedronGeometry(1, 0);
    const rocks = new THREE.InstancedMesh(rockGeo, mat(0x6a7078, { roughness: 0.9 }), 150);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
    for (let i = 0; i < 150; i++) {
      const side = r() < 0.5 ? -1 : 1;
      const p = V3(side * (480 + r() * 900), (r() - 0.5) * 800, -300 - r() * 2400);
      e.set(r() * 3, r() * 3, r() * 3); q.setFromEuler(e);
      const s = 4 + r() * 18;
      m4.compose(p, q, V3(s, s * (0.6 + r() * 0.7), s));
      rocks.setMatrixAt(i, m4);
    }
    this.scene.add(rocks);
    // 母艦ドック（カット1）
    this.dock = this._buildDock();
    this.scene.add(this.dock);
    // カタパルト誘導灯チェイス（中央レーン両脇。充填→発進で波が加速して流れる）
    const chaseGeo = new THREE.BoxGeometry(1.5, 0.9, 7);
    const chaseMat = new THREE.MeshBasicMaterial({ color: 0xffffff, fog: false });
    this.chaseLights = new THREE.InstancedMesh(chaseGeo, chaseMat, 56);
    this.chaseLights.frustumCulled = false;
    const cm4 = new THREE.Matrix4();
    let ci2 = 0;
    for (const sx of [-1, 1]) {
      for (let j = 0; j < 28; j++) {
        cm4.makeTranslation(sx * 7.5, -31.8, 318 - j * 18);
        this.chaseLights.setMatrixAt(ci2, cm4);
        this.chaseLights.setColorAt(ci2, new THREE.Color(0x113344));
        ci2++;
      }
    }
    this.scene.add(this.chaseLights);
  }

  _buildDock() {
    // 味方母艦のカタパルトベイ（青色系・広い矩形格納庫）
    // 中央が自機レーン、左右2レーンずつ味方小型機が次々発進する。
    const g = new THREE.Group();
    const wallMat = mat(0x42597c, { metalness: 0.45, roughness: 0.55, doubleSide: true });
    const dark = mat(0x27364d, { metalness: 0.5, roughness: 0.5 });
    const ribMat = mat(0x5f7fab, { metalness: 0.5, roughness: 0.45 });
    const W = 132, H = 68, zc = 80, len = 520; // z: 340 〜 -180
    // 床・天井・左右壁（端面なしで出口を塞がない）
    box(g, W, 2.4, len, mat(0x2e4059, { metalness: 0.55, roughness: 0.5 }), 0, -H / 2, zc);
    box(g, W, 2.0, len, wallMat, 0, H / 2, zc);
    box(g, 2.0, H, len, wallMat, -W / 2, 0, zc);
    box(g, 2.0, H, len, wallMat, W / 2, 0, zc);
    // 壁の発光ストリップ + パネル（奥行きと速度感）
    for (const sx of [-1, 1]) {
      box(g, 0.8, 0.8, len, glow(0x35b6ff, 1.6), sx * (W / 2 - 1.4), 14, zc);
      box(g, 0.8, 0.8, len, glow(0x35e0ff, 1.4), sx * (W / 2 - 1.4), -16, zc);
      box(g, 0.8, 0.8, len, glow(0xbfeaff, 1.2), sx * (W / 2 - 1.4), 28, zc);
    }
    // フレーム（柱+梁）と誘導灯
    for (let i = 0; i < 11; i++) {
      const z = 320 - i * 48;
      for (const sx of [-1, 1]) {
        box(g, 3.6, H, 3.6, i % 2 ? dark : ribMat, sx * (W / 2 - 1.8), 0, z);
        box(g, 1.3, 9, 1.3, glow(0x35e0ff, 1.7), sx * (W / 2 - 4.2), 8, z - 16);
        box(g, 1.3, 9, 1.3, glow(0xffc23d, 1.4), sx * (W / 2 - 4.2), -14, z - 16);
      }
      box(g, W, 3.6, 3.6, i % 2 ? ribMat : dark, 0, H / 2 - 1.8, z);
      box(g, 26, 1.1, 1.8, glow(i % 2 ? 0x35e0ff : 0xbfeaff, 1.8), 0, H / 2 - 4.4, z - 10);
    }
    // カタパルトレーン×5（中央=自機、左右=味方小型機）
    for (const laneX of [-42, -21, 0, 21, 42]) {
      box(g, 3.0, 0.9, 500, mat(0x1c2738, { metalness: 0.6, roughness: 0.4 }), laneX, -H / 2 + 1.6, zc);
      for (const sx of [-1, 1]) {
        box(g, 0.6, 0.5, 500, glow(laneX === 0 ? 0xffc23d : 0x35b6ff, 1.7),
          laneX + sx * 3.6, -H / 2 + 1.7, zc);
      }
      for (let j = 0; j < 14; j++) {
        box(g, 8.6, 0.55, 2.0, mat(0x3a5173, { metalness: 0.5, roughness: 0.45 }),
          laneX, -H / 2 + 1.5, 310 - j * 37);
      }
      // レーン後端のブラストデフレクター
      box(g, 11, 15, 1.3, ribMat, laneX, -H / 2 + 8.5, 330, -0.5, 0, 0);
      box(g, 11, 1.2, 1.2, glow(0x35e0ff, 1.6), laneX, -H / 2 + 15.2, 326.4);
    }
    // 出口フレーム + 外側の母艦外殻（青い装甲リング + 発光ライン）
    for (const sx of [-1, 1]) box(g, 5, H + 8, 6, ribMat, sx * (W / 2 + 1), 0, -178);
    box(g, W + 10, 5, 6, ribMat, 0, H / 2 + 2.5, -178);
    box(g, W + 10, 5, 6, dark, 0, -H / 2 - 2.5, -178);
    box(g, W + 4, 1.2, 1.2, glow(0x35e0ff, 1.9), 0, H / 2 - 0.6, -174);
    box(g, W + 4, 1.2, 1.2, glow(0xffc23d, 1.6), 0, -H / 2 + 0.6, -174);
    part(g, new THREE.TorusGeometry(88, 14, 7, 26),
      mat(0x5f7fab, { metalness: 0.45, roughness: 0.46 }), 0, 0, -196);
    part(g, new THREE.TorusGeometry(104, 1.8, 5, 36), glow(0x35b6ff, 1.7), 0, 0, -188);
    for (let i = 0; i < 16; i++) {
      const a = i / 16 * Math.PI * 2;
      box(g, 20, 9, 8, mat(i % 2 ? 0x46648f : 0xa9c2e2, { metalness: 0.45, roughness: 0.45 }),
        Math.cos(a) * 106, Math.sin(a) * 106, -192, 0, 0, a + Math.PI / 2);
      box(g, 3.6, 1.8, 1.8, glow(0xbfeaff, 1.5),
        Math.cos(a + 0.19) * 90, Math.sin(a + 0.19) * 90, -182, 0, 0, a);
    }
    return mergeStatic(g);
  }
  // 大型艦を結合して軽量化。excludeNames のパーツだけアニメ用に残す
  _prepareShip(model, excludePredicate) {
    model.updateMatrixWorld(true);
    const exclude = new Set();
    const list = [];
    model.traverse(o => {
      if (o !== model && excludePredicate(o)) {
        o.name = `excl_${list.length}_${o.name || 'part'}`;
        exclude.add(o); list.push(o);
      }
    });
    const merged = mergeStatic(model, exclude);
    merged.userData.excluded = list.map((orig, i) => {
      const clone = merged.children.find(c => c.name === orig.name);
      return { orig, clone };
    });
    return merged;
  }

  _buildShips() {
    this.fleetGroup = new THREE.Group();
    this.scene.add(this.fleetGroup);
    this.bgShips = []; // {obj, side, basePos, driftPhase, tilt}

    // --- 味方母艦群（カット1〜3: 発進直後に何隻も見える青い味方艦。
    //     1隻目はレールが表面スレスレを通る位置に置く） ---
    // 自機はこの艦隊の母艦から発進し、味方艦に見送られながら進む。
    const mkAlly = (x, y, z, rotY, scale) => {
      const ship = this._coloredMerge(createAllyBattleship());
      ship.position.set(x, y, z); ship.rotation.y = rotY; ship.scale.setScalar(scale);
      return ship;
    };
    const allyMother1 = mkAlly(-300, 85, -680, 0.38, 1.45);
    const allyMother2 = mkAlly(345, -60, -920, -0.34, 1.3);
    const allyMother3 = mkAlly(-520, -120, -1120, 0.58, 1.65);
    const allyMother4 = mkAlly(560, 175, -1240, -0.62, 1.2);
    const allyReturn = mkAlly(430, -60, -4200, -0.35, 1.3); // 帰還用
    // --- 背景の敵艦（遠景。最初は見せず、進むにつれフェードイン） ---
    const enemyBg1 = this._coloredMerge(createEnemyCruiser());
    enemyBg1.position.set(520, 110, -1080); enemyBg1.rotation.z = 0.12; enemyBg1.scale.setScalar(1.15);
    const enemyBg2 = this._coloredMerge(createEnemyDreadnought());
    enemyBg2.position.set(2650, 880, -4300); enemyBg2.scale.setScalar(1.9); enemyBg2.rotation.y = -0.4;
    const enemyBg3 = this._coloredMerge(createEnemyCruiser());
    enemyBg3.position.set(-720, 250, -1620); enemyBg3.rotation.z = -0.2;
    // role: allyStart=開始直後の味方母艦群 / allyReturn=帰還 / enemyBg=遠景敵艦
    for (const [obj, side, role] of [
      [allyMother1, 'ally', 'allyStart'], [allyMother2, 'ally', 'allyStart'],
      [allyMother3, 'ally', 'allyStart'], [allyMother4, 'ally', 'allyStart'],
      [allyReturn, 'ally', 'allyReturn'],
      [enemyBg1, 'enemy', 'enemyBg'], [enemyBg2, 'enemy', 'enemyBg'], [enemyBg3, 'enemy', 'enemyBg'],
    ]) {
      this.fleetGroup.add(obj);
      this.bgShips.push({ obj, side, role, basePos: obj.position.clone(), phase: this.rand() * 10, tilt: 0 });
    }
    this.allyReturn = allyReturn;
    this.fleetTimer = 0;

    // --- 中型敵母艦の艦隊（カット4でこの間を通り抜ける） ---
    // 船体自体は倒せない背景/障害物。砲台・ミサイルポッド・センサー塔・
    // 燃料タンク・防衛砲など破壊可能部位（1隻36基×5隻）を全部ターゲット化する。
    this.mediumCarrierGroup = new THREE.Group();
    this.scene.add(this.mediumCarrierGroup);
    this.mediumCarrierParts = []; // {node, meta, scale} 破壊可能部位（各1メッシュ化）
    MEDIUM_CARRIERS.forEach((def, carrierIdx) => {
      const model = createEnemyMediumCarrier(carrierIdx);
      this.mediumCarrierTris = countTriangles(model).tris;
      model.updateMatrixWorld(true);
      const partObjs = new Set(model.userData.destructibles.map(d => d.obj));
      const ship = this._prepareShip(model, o => partObjs.has(o));
      // 除外クローンは1メッシュ化した部位ノードで置き換えるので隠す
      for (const { clone } of ship.userData.excluded) clone.removeFromParent();
      ship.position.copy(def.pos);
      ship.rotation.y = def.rotY;
      ship.scale.setScalar(def.scale);
      this.mediumCarrierGroup.add(ship);
      const cosY = Math.cos(def.rotY), sinY = Math.sin(def.rotY);
      for (const meta of model.userData.destructibles) {
        // 部位を頂点カラー1メッシュに結合し、中心を原点へ寄せて配置する
        const center = meta.obj.getWorldPosition(new THREE.Vector3());
        const node = this._coloredMerge(meta.obj);
        node.children[0].geometry.translate(-center.x, -center.y, -center.z);
        node.scale.setScalar(def.scale);
        node.rotation.y = def.rotY;
        node.position.set(
          def.pos.x + (center.x * cosY + center.z * sinY) * def.scale,
          def.pos.y + center.y * def.scale,
          def.pos.z + (-center.x * sinY + center.z * cosY) * def.scale);
        this.mediumCarrierGroup.add(node);
        this.mediumCarrierParts.push({ node, meta, scale: def.scale });
      }
    });

    // --- 味方パトロール艦（青色系・倒せない距離で飛び回る。ターゲットにしない） ---
    this.allyPatrolGroup = new THREE.Group();
    this.scene.add(this.allyPatrolGroup);
    this.allyPatrol = [];
    const patrolTemplate = this._coloredMerge(createAllyBattleship());
    const patrolDefs = [
      { center: V3(-680, 190, -560), radius: 210, speed: 0.11, scale: 0.5 },
      { center: V3(720, -160, -860), radius: 230, speed: -0.09, scale: 0.55 },
      { center: V3(-780, -80, -1220), radius: 240, speed: 0.08, scale: 0.48 },
      { center: V3(820, 260, -1460), radius: 260, speed: -0.07, scale: 0.6 },
      { center: V3(-900, 160, -1720), radius: 280, speed: 0.06, scale: 0.66 },
      { center: V3(960, -260, -1820), radius: 300, speed: -0.055, scale: 0.7 },
      { center: V3(240, 130, -4300), radius: 260, speed: 0.07, scale: 0.8 },
    ];
    patrolDefs.forEach((def, i) => {
      const ship = patrolTemplate.clone();
      ship.scale.setScalar(def.scale);
      this.allyPatrolGroup.add(ship);
      this.allyPatrol.push({ ship, ...def, phase: i * 1.93, tilt: 0.24 + (i % 3) * 0.14 });
    });

    // --- 主ドレッドノート（カット5〜6） ---
    const dreadModel = createEnemyDreadnought();
    dreadModel.updateMatrixWorld(true);
    const shieldGroups = new Set(dreadModel.userData.shieldGens.map(s => s.group));
    // 前面寄りの砲塔10基をターゲット化（ハッチ脇2基を含む）
    const dreadTurrets = [...dreadModel.userData.turrets]
      .map(t => ({ t, p: t.getWorldPosition(new THREE.Vector3()) }))
      .sort((a, b) => b.p.z - a.p.z);
    const dreadTargetTurrets = new Set(dreadTurrets.slice(0, 10).map(x => x.t));
    this.dreadnought = this._prepareShip(dreadModel,
      o => shieldGroups.has(o) || dreadTargetTurrets.has(o));
    this.dreadnought.position.copy(DREAD_POS);
    this.dreadnought.scale.setScalar(DREAD_SCALE); // 直径約2032 ≒ 自機の約549倍
    this.scene.add(this.dreadnought);
    this.shieldGenObjs = [];
    this.dreadTurretObjs = [];
    for (const { orig, clone } of this.dreadnought.userData.excluded) {
      if (shieldGroups.has(orig)) this.shieldGenObjs.push(clone);
      else {
        const mergedTurret = this._coloredMerge(clone);
        const tc = new THREE.Vector3().setFromMatrixPosition(clone.matrix);
        mergedTurret.children[0].geometry.translate(-tc.x, -tc.y, -tc.z);
        mergedTurret.position.copy(tc);
        clone.removeFromParent();
        this.dreadnought.add(mergedTurret);
        this.dreadTurretObjs.push(mergedTurret);
      }
    }
    // シールド球（発生器が生きている間表示）
    this.shieldBubble = new THREE.Mesh(
      new THREE.SphereGeometry(196 * DREAD_SCALE, 24, 16),
      new THREE.MeshBasicMaterial({ color: 0xff4d12, transparent: true, opacity: 0.05,
        blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.FrontSide, fog: false }));
    this.shieldBubble.position.copy(DREAD_POS);
    this.scene.add(this.shieldBubble);
    // 通気口のシールドバリア（発生器×2が生きている間、格子を塞ぐ）
    this.bayBarrier = new THREE.Group();
    this.bayBarrier.position.copy(BAY_POS);
    const barrierMat = new THREE.MeshBasicMaterial({ color: 0xff4d12, transparent: true,
      opacity: 0.16, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false });
    // 小さな通気口に合わせた円形バリア
    this.bayBarrier.add(new THREE.Mesh(new THREE.CircleGeometry(VENT_R, 36), barrierMat));
    for (const [rr, tube] of [[VENT_R, 1.4], [31, 0.9], [19, 0.7]]) {
      const ringMesh = new THREE.Mesh(new THREE.TorusGeometry(rr, tube, 5, 48),
        new THREE.MeshBasicMaterial({ color: 0xff7a1a, transparent: true, opacity: 0.4,
          blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
      this.bayBarrier.add(ringMesh);
    }
    this.scene.add(this.bayBarrier);
    // 通気口の格子＋排気ファン（撃って壊して突入する）
    this._buildVentGrate();

    // --- フィナーレ用ドレッドノート（爆発するコピー。脱出時に現れる） ---
    this.finaleDread = this._coloredMerge(createEnemyDreadnought());
    this.finaleDread.position.set(-1650, 430, -6600);
    this.finaleDread.scale.setScalar(DREAD_SCALE);
    this.finaleDread.rotation.set(0.15, 0.5, 0.1);
    this.scene.add(this.finaleDread); // 表示切替はせず不透明度で出し入れする

    // 雑魚テンプレート（頂点カラー1メッシュ化・クローンして使う）
    // 5種類×色3バリエーション＝15種。編隊・駐機・工場・背景で混成登場させる。
    this.zakoTemplates = [];
    for (let t = 0; t < ZAKO_TYPES.length; t++) {
      for (const c of ZAKO_COLORS) {
        this.zakoTemplates.push(this._coloredMerge(createZako(t, c.id)));
      }
    }
    this.zakoTris = this.zakoTemplates.map(tpl => countTriangles(tpl).tris);
    this.fighterTemplate = this.zakoTemplates[0];
    this.droneTemplates = ZAKO_COLORS.map(c => this._coloredMerge(createDefenseDrone(c.id)));
    this.droneTemplate = this.droneTemplates[0];
    this.fighterTris = this.zakoTris[0];
    this.droneTris = countTriangles(this.droneTemplate).tris;
    this._zakoSeq = 0;

    // --- カタパルトから次々発進する味方小型機（自機の周りのレーン） ---
    this.allyFighterTemplate = this._coloredMerge(createAllyFighter());
    this.catapultGroup = new THREE.Group();
    this.scene.add(this.catapultGroup);
    this.catapultCraft = [];
    const lanes = [-42, -21, 21, 42];
    for (let i = 0; i < 16; i++) {
      const laneX = lanes[i % lanes.length];
      const ship = this.allyFighterTemplate.clone();
      ship.scale.setScalar(2.3);
      const flame = new THREE.Mesh(new THREE.ConeGeometry(0.85, 6.5, 8),
        new THREE.MeshBasicMaterial({ color: 0x35b6ff, transparent: true, opacity: 0.5,
          blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
      flame.position.set(0, 0, -3.4); // 機体後方（モデル前方+Z、発進方向-Zへ回転させる）
      flame.rotation.x = -Math.PI / 2;
      ship.add(flame);
      this.catapultGroup.add(ship);
      this.catapultCraft.push({
        ship, flame, laneX,
        laneY: -11 + (i % 3) * 7.5,
        phase: i / 16,
        cycle: 3.1 + (i % 4) * 0.3,
        veer: (i % 2 ? 1 : -1) * (0.7 + (i % 3) * 0.35),
      });
    }
  }


  // ---------------------------------------------------------- 背景雑魚スウォーム
  // 自機と交戦しない背景の雑魚を数百機、InstancedMesh 2ドローコールで描く。
  // 1機数十面の簡略ジオメトリ（頂点カラー: 灰色船体 + 発光点）。
  // 編隊ドッグファイト（追尾ペア）+ 横切る編隊の流れ + 母船リングからの発進流。
  _swarmGeometry(side) {
    const parts = [];
    const add = (geo, color, m4) => {
      const g = geo.index ? geo.toNonIndexed() : geo;
      if (m4) g.applyMatrix4(m4);
      const n = g.attributes.position.count;
      const col = new Float32Array(n * 3);
      const c = new THREE.Color(color);
      for (let i = 0; i < n; i++) col.set([c.r, c.g, c.b], i * 3);
      g.setAttribute('color', new THREE.BufferAttribute(col, 3));
      for (const name of Object.keys(g.attributes)) {
        if (!['position', 'normal', 'color'].includes(name)) g.deleteAttribute(name);
      }
      parts.push(g);
    };
    const M = (x, y, z, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) => new THREE.Matrix4().compose(
      V3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), V3(sx, sy, sz));
    if (side === 'enemy') {
      add(new THREE.OctahedronGeometry(1.0, 0), 0x848b95, M(0, 0, 0, 0, 0, 0, 1, 1, 1.35)); // コア 8面
      add(new THREE.OctahedronGeometry(0.36, 0), 0xff3524, M(0, 0.05, 1.15));                 // 赤い単眼 8面
      add(new THREE.RingGeometry(1.32, 1.58, 10), 0x565d66, M(0, 0, -0.1, 0.85, 0.25, 0));   // 斜めリング 20面
      for (let i = 0; i < 3; i++) {                                                            // 放射アーム 3×8面
        const a = i / 3 * Math.PI * 2 + Math.PI / 2;
        add(new THREE.ConeGeometry(0.3, 1.7, 4), 0x747b85,
          M(Math.cos(a) * 1.25, Math.sin(a) * 1.25, -0.75, -Math.PI / 2.6, 0, a - Math.PI / 2));
      }
      add(new THREE.OctahedronGeometry(0.3, 0), 0xff7a1a, M(0, 0, -1.35));                    // エンジン発光 8面
    } else {
      add(new THREE.OctahedronGeometry(1.0, 0), 0x5f83b8, M(0, 0, 0, 0, 0, 0, 0.85, 0.85, 1.7)); // 紡錘コア 8面（青色系）
      add(new THREE.OctahedronGeometry(0.3, 0), 0x35e0ff, M(0, 0.1, 1.45));                        // シアン発光 8面
      add(new THREE.RingGeometry(1.15, 1.38, 10), 0x3d5f96, M(0, 0, -0.55));                       // ワープリング 20面（青色系）
      for (const sx of [-1, 1]) {                                                                    // 左右ポッド 2×8面
        add(new THREE.ConeGeometry(0.34, 1.5, 4), 0x4a6fa5, M(sx * 1.05, -0.1, -0.5, Math.PI / 2, 0, 0));
      }
      add(new THREE.OctahedronGeometry(0.32, 0), 0x35e0ff, M(0, 0, -1.7));                          // エンジン発光 8面
    }
    // 手動マージ（頂点カラー付き）
    let total = 0;
    for (const g of parts) total += g.attributes.position.count;
    const pos = new Float32Array(total * 3), nor = new Float32Array(total * 3), col = new Float32Array(total * 3);
    let off = 0;
    for (const g of parts) {
      pos.set(g.attributes.position.array, off * 3);
      nor.set(g.attributes.normal.array, off * 3);
      col.set(g.attributes.color.array, off * 3);
      off += g.attributes.position.count;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    return geo;
  }

  _buildSwarm() {
    const r = rng(424242);
    // 戦闘しない背景雑魚は、倒せないと認識できるくらい遠くに置く。
    // 中心を経路から大きく離し、軌道半径も絞って最接近でも数百ユニット先に保つ。
    const zones = [
      [-640, 240, -720, 270], [740, -220, -960, 300], [-840, -190, -1220, 290],
      [670, 390, -1480, 310], [-1040, 550, -1740, 350], [1100, -470, -1840, 340],
      [0, 780, -1350, 390], [-500, -640, -860, 260], [1240, 630, -1150, 330],
      [-1320, -430, -1540, 370], [-780, 430, -4420, 390],
    ];
    const formOffsets = [];
    for (let i = 0; i < 12; i++) {
      const row = Math.floor((i + 1) / 2), sgn = i === 0 ? 0 : (i % 2 ? 1 : -1);
      formOffsets.push(V3(sgn * row * 17, (i % 3 - 1) * 5, -row * 19));
    }
    this.squads = { enemy: [], ally: [] };
    for (const [cx, cy, cz, rad] of zones) {
      for (let pair = 0; pair < 2; pair++) {
        const normal = V3(r() - 0.5, r() - 0.5, r() - 0.5).normalize();
        const u = V3(0, 1, 0).cross(normal).normalize();
        if (u.lengthSq() < 0.01) u.set(1, 0, 0);
        const v = normal.clone().cross(u).normalize();
        const dir = pair === 0 ? 1 : -1;
        const speed = dir * (0.16 + r() * 0.13); // rad/s
        const phase = r() * Math.PI * 2;
        const center = V3(cx + (r() - 0.5) * 120, cy + (r() - 0.5) * 90, cz + (r() - 0.5) * 120);
        // 敵編隊を味方編隊が追尾（位相遅れ）/ 2ペア目は逆
        const lead = pair === 0 ? 'enemy' : 'ally';
        const chase = pair === 0 ? 'ally' : 'enemy';
        this.squads[lead].push({ center, u, v, radius: rad * (0.6 + r() * 0.24), speed, phase, count: lead === 'enemy' ? 10 : 9 });
        this.squads[chase].push({ center, u, v, radius: rad * (0.66 + r() * 0.24), speed, phase: phase - dir * 0.42, count: chase === 'enemy' ? 10 : 9 });
      }
    }
    // 横切る編隊の流れ（直線ストリーム）
    this.streams = { enemy: [], ally: [] };
    const streamDefs = [
      ['enemy', V3(-1650, 580, -1080), V3(1, -0.05, -0.1)], ['ally', V3(1650, -540, -850), V3(-1, 0.06, -0.08)],
      ['enemy', V3(1600, 740, -1630), V3(-1, -0.08, 0.04)], ['ally', V3(-1630, -700, -1430), V3(1, 0.09, -0.04)],
      ['enemy', V3(-1450, -780, -680), V3(1, 0.1, -0.16)], ['ally', V3(1550, 840, -1930), V3(-1, -0.1, 0.06)],
    ];
    for (const [side, start, dir] of streamDefs) {
      this.streams[side].push({ start, dir: dir.normalize(), length: 3300, speed: 105 + r() * 42, count: 16, phase: r() * 3300 });
    }
    this.launchCount = 72; // 母船リングの発進ベイから出てくる敵機（ワープ後）
    this.catapultLaunchCount = 48; // 中型母艦の側面カタパルトから発進する敵機（4隻×12）
    const countSide = (side) =>
      this.squads[side].reduce((a, q) => a + q.count, 0) +
      this.streams[side].reduce((a, q) => a + q.count, 0) +
      (side === 'enemy' ? this.launchCount + this.catapultLaunchCount : 0);
    this.swarm = {};
    for (const side of ['enemy', 'ally']) {
      const count = countSide(side);
      const group = new THREE.Group();
      this.scene.add(group);
      const material = new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide,
        transparent: side === 'enemy', opacity: side === 'enemy' ? 0 : 1,
        depthWrite: side !== 'enemy' });
      // 敵は雑魚5種類×色3＝15バリエーションを種類・色が偏らない順で割り当て、
      // バリエーションごとにInstancedMesh化する（敵15＋味方1ドローコール）。
      // 味方は従来通り青色系1種。
      const variantOf = (idx) => side === 'ally' ? 0
        : (idx % 5) * 3 + ((idx * 2 + Math.floor(idx / 5)) % 3);
      const variantCount = side === 'ally' ? 1 : 15;
      const bucketCounts = new Array(variantCount).fill(0);
      for (let i = 0; i < count; i++) bucketCounts[variantOf(i)]++;
      const meshes = [];
      let trisTotal = 0;
      for (let v = 0; v < variantCount; v++) {
        const geo = side === 'ally'
          ? this._swarmGeometry(side)
          : this.zakoTemplates[v].children[0].geometry;
        trisTotal += (geo.attributes.position.count / 3) * bucketCounts[v];
        const mesh = new THREE.InstancedMesh(geo, material, Math.max(1, bucketCounts[v]));
        mesh.count = bucketCounts[v];
        mesh.frustumCulled = false;
        mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
        group.add(mesh);
        meshes.push(mesh);
      }
      const buckets = new Array(count);
      const bucketHead = new Array(variantCount).fill(0);
      for (let i = 0; i < count; i++) {
        const v = variantOf(i);
        buckets[i] = { mesh: meshes[v], local: bucketHead[v]++ };
      }
      this.swarm[side] = {
        group, meshes, buckets, count,
        tris: Math.round(trisTotal / count), // 1機あたり平均面数
        pos: Array.from({ length: count }, () => new THREE.Vector3(0, 0, 99999)),
        deadUntil: new Float32Array(count),
        scale: side === 'enemy' ? 2.85 : 2.95, // 遠景用に小さく（倒せない背景と分かる大きさ）
      };
    }
    this.stats = {
      bgEnemy: this.swarm.enemy.count, bgAlly: this.swarm.ally.count,
      bgLaunch: this.launchCount,
      bgEnemyTris: this.swarm.enemy.tris, bgAllyTris: this.swarm.ally.tris,
      fighterTris: this.fighterTris, droneTris: this.droneTris,
      zakoTypes: ZAKO_TYPES.length, zakoColors: ZAKO_COLORS.length,
      zakoTris: this.zakoTris, swarmMeshes: this.swarm.enemy.meshes.length + this.swarm.ally.meshes.length,
      dreadDiameter: Math.round(338.6 * DREAD_SCALE), dreadRatio: Math.round(338.6 * DREAD_SCALE / 3.7),
      mediumCarriers: MEDIUM_CARRIERS.length, allyPatrol: this.allyPatrol.length,
      mediumCarrierTris: this.mediumCarrierTris,
      mediumCarrierParts: this.mediumCarrierParts.length,
      allyMotherships: this.bgShips.filter(x => x.role === 'allyStart').length,
      catapultCraft: this.catapultCraft.length,
    };
    // 背景ビーム応酬（LineSegments 1ドローコール）
    const MAXSEG = 240;
    this.bgBeamMax = MAXSEG; this.bgBeamHead = 0;
    this.bgBeamPos = new Float32Array(MAXSEG * 6);
    this.bgBeamCol = new Float32Array(MAXSEG * 6);
    this.bgBeamBase = new Float32Array(MAXSEG * 3);
    this.bgBeamLife = new Float32Array(MAXSEG);
    this.bgBeamMaxLife = new Float32Array(MAXSEG);
    const bgeo = new THREE.BufferGeometry();
    bgeo.setAttribute('position', new THREE.BufferAttribute(this.bgBeamPos, 3).setUsage(THREE.DynamicDrawUsage));
    bgeo.setAttribute('color', new THREE.BufferAttribute(this.bgBeamCol, 3).setUsage(THREE.DynamicDrawUsage));
    this.bgBeams = new THREE.LineSegments(bgeo, new THREE.LineBasicMaterial({
      vertexColors: true, transparent: true, opacity: 0.95,
      blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
    this.bgBeams.frustumCulled = false;
    this.scene.add(this.bgBeams);
    this._beamBudget = 0; this._boomBudget = 0; this._swarmTick = 0;
    this._updateSwarm(0, 0, false);
  }

  _updateSwarm(dt, t, active) {
    // 高速検証時は間引く（絶対時刻で位置が決まるので見た目は保たれる）
    if (this.speedMul > 2 && (++this._swarmTick % 10) !== 0) return;
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion();
    const pos = new THREE.Vector3(), head = new THREE.Vector3(), up = new THREE.Vector3();
    const right = new THREE.Vector3(), tmp = new THREE.Vector3(), scl = new THREE.Vector3();
    const formOffsets = [];
    for (let i = 0; i < 16; i++) {
      const row = Math.floor((i + 1) / 2), sgn = i === 0 ? 0 : (i % 2 ? 1 : -1);
      formOffsets.push([sgn * row * 24, (i % 3 - 1) * 8, -row * 27]);
    }
    for (const side of ['enemy', 'ally']) {
      const S = this.swarm[side];
      let idx = 0;
      const place = (p, heading, bank, scaleMul = 1) => {
        S.pos[idx].copy(p);
        const dead = t < S.deadUntil[idx];
        up.set(0, 1, 0);
        if (Math.abs(heading.y) > 0.92) up.set(1, 0, 0);
        m4.lookAt(tmp.copy(p).add(heading), p, up);
        q.setFromRotationMatrix(m4);
        q.multiply(new THREE.Quaternion().setFromAxisAngle(V3(0, 0, 1), bank));
        const sc = dead ? 0 : S.scale * scaleMul;
        m4.compose(p, q, scl.set(sc, sc, sc));
        const bucket = S.buckets[idx];
        bucket.mesh.setMatrixAt(bucket.local, m4);
        idx++;
      };
      // 編隊ドッグファイト
      for (const sq of this.squads[side]) {
        const a = sq.phase + t * sq.speed;
        const ca = Math.cos(a), sa = Math.sin(a);
        pos.copy(sq.center).addScaledVector(sq.u, ca * sq.radius).addScaledVector(sq.v, sa * sq.radius);
        head.copy(sq.u).multiplyScalar(-sa).addScaledVector(sq.v, ca)
          .multiplyScalar(Math.sign(sq.speed)).normalize();
        right.crossVectors(up.set(0, 1, 0), head).normalize();
        const bank = -Math.sign(sq.speed) * 0.85;
        for (let i = 0; i < sq.count; i++) {
          const [ox, oy, oz] = formOffsets[i];
          tmp.copy(pos).addScaledVector(right, ox).addScaledVector(head, oz);
          tmp.y += oy + Math.sin(t * 1.7 + i * 1.3 + sq.phase) * 2.2;
          place(tmp, head, bank + Math.sin(t * 2.1 + i) * 0.18);
        }
      }
      // 横切る編隊の流れ
      for (const st of this.streams[side]) {
        right.crossVectors(up.set(0, 1, 0), st.dir).normalize();
        for (let i = 0; i < st.count; i++) {
          const d = (st.phase + t * st.speed + i * 4) % st.length;
          const [ox, oy, oz] = formOffsets[i % 12];
          tmp.copy(st.start).addScaledVector(st.dir, d)
            .addScaledVector(right, ox * 1.25).addScaledVector(st.dir, oz);
          tmp.y += oy * 1.6 + Math.sin(t * 1.4 + i * 2.0) * 3;
          place(tmp, st.dir, Math.sin(t * 0.9 + i * 1.1) * 0.4);
        }
      }
      // 中型母艦の側面カタパルトからの発進流（敵のみ。デッキから外へ加速し前方へ散開）
      if (side === 'enemy') {
        for (let i = 0; i < this.catapultLaunchCount; i++) {
          const def = MEDIUM_CARRIERS[i % 4];
          const s = def.pos.x < 0 ? 1 : -1; // レール側（内側）のデッキから発進
          const lane = (Math.floor(i / 4) % 3 - 1) * 8 * 0.85 * def.scale;
          const cycle = 7.0;
          const p01 = ((t / cycle) + i / this.catapultLaunchCount) % 1;
          const ease = p01 * p01 * (0.55 + 0.45 * p01);
          // デッキ先端のワールド座標（モデル内 s*50,-25 を inner 0.85/-8.5 と rotY/scale で変換）
          const lx = s * 50 * 0.85 * def.scale, lz = lane;
          const cosY = Math.cos(def.rotY), sinY = Math.sin(def.rotY);
          const ox = def.pos.x + lx * cosY + lz * sinY;
          const oy = def.pos.y + (-25 * 0.85 - 8.5) * def.scale;
          const oz = def.pos.z + (-lx * sinY + lz * cosY);
          tmp.set(
            ox + s * ease * 300 + Math.sin(p01 * 4 + i) * 5 * p01,
            oy + ease * ease * (i % 2 ? 190 : -165),
            oz - ease * ease * 560);
          head.set(s * (1 - ease * 0.75), (i % 2 ? 0.42 : -0.36) * ease, -ease * 1.15).normalize();
          const scaleMul = Math.min(1, p01 / 0.05) * (p01 > 0.93 ? Math.max(0, (1 - p01) / 0.07) : 1)
            * (this._carrierReveal ?? 1);
          place(tmp, head, s * ease * 0.8, scaleMul * 0.55);
        }
      }
      // 母船リングの発進ベイからの発進流（敵のみ・ワープアウト後に現れる）
      if (side === 'enemy') {
        for (let i = 0; i < this.launchCount; i++) {
          const ang = (i % 12) / 12 * Math.PI * 2 + 0.26;
          const cycle = 8.5;
          const p01 = ((t / cycle) + i / this.launchCount) % 1;
          const ease = p01 * p01 * (0.55 + 0.45 * p01);
          const rr = 760 + ease * ease * 620;
          tmp.set(
            Math.cos(ang) * rr + Math.sin(p01 * 5 + i) * 8 * p01,
            Math.sin(ang) * rr + ease * ease * (i % 2 ? 240 : -220),
            -2120 + ease * 980);
          head.set(Math.cos(ang) * ease * 1.2, Math.sin(ang) * ease * 1.2 + (i % 2 ? 0.3 : -0.28) * ease, 1).normalize();
          const scaleMul = Math.min(1, p01 / 0.04) * (p01 > 0.94 ? Math.max(0, (1 - p01) / 0.06) : 1)
            * (this._warpFactor ?? 1);
          place(tmp, head, Math.cos(ang) * ease * 0.9, scaleMul * 0.6);
        }
      }
      for (const mesh of S.meshes) mesh.instanceMatrix.needsUpdate = true;
    }
    if (!active) return;
    // ビーム応酬
    this._beamBudget += dt * 48 * (this._enemyDensity ?? 1);
    while (this._beamBudget >= 1) {
      this._beamBudget -= 1;
      const fromSide = this.rand() < 0.5 ? 'enemy' : 'ally';
      const toSide = fromSide === 'enemy' ? 'ally' : 'enemy';
      const A = this.swarm[fromSide], B = this.swarm[toSide];
      let done = false;
      for (let tries = 0; tries < 6 && !done; tries++) {
        const ai = Math.floor(this.rand() * A.count), bi = Math.floor(this.rand() * B.count);
        if (t < A.deadUntil[ai] || t < B.deadUntil[bi]) continue;
        const pa = A.pos[ai], pb = B.pos[bi];
        const d = pa.distanceTo(pb);
        if (d < 40 || d > 1500) continue;
        const slot = this.bgBeamHead; this.bgBeamHead = (this.bgBeamHead + 1) % this.bgBeamMax;
        const miss = this.rand() < 0.45;
        this.bgBeamPos.set([pa.x, pa.y, pa.z,
          pb.x + (miss ? (this.rand() - 0.5) * 60 : 0),
          pb.y + (miss ? (this.rand() - 0.5) * 44 : 0),
          pb.z + (miss ? (this.rand() - 0.5) * 60 : 0)], slot * 6);
        const c = fromSide === 'enemy' ? [1.7, 0.42, 0.16] : [0.25, 1.25, 1.7];
        this.bgBeamBase.set(c, slot * 3);
        this.bgBeamLife[slot] = this.bgBeamMaxLife[slot] = 0.13 + this.rand() * 0.18;
        done = true;
      }
    }
    // 背景爆発（撃墜された機は数秒後に再出現）
    this._boomBudget += dt * 3.4 * (this._enemyDensity ?? 1);
    while (this._boomBudget >= 1) {
      this._boomBudget -= 1;
      const side = this.rand() < 0.52 ? 'enemy' : 'ally';
      const S = this.swarm[side];
      const i = Math.floor(this.rand() * S.count);
      if (t < S.deadUntil[i]) continue;
      this.explosion(S.pos[i], 2.4 + this.rand() * 1.6, 0xffa03d);
      if (this.rand() < 0.65) S.deadUntil[i] = t + 2.5 + this.rand() * 3.5;
    }
    // ビーム減衰
    for (let i = 0; i < this.bgBeamMax; i++) {
      if (this.bgBeamLife[i] <= 0) continue;
      this.bgBeamLife[i] -= dt;
      const f = Math.max(0, this.bgBeamLife[i] / this.bgBeamMaxLife[i]);
      this.bgBeamCol.set([
        this.bgBeamBase[i * 3] * f, this.bgBeamBase[i * 3 + 1] * f, this.bgBeamBase[i * 3 + 2] * f,
        this.bgBeamBase[i * 3] * f * 0.35, this.bgBeamBase[i * 3 + 1] * f * 0.35, this.bgBeamBase[i * 3 + 2] * f * 0.35,
      ], i * 6);
      if (this.bgBeamLife[i] <= 0) this.bgBeamPos[i * 6 + 2] = 99999, this.bgBeamPos[i * 6 + 5] = 99999;
    }
    this.bgBeams.geometry.attributes.position.needsUpdate = true;
    this.bgBeams.geometry.attributes.color.needsUpdate = true;
  }

  // 複合モデルを頂点カラー付き1メッシュに結合（ドローコール1/機）
  _coloredMerge(obj) {
    obj.updateMatrixWorld(true);
    const parts = [];
    obj.traverse(o => {
      if (!o.isMesh) return;
      const g = o.geometry.clone().applyMatrix4(o.matrixWorld);
      const ng = g.index ? g.toNonIndexed() : g;
      const n = ng.attributes.position.count;
      const col = new Float32Array(n * 3);
      const c = o.material.color.clone();
      if (o.material.emissiveIntensity > 0.5) c.multiplyScalar(1.5);
      for (let i = 0; i < n; i++) col.set([c.r, c.g, c.b], i * 3);
      ng.setAttribute('color', new THREE.BufferAttribute(col, 3));
      for (const name of Object.keys(ng.attributes)) {
        if (!['position', 'normal', 'color'].includes(name)) ng.deleteAttribute(name);
      }
      parts.push(ng);
    });
    let total = 0;
    for (const g of parts) total += g.attributes.position.count;
    const pos = new Float32Array(total * 3), nor = new Float32Array(total * 3), col = new Float32Array(total * 3);
    let off = 0;
    for (const g of parts) {
      pos.set(g.attributes.position.array, off * 3);
      nor.set(g.attributes.normal.array, off * 3);
      col.set(g.attributes.color.array, off * 3);
      off += g.attributes.position.count;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    const mesh = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({
      vertexColors: true, flatShading: true }));
    const g = new THREE.Group();
    g.add(mesh);
    return g;
  }

  _tunnelSet(zStart, zEnd, radius, opts = {}) {
    const g = new THREE.Group();
    const len = Math.abs(zEnd - zStart), zc = (zStart + zEnd) / 2;
    const wallMat = mat(0x3f454f, { metalness: 0.45, roughness: 0.6, doubleSide: true });
    const wall = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, len, 14, 1, true), wallMat);
    wall.rotation.x = Math.PI / 2; wall.position.z = zc;
    g.add(wall);
    const dark = mat(0x23272f, { metalness: 0.5, roughness: 0.5 });
    const ribMat = mat(0x6a717b, { metalness: 0.5, roughness: 0.45 });
    const steps = Math.floor(len / 42);
    for (let i = 0; i <= steps; i++) {
      const z = zStart + (zEnd - zStart) * i / steps;
      part(g, new THREE.TorusGeometry(radius - 0.6, 1.1, 5, 18), i % 2 ? dark : ribMat, 0, 0, z);
      for (let j = 0; j < 6; j++) {
        const a = j / 6 * Math.PI * 2 + 0.26;
        box(g, 1.1, 1.1, 7, glow(i % 2 ? 0xff7a1a : 0xffc23d, 1.5),
          Math.cos(a) * (radius - 1.6), Math.sin(a) * (radius - 1.6), z - 14);
      }
    }
    // 配管
    for (let j = 0; j < 5; j++) {
      const a = j / 5 * Math.PI * 2 + 0.7;
      cyl(g, 1.3, 1.3, len, 7, dark, Math.cos(a) * (radius - 2.6), Math.sin(a) * (radius - 2.6), zc, Math.PI / 2);
    }
    if (opts.alarm) {
      for (let i = 0; i < steps; i++) {
        const z = zStart + (zEnd - zStart) * (i + 0.5) / steps;
        box(g, 6, 1.2, 1.2, glow(0xff2a1a, 1.9), 0, radius - 2.2, z);
      }
    }
    return mergeStatic(g);
  }

  // 矩形ホール（格納庫/工場）: 内向きの箱 + フレーム + 床デッキ + 誘導灯
  _hallSet(zStart, zEnd, w, h, opts = {}) {
    const g = new THREE.Group();
    const len = Math.abs(zEnd - zStart), zc = (zStart + zEnd) / 2;
    const wallMat = mat(opts.wall ?? 0x3a4049, { metalness: 0.45, roughness: 0.6, doubleSide: true });
    // 端面なしの4面壁（出入口を塞がない）
    box(g, w, 1.6, len, wallMat, 0, h / 2, zc);
    box(g, w, 1.6, len, wallMat, 0, -h / 2, zc);
    box(g, 1.6, h, len, wallMat, -w / 2, 0, zc);
    box(g, 1.6, h, len, wallMat, w / 2, 0, zc);
    const dark = mat(0x23272f, { metalness: 0.5, roughness: 0.5 });
    const ribMat = mat(0x6a717b, { metalness: 0.5, roughness: 0.45 });
    // 床デッキ + 中央ガイドライン
    box(g, w - 4, 1.2, len, mat(0x2c313a, { metalness: 0.55, roughness: 0.5 }), 0, -h / 2 + 0.6, zc);
    for (const sx of [-1, 1]) {
      box(g, 1.1, 0.5, len, glow(opts.guide ?? 0xffc23d, 1.4), sx * (w / 2 - 7), -h / 2 + 1.4, zc);
      box(g, 0.9, 0.9, len, glow(0xff7a1a, 1.2), sx * (w / 2 - 1.2), h / 2 - 6, zc);
    }
    const steps = Math.floor(len / 46);
    for (let i = 0; i <= steps; i++) {
      const z = zStart + (zEnd - zStart) * i / steps;
      // フレーム（柱+梁）
      for (const sx of [-1, 1]) box(g, 3.2, h, 3.2, i % 2 ? dark : ribMat, sx * (w / 2 - 1.6), 0, z);
      box(g, w, 3.2, 3.2, i % 2 ? ribMat : dark, 0, h / 2 - 1.6, z);
      box(g, 16, 1.1, 1.6, glow(i % 2 ? 0xffc23d : 0xfff2cc, 1.6), 0, h / 2 - 3.6, z);
      for (const sx of [-1, 1]) {
        box(g, 1.2, 7, 1.2, glow(opts.alarm ? 0xff2a1a : 0xff7a1a, 1.5), sx * (w / 2 - 3.4), 8, z - 12);
      }
    }
    return mergeStatic(g);
  }

  // 表示ゾーンの切り替えは廃止。全区間を連続した空間として常時表示し、
  // レール移動だけで繋ぐ（パッと消える/現れる切り替えはしない）。
  _zone(obj) { return obj; }

  // 母船の縦長船体（室内区間の外殻）。開口部は塞がず、リブと発光ラインで
  // リング状の母船本体から連続した船体に見せる。
  _buildHullSpine() {
    const g = new THREE.Group();
    const armor = mat(0x6d747e, { metalness: 0.5, roughness: 0.48, doubleSide: true });
    const armorDark = mat(0x454b54, { metalness: 0.5, roughness: 0.52, doubleSide: true });
    const rib = mat(0x8d939c, { metalness: 0.52, roughness: 0.42 });
    const casing = (w, h, z0, z1) => {
      const len = Math.abs(z1 - z0), zc = (z0 + z1) / 2;
      box(g, w, 3, len, armor, 0, h / 2, zc);
      box(g, w, 3, len, armorDark, 0, -h / 2, zc);
      box(g, 3, h, len, armor, -w / 2, 0, zc);
      box(g, 3, h, len, armor, w / 2, 0, zc);
      // 外装リブ + 側面の発光ライン・窓列
      const steps = Math.floor(len / 92);
      for (let i = 0; i <= steps; i++) {
        const z = z0 + (z1 - z0) * i / steps;
        for (const sx of [-1, 1]) box(g, 4.5, h + 7, 5, i % 2 ? armorDark : rib, sx * (w / 2 + 1), 0, z);
        box(g, w + 7, 4.5, 5, i % 2 ? rib : armorDark, 0, h / 2 + 1, z);
        box(g, w + 7, 4.5, 5, i % 2 ? armorDark : rib, 0, -h / 2 - 1, z);
      }
      for (const sx of [-1, 1]) {
        box(g, 1.1, 1.1, len, glow(0xff7a1a, 1.25), sx * (w / 2 + 1.8), h * 0.22, zc);
        box(g, 1.1, 1.1, len, glow(0xffc23d, 1.0), sx * (w / 2 + 1.8), -h * 0.26, zc);
        const wins = Math.floor(len / 64);
        for (let i = 0; i < wins; i++) {
          box(g, 1.2, 2.6, 7, glow(0xfff2cc, 1.15), sx * (w / 2 + 1.8), h * 0.36, z0 - 40 - i * 64);
        }
      }
      // 上面の背骨フィン
      box(g, 7, 13, len * 0.92, armorDark, 0, h / 2 + 8, zc);
      box(g, 1.4, 1.4, len * 0.92, glow(0xff2a1a, 1.5), 0, h / 2 + 15, zc);
    };
    // 小さな通気口（直径約90）から格納庫ケーシングへのダクト接続部。
    // 巨大な壁の小さな穴から、アリの自機が細い艦内へ吸い込まれる形。
    const funnel = new THREE.Mesh(
      new THREE.CylinderGeometry(44, 66, 250, 24, 1, true),
      mat(0x363c45, { metalness: 0.45, roughness: 0.6, doubleSide: true }));
    funnel.rotation.x = Math.PI / 2;
    funnel.position.z = -2075;
    g.add(funnel);
    for (let j = 0; j < 4; j++) {
      const rr = 45 + j * 6;
      part(g, new THREE.TorusGeometry(rr, 1.8, 5, 32), j % 2 ? armorDark : rib, 0, 0, -1972 - j * 62);
      part(g, new THREE.TorusGeometry(rr - 2.5, 0.9, 4, 32), glow(j % 2 ? 0xffc23d : 0xff7a1a, 1.3),
        0, 0, -2002 - j * 62);
    }
    casing(130, 82, -1952, -2548);   // 格納庫区間
    casing(150, 96, -2612, -3092);   // 工場区間
    const collar = (r0, r1, z0, z1) => {
      const len = Math.abs(z1 - z0);
      const m = new THREE.Mesh(new THREE.CylinderGeometry(r1, r0, len, 18, 1, true), armor);
      m.rotation.x = Math.PI / 2; m.position.z = (z0 + z1) / 2;
      g.add(m);
      for (const z of [z0, z1]) part(g, new THREE.TorusGeometry((z === z0 ? r0 : r1) + 1.5, 2.6, 5, 24), rib, 0, 0, z);
    };
    collar(46, 58, -2528, -2640);    // ハッチ区間の首
    collar(66, 96, -3060, -3160);    // リアクター球への接続
    // リアクター球の外装リング
    part(g, new THREE.TorusGeometry(114, 5, 6, 36), rib, CORE_POS.x, CORE_POS.y, CORE_POS.z);
    part(g, new THREE.TorusGeometry(114, 3, 5, 36), armorDark, CORE_POS.x, CORE_POS.y, CORE_POS.z)
      .rotation.x = Math.PI / 2;
    collar(58, 34, -3260, -3360);    // 脱出トンネルへの接続
    collar(34, 30, -3340, -3820);    // 脱出トンネル外殻
    // 脱出口ノズル（開いたまま）
    const nozzle = new THREE.Mesh(new THREE.CylinderGeometry(44, 30, 70, 18, 1, true), armorDark);
    nozzle.rotation.x = Math.PI / 2; nozzle.position.z = -3855;
    g.add(nozzle);
    part(g, new THREE.TorusGeometry(44, 3.4, 5, 24), glow(0xff7a1a, 1.4), 0, 0, -3890);
    return mergeStatic(g);
  }


  // ---------------------------------------------------------- 通気口の格子
  // 巨大母船の壁にある小さな通気口（直径約90）。格子を撃って壊し、
  // 奥の排気ファンごと吹き飛ばしてダクトへ突入する。
  _buildVentGrate() {
    const g = new THREE.Group();
    g.position.copy(BAY_POS);
    this.ventGroup = g;
    this.scene.add(g);
    const armor = mat(0x6d747e, { metalness: 0.52, roughness: 0.44 });
    const dark = mat(0x2b3038, { metalness: 0.55, roughness: 0.42 });
    const rib = mat(0x8d939c, { metalness: 0.52, roughness: 0.4 });
    // 外周カラー＋警告リング
    part(g, new THREE.TorusGeometry(VENT_R + 2, 3.2, 6, 40), armor, 0, 0, 0);
    part(g, new THREE.TorusGeometry(VENT_R + 5.5, 1.6, 5, 40), dark, 0, 0, -2.5);
    part(g, new THREE.TorusGeometry(VENT_R - 1, 0.9, 5, 40), glow(0xff2a1a, 1.9), 0, 0, 2.6);
    part(g, new THREE.TorusGeometry(VENT_R + 8, 0.8, 5, 40), glow(0xff7a1a, 1.4), 0, 0, -1);
    for (let i = 0; i < 16; i++) { // 警告チェブロン
      const a = i / 16 * Math.PI * 2;
      box(g, 7, 2.2, 1.6, i % 2 ? glow(0xffc23d, 1.5) : dark,
        Math.cos(a) * (VENT_R + 9), Math.sin(a) * (VENT_R + 9), 0.5, 0, 0, a + Math.PI / 2);
    }
    // 格子バー（縦7本＋横5本。破壊時に吹き飛ぶ）
    this.ventBars = [];
    const addBar = (w, h, x, y) => {
      const bar = new THREE.Group();
      box(bar, w, h, 3.0, dark, 0, 0, 0);
      box(bar, Math.max(0.8, w * 0.36), Math.max(0.8, h * 0.96), 1.0,
        glow(0xff7a1a, 1.35), 0, 0, 1.9);
      bar.position.set(x, y, 0);
      g.add(bar);
      const dir = V3(x, y, 0);
      if (dir.lengthSq() < 1) dir.set(0.3, 1, 0);
      dir.normalize();
      this.ventBars.push({ bar, home: bar.position.clone(), dir });
    };
    for (let i = -3; i <= 3; i++) {
      const x = i * 12;
      addBar(3.4, 2 * Math.sqrt(Math.max(20, VENT_R * VENT_R - x * x)) - 2, x, 0);
    }
    for (let i = -2; i <= 2; i++) {
      const y = i * 15;
      addBar(2 * Math.sqrt(Math.max(20, VENT_R * VENT_R - y * y)) - 2, 3.0, 0, y);
    }
    // 中央ハブ
    const hub = new THREE.Group();
    part(hub, new THREE.CylinderGeometry(7.5, 8.5, 4.5, 12), rib, 0, 0, 0).rotation.x = Math.PI / 2;
    part(hub, new THREE.CircleGeometry(3.6, 12), glow(0xff2a1a, 2.0), 0, 0, 2.4);
    g.add(hub);
    this.ventBars.push({ bar: hub, home: hub.position.clone(), dir: V3(0.2, 0.5, 0).normalize() });
    // 奥の排気ファン（回転。格子破壊で一緒に吹き飛ぶ）
    this.ventFan = new THREE.Group();
    this.ventFan.position.z = -30;
    g.add(this.ventFan);
    this.ventFanBlades = [];
    for (let i = 0; i < 7; i++) {
      const pivot = new THREE.Group();
      pivot.rotation.z = i / 7 * Math.PI * 2;
      const blade = box(pivot, 9, 30, 1.4, mat(0x454b54, { metalness: 0.55, roughness: 0.4 }),
        4.5, 21, 0, 0, 0.55, 0.32);
      box(pivot, 2.0, 27, 0.8, glow(0xff7a1a, 1.2), 8.6, 21, 0.8, 0, 0.55, 0.32);
      this.ventFan.add(pivot);
      this.ventFanBlades.push({ pivot, blade, homeRot: pivot.rotation.z });
    }
    part(this.ventFan, new THREE.CylinderGeometry(8, 9, 6, 12), dark, 0, 0, 0)
      .rotation.x = Math.PI / 2;
    part(this.ventFan, new THREE.CircleGeometry(4, 12), glow(0xffc23d, 1.8), 0, 0, 3.2);
    // 熱気の発光（ダクト奥）
    this.ventHeat = new THREE.Mesh(new THREE.CircleGeometry(41, 24),
      new THREE.MeshBasicMaterial({ color: 0xff5a1a, transparent: true, opacity: 0.2,
        blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false }));
    this.ventHeat.position.z = -46;
    g.add(this.ventHeat);
    this._ventBroken = false;
    this._fanSpeed = 2.4;
  }

  _resetVentVisual() {
    this._ventBroken = false;
    this._fanSpeed = 2.4;
    for (const { bar, home } of this.ventBars) {
      bar.visible = true;
      bar.position.copy(home);
      bar.rotation.set(0, 0, 0);
    }
    this.ventFan.visible = true;
    this.ventFan.position.set(0, 0, -30);
    this.ventFan.rotation.set(0, 0, 0);
    for (const b of this.ventFanBlades) {
      b.pivot.visible = true;
      b.pivot.position.set(0, 0, 0);
      b.pivot.rotation.set(0, 0, b.homeRot);
    }
  }

  _breakVentGrate() {
    if (this._ventBroken) return;
    this._ventBroken = true;
    const center = BAY_POS.clone();
    this.explosion(center, 5.2, 0xffd23d);
    this.explosion(center.clone().add(V3(-24, 16, 6)), 3.0, 0xff7a1a);
    this.explosion(center.clone().add(V3(24, -16, 6)), 3.0, 0xff7a1a);
    this.shake = Math.max(this.shake, 0.9);
    this.hooks.sfx?.('explosion', 3.0);
    this.hooks.onCue?.('slice_vent_down');
    this.hooks.onBanner?.('VENT BREACHED', '通気口の格子を破壊 — 排気ダクトへ突入せよ');
    const pieces = this.ventBars.map(({ bar, dir }) => ({
      obj: bar,
      vel: V3(dir.x * (26 + this.rand() * 22), dir.y * (26 + this.rand() * 22),
        -34 - this.rand() * 26),
      spin: V3((this.rand() - 0.5) * 4, (this.rand() - 0.5) * 4, (this.rand() - 0.5) * 3),
    }));
    for (const b of this.ventFanBlades) {
      const a = b.homeRot;
      pieces.push({
        obj: b.pivot,
        vel: V3(Math.cos(a) * 30, Math.sin(a) * 30, -42 - this.rand() * 20),
        spin: V3((this.rand() - 0.5) * 5, (this.rand() - 0.5) * 5, (this.rand() - 0.5) * 4),
      });
    }
    let age = 0;
    this.updaters.push((dt) => {
      age += dt;
      for (const pc of pieces) {
        pc.obj.position.addScaledVector(pc.vel, dt);
        pc.obj.rotation.x += pc.spin.x * dt;
        pc.obj.rotation.y += pc.spin.y * dt;
        pc.obj.rotation.z += pc.spin.z * dt;
      }
      this.ventFan.position.z -= dt * 30;
      if (age > 1.7) {
        for (const pc of pieces) pc.obj.visible = false;
        this.ventFan.visible = false;
        return false;
      }
      return true;
    });
  }

  // ---------------------------------------------------------- 速度感FX
  _buildSpeedFx() {
    // 塵ストリーク（カメラ周囲を高速で流れ去る線。中央は空ける）
    const N = 420;
    this.dustN = N;
    this.dustPos = new Float32Array(N * 6);
    this.dustData = [];
    const r = rng(90210);
    for (let i = 0; i < N; i++) {
      const a = r() * Math.PI * 2;
      const rad = 30 + Math.pow(r(), 1.6) * 128;
      this.dustData.push({
        x: Math.cos(a) * rad, y: Math.sin(a) * rad * 0.72,
        z: -270 + r() * 282, f: 0.55 + r() * 0.9,
      });
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(this.dustPos, 3)
      .setUsage(THREE.DynamicDrawUsage));
    this.dust = new THREE.LineSegments(geo, new THREE.LineBasicMaterial({
      color: 0xbfe6ff, transparent: true, opacity: 0,
      blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
    this.dust.frustumCulled = false;
    this.rig.add(this.dust);
    // カタパルトシャトル（コックピット下端に見えるレール接続部。
    // 発進加速の終わりに切り離されて後方へ落ちる）
    const sled = new THREE.Group();
    const sledMat = mat(0x5f7fab, { metalness: 0.55, roughness: 0.4 });
    const sledDark = mat(0x27364d, { metalness: 0.55, roughness: 0.45 });
    for (const sx of [-1, 1]) {
      box(sled, 0.9, 0.7, 12, sledMat, sx * 5.3, -4.5, -5.5);
      box(sled, 0.32, 0.32, 12, glow(0xffc23d, 1.8), sx * 5.85, -4.5, -5.5);
      box(sled, 0.65, 1.9, 0.85, sledDark, sx * 4.8, -3.7, -9.8, 0.5, 0, sx * 0.35);
      box(sled, 1.3, 0.9, 2.6, sledDark, sx * 5.3, -4.4, -0.6);
    }
    box(sled, 11.4, 0.75, 1.0, sledMat, 0, -4.6, -11.4);
    box(sled, 11.4, 0.4, 0.5, glow(0x35e0ff, 1.7), 0, -4.15, -11.4);
    box(sled, 2.8, 1.0, 4.2, sledDark, 0, -4.9, -2.2);
    this.sled = sled;
    this.rig.add(sled);
  }

  _updateDust(dt, speed, rush) {
    const flow = (10 + speed * 1.25) * dt;
    const len = 2.5 + rush * 19;
    for (let i = 0; i < this.dustN; i++) {
      const d = this.dustData[i];
      d.z += flow * d.f;
      if (d.z > 14) {
        d.z -= 284;
        const a = this.rand() * Math.PI * 2;
        const rad = 30 + Math.pow(this.rand(), 1.6) * 128;
        d.x = Math.cos(a) * rad; d.y = Math.sin(a) * rad * 0.72;
      }
      const o = i * 6;
      this.dustPos[o] = d.x; this.dustPos[o + 1] = d.y; this.dustPos[o + 2] = d.z;
      this.dustPos[o + 3] = d.x; this.dustPos[o + 4] = d.y;
      this.dustPos[o + 5] = d.z - len * d.f;
    }
    this.dust.geometry.attributes.position.needsUpdate = true;
    this.dust.material.opacity = clamp(0.04 + rush * 0.42, 0, 0.48);
  }

  // ---------------------------------------------------------- ワープアウトFX
  _buildWarpFx() {
    this.warpRings = [];
    for (let i = 0; i < 3; i++) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(1, 0.011, 6, 72),
        new THREE.MeshBasicMaterial({ color: i % 2 ? 0xffa03d : 0x9be8ff,
          transparent: true, opacity: 0, blending: THREE.AdditiveBlending,
          depthWrite: false, fog: false }));
      ring.position.copy(DREAD_POS);
      this.scene.add(ring);
      this.warpRings.push(ring);
    }
    this.warpGlow = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16),
      new THREE.MeshBasicMaterial({ color: 0xffd9a0, transparent: true, opacity: 0,
        blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.BackSide, fog: false }));
    this.warpGlow.position.copy(DREAD_POS);
    this.warpGlow.scale.setScalar(1120);
    this.scene.add(this.warpGlow);
    this.warpLight = new THREE.PointLight(0xffc98a, 0, 4600, 1.3);
    this.warpLight.position.copy(DREAD_POS).add(V3(0, 0, 500));
    this.scene.add(this.warpLight);
  }

  // ---------------------------------------------------------- フェード（表示切替なし）
  // 敵の出現は visible の切り替えではなく不透明度・フォグ・スケールで
  // 滑らかに行う（連続性チェックの表示切り替え0回を維持）。
  _makeFadable(root) {
    const mats = [];
    const seen = new Map();
    root.traverse(o => {
      if (!o.isMesh) return;
      const cloneOne = (m) => {
        if (!seen.has(m)) {
          const c = m.clone();
          seen.set(m, c);
          mats.push({ mat: c, base: c.opacity ?? 1 });
        }
        return seen.get(m);
      };
      o.material = Array.isArray(o.material) ? o.material.map(cloneOne) : cloneOne(o.material);
    });
    const fader = { mats, value: -1 };
    fader.set = (v) => {
      if (Math.abs(v - fader.value) < 0.004 && fader.value >= 0) return;
      fader.value = v;
      for (const { mat: m, base } of mats) {
        m.opacity = base * v;
        const tr = v < 0.999 || base < 1;
        if (m.transparent !== tr) { m.transparent = tr; m.needsUpdate = true; }
        m.depthWrite = true; // 半透明でもX線状に透けないよう深度は書く
      }
    };
    this._faders.push(fader);
    return fader;
  }

  _registerFaders() {
    this.faderDread = this._makeFadable(this.dreadnought);
    this.faderVent = this._makeFadable(this.ventGroup);
    this.faderInterior = this._makeFadable(this.interiorGroup);
    this.faderCarriers = this._makeFadable(this.mediumCarrierGroup);
    this.faderFinale = this._makeFadable(this.finaleDread);
    this.faderSled = this._makeFadable(this.sled);
    this.faderBgEnemy = this.bgShips.filter(x => x.side === 'enemy')
      .map(x => this._makeFadable(x.obj));
  }

  // 時刻に応じた敵密度・ワープ・フォグの連続変化
  _applyReveal(t, attract = false) {
    let density, carriers, bgEnemy, warp, finale;
    if (attract) {
      density = carriers = bgEnemy = warp = finale = 1;
    } else {
      // 徐々に敵軍の中へ: 味方空間（密度0）→敵編隊→母艦艦隊（密度1）
      density = 0.45 * smoothstep(18, 34, t) + 0.55 * smoothstep(34, 60, t);
      carriers = smoothstep(28, 46, t);
      bgEnemy = smoothstep(20, 44, t);
      warp = smoothstep(WARP_T0, WARP_T1, t);
      finale = smoothstep(158, 170, t);
    }
    this._enemyDensity = density;
    this._carrierReveal = carriers;
    this._warpFactor = warp;
    this.faderCarriers.set(carriers);
    for (const f of this.faderBgEnemy) f.set(bgEnemy);
    this.faderDread.set(warp);
    this.faderVent.set(Math.pow(warp, 1.6));
    this.faderInterior.set(Math.pow(warp, 1.6));
    this.faderFinale.set(finale);
    if (this.swarm?.enemy) {
      for (const mesh of this.swarm.enemy.meshes) mesh.material.opacity = density;
    }
    if (this.bgBeams) this.bgBeams.material.opacity = 0.95 * density;
    // ワープアウトの伸び＋接近（出現は滑らかに、カメラは跳ねない）
    const stretch = 1 + (1 - warp) * 0.9;
    this.dreadnought.scale.set(DREAD_SCALE, DREAD_SCALE, DREAD_SCALE * stretch);
    this.dreadnought.position.z = DREAD_POS.z - 90 * (1 - warp);
    this.shieldBubble.scale.set(1, 1, stretch);
    this.shieldBubble.position.z = DREAD_POS.z - 90 * (1 - warp);
    const ventShift = 137 * (1 - warp);
    this.ventGroup.position.z = BAY_POS.z + ventShift;
    this.bayBarrier.position.z = BAY_POS.z + ventShift;
    // ワープFX（リング・光・衝撃波の見た目）
    const wPulse = Math.sin(Math.PI * clamp(warp, 0, 1));
    this.warpRings.forEach((ring, i) => {
      const wi = clamp(warp * 1.3 - i * 0.14, 0, 1);
      const rr = lerp(230, 1380, 1 - Math.pow(1 - wi, 2.2));
      ring.scale.set(rr, rr, rr);
      ring.material.opacity = Math.sin(Math.PI * wi) * 0.6;
      ring.rotation.z = wi * (i % 2 ? -0.7 : 0.7);
    });
    this.warpGlow.material.opacity = wPulse * wPulse * 0.05;
    this.warpLight.intensity = wPulse * 3200;
    // フォグ距離の時間変化（最初は近くの味方空間だけ見える）
    const fogK = attract ? 1 : smoothstep(14, 66, t);
    this.scene.fog.near = lerp(620, 1700, fogK);
    this.scene.fog.far = lerp(2700, 10500, fogK);
  }

  _buildInterior() {
    this.interiorGroup = new THREE.Group();
    this.scene.add(this.interiorGroup);
    // 格納庫デッキ（カット7）→ 内部ハッチ前室（カット8）→ 船内工場（カット9）
    this.interiorGroup.add(this._zone(this._hallSet(-1980, -2520, 112, 64, { guide: 0xffc23d })));
    this.interiorGroup.add(this._zone(this._tunnelSet(-2520, -2640, 34)));
    this.interiorGroup.add(this._zone(this._hallSet(-2640, -3060, 132, 78, { wall: 0x333943, guide: 0x35b6ff })));
    // 脱出トンネル（カット11・警報灯）
    this.interiorGroup.add(this._zone(this._tunnelSet(-3310, -3800, 23, { alarm: true })));
    // 室内の外殻（ハルスパイン）: 常時表示でも室内が浮いた箱に見えないよう、
    // 格納庫〜工場〜リアクター〜脱出トンネルを母船の縦長船体として包む。
    this.interiorGroup.add(this._buildHullSpine());

    // ---- 格納庫デッキ: 発進レール・駐機中の敵機・燃料タンク・クレーン ----
    const hangarStatic = new THREE.Group();
    for (const laneX of [-25, 0, 25]) { // 発進レール3レーン
      for (const sx of [-1, 1]) {
        box(hangarStatic, 1.0, 0.6, 500, glow(0xff7a1a, 1.5), laneX + sx * 3.4, -30.4, -2250);
      }
      for (let j = 0; j < 16; j++) {
        box(hangarStatic, 8.5, 0.5, 1.6, mat(0x23272f, { metalness: 0.5, roughness: 0.5 }),
          laneX, -30.5, -2020 - j * 31);
      }
    }
    for (let j = 0; j < 6; j++) { // 天井クレーン梁
      const z = -2080 - j * 84;
      box(hangarStatic, 104, 3.4, 4.5, mat(0x565d66, { metalness: 0.5, roughness: 0.45 }), 0, 27, z);
      box(hangarStatic, 7, 5, 6, mat(0x3a3f47, { metalness: 0.5, roughness: 0.45 }), (j % 2 ? -18 : 18), 23.5, z);
      box(hangarStatic, 2.2, 2.2, 2.2, glow(0xffc23d, 1.6), (j % 2 ? -18 : 18), 20.4, z);
    }
    this.interiorGroup.add(this._zone(mergeStatic(hangarStatic)));
    // 駐機中の敵機（両脇のデッキ。撃てる。種類・色は混成）
    this.parkedFighters = [];
    for (const sx of [-1, 1]) {
      for (let j = 0; j < 6; j++) {
        const ship = this._pickZako(j + (sx > 0 ? 6 : 0)).clone();
        ship.scale.setScalar(3.9);
        ship.position.set(sx * 40, -23, -2075 - j * 82);
        ship.rotation.y = sx * 0.16;
        this.interiorGroup.add(this._zone(ship));
        this.parkedFighters.push(ship);
      }
    }
    // 燃料タンク（撃つと大爆発）
    this.fuelTanks = [];
    for (const [x, z] of [[-48, -2140], [48, -2300], [-48, -2440]]) {
      const tank = new THREE.Group();
      const body = part(tank, new THREE.CylinderGeometry(6.5, 6.5, 17, 12),
        mat(0x8d939c, { metalness: 0.5, roughness: 0.4 }));
      body.rotation.x = Math.PI / 2;
      part(tank, new THREE.TorusGeometry(6.6, 0.9, 5, 16), glow(0xff2a1a, 1.5), 0, 0, 4);
      part(tank, new THREE.TorusGeometry(6.6, 0.9, 5, 16), mat(0x3a3f47, { metalness: 0.5, roughness: 0.45 }), 0, 0, -4);
      box(tank, 9, 2.4, 12, mat(0x3a3f47, { metalness: 0.5, roughness: 0.45 }), 0, -7.6, 0);
      const mergedTank = this._coloredMerge(tank);
      mergedTank.position.set(x, -21, z);
      this.interiorGroup.add(this._zone(mergedTank));
      this.fuelTanks.push(mergedTank);
    }

    // ---- 内部ハッチ（カット8）: 撃って破壊する大型扉 ----
    this.innerDoor = { z: INNER_DOOR_Z, broken: false, plates: [] };
    const doorGroup = new THREE.Group();
    doorGroup.position.set(0, 0, INNER_DOOR_Z);
    // フレーム + 周囲の壁（扉の外側を塞ぐ）
    const frameMat = mat(0x565d66, { metalness: 0.5, roughness: 0.45 });
    box(doorGroup, 150, 26, 5, frameMat, 0, 43, 0);
    box(doorGroup, 150, 26, 5, frameMat, 0, -43, 0);
    box(doorGroup, 42, 62, 5, frameMat, -54, 0, 0);
    box(doorGroup, 42, 62, 5, frameMat, 54, 0, 0);
    box(doorGroup, 70, 3.4, 6, mat(0x23272f, { metalness: 0.5, roughness: 0.5 }), 0, 31.5, 0);
    box(doorGroup, 70, 3.4, 6, mat(0x23272f, { metalness: 0.5, roughness: 0.5 }), 0, -31.5, 0);
    for (const sx of [-1, 1]) {
      box(doorGroup, 3.4, 62, 6, mat(0x23272f, { metalness: 0.5, roughness: 0.5 }), sx * 34.5, 0, 0);
      box(doorGroup, 1.4, 58, 1.4, glow(0xff2a1a, 1.8), sx * 32.6, 0, 3.4);
    }
    box(doorGroup, 66, 1.4, 1.4, glow(0xff2a1a, 1.8), 0, 29.6, 3.4);
    box(doorGroup, 66, 1.4, 1.4, glow(0xff2a1a, 1.8), 0, -29.6, 3.4);
    // 扉プレート4枚（破壊時に吹き飛ぶ）
    for (const [px, py] of [[-16.5, 15], [16.5, 15], [-16.5, -15], [16.5, -15]]) {
      const plate = new THREE.Group();
      box(plate, 32, 29, 3.6, mat(0x747b85, { metalness: 0.5, roughness: 0.42 }), 0, 0, 0);
      box(plate, 26, 3.2, 1.4, mat(0x3a3f47, { metalness: 0.5, roughness: 0.45 }), 0, 8, 2.2);
      box(plate, 26, 3.2, 1.4, mat(0x3a3f47, { metalness: 0.5, roughness: 0.45 }), 0, -8, 2.2);
      box(plate, 3.2, 22, 1.4, glow(0xffc23d, 1.4), px > 0 ? -13 : 13, 0, 2.2);
      part(plate, new THREE.CylinderGeometry(4.6, 4.6, 2.2, 10),
        mat(0x565d66, { metalness: 0.55, roughness: 0.4 }), px > 0 ? -9 : 9, py > 0 ? -8 : 8, 2.4)
        .rotation.x = Math.PI / 2;
      part(plate, new THREE.CircleGeometry(2.6, 10), glow(0xff2a1a, 1.9),
        px > 0 ? -9 : 9, py > 0 ? -8 : 8, 3.6);
      const mergedPlate = this._coloredMerge(plate);
      mergedPlate.position.set(px, py, 0);
      doorGroup.add(mergedPlate);
      this.innerDoor.plates.push({ plate: mergedPlate, home: mergedPlate.position.clone() });
    }
    this.innerDoor.group = doorGroup;
    this.interiorGroup.add(this._zone(doorGroup));

    // ---- 船内工場（カット9）: 生産ライン ----
    const factoryStatic = new THREE.Group();
    for (const sx of [-1, 1]) {
      // コンベアベルト（両側・奥行き方向）
      box(factoryStatic, 17, 2.2, 380, mat(0x23272f, { metalness: 0.5, roughness: 0.55 }), sx * 44, -26, -2850);
      box(factoryStatic, 15, 0.8, 380, mat(0x3a3f47, { metalness: 0.4, roughness: 0.7 }), sx * 44, -24.6, -2850);
      for (const ex of [-1, 1]) {
        box(factoryStatic, 1.0, 1.0, 380, glow(0x35b6ff, 1.3), sx * 44 + ex * 8.2, -24.2, -2850);
      }
      for (let j = 0; j < 12; j++) { // ベルトの枕木
        box(factoryStatic, 15, 0.5, 2.2, mat(0x565d66, { metalness: 0.5, roughness: 0.45 }),
          sx * 44, -24.1, -2670 - j * 33);
      }
      // 壁際の配管・タンク列
      cyl(factoryStatic, 2.0, 2.0, 380, 8, mat(0x565d66, { metalness: 0.5, roughness: 0.45 }),
        sx * 62, 14, -2850, Math.PI / 2);
      cyl(factoryStatic, 1.3, 1.3, 380, 8, glow(0xff7a1a, 0.9), sx * 62, 9, -2850, Math.PI / 2);
    }
    for (let j = 0; j < 6; j++) { // 天井ガントリー
      const z = -2690 - j * 68;
      box(factoryStatic, 124, 3.6, 4.5, mat(0x565d66, { metalness: 0.5, roughness: 0.45 }), 0, 33, z);
      box(factoryStatic, 8, 5.5, 6.5, mat(0x3a3f47, { metalness: 0.5, roughness: 0.45 }),
        (j % 2 ? -30 : 30), 29, z);
      box(factoryStatic, 2.4, 2.4, 2.4, glow(0x35e0ff, 1.6), (j % 2 ? -30 : 30), 25.8, z);
    }
    this.interiorGroup.add(this._zone(mergeStatic(factoryStatic)));
    // コンベアで運ばれる作りかけの雑魚（足場フレーム付き・動く・撃てる。種類・色は混成）
    this.factoryMovers = [];
    for (const sx of [-1, 1]) {
      for (let j = 0; j < 6; j++) {
        const unit = new THREE.Group();
        const hull = this._pickZako(j * 2 + (sx > 0 ? 7 : 0)).clone();
        hull.scale.setScalar(2.7);
        hull.position.y = 3.2;
        unit.add(hull);
        // 足場フレーム（組み立て中感）
        for (const [fx, fz] of [[-6, -6], [6, -6], [-6, 6], [6, 6]]) {
          box(unit, 0.7, 11, 0.7, mat(0xffc23d, { metalness: 0.4, roughness: 0.5 }), fx, 0, fz);
        }
        box(unit, 13, 0.7, 0.7, mat(0xffc23d, { metalness: 0.4, roughness: 0.5 }), 0, 5.4, -6);
        box(unit, 13, 0.7, 0.7, mat(0xffc23d, { metalness: 0.4, roughness: 0.5 }), 0, 5.4, 6);
        box(unit, 10, 1.6, 10, mat(0x3a3f47, { metalness: 0.5, roughness: 0.45 }), 0, -5.2, 0);
        const mergedUnit = mergeStatic(unit);
        mergedUnit.position.set(sx * 44, -18.5, -2680 - j * 63);
        this.interiorGroup.add(this._zone(mergedUnit));
        this.factoryMovers.push({ unit: mergedUnit, side: sx, offset: j * 63 + (sx > 0 ? 31 : 0) });
      }
    }
    // ロボットアーム（関節が動く・溶接火花・基部が撃てる）
    this.robotArms = [];
    for (const sx of [-1, 1]) {
      for (let j = 0; j < 3; j++) {
        const base = new THREE.Group();
        base.position.set(sx * 58, -30, -2730 - j * 120);
        cyl(base, 5.5, 7, 7, 10, mat(0x565d66, { metalness: 0.5, roughness: 0.45 }), 0, 3.5, 0);
        part(base, new THREE.TorusGeometry(6.2, 0.8, 5, 16), glow(0xffc23d, 1.4), 0, 7.2, 0)
          .rotation.x = Math.PI / 2;
        const shoulder = new THREE.Group();
        shoulder.position.y = 7.5;
        base.add(shoulder);
        box(shoulder, 4.6, 17, 4.6, mat(0x8d939c, { metalness: 0.5, roughness: 0.42 }), 0, 8.5, 0);
        box(shoulder, 1.2, 13, 1.2, glow(0xff7a1a, 1.3), -sx * 2.6, 8.5, 0);
        const elbow = new THREE.Group();
        elbow.position.y = 17;
        shoulder.add(elbow);
        part(elbow, new THREE.SphereGeometry(3.1, 10, 8), mat(0x3a3f47, { metalness: 0.55, roughness: 0.4 }));
        box(elbow, 3.4, 15, 3.4, mat(0x747b85, { metalness: 0.5, roughness: 0.42 }), 0, 7.5, 0);
        const tip = new THREE.Group();
        tip.position.y = 15.5;
        elbow.add(tip);
        cone(tip, 1.5, 4.2, 8, mat(0x23272f, { metalness: 0.55, roughness: 0.4 }), 0, 1.6, 0);
        part(tip, new THREE.OctahedronGeometry(0.85, 0), glow(0x9be8ff, 2.2), 0, 4.1, 0);
        shoulder.rotation.z = sx * 0.55;
        elbow.rotation.z = -sx * 1.15;
        this.interiorGroup.add(this._zone(base));
        this.robotArms.push({ base, shoulder, elbow, tip, side: sx, phase: j * 1.7 + (sx > 0 ? 0.8 : 0) });
      }
    }
    // 天井から吊られた船体（クレーン搬送中）
    this.hangingHulls = [];
    for (let j = 0; j < 3; j++) {
      const unit = new THREE.Group();
      const hull = this._pickZako(j * 4 + 2).clone();
      hull.scale.setScalar(3.1);
      unit.add(hull);
      box(unit, 0.6, 15, 0.6, mat(0x23272f, { metalness: 0.5, roughness: 0.5 }), -4, 11, 0);
      box(unit, 0.6, 15, 0.6, mat(0x23272f, { metalness: 0.5, roughness: 0.5 }), 4, 11, 0);
      box(unit, 11, 2.2, 7, mat(0x565d66, { metalness: 0.5, roughness: 0.45 }), 0, 19, 0);
      const mergedHull = mergeStatic(unit);
      mergedHull.position.set(j % 2 ? 20 : -20, 12, -2740 - j * 110);
      this.interiorGroup.add(this._zone(mergedHull));
      this.hangingHulls.push({ unit: mergedHull, offset: j * 110 });
    }
    // 工場の動力ノード（壁際・撃てる）
    this.factoryNodes = [];
    for (const [x, y, z] of [[-60, 2, -2760], [60, 2, -2880], [-60, 2, -2980]]) {
      const node = new THREE.Group();
      node.position.set(x, y, z);
      cyl(node, 5, 6, 13, 10, mat(0x8d939c, { metalness: 0.5, roughness: 0.4 }), 0, 0, 0);
      part(node, new THREE.TorusGeometry(5.4, 0.9, 5, 16), glow(0x35e0ff, 1.7), 0, 3, 0)
        .rotation.x = Math.PI / 2;
      part(node, new THREE.OctahedronGeometry(2.4, 0), glow(0x35e0ff, 2.0), 0, 8.6, 0);
      this.interiorGroup.add(this._zone(node));
      this.factoryNodes.push(node);
    }

    // リアクター室（カット10）
    const room = new THREE.Group();
    const shell = new THREE.Mesh(new THREE.SphereGeometry(112, 22, 16),
      mat(0x363c45, { metalness: 0.45, roughness: 0.6, doubleSide: true }));
    shell.position.copy(CORE_POS);
    room.add(shell);
    const r = rng(31337);
    for (let i = 0; i < 26; i++) { // 室内の構造物・配管柱
      const th = r() * Math.PI * 2, ph = 0.5 + r() * 2.1;
      const dir = V3(Math.sin(ph) * Math.cos(th), Math.cos(ph), Math.sin(ph) * Math.sin(th));
      if (Math.abs(dir.z) > 0.82) continue; // 出入口方向は空ける
      const p = CORE_POS.clone().addScaledVector(dir, 100);
      const col = box(room, 7, 7, 34, mat(0x565d66, { metalness: 0.5, roughness: 0.45 }), p.x, p.y, p.z);
      col.lookAt(CORE_POS);
      box(room, 1.4, 1.4, 30, glow(0xff7a1a, 1.4), p.x * 0.97, p.y * 0.97, CORE_POS.z + (p.z - CORE_POS.z) * 0.97)
        .lookAt(CORE_POS);
    }
    for (let i = 0; i < 3; i++) {
      const ring = part(room, new THREE.TorusGeometry(104 - i * 6, 1.6, 5, 36),
        mat(0x23272f, { metalness: 0.5, roughness: 0.5 }), CORE_POS.x, CORE_POS.y, CORE_POS.z);
      ring.rotation.set(i * 0.7, i * 1.1, 0);
    }
    this.interiorGroup.add(this._zone(mergeStatic(room)));

    // 弱点コア + 回転リング（遮蔽）
    this.coreGroup = new THREE.Group();
    this.coreGroup.position.copy(CORE_POS);
    this.coreMesh = part(this.coreGroup, new THREE.IcosahedronGeometry(15, 1), glow(0xff6a1a, 2.1));
    part(this.coreGroup, new THREE.IcosahedronGeometry(9.5, 1), glow(0xffd23d, 2.4));
    this.coreRings = [];
    for (let i = 0; i < 3; i++) {
      const ring = new THREE.Group();
      ring.rotation.set(i * 1.05, i * 0.7, 0);
      part(ring, new THREE.TorusGeometry(24 + i * 4, 2.6, 6, 28),
        mat(0x747b85, { metalness: 0.55, roughness: 0.35 }));
      for (let j = 0; j < 6; j++) {
        const a = j / 6 * Math.PI * 2;
        box(ring, 5, 8.5, 3.4, mat(0x3a3f47, { metalness: 0.55, roughness: 0.4 }),
          Math.cos(a) * (24 + i * 4), Math.sin(a) * (24 + i * 4), 0, 0, 0, a + Math.PI / 2);
        box(ring, 2, 2, 2, glow(0xff2a1a, 1.8),
          Math.cos(a + 0.5) * (24 + i * 4), Math.sin(a + 0.5) * (24 + i * 4), 0);
      }
      this.coreGroup.add(ring);
      this.coreRings.push({ ring, speed: (i % 2 ? -1 : 1) * (0.55 + i * 0.22), axis: i });
    }
    // コア上下の支柱
    cyl(this.coreGroup, 3.4, 5.5, 78, 8, mat(0x3a3f47, { metalness: 0.55, roughness: 0.4 }), 0, 62, 0);
    cyl(this.coreGroup, 5.5, 3.4, 78, 8, mat(0x3a3f47, { metalness: 0.55, roughness: 0.4 }), 0, -62, 0);
    this.interiorGroup.add(this._zone(this.coreGroup));

    // 冷却装置×4（破壊でコア露出時間が伸びる）
    this.coolingUnits = [];
    for (let i = 0; i < 4; i++) {
      const a = i / 4 * Math.PI * 2 + 0.4;
      const unit = new THREE.Group();
      const body = part(unit, new THREE.CylinderGeometry(8, 10, 26, 10),
        mat(0x8d939c, { metalness: 0.5, roughness: 0.4 }));
      body.rotation.x = Math.PI / 2;
      part(unit, new THREE.TorusGeometry(9.5, 1.4, 5, 16), glow(0x35b6ff, 1.6), 0, 0, 8);
      part(unit, new THREE.CircleGeometry(6.4, 12), glow(0x35e0ff, 1.9), 0, 0, 13.2);
      for (let j = 0; j < 5; j++) {
        box(unit, 1.6, 15, 18, mat(0x565d66, { metalness: 0.5, roughness: 0.45 }),
          Math.cos(j / 5 * 6.28) * 11, Math.sin(j / 5 * 6.28) * 11, 0, 0, 0, j / 5 * 6.28);
      }
      const mergedUnit = this._coloredMerge(unit);
      mergedUnit.position.set(Math.cos(a) * 78, Math.sin(a) * 62, CORE_POS.z + (i % 2 ? 34 : -34));
      mergedUnit.lookAt(CORE_POS.x, CORE_POS.y, mergedUnit.position.z + 100);
      this.interiorGroup.add(this._zone(mergedUnit));
      this.coolingUnits.push(mergedUnit);
    }
  }

  _buildEffects() {
    // パーティクルプール
    const MAX = 2600;
    this.pMax = MAX; this.pHead = 0;
    this.pPos = new Float32Array(MAX * 3);
    this.pCol = new Float32Array(MAX * 3);
    this.pVel = new Float32Array(MAX * 3);
    this.pLife = new Float32Array(MAX);
    this.pMaxLife = new Float32Array(MAX);
    this.pBaseCol = new Float32Array(MAX * 3);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(this.pPos, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(this.pCol, 3));
    this.particles = new THREE.Points(geo, new THREE.PointsMaterial({
      size: 2.6, vertexColors: true, transparent: true, opacity: 0.95,
      blending: THREE.AdditiveBlending, depthWrite: false,
    }));
    this.particles.frustumCulled = false;
    this.scene.add(this.particles);
    for (let i = 0; i < MAX; i++) this.pPos[i * 3 + 2] = 99999;

    // ビーム/トレーサープール（加算シリンダー）
    this.beams = [];
    const beamGeo = new THREE.CylinderGeometry(1, 1, 1, 6, 1, true);
    beamGeo.translate(0, 0.5, 0);
    for (let i = 0; i < 56; i++) {
      const m = new THREE.Mesh(beamGeo, new THREE.MeshBasicMaterial({
        color: 0xffffff, transparent: true, opacity: 0,
        blending: THREE.AdditiveBlending, depthWrite: false, fog: false,
      }));
      m.visible = false;
      m.frustumCulled = false;
      this.scene.add(m);
      this.beams.push({ mesh: m, life: 0, maxLife: 1 });
    }
    // 爆発フラッシュ球プール
    this.flashes = [];
    for (let i = 0; i < 24; i++) {
      const m = new THREE.Mesh(new THREE.SphereGeometry(1, 14, 10),
        new THREE.MeshBasicMaterial({
          color: 0xffc23d, transparent: true, opacity: 0,
          blending: THREE.AdditiveBlending, depthWrite: false, fog: false,
        }));
      m.visible = false;
      this.scene.add(m);
      this.flashes.push({ mesh: m, life: 0, maxLife: 1, scale: 1 });
    }
    // 敵弾プール
    this.bulletPool = [];
    for (let i = 0; i < 70; i++) {
      const m = new THREE.Mesh(new THREE.SphereGeometry(0.85, 8, 6),
        new THREE.MeshBasicMaterial({ color: 0xff5a2a, fog: false }));
      m.visible = false;
      this.scene.add(m);
      const halo = new THREE.Mesh(new THREE.SphereGeometry(1.7, 8, 6),
        new THREE.MeshBasicMaterial({
          color: 0xff2a1a, transparent: true, opacity: 0.3,
          blending: THREE.AdditiveBlending, depthWrite: false, fog: false,
        }));
      m.add(halo);
      this.bulletPool.push(m);
    }
  }

  _buildPlayerAndWingmen() {
    // コックピット視点のため自機モデルは表示しない（僚機のみ表示）。
    // 参照だけ保持し、visibleは常時falseに固定する。
    const shipModel = mergeStatic(createPlayerShip());
    this.playerShip = shipModel;
    this.playerShip.visible = false;
    this.rig.add(this.playerShip);
    // エンジン炎（加算コーン）
    this.engineFlames = [];
    for (const x of [-1.35, 0, 1.35]) {
      const flame = new THREE.Mesh(new THREE.ConeGeometry(0.2, 1.7, 8),
        new THREE.MeshBasicMaterial({
          color: 0x35e0ff, transparent: true, opacity: 0.4,
          blending: THREE.AdditiveBlending, depthWrite: false, fog: false,
        }));
      flame.position.set(x * 0.9, -3.3, -6.6);
      flame.rotation.x = Math.PI / 2;
      flame.visible = false; // 自機のエンジン炎も表示しない
      this.rig.add(flame);
      this.engineFlames.push(flame);
    }
    // 僚機5機
    this.wingmen = [];
    const offsets = [[-16, 3, -26], [16, 3, -26], [-30, 8, -48], [30, 8, -48], [0, 13, -62]];
    for (const [x, y, z] of offsets) {
      const w = this._coloredMerge(createPlayerShip());
      w.scale.setScalar(1.6);
      w.userData.offset = V3(x, y, z);
      this.scene.add(w);
      this.wingmen.push(w);
    }
  }

  // ---------------------------------------------------------- 演出ヘルパー
  explosion(pos, scale = 1, color = 0xffa03d) {
    const c = new THREE.Color(color);
    const n = Math.round(26 * scale);
    for (let i = 0; i < n; i++) {
      const idx = this.pHead; this.pHead = (this.pHead + 1) % this.pMax;
      const th = this.rand() * Math.PI * 2, ph = Math.acos(2 * this.rand() - 1);
      const sp = (9 + this.rand() * 30) * scale;
      this.pPos.set([pos.x, pos.y, pos.z], idx * 3);
      this.pVel.set([
        sp * Math.sin(ph) * Math.cos(th), sp * Math.cos(ph), sp * Math.sin(ph) * Math.sin(th),
      ], idx * 3);
      const mix = this.rand();
      this.pBaseCol.set([
        lerp(1, c.r, mix), lerp(0.92, c.g, mix), lerp(0.75, c.b, mix),
      ], idx * 3);
      this.pLife[idx] = this.pMaxLife[idx] = 0.5 + this.rand() * 0.9;
    }
    const f = this.flashes.find(x => x.life <= 0) || this.flashes[0];
    f.mesh.position.copy(pos);
    f.mesh.material.color.set(color);
    f.life = f.maxLife = 0.34;
    f.scale = 7 * scale;
    f.mesh.visible = true;
  }

  beam(from, to, color = 0x35e0ff, width = 0.32, life = 0.12) {
    const b = this.beams.find(x => x.life <= 0) || this.beams[0];
    const dir = to.clone().sub(from);
    const len = dir.length();
    b.mesh.position.copy(from);
    b.mesh.quaternion.setFromUnitVectors(V3(0, 1, 0), dir.normalize());
    b.mesh.scale.set(width, len, width);
    b.mesh.material.color.set(color);
    b.mesh.material.opacity = 0.9;
    b.life = b.maxLife = life;
    b.mesh.visible = true;
  }

  _updateEffects(dt) {
    for (let i = 0; i < this.pMax; i++) {
      if (this.pLife[i] <= 0) continue;
      this.pLife[i] -= dt;
      if (this.pLife[i] <= 0) { this.pPos[i * 3 + 2] = 99999; this.pCol.set([0, 0, 0], i * 3); continue; }
      const drag = Math.max(0, 1 - dt * 1.6);
      this.pVel[i * 3] *= drag; this.pVel[i * 3 + 1] *= drag; this.pVel[i * 3 + 2] *= drag;
      this.pPos[i * 3] += this.pVel[i * 3] * dt;
      this.pPos[i * 3 + 1] += this.pVel[i * 3 + 1] * dt;
      this.pPos[i * 3 + 2] += this.pVel[i * 3 + 2] * dt;
      const f = this.pLife[i] / this.pMaxLife[i];
      this.pCol.set([
        this.pBaseCol[i * 3] * f, this.pBaseCol[i * 3 + 1] * f, this.pBaseCol[i * 3 + 2] * f,
      ], i * 3);
    }
    this.particles.geometry.attributes.position.needsUpdate = true;
    this.particles.geometry.attributes.color.needsUpdate = true;
    for (const b of this.beams) {
      if (b.life <= 0) continue;
      b.life -= dt;
      b.mesh.material.opacity = 0.9 * Math.max(0, b.life / b.maxLife);
      if (b.life <= 0) b.mesh.visible = false;
    }
    for (const f of this.flashes) {
      if (f.life <= 0) continue;
      f.life -= dt;
      const t = 1 - Math.max(0, f.life / f.maxLife);
      const s = f.scale * (0.35 + t * 1.15);
      f.mesh.scale.setScalar(s);
      f.mesh.material.opacity = 0.75 * (1 - t);
      if (f.life <= 0) f.mesh.visible = false;
    }
  }

  // ---------------------------------------------------------- ターゲット/敵
  addTarget(opts) {
    const t = Object.assign({
      obj: null, radius: 4, hp: 30, maxHp: 30, score: 300, kind: 'enemy',
      alive: true, fireTimer: 2 + this.rand() * 3, canFire: false,
      update: null, onDestroy: null, fixedPos: null, invulnerable: false,
    }, opts);
    t.maxHp = t.hp;
    this.targets.push(t);
    return t;
  }

  targetPos(t, out = new THREE.Vector3()) {
    if (t.fixedPos) return out.copy(t.fixedPos);
    return t.obj.getWorldPosition(out);
  }

  damageTarget(t, dmg, byPlayer = true) {
    if (!t.alive || t.invulnerable) return false;
    t.hp -= dmg;
    const p = this.targetPos(t);
    this.explosion(p, 0.35, 0xffd23d);
    if (byPlayer) this.hooks.sfx?.('hit');
    if (t.hp <= 0) {
      t.alive = false;
      this.kills++;
      this.score += t.score;
      if (byPlayer) this.crewScores[0] += t.score;
      this.explosion(p, t.explodeScale || 1.4, 0xff7a1a);
      this.hooks.sfx?.('explosion', t.explodeScale || 1);
      this.hooks.onPopup?.(`+${t.score}`, p, '#ffd166');
      if (t.obj && t.hideOnDestroy !== false) {
        t.obj.visible = false;
        t.obj.userData.destroyed = true;
      }
      t.onDestroy?.(t);
      return true;
    }
    return false;
  }

  // 雑魚テンプレートを種類・色が偏らない順で選ぶ（n省略時は通し番号）
  _pickZako(n) {
    const seq = n ?? this._zakoSeq++;
    const type = ((seq % 5) + 5) % 5;
    const color = (((seq * 2 + Math.floor(seq / 5)) % 3) + 3) % 3;
    return this.zakoTemplates[type * 3 + color];
  }

  // 敵編隊（種類・色は混成）。倒せる感覚を優先した2モード:
  //  - approach: 艦隊を組んで正面からこちらへ来る。遠くからゆっくり近づき、
  //    射程内でしばらく滞在してから脇を抜けて離脱する（狙って倒せる）
  //  - cross: 自機の前を横切ってゆっくり過ぎる。横方向の流れを追って撃てる
  spawnFormation(count, opts = {}) {
    const mode = opts.mode || 'approach';
    const group = new THREE.Group();
    this.scene.add(group);
    (this.spawned ||= []).push(group);
    const members = [];
    // 大きめのV字/横列（艦隊感）。approachはV字、crossは横一列エシュロン
    // group +Z が進行方向。approachは先頭機が最前方のV字、
    // crossは進行方向（画面の横方向）に長く連なる横列エシュロン
    const offsets = mode === 'cross'
      ? [[0, 0, 66], [15, 6, 33], [-15, 6, 33], [30, 12, 0], [-30, 12, 0],
         [45, 18, -33], [-45, 18, -33], [8, -13, 50], [-8, -13, 50]]
      : [[0, 0, 0], [-30, 8, -24], [30, 8, -24], [-60, 16, -48], [60, 16, -48],
         [0, -18, -36], [-90, 24, -72], [90, 24, -72], [0, 26, -60]];
    for (let i = 0; i < count; i++) {
      const ship = this._pickZako().clone();
      ship.scale.setScalar(opts.scale || 5.2);
      group.add(ship);
      const t = this.addTarget({
        obj: ship, radius: 14.5, hp: opts.hp || 26, score: 400, kind: 'fighter',
        canFire: true, explodeScale: 1.1,
      });
      members.push({ ship, target: t, offset: V3(...offsets[i % offsets.length]) });
    }
    const form = {
      group, members, age: 0, dur: opts.dur || 26, mode,
      lateral: opts.lateral ?? (this.rand() - 0.5) * 70,
      vertical: opts.vertical ?? (this.rand() - 0.5) * 36,
      phase: this.rand() * 10,
      dir: opts.dir ?? (this.rand() < 0.5 ? -1 : 1), // crossの横切り方向
    };
    form.update = (dt) => {
      form.age += dt;
      const age = form.age;
      let anchor, heading, bank;
      if (mode === 'cross') {
        // 前方約200の距離を、横方向へゆっくり過ぎる（約13秒かけて横断）。
        // 射程内に長く留まるので、流れを追いながら次々倒せる。
        const span = 15;
        const p01 = clamp(age / span, 0, 1);
        const lat = form.dir * lerp(-235, 235, p01);
        const dist = 178 + Math.sin(p01 * Math.PI) * -32; // 中央で少し近づく
        anchor = this.playerPos.clone()
          .addScaledVector(this.forward, dist)
          .addScaledVector(this.right, lat)
          .addScaledVector(this.up, form.vertical + Math.sin(age * 0.5 + form.phase) * 9);
        heading = this.right.clone().multiplyScalar(form.dir)
          .addScaledVector(this.forward, -0.12).normalize();
        bank = form.dir * 0.32 + Math.sin(age * 0.8 + form.phase) * 0.12;
        if (age > span + 1.5) {
          for (const m of members) if (m.target.alive) m.target.alive = false;
          group.visible = false;
          return false;
        }
      } else {
        // approach: 正面遠方から艦隊で接近 → 射程内で滞在 → 脇を抜けて離脱。
        // 接近はゆっくり（約9秒）、滞在は約6秒。2波目も同じリズムで来る。
        const cycLen = 19;
        const cycT = age % cycLen;
        const wave = Math.floor(age / cycLen);
        let dist;
        if (cycT < 9) {
          // 遠方620→射程150へ、最初速く後半ゆっくり（狙いが定まる）
          const k = cycT / 9;
          dist = lerp(wave === 0 ? 640 : 430, 128, 1 - Math.pow(1 - k, 1.7));
        } else if (cycT < 15) {
          // 射程内でゆっくり前進しながら滞在（倒しどころ）
          dist = lerp(128, 92, (cycT - 9) / 6);
        } else {
          // 脇を抜けて後方へ離脱し、次の波へ
          dist = lerp(92, -190, (cycT - 15) / 4);
        }
        if (age > form.dur) dist += (age - form.dur) * 150;
        const weave = Math.sin(age * 0.42 + form.phase) * 22;
        const passSide = cycT >= 15 ? form.dir * smoothstep(15, 17.5, cycT) * 85 : 0;
        anchor = this.playerPos.clone()
          .addScaledVector(this.forward, dist)
          .addScaledVector(this.right, form.lateral + weave + passSide)
          .addScaledVector(this.up, form.vertical + Math.cos(age * 0.34 + form.phase) * 10);
        heading = this.forward.clone().negate()
          .addScaledVector(this.right, Math.cos(age * 0.42 + form.phase) * 0.16).normalize();
        bank = clamp(-Math.cos(age * 0.42 + form.phase) * 0.55, -0.7, 0.7);
        if (age > form.dur + 3.5) {
          for (const m of members) if (m.target.alive) m.target.alive = false;
          group.visible = false;
          return false;
        }
      }
      const prev = group.position.clone();
      if (!form.snapped) { group.position.copy(anchor); form.snapped = true; }
      else group.position.lerp(anchor, Math.min(1, dt * 2.6));
      // 機首はモードごとの進行方向 + バンク（crossは横向きに飛ぶ）
      const look = group.position.clone().add(heading);
      group.lookAt(look);
      group.rotateZ(bank);
      for (const m of members) {
        m.ship.position.copy(m.offset);
        m.ship.rotation.z = Math.sin(age * 1.4 + m.offset.x) * 0.22;
        m.ship.rotation.y = 0; // group +Z が進行方向、モデル正面も+Z
      }
      return true;
    };
    this.updaters.push(form.update);
    return form;
  }

  spawnDrones(count, cuts = [8]) {
    const drones = [];
    for (let i = 0; i < count; i++) {
      const ship = this.droneTemplates[(i + this._zakoSeq) % 3].clone(); // 色3バリエーション混成
      ship.scale.setScalar(3.4);
      this.scene.add(ship);
      (this.spawned ||= []).push(ship);
      const t = this.addTarget({
        obj: ship, radius: 5.6, hp: 20, score: 300, kind: 'drone',
        canFire: true, explodeScale: 0.8,
      });
      const d = {
        ship, target: t, age: -i * 0.55,
        lat: (this.rand() - 0.5) * 46, ver: (this.rand() - 0.5) * 30,
        phase: this.rand() * 10,
      };
      d.update = (dt) => {
        if (!t.alive) return false;
        d.age += dt;
        if (d.age < 0) { ship.visible = false; return true; }
        ship.visible = true; ship.userData.destroyed = false;
        const cyc = (d.age % 11) / 11;
        const startDist = d.age < 11 ? 420 : 230;
        let dist = cyc < 0.6 ? lerp(startDist, -40, cyc / 0.6) : lerp(-40, 230, (cyc - 0.6) / 0.4);
        if (d.age > 40) dist += (d.age - 40) * 160; // 離脱
        ship.scale.setScalar(3.4 * Math.min(1, d.age / 1.2));
        const anchor = this.playerPos.clone()
          .addScaledVector(this.forward, dist)
          .addScaledVector(this.right, d.lat + Math.sin(d.age * 1.6 + d.phase) * 12)
          .addScaledVector(this.up, d.ver + Math.cos(d.age * 1.3 + d.phase) * 8);
        if (!d.snapped) { ship.position.copy(anchor); d.snapped = true; }
        else ship.position.lerp(anchor, Math.min(1, dt * 3));
        ship.lookAt(this.playerPos);
        ship.rotateZ(Math.sin(d.age * 2.2 + d.phase) * 0.7);
        return d.age < 43;
      };
      drones.push(d);
      this.updaters.push(d.update);
    }
    return drones;
  }

  // 艦内障害物（破壊可能コンテナ + 回避必須クレーン）
  spawnTunnelObstacles(zList, opts = {}) {
    for (const z of zList) {
      const side = this.rand() < 0.5 ? -1 : 1;
      const lat = side * (7 + this.rand() * 8);
      const ver = (this.rand() - 0.5) * 16;
      const g = new THREE.Group();
      g.position.set(lat, ver, z);
      const s = 6 + this.rand() * 4;
      box(g, s, s * 0.8, s * 1.3, mat(0x747b85, { metalness: 0.5, roughness: 0.45 }), 0, 0, 0);
      box(g, s + 0.4, 1.1, s * 1.3 + 0.4, glow(0xff7a1a, 1.3), 0, s * 0.28, 0);
      box(g, s * 0.6, s * 0.5, 1.2, mat(0x3a3f47, { metalness: 0.5, roughness: 0.45 }), 0, 0, s * 0.68);
      this.scene.add(g);
      (this.spawned ||= []).push(g);
      const t = this.addTarget({
        obj: g, radius: s * 0.85, hp: 36, score: 350, kind: 'obstacle', explodeScale: 1.2,
      });
      t.collide = { lat, ver, z, r: s * 0.75, hit: false };
      this.colliders.push(t);
    }
  }

  spawnDebris(zList) {
    for (const z of zList) {
      const lat = (this.rand() - 0.5) * 26, ver = (this.rand() - 0.5) * 22;
      const rock = new THREE.Mesh(new THREE.IcosahedronGeometry(3.4 + this.rand() * 2.6, 0),
        mat(0x6a7078, { roughness: 0.9 }));
      rock.position.set(lat, ver, z);
      rock.rotation.set(this.rand() * 3, this.rand() * 3, 0);
      this.scene.add(rock);
      (this.spawned ||= []).push(rock);
      const t = this.addTarget({
        obj: rock, radius: 5.4, hp: 26, score: 300, kind: 'debris', explodeScale: 1,
      });
      t.collide = { lat, ver, z, r: 4.6, hit: false };
      this.colliders.push(t);
      const spin = (this.rand() - 0.5) * 1.6;
      this.updaters.push((dt) => {
        if (!t.alive) return false;
        rock.rotation.x += spin * dt; rock.rotation.y += spin * 0.7 * dt;
        return true;
      });
    }
  }

  // ---------------------------------------------------------- カット進行
  start(fromCut = 0, offsetSec = 0) {
    this.mode = 'playing';
    this.time = this.cutStartTime[fromCut] + offsetSec;
    this.cutIndex = -1;
    this.score = 0; this.hull = 100; this.plasma = 0;
    this.kills = 0; this.shots = 0; this.hits = 0;
    this.crewScores = [0, 0, 0, 0, 0, 0];
    for (const o of this.spawned || []) this.scene.remove(o);
    for (const b of this.bullets || []) b.mesh.visible = false;
    this.spawned = [];
    this.targets = []; this.bullets = []; this.updaters = []; this.colliders = [];
    this.spawnQueue = [];
    this.shieldGensAlive = 2;
    this.coreHp = 900; this.coolingAlive = 4;
    this.finaleStarted = false;
    this.finaleDread.visible = true;
    this._warpShocked = false;
    this._speedSmooth = 0;
    this._prevRailPos = null;
    this._resetVentVisual();
    this._applyReveal(this.time);
    this._smoothLook = null;
    this._smoothLookDir = null;
    this._frameRight = null;
    this._shakeOff = { x: 0, y: 0 };
    this._wingSnap = true;
    this._setupStaticTargets();
    this._enterCut(this._uAtTime(this.time).cut, true);
  }

  _setupStaticTargets() {
    // 中型敵母艦の破壊可能部位（船体は無敵。砲台・ポッド・塔・タンクを叩く）
    this.mediumCarrierParts.forEach(({ node, meta, scale }) => {
      node.visible = true;
      node.userData.destroyed = false;
      this.addTarget({
        obj: node, radius: meta.radius * scale, hp: meta.hp, score: meta.score,
        kind: meta.kind, canFire: meta.canFire,
        explodeScale: meta.explodeScale, cutGate: 3,
        // 破壊直後に暗い煙パーティクルを重ねる
        onDestroy: (t) => {
          const p = this.targetPos(t);
          setTimeout(() => this.explosion(p, meta.explodeScale * 0.8, 0x555b63), 130);
        },
      });
    });
    // 母船砲塔（×6スケールに合わせて半径拡大）
    this.dreadTurretObjs.forEach((clone) => {
      clone.visible = true;
      this.addTarget({
        obj: clone, radius: 44, hp: 60, score: 700, kind: 'turret',
        canFire: true, explodeScale: 2.2, cutGate: 4,
      });
    });
    // 通気口シールド発生器×2（破壊で通気口のバリアが消え、格子を撃てる）
    this.shieldGenObjs.forEach((clone) => {
      clone.visible = true;
      this.addTarget({
        obj: clone, radius: 96, hp: 320, score: 3000, kind: 'shieldGen',
        explodeScale: 4.2, cutGate: 4, hideOnDestroy: false,
        onDestroy: () => {
          this.shieldGensAlive--;
          clone.visible = false;
          if (this.shieldGensAlive <= 0) {
            this.shieldBubble.visible = false;
            this.bayBarrier.visible = false;
            if (this.ventTarget) this.ventTarget.invulnerable = false;
            this.explosion(BAY_POS, 6, 0xff7a1a);
            this.hooks.onCue?.('slice_shield_down');
            this.hooks.onBanner?.('VENT EXPOSED', '通気口シールド消滅 — 格子を撃ち壊して突入せよ');
            this.score += 2000;
          }
        },
      });
    });
    this.shieldBubble.visible = true;
    this.bayBarrier.visible = true;
    // 通気口の格子（シールドが生きている間は無敵。壊し切れなくても
    // カット6で味方の集中砲火が開く救済あり。進行は止まらない）
    this.ventTarget = this.addTarget({
      obj: this.ventGroup, fixedPos: BAY_POS.clone(),
      radius: VENT_R, hp: 240, score: 3000, kind: 'ventGrate',
      explodeScale: 3.6, cutGate: 4, hideOnDestroy: false,
      invulnerable: this.shieldGensAlive > 0,
      onDestroy: () => this._breakVentGrate(),
    });
    // 格納庫デッキ: 駐機中の敵機 + 燃料タンク
    for (const ship of this.parkedFighters) {
      ship.visible = true; ship.userData.destroyed = false;
      this.addTarget({
        obj: ship, radius: 8, hp: 30, score: 450, kind: 'parked',
        explodeScale: 1.3, cutGate: 6,
      });
    }
    for (const tank of this.fuelTanks) {
      tank.visible = true; tank.userData.destroyed = false;
      this.addTarget({
        obj: tank, radius: 8.5, hp: 45, score: 900, kind: 'fuelTank',
        explodeScale: 2.6, cutGate: 6,
        onDestroy: () => { this.shake = Math.max(this.shake, 0.5); },
      });
    }
    // 内部ハッチ（撃って破壊。壊し切れなくても味方の集中砲火で開く救済あり）
    this.innerDoor.broken = false;
    this._doorRescue = false;
    for (const { plate, home } of this.innerDoor.plates) {
      plate.visible = true;
      plate.position.copy(home);
      plate.rotation.set(0, 0, 0);
    }
    this.doorTarget = this.addTarget({
      obj: this.innerDoor.group, fixedPos: V3(0, 0, INNER_DOOR_Z),
      radius: 30, hp: 300, score: 2500, kind: 'innerDoor',
      explodeScale: 3.4, cutGate: 6, hideOnDestroy: false,
      onDestroy: () => this._breakInnerDoor(),
    });
    // 船内工場: 作りかけの雑魚（コンベア上）+ ロボットアーム基部 + 動力ノード
    for (const { unit } of this.factoryMovers) {
      unit.visible = true; unit.userData.destroyed = false;
      this.addTarget({
        obj: unit, radius: 8.5, hp: 42, score: 600, kind: 'factoryUnit',
        explodeScale: 1.4, cutGate: 8,
      });
    }
    for (const arm of this.robotArms) {
      arm.base.visible = true; arm.base.userData.destroyed = false;
      this.addTarget({
        obj: arm.base, radius: 8, hp: 75, score: 800, kind: 'robotArm',
        explodeScale: 1.7, cutGate: 8,
      });
    }
    for (const node of this.factoryNodes) {
      node.visible = true; node.userData.destroyed = false;
      this.addTarget({
        obj: node, radius: 8, hp: 55, score: 1000, kind: 'factoryNode',
        explodeScale: 2.0, cutGate: 8,
      });
    }
    // 冷却装置
    this.coolingUnits.forEach((unit) => {
      unit.visible = true; unit.userData.destroyed = false;
      this.addTarget({
        obj: unit, radius: 10, hp: 85, score: 1200, kind: 'cooling',
        explodeScale: 1.8, cutGate: 9,
        onDestroy: () => { this.coolingAlive--; },
      });
    });
    // 弱点コア（露出サイクルで invulnerable 切替）
    this.coreTarget = this.addTarget({
      obj: this.coreGroup, fixedPos: CORE_POS.clone(), radius: 17, hp: 900,
      score: 10000, kind: 'core', explodeScale: 4, cutGate: 9, hideOnDestroy: false,
      onDestroy: () => {
        this.coreHp = 0;
        this.explosion(CORE_POS, 6, 0xffd23d);
        this.shake = Math.max(this.shake, 1.2);
        this.hooks.sfx?.('explosion', 3);
      },
    });
  }

  // 内部ハッチ破壊: プレートが吹き飛んで進路が開く
  _breakInnerDoor() {
    if (this.innerDoor.broken) return;
    this.innerDoor.broken = true;
    const center = V3(0, 0, INNER_DOOR_Z);
    this.explosion(center, 4.5, 0xffd23d);
    this.explosion(center.clone().add(V3(-18, 12, 4)), 2.6, 0xff7a1a);
    this.explosion(center.clone().add(V3(18, -12, 4)), 2.6, 0xff7a1a);
    this.shake = Math.max(this.shake, 0.85);
    this.hooks.sfx?.('explosion', 2.6);
    this.hooks.onCue?.('slice_hatch_down');
    this.hooks.onBanner?.('HATCH BREACHED', this._doorRescue
      ? '味方の集中砲火でハッチ破壊 — 工場へ進め'
      : '内部ハッチ破壊 — 船内工場へ進め');
    for (const { plate, home } of this.innerDoor.plates) {
      const vel = V3(Math.sign(home.x) * (16 + this.rand() * 12),
        Math.sign(home.y) * (10 + this.rand() * 10), -26 - this.rand() * 18);
      const spin = V3((this.rand() - 0.5) * 3.2, (this.rand() - 0.5) * 3.2, (this.rand() - 0.5) * 2);
      let age = 0;
      this.updaters.push((dt) => {
        age += dt;
        plate.position.addScaledVector(vel, dt);
        plate.rotation.x += spin.x * dt;
        plate.rotation.y += spin.y * dt;
        plate.rotation.z += spin.z * dt;
        if (age > 1.6) { plate.visible = false; return false; }
        return true;
      });
    }
  }

  _schedule(atCutTime, fn) { this.spawnQueue.push({ at: atCutTime, fn, done: false }); }

  _enterCut(ci, jump = false) {
    this.cutIndex = ci;
    const cut = CUTS[ci];
    this.hooks.onBanner?.(cut.en, cut.jp);
    this.hooks.onCue?.(cut.cue);
    this.hooks.onBgm?.(cut.bgm);
    const t0 = this.cutStartTime[ci];
    const at = (sec, fn) => this._schedule(t0 + sec, fn);
    // 表示の切り替えはしない。全ジオメトリ常時表示で、場面はレール移動だけで繋がる。
    if (ci === 0) {
      // カタパルト: 充填の溜め→発進の加速音
      at(0.25, () => this.hooks.sfx?.('catapultCharge'));
      at(5.4, () => this.hooks.sfx?.('catapultLaunch'));
    }
    if (ci === 1) {
      // 味方空間を抜ける頃、前を横切る最初の敵編隊（徐々に敵が増える）
      at(10.5, () => this.spawnFormation(6, { mode: 'cross', vertical: 16 }));
    }
    if (ci === 2) {
      // 艦隊を組んで正面から来る第1波 + 前をゆっくり過ぎる横切り編隊
      at(0.5, () => this.spawnFormation(7, { mode: 'approach', dur: 24 }));
      at(6.5, () => this.spawnFormation(6, { mode: 'cross', vertical: -12 }));
    }
    if (ci === 3) {
      at(1.5, () => this.spawnFormation(6, { mode: 'cross', vertical: 20 }));
      at(9, () => this.spawnFormation(6, { mode: 'approach', dur: 16, lateral: 36, scale: 3.0 }));
      // カット4終盤: 巨大母船ワープアウトの警告＋音
      at(WARP_T0 - t0 + 0.4, () => {
        this.hooks.onCue?.('slice_warp');
        this.hooks.sfx?.('warp');
        this.hooks.onBanner?.('WARP SIGNATURE', '大規模ワープ反応 — 巨大な何かが出現する');
      });
    }
    if (ci === 4) {
      at(1, () => this.spawnFormation(7, { mode: 'approach', dur: 22 }));
      at(10, () => this.spawnFormation(5, { mode: 'cross', vertical: 30 }));
    }
    if (ci === 5) {
      at(0.5, () => this.spawnFormation(5, { mode: 'approach', dur: 10, lateral: 30, vertical: 14 }));
      if (this.shieldGensAlive > 0) {
        // 救済: 発生器を壊し切れていなくても味方艦隊の集中砲火で落とす（進行は止まらない）
        at(0.9, () => {
          for (const t of this.targets.filter(x => x.kind === 'shieldGen' && x.alive)) {
            const p = this.targetPos(t);
            this.beam(p.clone().add(V3(-420, 190, 320)), p, 0x35e0ff, 2.2, 0.5);
            this.damageTarget(t, 9999, false);
          }
        });
      }
    }
    if (ci === 6) {
      at(1.5, () => this.spawnDrones(6, [6, 7]));
    }
    if (ci === 8) {
      at(1, () => this.spawnDrones(8, [8, 9]));
      this.spawnTunnelObstacles([-2760, -2900], { factory: true });
    }
    if (ci === 10) {
      this.spawnDebris([-3400, -3500, -3580, -3660, -3730]);
      this.spawnTunnelObstacles([-3440, -3620]);
    }
    if (ci === 11 && !this.finaleStarted) {
      this.finaleStarted = true;
      this._finaleExplosion();
    }
    if (jump) {
      // ジャンプ開始時はそのカットのスポーンを即実行
      for (const q of this.spawnQueue) {
        if (!q.done && q.at <= this.time + 0.01) { q.done = true; q.fn(); }
      }
    }
  }

  _finaleExplosion() {
    const center = this.finaleDread.position.clone();
    let n = 0;
    const iv = setInterval(() => {
      if (this.mode !== 'playing') { clearInterval(iv); return; }
      const p = center.clone().add(V3(
        (this.rand() - 0.5) * 1900, (this.rand() - 0.5) * 1900, (this.rand() - 0.5) * 420));
      this.explosion(p, 9 + this.rand() * 9, this.rand() < 0.4 ? 0xffd23d : 0xff7a1a);
      if (n % 3 === 0) this.hooks.sfx?.('explosion', 2.4);
      if (++n > 26) {
        clearInterval(iv);
        this.explosion(center, 46, 0xfff2cc);
        this.shake = Math.max(this.shake, 0.9);
        this.finaleDread.visible = false;
        // 残骸
        for (let i = 0; i < 40; i++) {
          const rock = new THREE.Mesh(new THREE.IcosahedronGeometry(2 + this.rand() * 7, 0),
            mat(0x565d66, { roughness: 0.8 }));
          rock.position.copy(center).add(V3(
            (this.rand() - 0.5) * 1700, (this.rand() - 0.5) * 1700, (this.rand() - 0.5) * 520));
          rock.userData.vel = V3((this.rand() - 0.5) * 14, (this.rand() - 0.5) * 14, (this.rand() - 0.5) * 8);
          this.scene.add(rock);
          (this.spawned ||= []).push(rock);
          this.updaters.push((dt) => {
            rock.position.addScaledVector(rock.userData.vel, dt);
            rock.rotation.x += dt * 0.4; rock.rotation.y += dt * 0.3;
            return this.mode === 'playing';
          });
        }
      }
    }, 260);
  }

  // ---------------------------------------------------------- メイン更新
  resize() {
    const w = this.canvas.clientWidth || window.innerWidth;
    const h = this.canvas.clientHeight || window.innerHeight;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  }

  _loop(now) {
    this._raf = requestAnimationFrame((t) => this._loop(t));
    let dt = Math.max(0, Math.min(0.05, (now - this._last) / 1000));
    this._last = now;
    if (this.mode === 'playing') {
      const steps = Math.max(1, Math.round(this.speedMul));
      for (let i = 0; i < steps && this.mode === 'playing'; i++) {
        this._update(dt * this.speedMul / steps);
      }
    } else if (this.mode === 'attract') {
      this._updateAttract(dt);
      this._updateEffects(dt);
      this._updateFleetBattle(dt, true);
    } else {
      this._updateEffects(dt);
    }
    this.renderer.render(this.scene, this.camera);
  }

  _updateAttract(dt) {
    const t = performance.now() / 1000;
    // アトラクトでは母船が見えてよい（ワープ済み・全表示）
    this._applyReveal(0, true);
    this.faderSled.set(0);
    if (this._ventBroken) this._resetVentVisual();
    this.shieldBubble.visible = true;
    this.bayBarrier.visible = true;
    this.finaleDread.visible = true;
    this._catapultClock += dt;
    this._updateDust(dt, 26, 0.22);
    const a = t * 0.07;
    this.rig.position.set(Math.sin(a) * 2100, 520 + Math.sin(t * 0.11) * 180, DREAD_POS.z + Math.cos(a) * 2100);
    const lookM = new THREE.Matrix4().lookAt(
      this.rig.position, V3(DREAD_POS.x, DREAD_POS.y + 20, DREAD_POS.z), V3(0, 1, 0));
    this.rig.quaternion.setFromRotationMatrix(lookM);
    this.camera.rotation.set(0, 0, 0);
    this.playerPos = this.rig.position.clone();
    this.forward = V3(0, 0, -1); this.right = V3(1, 0, 0); this.up = V3(0, 1, 0);
    this._animateShips(dt, t);
    this._updateSwarm(dt, t, true);
  }

  _animateShips(dt, t) {
    // カタパルト発進: 左右レーンから味方小型機が次々加速して飛び出す。
    // レーン内はカタパルト加速（緩→急）、出口を過ぎたら外側へ散開する。
    if (this.catapultGroup.visible) {
      const playerZ = this.playerPos ? this.playerPos.z : 300;
      for (const c of this.catapultCraft) {
        const p01 = (((this._catapultClock ?? t) / c.cycle) + c.phase) % 1;
        const accel = p01 * p01 * (0.35 + 0.65 * p01); // カタパルト加速
        // 自機の少し後ろから加速して追い越し、前方へ散開する波を繰り返す
        const z = Math.min(322, playerZ + 78 - accel * 430);
        const out = Math.max(0, (p01 - 0.62) / 0.38);    // 前方での散開
        const x = c.laneX + Math.sign(c.laneX) * out * out * 190;
        const y = c.laneY + out * out * 85 * c.veer + Math.sin(p01 * 9 + c.phase * 20) * 0.7;
        c.ship.position.set(x, y, z);
        c.ship.rotation.set(-out * 0.35 * c.veer, Math.PI + Math.sign(c.laneX) * out * 0.55,
          Math.sign(c.laneX) * out * 0.8);
        const s = 2.3 * Math.min(1, p01 / 0.03) * (p01 > 0.96 ? Math.max(0, (1 - p01) / 0.04) : 1);
        c.ship.scale.setScalar(Math.max(0.001, s));
        c.flame.scale.set(1, 0.5 + accel * 1.5, 1);
        c.flame.material.opacity = 0.28 + accel * 0.4;
      }
    }
    // 味方パトロール艦: 経路から離れた軌道を飛び回る（倒せない距離・非ターゲット）
    if (this.allyPatrolGroup.visible) {
      for (const p of this.allyPatrol) {
        const a = p.phase + t * p.speed;
        const pos = V3(
          p.center.x + Math.cos(a) * p.radius,
          p.center.y + Math.sin(a * 1.7 + p.phase) * 42,
          p.center.z + Math.sin(a) * p.radius * 0.72);
        const ahead = V3(
          p.center.x + Math.cos(a + 0.05 * Math.sign(p.speed)) * p.radius,
          pos.y,
          p.center.z + Math.sin(a + 0.05 * Math.sign(p.speed)) * p.radius * 0.72);
        p.ship.position.copy(pos);
        p.ship.lookAt(ahead);
        p.ship.rotateZ(p.tilt * Math.sign(p.speed));
      }
    }
    // シールド発生器リング回転・ハッチ・コアリング等の常時アニメ
    for (const sg of this.shieldGenObjs) {
      if (!sg.visible) continue;
      sg.traverse(o => {
        if (o.name.includes('shieldRingA')) o.rotation.y += dt * 0.9;
        if (o.name.includes('shieldRingB')) o.rotation.y -= dt * 1.4;
      });
    }
    const pulse = 1 + Math.sin(t * 4.2) * 0.05;
    this.coreMesh.scale.setScalar(pulse);
    for (const { ring, speed, axis } of this.coreRings) {
      if (axis === 0) ring.rotation.z += speed * dt;
      else if (axis === 1) ring.rotation.x += speed * dt;
      else ring.rotation.y += speed * dt;
    }
    const warpK = this.mode === 'attract' ? 1 : (this._warpFactor ?? 1);
    if (this.shieldBubble.visible) {
      this.shieldBubble.material.opacity = (0.02 + Math.sin(t * 2.6) * 0.008) * warpK;
      this.shieldBubble.rotation.y += dt * 0.05;
    }
    if (this.bayBarrier.visible) {
      this.bayBarrier.children.forEach((child, i) => {
        child.material.opacity = (i === 0
          ? 0.13 + Math.sin(t * 5.2) * 0.05
          : 0.32 + Math.sin(t * 5.2 + 1) * 0.14) * warpK;
      });
    }
    // 通気口ファン回転＋熱気の脈動
    if (!this._ventBroken) {
      this.ventFan.rotation.z -= dt * this._fanSpeed;
    }
    if (this.ventHeat) {
      this.ventHeat.material.opacity = (0.16 + Math.sin(t * 6.3) * 0.06) * warpK;
    }
    // 船内工場: コンベア搬送・ロボットアーム・吊り船体
    if (this.interiorGroup.visible) {
      for (const { unit, offset } of this.factoryMovers) {
        const cyc = (offset + t * 13) % 378;
        unit.position.z = -2662 - cyc;
        const fade = Math.min(1, cyc / 26, (378 - cyc) / 26);
        unit.scale.setScalar(Math.max(0.001, fade));
      }
      for (const arm of this.robotArms) {
        arm.shoulder.rotation.z = arm.side * (0.55 + Math.sin(t * 0.7 + arm.phase) * 0.22);
        arm.shoulder.rotation.y = Math.sin(t * 0.45 + arm.phase * 1.3) * 0.5;
        arm.elbow.rotation.z = -arm.side * (1.15 + Math.sin(t * 0.9 + arm.phase) * 0.3);
      }
      for (const { unit, offset } of this.hangingHulls) {
        const cyc = (offset + t * 9) % 330;
        unit.position.z = -2680 - cyc;
        const fade = Math.min(1, cyc / 24, (330 - cyc) / 24);
        unit.scale.setScalar(Math.max(0.001, fade));
        unit.rotation.z = Math.sin(t * 0.8 + offset) * 0.05;
      }
    }
  }


  _update(dt) {
    this.time += dt;
    const t = this.time;
    if (t >= TOTAL_TIME || this.hull <= 0) { this._finish(); return; }
    const { u, cut, local } = this._uAtTime(t);
    if (cut !== this.cutIndex) this._enterCut(cut);
    for (const q of this.spawnQueue) {
      if (!q.done && q.at <= t) { q.done = true; q.fn(); }
    }
    // 敵密度・ワープアウト・フォグの連続変化（表示切替はしない）
    this._applyReveal(t);
    if (!this._warpShocked && this._warpFactor > 0.55 && t < WARP_T1 + 2) {
      this._warpShocked = true; // ワープ衝撃波で軽く揺れる（カメラは跳ねない）
      this.shake = Math.max(this.shake, 0.55);
    }
    // カタパルト／通気口の加速包絡（G感・FOV・振動・音に使う）
    this._catapultSurge = cut === 0
      ? smoothstep(0.3, 0.65, local) * (1 - smoothstep(0.88, 1, local)) : 0;
    this._catapultCharge = cut === 0 ? (1 - smoothstep(0.25, 0.5, local)) : 0;
    this._ventSurge = cut === 5
      ? smoothstep(0.32, 0.68, local) * (1 - smoothstep(0.86, 1, local)) : 0;
    this._catapultClock += dt * (1 + this._catapultSurge * 1.7);

    // --- レール姿勢 ---
    const pos = this.curve.getPointAt(u);
    // レール実速度（疾走感の源泉。FOV・塵・スピードライン・風切り音に連動）
    if (this._prevRailPos && dt > 0) {
      const instSpeed = pos.distanceTo(this._prevRailPos) / dt;
      this._speedSmooth = lerp(this._speedSmooth || instSpeed, instSpeed,
        1 - Math.exp(-dt * 2.6));
    }
    this._prevRailPos = pos.clone();
    const speedNorm = clamp((this._speedSmooth - 16) / 145, 0, 1);
    this._speedNorm = speedNorm;
    this._rush = clamp(speedNorm + this._catapultSurge * 0.72
      + this._ventSurge * 0.55, 0, 1);
    const ahead = this.curve.getPointAt(Math.min(1, u + 0.004));
    const tangent = ahead.clone().sub(pos).normalize();
    const ahead2 = this.curve.getPointAt(Math.min(1, u + 0.012));
    const tangent2 = ahead2.clone().sub(ahead).normalize();
    // 曲率からバンク
    const turn = new THREE.Vector3().crossVectors(tangent, tangent2).y;
    // 室内（格納庫〜脱出）は水平を保つ。ゲインは位置で連続に変え、
    // カット境界でバンクが跳ねないようにする（酔い対策）
    const inside = smoothstep(-1780, -2080, pos.z) * (1 - smoothstep(-3720, -3920, pos.z));
    const bankGain = lerp(95, 26, inside);
    const bankTarget = clamp(turn * bankGain, -0.38, 0.38);
    this.bank = lerp(this.bank || 0, bankTarget, 1 - Math.exp(-dt * 2.1));

    // 操縦者オフセット（回避）
    const steer = this.input;
    this.steerPos = this.steerPos || { x: 0, y: 0 };
    this.steerPos.x = lerp(this.steerPos.x, steer.steerX * 10.5, Math.min(1, dt * 5));
    this.steerPos.y = lerp(this.steerPos.y, steer.steerY * 6.5, Math.min(1, dt * 5));

    // 右・上フレームは前フレームから連続に運ぶ（平行移動）。
    // レールが真上/真下を向く区間で worldUp との外積が退化し、
    // 上方向が瞬時に反転して画面が跳ねるのを防ぐ。
    const worldUp = V3(0, 1, 0);
    const desiredRight = new THREE.Vector3().crossVectors(tangent, worldUp);
    if (!this._frameRight) {
      this._frameRight = desiredRight.lengthSq() > 0.01
        ? desiredRight.clone().normalize() : V3(1, 0, 0);
    } else if (desiredRight.lengthSq() > 0.04) {
      desiredRight.normalize();
      if (desiredRight.dot(this._frameRight) < 0) desiredRight.negate();
      this._frameRight.lerp(desiredRight, 1 - Math.exp(-dt * 3.5));
    }
    const right = this._frameRight.clone()
      .addScaledVector(tangent, -this._frameRight.dot(tangent));
    if (right.lengthSq() < 0.001) right.set(1, 0, 0);
    right.normalize();
    this._frameRight.copy(right);
    const up = new THREE.Vector3().crossVectors(right, tangent).normalize();
    this.forward = tangent; this.right = right; this.up = up;
    this.playerPos = pos.clone()
      .addScaledVector(right, this.steerPos.x)
      .addScaledVector(up, this.steerPos.y);
    this.rig.position.copy(this.playerPos);

    // 視線: 基本は進行方向、カットにより対象へバイアス。
    // バイアスはカット境界の前後で包絡（数秒かけて入って抜ける）にし、
    // 視線ターゲット自体も低域通過して、境界で視界がパッと振れないようにする。
    let lookTarget = pos.clone().addScaledVector(tangent, 120);
    const localSec = local * CUTS[cut].dur;
    const env = cutEnvelope(localSec, CUTS[cut].dur, 3.2);
    const bias = (target, w) => { lookTarget.lerp(target, w * env); };
    if (cut === 3) {
      // 通り抜ける中型母艦へ視線を少し振る（母艦間もクロスフェード）
      const f = clamp(local * 4, 0, 3.999);
      const i0 = Math.floor(f);
      const mcPos = MEDIUM_CARRIERS[i0].pos.clone()
        .lerp(MEDIUM_CARRIERS[Math.min(3, i0 + 1)].pos, smoothstep(0.55, 1, f - i0));
      bias(mcPos, 0.34);
    }
    if (cut === 1) bias(V3(-200, 25, -950), 0.1); // 味方母艦群の方へ少しだけ
    // ワープアウト中は視線を母船へ滑らかに引き寄せる（絶望感を見せる）
    const warpLook = smoothstep(WARP_T0 - 1.5, WARP_T0 + 2.5, t)
      * (1 - smoothstep(66, 70, t));
    if (warpLook > 0) lookTarget.lerp(DREAD_POS, warpLook * 0.22);
    if (cut === 4) bias(DREAD_POS, 0.55);
    if (cut === 5) bias(BAY_POS, 0.55);
    if (cut === 7) bias(V3(0, 0, INNER_DOOR_Z), 0.55);
    if (cut === 9) bias(CORE_POS, 0.7);
    if (cut === 11) bias(this.finaleDread.position, 0.55);
    // 視線は「点」ではなく「方向」を滑らかにする（点の遅れが自機に近づくと
    // 方向が急旋回して気持ち悪くなるため）
    const lookDir = lookTarget.sub(this.playerPos).normalize();
    if (!this._smoothLookDir) this._smoothLookDir = lookDir.clone();
    this._smoothLookDir.lerp(lookDir, 1 - Math.exp(-dt * 3.0)).normalize();
    this._smoothLook = this.playerPos.clone().addScaledVector(this._smoothLookDir, 160);
    const lookM = new THREE.Matrix4().lookAt(this.playerPos, this._smoothLook, up);
    this.rig.quaternion.setFromRotationMatrix(lookM);
    this.rig.rotateZ(this.bank + this.steerPos.x * -0.012);
    this.rig.updateMatrixWorld(true);
    // 照準（ジャイロ/マウス）+ 振動（振動オフセットも低域通過して滑らかに）
    this.shake = Math.max(0, this.shake - dt * 1.8);
    // 微振動: 速度・カタパルトG・通気口の乱流・脱出で増える（酔わない程度）
    const shakeFloor = Math.max(
      speedNorm * 0.13,
      this._catapultSurge * 0.42 + this._catapultCharge * 0.1,
      this._ventSurge * 0.3,
      cut === 10 ? env * 0.22 : 0);
    const shakeAmp = Math.max(this.shake, shakeFloor);
    this._shakeOff = this._shakeOff || { x: 0, y: 0 };
    const shK = 1 - Math.exp(-dt * 18);
    this._shakeOff.x = lerp(this._shakeOff.x, (this.rand() - 0.5) * shakeAmp * 0.035, shK);
    this._shakeOff.y = lerp(this._shakeOff.y, (this.rand() - 0.5) * shakeAmp * 0.035, shK);
    this.camera.rotation.set(
      this.input.aimPitch + this._shakeOff.y, -this.input.aimYaw + this._shakeOff.x, 0, 'YXZ');
    // FOVはレール速度＋加速包絡に連動（疾走感）。連続に変化させる
    const fovTarget = 64 + speedNorm * 13 + this._catapultSurge * 8
      + this._ventSurge * 6 + (cut === 10 ? env * 4 : 0);
    this.camera.fov = lerp(this.camera.fov, Math.min(86, fovTarget),
      1 - Math.exp(-dt * 2.8));
    this.camera.updateProjectionMatrix();
    // 塵ストリーク＋星の伸び＋風切り音
    this._updateDust(dt, this._speedSmooth, this._rush);
    this.stars.material.size = 1.7 + this._rush * 1.5;
    this.hooks.onWind?.(this._rush, inside);
    // カタパルトシャトル: 充填中は接続、加速の終わりに切り離されて落ちる
    const detach = cut === 0 ? smoothstep(0.64, 0.9, local) : 1;
    this.sled.position.set(0, -detach * 4.5, detach * 11);
    this.sled.rotation.x = detach * 0.35;
    this.faderSled.set(1 - detach);
    // 誘導灯チェイス: 充填で点滅が速まり、発進で波が高速で流れる
    if (cut === 0 || cut === 1) {
      const phase = t * (3 + this._catapultCharge * 5 + this._catapultSurge * 26);
      const col = new THREE.Color();
      for (let j = 0; j < 28; j++) {
        const wave = Math.pow(0.5 + 0.5 * Math.sin(j * 0.85 - phase), 3);
        const bright = 0.12 + wave * (0.55 + this._catapultSurge * 1.5);
        col.setRGB(bright * 0.35, bright * 0.95, bright * 1.25);
        if (this._catapultSurge > 0.4) col.lerp(new THREE.Color(1.6, 1.05, 0.25),
          this._catapultSurge * wave * 0.7);
        this.chaseLights.setColorAt(j, col);
        this.chaseLights.setColorAt(j + 28, col);
      }
      if (this.chaseLights.instanceColor) this.chaseLights.instanceColor.needsUpdate = true;
    }
    // 自機は非表示のまま（コックピット視点）
    this.playerShip.visible = false;
    for (const f of this.engineFlames) f.visible = false;
    // 照明はカットではなく位置・距離で連続に変える
    this.interiorLight.position.copy(this.playerPos).addScaledVector(tangent, 60);
    const dockGlow = 1 - smoothstep(-120, -420, pos.z);
    this.interiorLight.intensity = 250 * Math.max(dockGlow, inside);
    const coreDist = this.playerPos.distanceTo(CORE_POS);
    this.coreLight.intensity = (520 + Math.sin(t * 5) * 110) * smoothstep(900, 420, coreDist);

    // 僚機フォーメーション
    const formScale = lerp(1, 0.42, inside); // 室内では隊形を絞る（位置で連続）
    this.wingmen.forEach((w, i) => {
      const off = w.userData.offset;
      const p = this.playerPos.clone()
        .addScaledVector(right, off.x * formScale).addScaledVector(up, off.y * formScale)
        .addScaledVector(tangent, off.z * lerp(1, 0.7, inside));
      p.y += Math.sin(t * 1.3 + i * 1.7) * 1.6;
      if (this._wingSnap) w.position.copy(p);
      else w.position.lerp(p, Math.min(1, dt * 3.2));
      w.lookAt(w.position.clone().add(tangent));
      w.rotateZ(this.bank * 0.8 + Math.sin(t + i) * 0.08);
    });

    this._wingSnap = false;
    // 内部ハッチ: 被弾で震え、壊し切れなければ味方の集中砲火で開く（進行は止まらない）
    if (this.doorTarget?.alive && cut >= 6 && cut <= 7) {
      const dmgFrac = 1 - this.doorTarget.hp / this.doorTarget.maxHp;
      if (dmgFrac > 0) {
        this.innerDoor.group.position.x = (this.rand() - 0.5) * dmgFrac * 1.6;
        this.innerDoor.group.position.y = (this.rand() - 0.5) * dmgFrac * 1.6;
        if (this.rand() < dmgFrac * 0.5) {
          this.explosion(V3((this.rand() - 0.5) * 44, (this.rand() - 0.5) * 40, INNER_DOOR_Z + 5),
            0.9, 0xffa03d);
        }
      }
      if (cut === 7 && local > 0.36) {
        // 救済: 僚機・AI砲手の集中砲火（到達前に必ず開く）
        this._doorRescue = true;
        if (this.rand() < 0.85) {
          const from = this.playerPos.clone().add(V3((this.rand() - 0.5) * 36, 6 + this.rand() * 10, -14));
          const to = V3((this.rand() - 0.5) * 46, (this.rand() - 0.5) * 42, INNER_DOOR_Z + 4);
          this.beam(from, to, 0xffb82e, 0.34, 0.11);
        }
        this.damageTarget(this.doorTarget, (local > 0.52 ? 900 : 150) * dt, false);
      }
    }
    // 工場の溶接火花
    if (cut === 8 && this.rand() < 0.55) {
      const arm = this.robotArms[Math.floor(this.rand() * this.robotArms.length)];
      if (arm.base.visible) {
        const tipPos = arm.tip.getWorldPosition(new THREE.Vector3());
        this.explosion(tipPos, 0.4, 0x9be8ff);
      }
    }

    // 通気口の格子: 壊し切れなければ味方の集中砲火で開く（進行は止まらない）
    if (this.ventTarget?.alive && cut === 5 && local > 0.3
        && !this.ventTarget.invulnerable) {
      if (this.rand() < 0.85) {
        const from = this.playerPos.clone()
          .add(V3((this.rand() - 0.5) * 40, 8 + this.rand() * 12, -16));
        const to = BAY_POS.clone()
          .add(V3((this.rand() - 0.5) * 56, (this.rand() - 0.5) * 56, 4));
        this.beam(from, to, 0xffb82e, 0.36, 0.11);
      }
      this.damageTarget(this.ventTarget, (local > 0.5 ? 950 : 180) * dt, false);
    }
    // 通気口の熱気（カット5〜6で格子周りに火花・熱の粒子）
    if ((cut === 4 || cut === 5) && this._warpFactor > 0.9 && this.rand() < 0.5) {
      const a = this.rand() * Math.PI * 2, rr = this.rand() * VENT_R * 0.9;
      this.explosion(V3(Math.cos(a) * rr, Math.sin(a) * rr, BAY_POS.z + 8),
        0.55, 0xff7a1a);
    }
    // コア露出サイクル（冷却装置が減るほど露出が長い）
    if (cut === 9 && this.coreTarget.alive) {
      const cycle = 6.5;
      const phase = (t % cycle) / cycle;
      const exposedFrac = 0.38 + (4 - this.coolingAlive) * 0.13;
      const exposed = phase < exposedFrac;
      this.coreTarget.invulnerable = !exposed;
      this.coreMesh.material = glow(exposed ? 0xff6a1a : 0x8a3a14, exposed ? 2.2 : 0.8);
      this.coreHp = Math.max(0, this.coreTarget.hp);
      if (local > 0.86 && this.coreTarget.alive) {
        // 時間切れ救済: AI集中砲火で落とす
        this.damageTarget(this.coreTarget, 400 * dt, false);
      }
    }

    // --- 更新系 ---
    this.updaters = (this.updaters || []).filter(fn => fn(dt) !== false);
    this._updateFleetBattle(dt, true);
    this._updateSwarm(dt, t, true);
    this._updateEnemyFire(dt, cut);
    this._updateBullets(dt);
    this._updateShooting(dt);
    this._updateAiGunners(dt);
    this._updateCollisions();
    this._animateShips(dt, t);
    this._updateEffects(dt);
    // 脱出の爆炎追走
    if (cut === 10 && this.rand() < 0.75) {
      const p = this.playerPos.clone().addScaledVector(tangent, -46)
        .add(V3((this.rand() - 0.5) * 26, (this.rand() - 0.5) * 26, 0));
      this.explosion(p, 2.6, 0xff5a1a);
    }
    // HUD通知
    this.hooks.onHud?.(this._hudState(cut));
  }

  _hudState(cut) {
    let boss = null;
    if (cut === 4) {
      const gens = this.targets.filter(x => x.kind === 'shieldGen');
      const hp = gens.reduce((a, x) => a + Math.max(0, x.hp), 0);
      boss = {
        name: 'MOTHERSHIP // 通気口シールド発生器',
        frac: hp / (320 * 2),
        parts: `SHIELD GEN: ${this.shieldGensAlive} / 2 — 通気口を守る発生器を壊せ`,
      };
    } else if (cut === 5) {
      boss = {
        name: 'VENT GRATE // 通気口の格子',
        frac: Math.max(0, this.ventTarget?.hp ?? 0) / 240,
        parts: this._ventBroken ? 'VENT BREACHED! ダクトへ突入'
          : this.ventTarget?.invulnerable ? 'シールドが格子を守っている'
          : '格子を撃ち壊して突入せよ',
      };
    } else if (cut === 7) {
      boss = {
        name: 'INNER HATCH // 内部ハッチ',
        frac: Math.max(0, this.doorTarget.hp) / this.doorTarget.maxHp,
        parts: this.innerDoor.broken ? 'HATCH BREACHED!' : '撃って破壊せよ',
      };
    } else if (cut === 8) {
      const fac = this.targets.filter(x => ['factoryUnit', 'robotArm', 'factoryNode'].includes(x.kind));
      boss = {
        name: 'FACTORY DECK // 船内工場',
        frac: fac.filter(x => x.alive).length / Math.max(1, fac.length),
        parts: `生産設備: ${fac.filter(x => x.alive).length} / ${fac.length}`,
      };
    } else if (cut === 9) {
      boss = {
        name: 'ENERGY CORE // 弱点コア',
        frac: Math.max(0, this.coreTarget.hp) / 900,
        parts: this.coreTarget.invulnerable ? 'CORE SHIELDED — 冷却装置を撃て' : 'CORE EXPOSED!',
      };
    } else if (cut === 3) {
      const tur = this.targets.filter(x => x.cutGate === 3);
      boss = {
        name: 'CARRIER FLEET // 中型敵母艦艦隊',
        frac: tur.filter(x => x.alive).length / Math.max(1, tur.length),
        parts: `破壊可能部位: ${tur.filter(x => x.alive).length} / ${tur.length} — 艦隊を通り抜けろ`,
      };
    }
    return {
      cut: CUTS[cut], timeLeft: Math.max(0, TOTAL_TIME - this.time),
      score: this.score, hull: Math.max(0, Math.round(this.hull)),
      plasma: this.plasma, boss, crewScores: this.crewScores,
      aimYaw: this.input.aimYaw, aimPitch: this.input.aimPitch,
      steerX: this.steerPos?.x / 10.5 || 0, steerY: this.steerPos?.y / 6.5 || 0,
      bank: this.bank || 0,
      speed: Math.round(this._speedSmooth || 0),
      speedNorm: this._speedNorm || 0, rush: this._rush || 0,
    };
  }

  _updateFleetBattle(dt, active) {
    // 背景艦の漂い
    const t = performance.now() / 1000;
    for (const s of this.bgShips) {
      s.obj.position.y = s.basePos.y + Math.sin(t * 0.14 + s.phase) * 7;
      s.obj.rotation.z += Math.sin(t * 0.05 + s.phase) * dt * 0.004;
    }
    if (!active) return;
    if ((this._enemyDensity ?? 1) < 0.2) return; // 敵がまだいない味方空間では撃ち合わない
    this.fleetTimer -= dt;
    if (this.fleetTimer > 0) return;
    this.fleetTimer = 0.24 + this.rand() * 0.5;
    const allies = this.bgShips.filter(s => s.side === 'ally' && s.obj.visible && s.obj !== this.allyReturn);
    const enemies = this.bgShips.filter(s => s.side === 'enemy' && s.obj.visible);
    const fromAlly = this.rand() < 0.5;
    const src = (fromAlly ? allies : enemies)[Math.floor(this.rand() * (fromAlly ? allies : enemies).length)];
    const dst = (fromAlly ? enemies : allies)[Math.floor(this.rand() * (fromAlly ? enemies : allies).length)];
    if (!src || !dst) return;
    const from = src.obj.position.clone().add(V3(
      (this.rand() - 0.5) * 90, (this.rand() - 0.5) * 60, (this.rand() - 0.5) * 90));
    const to = dst.obj.position.clone().add(V3(
      (this.rand() - 0.5) * 120, (this.rand() - 0.5) * 90, (this.rand() - 0.5) * 80));
    this.beam(from, to, fromAlly ? 0x35e0ff : 0xff5a2a, 1.35, 0.4);
    if (this.rand() < 0.72) {
      setTimeout(() => this.explosion(to, 2.6 + this.rand() * 2.2, 0xffa03d), 90);
    }
    // 撃沈して傾く演出（敵背景艦1隻）
    const sinking = enemies[2];
    if (sinking && sinking.tilt < 0.5) {
      sinking.tilt += 0.0016;
      sinking.obj.rotation.z = -0.2 - sinking.tilt;
      sinking.obj.position.y -= 0.05;
      if (this.rand() < 0.3) {
        this.explosion(sinking.obj.position.clone().add(V3(
          (this.rand() - 0.5) * 80, (this.rand() - 0.5) * 80, 0)), 2.2, 0xff7a1a);
      }
    }
  }

  _aimDirection() {
    const dir = V3(0, 0, -1);
    dir.applyEuler(new THREE.Euler(this.input.aimPitch, -this.input.aimYaw, 0, 'YXZ'));
    dir.applyQuaternion(this.rig.quaternion);
    return dir.normalize();
  }

  _gunWorldPos() {
    this.gunSide *= -1;
    return this.rig.localToWorld(V3(this.gunSide * 1.5, -2.7, -8));
  }

  _rayHit(origin, dir, maxDist = 1400) {
    let best = null, bestDist = maxDist;
    const p = new THREE.Vector3();
    for (const t of this.targets) {
      if (!t.alive || t.invulnerable) continue;
      if (t.cutGate !== undefined && this.cutIndex < t.cutGate) continue;
      this.targetPos(t, p);
      const to = p.clone().sub(origin);
      const along = to.dot(dir);
      if (along < 4 || along > bestDist) continue;
      const perp = to.addScaledVector(dir, -along).length();
      if (perp < t.radius + 1.6) { best = t; bestDist = along; }
    }
    return best ? { target: best, dist: bestDist } : null;
  }

  _updateShooting(dt) {
    // オートプレイ（検証用）: 最寄りターゲットへ照準
    if (this.autoplay) {
      const p = new THREE.Vector3();
      let best = null, bd = 1e18;
      const rank = (k) => ['shieldGen', 'ventGrate', 'innerDoor', 'core'].includes(k) ? 0
        : ['cooling', 'factoryNode', 'fuelTank'].includes(k) ? 1
        : k === 'turret' ? 2 : 3;
      for (const t of this.targets) {
        if (!t.alive || t.invulnerable || (t.cutGate !== undefined && this.cutIndex < t.cutGate)) continue;
        if (t.kind === 'bullet') continue;
        this.targetPos(t, p);
        const d = p.distanceTo(this.playerPos);
        if (d > (rank(t.kind) === 0 ? 1500 : 900)) continue;
        const aheadDot = p.clone().sub(this.playerPos).normalize().dot(this.forward);
        const score = rank(t.kind) * 10000 + d;
        if (aheadDot > (rank(t.kind) === 0 ? 0.35 : 0.72) && score < bd) { bd = score; best = t; }
      }
      if (best) {
        this.targetPos(best, p);
        const local = this.rig.worldToLocal(p.clone());
        this.input.aimYaw = clamp(Math.atan2(local.x, -local.z), -0.62, 0.62);
        this.input.aimPitch = clamp(Math.atan2(local.y, Math.hypot(local.x, local.z)), -0.45, 0.45);
        this.input.firing = true;
      } else this.input.firing = false;
      this.input.steerX = Math.sin(this.time * 0.7) * 0.5;
      this.input.steerY = Math.cos(this.time * 0.55) * 0.4;
    }

    const charging = this.input.plasmaHeld;
    if (charging) {
      this.plasma = clamp(this.plasma + dt / 1.15, 0, 1);
      this.plasmaCharging = true;
    } else if (this.plasmaCharging) {
      // リリースでプラズマ砲
      this.plasmaCharging = false;
      if (this.plasma > 0.25) this._firePlasma(this.plasma);
      this.plasma = 0;
    }
    this.fireTimer -= dt;
    if (this.input.firing && this.fireTimer <= 0) {
      this.fireTimer = 0.115;
      this.shots++;
      const origin = this.playerPos.clone();
      const dir = this._aimDirection();
      const hit = this._rayHit(origin, dir);
      const gun = this._gunWorldPos();
      if (hit) {
        this.hits++;
        const hp = origin.clone().addScaledVector(dir, hit.dist);
        this.beam(gun, hp, 0x35e0ff, 0.3, 0.1);
        this.damageTarget(hit.target, 13, true);
      } else {
        this.beam(gun, origin.clone().addScaledVector(dir, 520), 0x35e0ff, 0.26, 0.09);
      }
      this.hooks.sfx?.('laser');
    }
  }

  _firePlasma(power) {
    const origin = this.playerPos.clone();
    const dir = this._aimDirection();
    const hit = this._rayHit(origin, dir);
    const center = hit
      ? origin.clone().addScaledVector(dir, hit.dist)
      : origin.clone().addScaledVector(dir, 380);
    this.beam(this._gunWorldPos(), center, 0x9be8ff, 1.5 + power * 2.2, 0.3);
    this.explosion(center, 2.2 + power * 3, 0x9be8ff);
    this.shake = Math.max(this.shake, 0.35);
    this.hooks.sfx?.('plasma');
    const p = new THREE.Vector3();
    for (const t of [...this.targets]) {
      if (!t.alive) continue;
      this.targetPos(t, p);
      if (p.distanceTo(center) < 30 + power * 26) {
        this.damageTarget(t, 90 + power * 170, true);
      }
    }
  }

  _updateAiGunners(dt) {
    // 味方AI砲手5名: 弱め（命中率低・低ダメージ）
    this.aiTimer = (this.aiTimer || 0) - dt;
    if (this.aiTimer > 0) return;
    this.aiTimer = 0.55 + this.rand() * 0.7;
    const candidates = this.targets.filter(t =>
      t.alive && (t.cutGate === undefined || this.cutIndex >= t.cutGate) &&
      ['fighter', 'drone', 'turret', 'parked', 'factoryUnit',
       'aaTurret', 'defenseCannon', 'missilePod', 'sensorTower', 'fuelTank'].includes(t.kind));
    if (!candidates.length) return;
    const t = candidates[Math.floor(this.rand() * candidates.length)];
    const p = this.targetPos(t);
    if (p.distanceTo(this.playerPos) > 700) return;
    const seat = 1 + Math.floor(this.rand() * 5);
    const gun = this.rig.localToWorld(V3((this.rand() - 0.5) * 3.4, -2.4, -8));
    if (this.rand() < 0.38) {
      this.beam(gun, p, [0xffb82e, 0x34eb89, 0xff5c5c, 0x60a5fa, 0xd9f94b][seat - 1], 0.24, 0.1);
      const before = this.score;
      this.damageTarget(t, 9, false);
      this.crewScores[seat] += Math.max(0, this.score - before);
    } else {
      const miss = p.clone().add(V3(
        (this.rand() - 0.5) * 46, (this.rand() - 0.5) * 36, (this.rand() - 0.5) * 30));
      this.beam(gun, miss, 0x9fd8ff, 0.2, 0.09);
    }
  }

  _updateEnemyFire(dt, cut) {
    const p = new THREE.Vector3();
    for (const t of this.targets) {
      if (!t.alive || !t.canFire) continue;
      if (t.cutGate !== undefined && cut < t.cutGate) continue;
      t.fireTimer -= dt;
      if (t.fireTimer > 0) continue;
      t.fireTimer = 2.4 + this.rand() * 2.6;
      this.targetPos(t, p);
      const dist = p.distanceTo(this.playerPos);
      if (dist > 640 || dist < 26) continue;
      const aheadDot = p.clone().sub(this.playerPos).normalize().dot(this.forward);
      if (aheadDot < 0.25) continue;
      // 自機の少し先を狙う（操舵で避けられる程度の誤差）
      const aim = this.playerPos.clone().addScaledVector(this.forward, dist * 0.32)
        .add(V3((this.rand() - 0.5) * 17, (this.rand() - 0.5) * 13, (this.rand() - 0.5) * 10));
      const mesh = this.bulletPool.find(b => !b.visible);
      if (!mesh) continue;
      mesh.position.copy(p);
      mesh.visible = true;
      const vel = aim.sub(p).normalize().multiplyScalar(105);
      const bullet = { mesh, vel, life: 7, target: null };
      bullet.target = this.addTarget({
        obj: mesh, radius: 3.4, hp: 1, score: 100, kind: 'bullet', explodeScale: 0.5,
        onDestroy: () => { mesh.visible = false; bullet.life = 0; },
      });
      this.bullets.push(bullet);
    }
  }

  _updateBullets(dt) {
    for (const b of this.bullets) {
      if (b.life <= 0) continue;
      b.life -= dt;
      b.mesh.position.addScaledVector(b.vel, dt);
      if (b.life <= 0) {
        b.mesh.visible = false;
        if (b.target) b.target.alive = false;
        continue;
      }
      if (b.mesh.position.distanceTo(this.playerPos) < 4.6) {
        b.life = 0;
        b.mesh.visible = false;
        if (b.target) b.target.alive = false;
        this._damagePlayer(4.5);
      }
    }
    this.bullets = this.bullets.filter(b => b.life > 0);
  }

  _damagePlayer(amount) {
    if (this.mode !== 'playing') return;
    // 無敵モード（デフォルトON。URLに ?god=0 を付けると無効化）
    const god = typeof location === 'undefined' || new URLSearchParams(location.search).get('god') !== '0';
    if (!god) this.hull -= amount;
    this.shake = Math.max(this.shake, 0.65);
    this.hooks.sfx?.('damage');
    this.hooks.onDamage?.();
    if (this.hull <= 25 && !this._hullWarned) {
      this._hullWarned = true;
      this.hooks.onCue?.('hull_critical');
    }
  }

  _updateCollisions() {
    for (const t of this.colliders || []) {
      if (!t.alive || !t.collide || t.collide.hit) continue;
      const c = t.collide;
      if (Math.abs(this.playerPos.z - c.z) < 7) {
        const dx = this.playerPos.x - c.lat, dy = this.playerPos.y - c.ver;
        if (Math.hypot(dx, dy) < c.r) {
          c.hit = true;
          this._damagePlayer(9);
          this.explosion(this.playerPos.clone().addScaledVector(this.forward, 14), 1.6, 0xff7a1a);
          this.hooks.onBanner?.('COLLISION!', '障害物に接触 — 操舵で回避せよ');
        }
      }
    }
  }

  _finish() {
    if (this.mode === 'done') return;
    this.mode = 'done';
    const cleared = this.hull > 0;
    const hullBonus = cleared ? Math.round(this.hull) * 60 : 0;
    this.score += hullBonus;
    this.crewScores[0] += hullBonus;
    this.hooks.onFinish?.({
      cleared, score: this.score, hull: Math.max(0, Math.round(this.hull)),
      time: Math.min(TOTAL_TIME, this.time), kills: this.kills,
      accuracy: this.shots ? Math.round(this.hits / this.shots * 100) : 0,
      crewScores: this.crewScores, hullBonus,
    });
  }

  skipToCut(n, offsetSec = 0) {
    const wasPlaying = this.mode === 'playing';
    this.start(n, offsetSec);
    return wasPlaying;
  }
}
