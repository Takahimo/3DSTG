// STAR DRAGOON 6 — モデル（灰色ベース・宇宙的シルエット版）
// 方針: テクスチャなし、フラットシェーディング + 発光部。
// 船体は敵味方とも灰色基調。判別は発光色（敵=赤/オレンジ、味方・自機=シアン）と形。
// 地上の船（甲板・艦橋・船首）や飛行機（主翼・尾翼）の形は使わない:
//   敵戦闘機 = 球体コア + 放射アーム + リング
//   敵巡洋艦 = 縦型タワー + リングデッキ + 分離ブロック
//   敵戦艦   = 巨大リング + 中央球殻ハブ（ハッチは球殻正面のアイリス）
//   味方戦艦 = 紡錘形コア + 二重ワープリング（船体は青色系で判別）
//   中型敵母艦 = 縦長くさび形（ダガー型）船体 + 流線形の上部隆起/フィン + 左右スポンソン（中央は開口なしの装甲面）
//   自機     = 小型ガンシップ（コックピット + 砲座ポッド + 後部エンジンリング）
// 前方向 +Z、上 +Y。スケール基準: 自機の全長 ≒ 3。
import * as THREE from 'three';
import {
  mat, glow, part, box, bbox, cyl, cone, taperBox, wedge, loft,
  engineNozzle, turret, windowRow, greebles, antenna, rng,
} from './modelBuilder.js';

// 灰色パレット（共通）+ 発光色だけ陣営で変える
const G = {
  light:  mat(0xc4c8ce, { metalness: 0.35, roughness: 0.45 }),
  hull:   mat(0xa9aeb6, { metalness: 0.4, roughness: 0.45 }),
  hull2:  mat(0x8d939c, { metalness: 0.42, roughness: 0.46 }),
  armor:  mat(0x747b85, { metalness: 0.45, roughness: 0.44 }),
  dark:   mat(0x3a3f47, { metalness: 0.55, roughness: 0.38 }),
  dark2:  mat(0x565d66, { metalness: 0.5, roughness: 0.42 }),
};
const E = { // 敵発光
  glowO: glow(0xff7a1a, 1.9), glowR: glow(0xff2a1a, 2.0),
  glowY: glow(0xffc23d, 1.5), window: glow(0xffb35c, 1.2),
  accent: mat(0x9c3a2a, { metalness: 0.35, roughness: 0.5 }), // 小さい差し色のみ
};
const B = { // 味方船体（青色系。灰色ベースに青みを強めた判別色）
  light:  mat(0xa9c2e2, { metalness: 0.35, roughness: 0.45 }),
  hull:   mat(0x7d9cc4, { metalness: 0.4, roughness: 0.45 }),
  hull2:  mat(0x5f7fab, { metalness: 0.42, roughness: 0.46 }),
  armor:  mat(0x46648f, { metalness: 0.45, roughness: 0.44 }),
  dark:   mat(0x27364d, { metalness: 0.55, roughness: 0.38 }),
  dark2:  mat(0x3a5173, { metalness: 0.5, roughness: 0.42 }),
};
const A = { // 味方・自機発光
  glowC: glow(0x35e0ff, 1.8), glowB: glow(0x2a8aff, 1.6),
  window: glow(0xbfeaff, 1.15),
  accent: mat(0x2a6a9c, { metalness: 0.35, roughness: 0.5 }),
  glass: mat(0x0e4a66, { emissive: 0x1a9fd8, emissiveIntensity: 0.85, metalness: 0.2, roughness: 0.25 }),
};

const sph = (p, r, m, x, y, z, w = 14, h = 10) =>
  part(p, new THREE.SphereGeometry(r, w, h), m, x, y, z);
const tor = (p, R, t, m, x, y, z, rx = 0, ry = 0, rz = 0, seg = 36) =>
  part(p, new THREE.TorusGeometry(R, t, 8, seg), m, x, y, z, rx, ry, rz);

// リング状に小ブロックを並べる（装甲セグメント・窓・発光マーカー）
function ringBlocks(parent, R, count, size, mats, z = 0, opts = {}) {
  const r = rng(opts.seed ?? 99);
  for (let i = 0; i < count; i++) {
    if (opts.skip && opts.skip(i)) continue;
    const a = i / count * Math.PI * 2 + (opts.phase ?? 0);
    const m = Array.isArray(mats) ? mats[Math.floor(r() * mats.length)] : mats;
    const s = size * (opts.jitter ? 0.75 + r() * 0.6 : 1);
    const b = opts.bevel
      ? bbox(parent, s, size * (opts.hRatio ?? 1), size * (opts.dRatio ?? 1), m,
          Math.cos(a) * R, Math.sin(a) * R, z, 0, 0, a + Math.PI / 2, size * 0.16)
      : box(parent, s, size * (opts.hRatio ?? 1), size * (opts.dRatio ?? 1), m,
          Math.cos(a) * R, Math.sin(a) * R, z, 0, 0, a + Math.PI / 2);
    if (opts.tilt) b.rotation.x = (r() - 0.5) * opts.tilt;
  }
}

// 外向き砲塔（リングや球殻の表面に放射状に付ける）
function radialTurret(parent, scale, mats, glowMat, x, y, z, angle, opts = {}) {
  const holder = new THREE.Group();
  holder.position.set(x, y, z);
  holder.rotation.z = angle - Math.PI / 2; // 砲塔の+Yを放射方向へ
  parent.add(holder);
  return turret(holder, scale, mats[0], mats[1], glowMat, 0, 0, 0, opts);
}

// ============================================================
// 自機ガンシップ（全長約3.2）6人乗り想定
// コックピット + 左右砲座ポッド + 上下砲塔 + 後部エンジンリング
// ============================================================
export function createPlayerShip() {
  const g = new THREE.Group();
  g.name = 'playerShip';
  const turrets = [];

  // 中央ハル（六角断面ロフト、機首は丸みのある絞り）
  part(g, loft([
    { z: 1.65, w: 0.35, h: 0.4, y: 0 },
    { z: 1.25, w: 0.95, h: 0.85, y: 0.02 },
    { z: 0.5, w: 1.25, h: 1.1, y: 0.05 },
    { z: -0.5, w: 1.35, h: 1.15, y: 0.05 },
    { z: -1.25, w: 1.1, h: 0.95, y: 0.02 },
  ]), G.hull);
  // コックピット（シアン発光のドーム + フレーム）
  sph(g, 0.33, A.glass, 0, 0.4, 0.92, 12, 8);
  tor(g, 0.35, 0.06, G.dark, 0, 0.4, 0.92, 0.5, 0, 0, 18);
  bbox(g, 0.9, 0.3, 1.1, G.dark2, 0, 0.52, 0.35, -0.08, 0, 0, 0.08);
  // 機首センサー + 前方砲×2
  sph(g, 0.14, A.glowC, 0, -0.05, 1.62, 10, 8);
  for (const s of [-1, 1]) {
    cyl(g, 0.07, 0.09, 0.85, 8, G.dark, s * 0.42, -0.32, 1.35, Math.PI / 2);
    part(g, new THREE.CircleGeometry(0.055, 8), A.glowC, s * 0.42, -0.32, 1.78);
    box(g, 0.1, 0.1, 1.5, A.glowC, s * 0.64, 0.18, 0.15); // 側面発光ライン
    box(g, 0.34, 0.12, 0.7, A.accent, s * 0.58, 0.5, -0.55); // 差し色
  }
  // 背中の装甲板列
  for (let i = 0; i < 3; i++) {
    bbox(g, 0.85 - i * 0.07, 0.13, 0.6, i % 2 ? G.armor : G.light, 0, 0.62, -0.15 - i * 0.5, 0.04, 0, 0, 0.04);
  }
  // 左右砲座ポッド（支柱で接続、砲手席のドーム付き）
  for (const s of [-1, 1]) {
    const pod = new THREE.Group();
    pod.position.set(s * 1.35, -0.05, -0.15);
    g.add(pod);
    box(g, 0.85, 0.22, 0.5, G.dark2, s * 0.85, 0.05, -0.15, 0, 0, s * 0.1); // 支柱
    cyl(g, 0.09, 0.09, 0.9, 8, G.dark, s * 0.85, -0.28, -0.15, 0, 0, Math.PI / 2);
    part(pod, loft([
      { z: 1.0, w: 0.3, h: 0.35, y: 0 },
      { z: 0.55, w: 0.72, h: 0.72, y: 0 },
      { z: -0.3, w: 0.8, h: 0.8, y: 0 },
      { z: -0.95, w: 0.62, h: 0.62, y: 0 },
    ]), G.hull2);
    sph(pod, 0.23, A.glass, 0, 0.36, 0.42, 11, 8); // 砲手席ドーム
    tor(pod, 0.25, 0.05, G.dark, 0, 0.36, 0.42, 0.5, 0, 0, 16);
    // ポッド前面の連装砲
    for (const dy of [-0.16, 0.16]) {
      cyl(pod, 0.06, 0.075, 0.8, 8, G.dark, s * 0.18, dy - 0.05, 1.15, Math.PI / 2);
      part(pod, new THREE.CircleGeometry(0.045, 8), A.glowC, s * 0.18, dy - 0.05, 1.56);
    }
    engineNozzle(pod, 0.34, 0.55, G.dark, A.glowC, 0, 0, -1.15);
    box(pod, 0.08, 0.08, 1.3, A.glowC, s * 0.42, 0.1, -0.1);
  }
  // 上下砲塔（操縦者以外の砲手席）
  turrets.push(turret(g, 0.34, G.hull2, G.dark, A.glowC, 0, 0.62, -0.85, { barrels: 2, elevation: 0.15 }));
  const belly = turret(g, 0.3, G.dark2, G.dark, A.glowC, 0, -0.62, -0.5, { barrels: 2, elevation: 0.2 });
  belly.rotation.x = Math.PI;
  turrets.push(belly);
  // 後部エンジンリング（回転）+ 中央ノズル
  const ring = new THREE.Group(); ring.position.set(0, 0.02, -1.45); g.add(ring);
  tor(ring, 0.85, 0.13, G.armor, 0, 0, 0, 0, 0, 0, 28);
  ringBlocks(ring, 0.85, 10, 0.2, [G.dark2, G.light], 0, { hRatio: 0.8, dRatio: 1.4 });
  for (let i = 0; i < 5; i++) {
    const a = i / 5 * Math.PI * 2;
    box(ring, 0.14, 0.14, 0.3, A.glowC, Math.cos(a) * 0.85, Math.sin(a) * 0.85, -0.12);
  }
  engineNozzle(g, 0.42, 0.7, G.dark, A.glowC, 0, 0.02, -1.55);
  for (let i = 0; i < 3; i++) { // リング支柱
    const a = i / 3 * Math.PI * 2 + 0.5;
    box(g, 0.12, 0.75, 0.12, G.dark2, Math.cos(a) * 0.45, Math.sin(a) * 0.45, -1.35, 0, 0, a + Math.PI / 2);
  }
  antenna(g, 0.65, G.dark, A.glowC, 0.35, 0.6, -0.3);
  g.userData = { turrets, spinners: [{ obj: ring, axis: 'z', speed: 0.8 }] };
  return g;
}

// ============================================================
// 雑魚敵 5種類 × 色3バリエーション（各100〜200面・全長約3.8）
// ユーザー指摘「形は単純でいいんだけどカッコよくない」への再設計。
// 丸み・対称リング中心のおもちゃっぽい形をやめ、鋭角・尖った・非対称・
// 前傾の攻撃的シルエットに統一。モチーフは矢じり/鎌/槍/鉤爪/斧槍。
//   0 fang     矢じり型: 平たいダイヤ船体 + 大きく後退したブレード翼 + 双牙
//   1 scythe   鎌型: 非対称。右に前方へ弧を描く大鎌ブレード、左は小フィン
//   2 lance    槍型: 長い針状の機首 + 後部に鋭く後退した十字ブレードフィン
//   3 claw     鉤爪型: 前傾した船体 + 前下方へ伸びる3本の鉤爪 + 背中の棘列
//   4 halberd  斧槍型: 縦に高い斧刃セイル + 槍先 + 下向きの顎ブレード
// 全種に「顔」になる単眼スリット（怒り目状の横長発光）を入れる。
// 色: gray=灰色船体+赤/オレンジ発光 / red=赤い船体+黄/オレンジ発光 /
//     black=黒い船体+蛍光ミドリ発光。色で強さは変えない。
// ============================================================
export const ZAKO_TYPES = [
  { id: 'fang', label: 'ファング' },
  { id: 'scythe', label: 'サイス' },
  { id: 'lance', label: 'ランス' },
  { id: 'claw', label: 'クロウ' },
  { id: 'halberd', label: 'ハルバード' },
];
export const ZAKO_COLORS = [
  { id: 'gray', label: '灰色' },
  { id: 'red', label: '赤色' },
  { id: 'black', label: '黒＋蛍光ミドリ' },
];
const ZAKO_PALETTES = {
  gray: { ...G, glow1: E.glowR, glow2: E.glowO, glow3: E.glowY },
  red: {
    light: mat(0xe07a52, { metalness: 0.35, roughness: 0.45 }),
    hull: mat(0xc23b28, { metalness: 0.4, roughness: 0.45 }),
    hull2: mat(0xa02c20, { metalness: 0.42, roughness: 0.46 }),
    armor: mat(0x7c211a, { metalness: 0.45, roughness: 0.44 }),
    dark: mat(0x38120f, { metalness: 0.55, roughness: 0.38 }),
    dark2: mat(0x5a1d16, { metalness: 0.5, roughness: 0.42 }),
    glow1: glow(0xffd23d, 2.0), glow2: glow(0xff8a2a, 1.9), glow3: glow(0xfff2cc, 1.5),
  },
  black: {
    light: mat(0x454f59, { metalness: 0.45, roughness: 0.4 }),
    hull: mat(0x272d34, { metalness: 0.5, roughness: 0.42 }),
    hull2: mat(0x1b2026, { metalness: 0.5, roughness: 0.44 }),
    armor: mat(0x333b44, { metalness: 0.52, roughness: 0.4 }),
    dark: mat(0x0b0e11, { metalness: 0.6, roughness: 0.36 }),
    dark2: mat(0x14181d, { metalness: 0.55, roughness: 0.4 }),
    glow1: glow(0x00d636, 1.35), glow2: glow(0x2bff1e, 1.25), glow3: glow(0x53ff2e, 1.1),
  },
};
const oct = (p, r, m, x, y, z, sx = 1, sy = 1, sz = 1) => {
  const o = part(p, new THREE.OctahedronGeometry(r, 0), m, x, y, z);
  o.scale.set(sx, sy, sz);
  return o;
};

// ブレード: 根元から dir 方向へ伸び、先端が後方(-Z)へ鋭く流れる薄い三角翼。
// sweep で先端の後退量、curve で先端の上下/前後への反りを付ける。8面。
function bladeGeo(len, chord, thick, dir = 1, sweep = 0.9, lift = 0) {
  const t = thick / 2;
  const A = [0, t, chord / 2], B = [0, t, -chord / 2];
  const C = [dir * len, t + lift, -chord * sweep];
  const A2 = [0, -t, chord / 2], B2 = [0, -t, -chord / 2];
  const C2 = [dir * len, -t + lift, -chord * sweep];
  const tris = [
    A, B, C,            // 上面
    A2, C2, B2,         // 下面
    A, C, C2, A, C2, A2,   // 前縁
    B, B2, C2, B, C2, C,   // 後縁
    A, A2, B2, A, B2, B,   // 根元
  ];
  const pos = [];
  for (const v of tris) pos.push(...v);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(pos.length / 3 * 2), 2));
  geo.computeVertexNormals();
  return geo;
}
const blade = (p, len, chord, thick, m, x, y, z, dir = 1, sweep = 0.9, lift = 0, rx = 0, ry = 0, rz = 0) =>
  part(p, bladeGeo(len, chord, thick, dir, sweep, lift), m, x, y, z, rx, ry, rz);

// 単眼スリット（怒り目）: 横長に潰した八面体の発光 + 上に被さる眉プレート
function slitEye(P, g, x, y, z, w = 0.34) {
  oct(g, w, P.glow1, x, y, z, 1.7, 0.42, 0.55);
  const brow = box(g, w * 2.3, 0.09, 0.34, P.dark, x, y + w * 0.52, z + 0.02);
  brow.rotation.x = 0.5; // 前傾した眉で睨む顔に
}

// 0: ファング（矢じり型）平たいダイヤ船体 + 後退ブレード翼 + 双牙
function zakoFang(P) {
  const g = new THREE.Group();
  oct(g, 1.0, P.hull, 0, 0, 0.1, 0.9, 0.72, 1.9);            // 平たい矢じり船体
  oct(g, 0.8, P.hull2, 0, 0.12, -0.85, 1.0, 0.62, 1.0);      // 後部バルク
  cone(g, 0.34, 1.5, 4, P.armor, 0, 0, 2.05, Math.PI / 2, 0, Math.PI / 4); // 機首先端
  for (const s of [-1, 1]) {
    // 大きく後退し、下へ垂れるブレード翼（猛禽の翼の構え）
    blade(g, 2.3, 1.9, 0.22, P.hull2, s * 0.45, 0.12, 0.35, s, 1.05, -0.72);
    blade(g, 1.5, 1.15, 0.17, P.armor, s * 0.5, -0.22, -0.55, s, 1.2, -0.35); // 下段の小ブレード
    cone(g, 0.2, 2.0, 4, P.dark, s * 0.66, -0.34, 1.8, Math.PI / 2 - 0.22, 0, s * 0.14); // 双牙
    part(g, new THREE.PlaneGeometry(0.14, 1.5), P.glow2, s * 0.78, 0.16, 0.1, 0, s * Math.PI / 2, Math.PI / 2);
  }
  blade(g, 1.35, 1.2, 0.18, P.armor, 0, 0.32, -0.7, 1, 1.15, 0, 0, 0, Math.PI / 2); // 背びれ
  slitEye(P, g, 0, 0.3, 1.55);
  oct(g, 0.34, P.glow2, 0, 0, -1.78, 1, 0.7, 0.6); // エンジン発光
  return g;
}

// 1: サイス（鎌型・非対称）右の大鎌が前方へ弧を描く
function zakoScythe(P) {
  const g = new THREE.Group();
  const hull = oct(g, 1.0, P.hull, -0.25, 0, 0, 0.75, 0.95, 1.85);
  hull.rotation.z = 0.12; // わずかに傾いた姿勢
  cone(g, 0.3, 1.6, 4, P.armor, -0.25, 0.05, 2.0, Math.PI / 2, 0, Math.PI / 4);
  // 右の大鎌: 根元から横へ伸び、先端が前方へ反る（sweep負で前へ）
  blade(g, 2.9, 1.55, 0.22, P.hull2, 0.1, 0.35, 0.55, 1, -0.55, 0.25, 0, 0, -0.18);
  blade(g, 2.0, 1.05, 0.17, P.armor, 0.05, -0.05, 0.1, 1, -0.2, 0.1, 0, 0, -0.3); // 鎌の下刃
  // 左は小さなカウンターフィンだけ（非対称）
  blade(g, 1.15, 1.3, 0.18, P.armor, -0.6, -0.1, -0.35, -1, 1.25, -0.35);
  cone(g, 0.16, 2.0, 4, P.dark, -0.25, -0.3, -1.85, -Math.PI / 2 + 0.22, 0, 0); // 尾の棘
  blade(g, 1.2, 0.95, 0.11, P.dark2, -0.25, 0.45, -0.95, 1, 1.3, 0, 0, 0, Math.PI / 2 - 0.25);
  cone(g, 0.14, 1.3, 4, P.dark, -0.55, -0.45, 1.15, Math.PI / 2 - 0.35, 0, 0.3); // 下顎の牙
  blade(g, 1.0, 0.75, 0.1, P.dark2, -0.3, -0.5, -0.75, -1, 1.4, -0.3); // 下部小フィン
  slitEye(P, g, -0.25, 0.38, 1.35, 0.3);
  part(g, new THREE.PlaneGeometry(0.13, 1.6), P.glow2, 0.42, 0.05, 0.15, 0, Math.PI / 2, Math.PI / 2);
  oct(g, 0.3, P.glow2, -0.25, 0, -1.85, 0.8, 0.8, 0.6);
  return g;
}

// 2: ランス（槍型）長い針 + 後部十字ブレードフィン
function zakoLance(P) {
  const g = new THREE.Group();
  cone(g, 0.26, 3.1, 4, P.armor, 0, 0, 1.55, Math.PI / 2, 0, Math.PI / 4); // 長い槍先
  oct(g, 0.85, P.hull, 0, 0, -0.55, 0.7, 0.88, 1.5);        // 細い船体
  oct(g, 0.7, P.hull2, 0, 0, -1.55, 0.85, 0.95, 0.85);       // 後部バルク
  for (let i = 0; i < 4; i++) { // 後部の十字ブレードフィン（鋭く後退）
    const fin = new THREE.Group();
    fin.rotation.z = i / 4 * Math.PI * 2 + Math.PI / 4;
    g.add(fin);
    blade(fin, 1.3, 0.95, 0.17, i % 2 ? P.armor : P.hull2, 0.18, 0, -1.15, 1, 1.35, 0);
  }
  for (const s of [-1, 1]) { // 中腹の小棘
    cone(g, 0.13, 1.0, 4, P.dark, s * 0.62, -0.28, 0.15, Math.PI / 2 - 0.5, 0, s * 0.7);
  }
  slitEye(P, g, 0, 0.34, 0.62, 0.28);
  part(g, new THREE.PlaneGeometry(0.12, 1.9), P.glow2, 0, -0.52, -0.35, Math.PI / 2, 0, 0);
  oct(g, 0.36, P.glow2, 0, 0, -2.25, 0.9, 0.9, 0.55);
  return g;
}

// 3: クロウ（鉤爪型）前傾船体 + 前下方の3本爪 + 背中の棘列
function zakoClaw(P) {
  const g = new THREE.Group();
  const hull = oct(g, 1.0, P.hull, 0, 0.25, -0.25, 0.95, 1.0, 1.6);
  hull.rotation.x = 0.28; // 前傾（獲物に覆いかぶさる姿勢）
  oct(g, 0.72, P.hull2, 0, 0.02, 0.95, 0.85, 0.7, 0.9);      // 頭部バルク
  for (const [x, len] of [[-0.82, 2.2], [0, 2.6], [0.82, 2.2]]) {
    // 鉤爪: 前下方へ伸びる平たい四角錐。左右は外へ開く
    const claw = cone(g, 0.3, len, 4, P.armor, x, -0.42, 1.3, Math.PI / 2 + 0.34, 0, x * -0.2);
    claw.scale.x = 0.48;
    const tip = cone(g, 0.17, 0.95, 4, P.dark, x * 1.18, -0.95, 2.25, Math.PI / 2 + 0.85, 0, x * -0.35);
    tip.scale.x = 0.48; // 先端が下へ鉤状に曲がる
  }
  for (let i = 0; i < 3; i++) { // 背中の棘列（前が大きく後ろへ小さく）
    cone(g, 0.3 - i * 0.06, 1.4 - i * 0.3, 4, P.dark, 0, 0.95 - i * 0.12, 0.45 - i * 0.75, -0.55, 0, Math.PI / 4);
  }
  for (const s of [-1, 1]) { // 肩の小ブレード
    blade(g, 1.25, 1.05, 0.17, P.hull2, s * 0.55, 0.42, -0.5, s, 1.3, 0.3);
  }
  slitEye(P, g, 0, 0.32, 1.62, 0.36);
  oct(g, 0.32, P.glow2, 0, 0.42, -1.85, 0.9, 0.75, 0.55);
  return g;
}

// 4: ハルバード（斧槍型）縦に高い斧刃セイル + 槍先 + 顎ブレード
function zakoHalberd(P) {
  const g = new THREE.Group();
  oct(g, 0.95, P.hull, 0, -0.15, -0.2, 0.72, 0.95, 1.8);       // 細い船体
  cone(g, 0.24, 2.1, 4, P.armor, 0, -0.05, 1.95, Math.PI / 2, 0, Math.PI / 4); // 槍先
  // 斧刃セイル: 上方へ大きく張り出し、後方へ流れる縦ブレード
  blade(g, 2.15, 1.95, 0.2, P.hull2, 0, 0.35, 0.55, 1, 1.0, 0, 0, 0, Math.PI / 2);
  blade(g, 1.45, 1.3, 0.17, P.armor, 0, 0.3, -0.85, 1, 1.25, 0, 0, 0, Math.PI / 2 - 0.18); // 後部セイル
  blade(g, 1.5, 1.15, 0.18, P.armor, 0, -0.55, 0.75, 1, -0.85, 0, 0, 0, -Math.PI / 2); // 顎ブレード（前へ反る）
  for (const s of [-1, 1]) { // 側面の小フィン
    blade(g, 1.05, 0.95, 0.1, P.dark2, s * 0.35, -0.3, -0.9, s, 1.35, -0.3);
    part(g, new THREE.PlaneGeometry(0.12, 1.4), P.glow2, s * 0.52, -0.1, -0.15, 0, s * Math.PI / 2, Math.PI / 2);
  }
  cone(g, 0.15, 1.15, 4, P.dark, 0, 0.62, -1.35, -0.7, 0, Math.PI / 4); // 後部棘
  blade(g, 0.95, 0.7, 0.1, P.dark2, 0, -0.5, -1.15, 1, 1.4, 0, 0, 0, -Math.PI / 2 + 0.3); // 下部フィン
  slitEye(P, g, 0, 0.18, 1.28, 0.29);
  oct(g, 0.3, P.glow2, 0, -0.15, -1.95, 0.75, 0.9, 0.55);
  return g;
}

const ZAKO_BUILDERS = [zakoFang, zakoScythe, zakoLance, zakoClaw, zakoHalberd];
// 種類ごとの見かけの大きさを揃える補正（呼び出し側の scale と競合しないよう内側に掛ける）
const ZAKO_SCALE = [0.82, 0.9, 0.88, 0.92, 0.9];

// 雑魚を種類（0〜4 または id）と色（gray/red/black）で生成する
export function createZako(type = 0, color = 'gray') {
  const ti = typeof type === 'number' ? type : ZAKO_TYPES.findIndex(t => t.id === type);
  const idx = ((ti % 5) + 5) % 5;
  const P = ZAKO_PALETTES[color] || ZAKO_PALETTES.gray;
  const inner = ZAKO_BUILDERS[idx](P);
  inner.scale.setScalar(ZAKO_SCALE[idx]);
  const g = new THREE.Group();
  g.add(inner);
  g.name = `zako_${ZAKO_TYPES[idx].id}_${color}`;
  g.userData.zakoType = idx;
  g.userData.zakoColor = color;
  g.userData.spinners = inner.userData.spinners || [];
  return g;
}

// 敵戦闘機（既存互換: ファング型。色指定可）
export function createEnemyFighter(color = 'gray') {
  const g = createZako(0, color);
  g.name = 'enemyFighter';
  return g;
}

// ============================================================
// 艦内防衛ドローン（雑魚・ローポリ、全長約1.6）
// 八面体コア + 赤い目 + 小リング。群れで使うので極力軽く。
// ============================================================
export function createDefenseDrone(color = 'gray') {
  const P = ZAKO_PALETTES[color] || ZAKO_PALETTES.gray;
  const g = new THREE.Group();
  g.name = 'defenseDrone';
  part(g, new THREE.OctahedronGeometry(0.62, 0), P.hull2);
  part(g, new THREE.OctahedronGeometry(0.24, 0), P.glow1, 0, 0, 0.52);
  const ring = new THREE.Group(); ring.rotation.set(1.1, 0.2, 0); g.add(ring);
  part(ring, new THREE.TorusGeometry(0.85, 0.08, 3, 8), P.dark2);
  for (let i = 0; i < 4; i++) {
    const a = i / 4 * Math.PI * 2 + 0.4;
    cone(g, 0.16, 0.8, 4, P.armor, Math.cos(a) * 0.66, Math.sin(a) * 0.66, -0.3, 0.5, 0, a - Math.PI / 2);
  }
  part(g, new THREE.CircleGeometry(0.2, 6), P.glow2, 0, 0, -0.64, 0, Math.PI, 0);
  g.userData = { spinners: [{ obj: ring, axis: 'z', speed: 2.4 }] };
  return g;
}


// ============================================================
// 味方小型機（雑魚・ローポリ、全長約4）青色系
// 紡錘コア + ワープリング + 左右ポッド。カタパルトから次々発進する機体と
// 背景の味方編隊用。敵戦闘機（球+放射アーム）とシルエットで判別できる。
// ============================================================
export function createAllyFighter() {
  const g = new THREE.Group();
  g.name = 'allyFighter';
  part(g, new THREE.OctahedronGeometry(0.95, 0), B.hull).scale.set(0.85, 0.85, 1.8);
  part(g, new THREE.OctahedronGeometry(0.3, 0), A.glowC, 0, 0.12, 1.55);
  const ring = new THREE.Group(); ring.position.z = -0.55; g.add(ring);
  part(ring, new THREE.TorusGeometry(1.22, 0.11, 3, 10), B.armor);
  for (const sx of [-1, 1]) {
    cone(g, 0.36, 1.7, 4, B.hull2, sx * 1.12, -0.1, -0.45, Math.PI / 2, 0, 0);
    box(g, 0.12, 0.12, 1.5, A.glowC, sx * 0.72, 0.28, 0.1);
  }
  part(g, new THREE.OctahedronGeometry(0.34, 0), A.glowB, 0, 0, -1.78);
  g.userData = { spinners: [{ obj: ring, axis: 'z', speed: 1.2 }] };
  return g;
}

// ============================================================
// 敵巡洋艦（全高約78 ≒ 自機の25倍）
// 縦型タワー + リングデッキ + 発光リンクで繋がる分離ブロック。
// 船首・甲板なし。進行方向は横（+Z）にタワーが立ったまま進む。
// ============================================================
export function createEnemyCruiser() {
  const g = new THREE.Group();
  g.name = 'enemyCruiser';
  const turrets = [];
  const spinners = [];
  const r = rng(90210);

  // 中央スパイン（縦の柱、節々に太さが変わる）
  const spineSegs = [
    [34, 2.2], [26, 3.4], [16, 4.6], [4, 5.4], [-8, 5.0], [-20, 4.2], [-30, 3.2], [-37, 2.0],
  ];
  for (let i = 0; i < spineSegs.length - 1; i++) {
    const [y1, r1] = spineSegs[i], [y2, r2] = spineSegs[i + 1];
    cyl(g, r1, r2, y1 - y2, 10, i % 2 ? G.hull2 : G.hull, 0, (y1 + y2) / 2, 0);
    tor(g, Math.max(r1, r2) + 0.35, 0.42, G.dark, 0, y2, 0, Math.PI / 2, 0, 0, 24);
  }
  // 頂部: センサー球 + スパイア
  sph(g, 3.1, G.armor, 0, 36.5, 0, 16, 12);
  sph(g, 1.15, E.glowR, 0, 36.5, 2.75, 12, 9);
  tor(g, 1.45, 0.3, G.dark, 0, 36.5, 2.6, 0, 0, 0, 20);
  cone(g, 0.5, 7, 8, G.dark2, 0, 42.5, 0);
  sph(g, 0.55, E.glowR, 0, 46.4, 0, 9, 7);
  antenna(g, 6, G.dark, E.glowO, 2.2, 38.5, -1.5);

  // リングデッキ×3（水平リング + セグメント + 窓 + 砲塔）
  const decks = [
    { y: 20, R: 13.5, turrets: 4 },
    { y: 2, R: 17, turrets: 6 },
    { y: -17, R: 14.5, turrets: 4 },
  ];
  decks.forEach((d, di) => {
    const deck = new THREE.Group(); deck.position.y = d.y; g.add(deck);
    tor(deck, d.R, 1.7, G.hull2, 0, 0, 0, Math.PI / 2, 0, 0, 44);
    tor(deck, d.R, 0.55, G.dark, 0, 1.9, 0, Math.PI / 2, 0, 0, 44);
    // リング上の装甲セグメント（上下2段）
    for (const dy of [1.55, -1.55]) {
      const holder = new THREE.Group(); holder.position.y = dy; holder.rotation.x = Math.PI / 2;
      deck.add(holder);
      ringBlocks(holder, d.R, 30, 2.5, [G.armor, G.hull, G.light, G.hull2], 0,
        { hRatio: 0.55, dRatio: 1.15, bevel: true, seed: 100 + di * 10 + dy, jitter: true });
    }
    // 窓列（リング外周）
    const winHolder = new THREE.Group(); winHolder.rotation.x = Math.PI / 2; deck.add(winHolder);
    ringBlocks(winHolder, d.R + 1.72, 44, 0.85, E.window, 0,
      { hRatio: 0.62, dRatio: 0.25, seed: 200 + di, skip: i => i % 5 === 3 });
    // 発光ライン（リング内周）
    tor(deck, d.R - 1.85, 0.28, E.glowO, 0, 0, 0, Math.PI / 2, 0, 0, 44);
    // スポーク（スパインとリングを繋ぐ）
    for (let i = 0; i < 6; i++) {
      const a = i / 6 * Math.PI * 2 + di * 0.35;
      const len = d.R - 3;
      const spoke = box(deck, len, 1.15, 1.7, G.dark2,
        Math.cos(a) * (3 + len / 2), 0, -Math.sin(a) * (3 + len / 2), 0, a, 0);
      box(deck, len * 0.8, 0.4, 0.4, E.glowO,
        Math.cos(a) * (3 + len / 2), 0.85, -Math.sin(a) * (3 + len / 2), 0, a, 0);
    }
    // リング上の砲塔（外向き+上向き混在）
    for (let i = 0; i < d.turrets; i++) {
      const a = i / d.turrets * Math.PI * 2 + di * 0.6;
      const t = turret(deck, 1.05, G.hull2, G.dark, E.glowO,
        Math.cos(a) * d.R, 2.1, -Math.sin(a) * d.R,
        { barrels: 2, ry: -a + Math.PI / 2, elevation: 0.35 });
      turrets.push(t);
    }
    spinners.push({ obj: deck, axis: 'y', speed: (di % 2 ? -1 : 1) * 0.05 });
  });

  // 分離ブロック群（本体から離れて浮遊、発光リンクで接続）
  for (let i = 0; i < 6; i++) {
    const a = i / 7 * Math.PI * 2 + 0.4;
    const y = 26 - i * 9.5 + (r() - 0.5) * 4;
    const R = 21 + r() * 6;
    const x = Math.cos(a) * R, z = Math.sin(a) * R;
    const blk = new THREE.Group(); blk.position.set(x, y, z); blk.rotation.y = -a; g.add(blk);
    const bw = 4.5 + r() * 3, bh = 6 + r() * 7, bd = 4.5 + r() * 3;
    bbox(blk, bw, bh, bd, i % 2 ? G.hull : G.hull2, 0, 0, 0, 0, 0, (r() - 0.5) * 0.2, 0.5);
    bbox(blk, bw * 0.7, bh * 0.4, bd * 0.7, G.armor, 0, bh * 0.55, 0, 0, 0.4, 0, 0.4);
    box(blk, bw + 0.25, 0.5, bd + 0.25, E.glowO, 0, -bh * 0.28, 0);
    windowRow(blk, 4, 1.05, 0.62, 0.48, E.window, 0, bh * 0.12, bd / 2 + 0.06, 0, 300 + i);
    if (i % 2 === 0) {
      turrets.push(turret(blk, 0.8, G.dark2, G.dark, E.glowY, 0, bh / 2 + 0.4, 0,
        { barrels: 2, ry: r() * 3, elevation: 0.4 }));
    }
    engineNozzle(blk, 1.15, 2.2, G.dark, E.glowO, 0, -bh / 2 - 0.8, 0);
    blk.children[blk.children.length - 1].rotation.x = Math.PI / 2; // 下向き噴射
    // 発光リンク（本体方向へのビーム状の線）
    const from = new THREE.Vector3(Math.cos(a) * 6, y, Math.sin(a) * 6);
    const to = new THREE.Vector3(x, y, z);
    const dir = new THREE.Vector3().subVectors(to, from);
    const link = new THREE.Mesh(
      new THREE.CylinderGeometry(0.22, 0.22, dir.length(), 6),
      mat(0xff7a1a, { emissive: 0xff7a1a, emissiveIntensity: 1.1, opacity: 0.75 }));
    link.position.copy(from).addScaledVector(dir, 0.5);
    link.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
    g.add(link);
    sph(g, 0.65, E.glowY, from.x, from.y, from.z, 9, 7);
  }

  // 下部: 推進クラスター（下向き+斜め複数方向）
  const base = new THREE.Group(); base.position.y = -38; g.add(base);
  sph(base, 4.4, G.armor, 0, 0, 0, 16, 12);
  tor(base, 4.6, 0.6, G.dark, 0, -1.2, 0, Math.PI / 2, 0, 0, 28);
  const mainNozzle = engineNozzle(base, 2.9, 5, G.dark, E.glowO, 0, -5.2, 0);
  mainNozzle.rotation.x = Math.PI / 2;
  for (let i = 0; i < 4; i++) {
    const a = i / 4 * Math.PI * 2 + 0.4;
    const holder = new THREE.Group();
    holder.position.set(Math.cos(a) * 5.2, -2.6, Math.sin(a) * 5.2);
    holder.rotation.set(Math.sin(a) * 0.55, 0, -Math.cos(a) * 0.55);
    base.add(holder);
    const n = engineNozzle(holder, 1.5, 3.2, G.dark, E.glowY, 0, -1.6, 0);
    n.rotation.x = Math.PI / 2;
    box(base, 4.6, 0.9, 1.3, G.dark2, Math.cos(a) * 3.4, -1.4, Math.sin(a) * 3.4, 0, -a, 0);
  }
  // スパイン沿いの窓とグリーブル
  for (let i = 0; i < 9; i++) {
    const y = 28 - i * 7.5;
    ringBlocksAtY(g, y, 5.9 - Math.abs(y) * 0.045, 12, E.window, 0.7);
  }
  greebles(g, { x: [-5.5, 5.5], y: [-30, 30], z: [-5.5, 5.5] }, 70,
    [G.dark2, G.armor, G.dark], 777, { maxSize: 1.5 });

  g.userData = { turrets, spinners };
  return g;
}
// 水平リング状の窓（巡洋艦スパイン用）
function ringBlocksAtY(parent, y, R, count, material, size) {
  const holder = new THREE.Group();
  holder.position.y = y; holder.rotation.x = Math.PI / 2;
  parent.add(holder);
  ringBlocks(holder, R, count, size, material, 0,
    { hRatio: 0.65, dRatio: 0.3, skip: i => i % 4 === 2, seed: y * 10 });
}

// ============================================================
// 敵戦艦ドレッドノート（モデル直径約339。ゲーム内では×6スケールで直径約2032 ≒ 自機の約549倍。象とアリ）
// 巨大リング + 中央球殻ハブ。球殻正面に小さな通気口（直径約15、ゲーム内約90）、
// シールド発生器×2はリング上下のポッド。リング内側・外側に砲台列。
// ============================================================
export function createEnemyDreadnought() {
  const g = new THREE.Group();
  g.name = 'enemyDreadnought';
  const turrets = [];
  const spinners = [];
  const r = rng(13579);
  const RING_R = 126;

  // ---- 巨大リング本体 ----
  const ring = new THREE.Group(); g.add(ring);
  tor(ring, RING_R, 15, G.hull, 0, 0, 0, 0, 0, 0, 72);
  tor(ring, RING_R, 9, G.hull2, 0, 0, 10, 0, 0, 0, 72);
  tor(ring, RING_R, 9, G.armor, 0, 0, -10, 0, 0, 0, 72);
  // リング装甲セグメント（外周・内周・前面）
  ringBlocks(ring, RING_R + 13.5, 76, 8.6, [G.armor, G.hull2, G.light, G.hull], 0,
    { hRatio: 0.62, dRatio: 1.5, bevel: true, seed: 11, jitter: true });
  ringBlocks(ring, RING_R - 13.5, 64, 7.6, [G.dark2, G.armor, G.hull2], 0,
    { hRatio: 0.6, dRatio: 1.4, bevel: true, seed: 12, jitter: true });
  ringBlocks(ring, RING_R, 84, 6.4, [G.light, G.hull, G.hull2], 16.5,
    { hRatio: 0.72, dRatio: 0.55, bevel: true, seed: 13, jitter: true });
  ringBlocks(ring, RING_R, 84, 6.4, [G.hull2, G.armor], -16.5,
    { hRatio: 0.72, dRatio: 0.55, bevel: true, seed: 14, jitter: true });
  // 窓列（前面2列 + 外周）
  ringBlocks(ring, RING_R + 7, 140, 1.05, E.window, 17.2,
    { hRatio: 0.62, dRatio: 0.3, seed: 21, skip: i => i % 6 === 4 });
  ringBlocks(ring, RING_R - 7.5, 128, 1.05, E.window, 17.2,
    { hRatio: 0.62, dRatio: 0.3, seed: 22, skip: i => i % 5 === 3 });
  ringBlocks(ring, RING_R + 19.5, 104, 1.2, E.window, 0,
    { hRatio: 0.6, dRatio: 1.6, seed: 23, skip: i => i % 4 === 2 });
  // 発光ライン（内周・外周）
  tor(ring, RING_R - 15.5, 0.9, E.glowO, 0, 0, 6, 0, 0, 0, 72);
  tor(ring, RING_R + 15.5, 0.9, E.glowO, 0, 0, -6, 0, 0, 0, 72);
  // リング外側の砲台列（放射状）+ 内側の対空砲
  for (let i = 0; i < 16; i++) {
    const a = i / 16 * Math.PI * 2 + 0.12;
    turrets.push(radialTurret(ring, 3.4, [G.hull2, G.dark], E.glowO,
      Math.cos(a) * (RING_R + 16), Math.sin(a) * (RING_R + 16), 4, a,
      { barrels: 3, elevation: 0.25 }));
  }
  for (let i = 0; i < 12; i++) {
    const a = i / 12 * Math.PI * 2 + 0.3;
    turrets.push(radialTurret(ring, 2.4, [G.dark2, G.dark], E.glowY,
      Math.cos(a) * (RING_R - 16), Math.sin(a) * (RING_R - 16), 6, a + Math.PI,
      { barrels: 2, elevation: 0.4 }));
  }
  // リング後部の推進器群（後ろ向きノズルを円周配置）
  for (let i = 0; i < 10; i++) {
    const a = i / 10 * Math.PI * 2 + 0.31;
    engineNozzle(ring, 6.5, 13, G.dark, E.glowO,
      Math.cos(a) * RING_R, Math.sin(a) * RING_R, -24);
  }
  // 浮遊する分離フィン（リング外側。四角い板ではなく鋭角の刃状シルエット）
  for (let i = 0; i < 18; i++) {
    const a = i / 18 * Math.PI * 2 + 0.17;
    const R = RING_R + 30 + (i % 3) * 5;
    const fin = new THREE.Group();
    fin.position.set(Math.cos(a) * R, Math.sin(a) * R, (r() - 0.5) * 14);
    fin.rotation.z = a + Math.PI / 2;
    fin.rotation.x = (r() - 0.5) * 0.35;
    ring.add(fin);
    // くさび形ブレード（円錐4角を潰して刃にする）
    const bladeMesh = cone(fin, 5.2, 21, 4, i % 3 ? G.armor : G.light, 0, 0, 0, 0, Math.PI / 4, -Math.PI / 2);
    bladeMesh.scale.set(1, 1, 0.24);
    const bladeMesh2 = cone(fin, 3.6, 14, 4, G.dark2, -8.5, 0, 0, 0, Math.PI / 4, Math.PI / 2);
    bladeMesh2.scale.set(1, 1, 0.24);
    box(fin, 13, 1.0, 1.0, E.glowO, 0, 0, 1.4);
  }
  spinners.push({ obj: ring, axis: 'z', speed: 0.016 });

  // ---- 中央球殻ハブ ----
  const hub = new THREE.Group(); g.add(hub);
  // 球殻正面は小さな通気口の開口だけ（極方向の小キャップを欠いた球。
  // 開口半径約7.5。ゲーム内×6で直径約90＝母船直径2032に対して小さな穴）
  const hubGeo = new THREE.SphereGeometry(46, 28, 20, 0, Math.PI * 2, 0.165, Math.PI - 0.165);
  part(hub, hubGeo, G.hull, 0, 0, -4, Math.PI / 2, 0, 0);
  const hubGeo2 = new THREE.SphereGeometry(47.5, 24, 16, 0, Math.PI * 2, 0.16, Math.PI - 0.16);
  part(hub, hubGeo2, G.hull2, 0, 0, -10, Math.PI / 2, 0, 0);
  // 球殻の装甲パネル
  for (let i = 0; i < 170; i++) {
    const th = r() * Math.PI * 2, ph = Math.acos(2 * r() - 1);
    const dir = new THREE.Vector3(
      Math.sin(ph) * Math.cos(th), Math.cos(ph), Math.sin(ph) * Math.sin(th));
    if (dir.z > 0.55 && Math.hypot(dir.x, dir.y) < 0.24) continue; // 通気口正面は避ける
    if (dir.z < -0.25) continue; // 背面側は艦内レールが通るためパネルを置かない（巨大化で壁になる）
    const p = bbox(hub, 2.8 + r() * 2.6, 0.8, 2.8 + r() * 2.6,
      [G.armor, G.light, G.hull2, G.dark2][i % 4],
      dir.x * 46.5, dir.y * 46.5, -4 + dir.z * 46.5, 0, 0, 0, 0.8);
    p.lookAt(p.position.clone().add(dir));
    p.rotateX(Math.PI / 2);
  }
  // 球殻の窓（緯度リング×3）
  for (const [lat, R, z] of [[0.55, 39, 14], [0, 46.8, -4], [-0.55, 39, -22]]) {
    ringBlocks(hub, R, 84, 1.0, E.window, z,
      { hRatio: 0.62, dRatio: 0.35, seed: 30 + lat * 10, skip: i => i % 6 === 5 });
  }
  tor(hub, 46.8, 1.1, E.glowO, 0, 0, -4, 0, 0, 0, 64);
  // 球殻表面の砲台（放射状）
  for (let i = 0; i < 10; i++) {
    const a = i / 10 * Math.PI * 2 + 0.2;
    turrets.push(radialTurret(hub, 2.7, [G.hull2, G.dark], E.glowO,
      Math.cos(a) * 47, Math.sin(a) * 47, -6, a, { barrels: 2, elevation: 0.3 }));
  }
  // 後部エンジン（球殻背面の大ノズル+周囲）
  // 中央エンジンノズルは置かない（艦内レール／内部ハッチを塞ぐため。周囲6基のみ）
  for (let i = 0; i < 6; i++) {
    const a = i / 6 * Math.PI * 2;
    engineNozzle(hub, 5.5, 12, G.dark, E.glowY,
      Math.cos(a) * 30, Math.sin(a) * 30, -44);
  }

  // ---- スポーク（ハブとリングを繋ぐ4本 + 発光ライン） ----
  for (let i = 0; i < 4; i++) {
    const a = i / 4 * Math.PI * 2 + Math.PI / 4;
    const len = RING_R - 44;
    const mid = 44 + len / 2;
    box(g, len, 9, 13, G.hull2, Math.cos(a) * mid, Math.sin(a) * mid, -4, 0, 0, a);
    box(g, len * 0.92, 2.2, 2.2, E.glowO, Math.cos(a) * mid, Math.sin(a) * mid, 3.4, 0, 0, a);
    for (let j = 0; j < 7; j++) {
      const rr = 56 + j * (len - 16) / 6;
      bbox(g, 6, 8.5, 10, j % 2 ? G.armor : G.light,
        Math.cos(a) * rr, Math.sin(a) * rr, -4, 0, 0, a, 1.0);
    }
    turrets.push(radialTurret(g, 2.5, [G.dark2, G.dark], E.glowY,
      Math.cos(a) * (RING_R - 34), Math.sin(a) * (RING_R - 34), 4, a,
      { barrels: 2, elevation: 0.45 }));
  }

  // ---- 通気口／排気ダクト（格納庫への唯一の入口）: 球殻正面の小さな円形ベント ----
  // 巨大な母船に対して直径約15（ゲーム内×6で約90）の小さな穴。
  // 格子（ゲーム側で破壊可能ターゲット化）＋発光リング＋奥のファンで
  // 「巨大な壁の小さな通気口」に見せ、自機はここからダクト経由で侵入する。
  const hangar = new THREE.Group();
  hangar.position.set(0, 0, 38);
  g.add(hangar);
  const PORT_R = 7.5;
  // ベントカラー（太い主リング＋発光リング＋外側の補強リング）
  tor(hangar, PORT_R + 1.6, 1.9, G.armor, 0, 0, 2.2, 0, 0, 0, 40);
  tor(hangar, PORT_R + 3.6, 1.2, G.hull2, 0, 0, 0.2, 0, 0, 0, 40);
  tor(hangar, PORT_R - 0.3, 0.5, E.glowR, 0, 0, 3.9, 0, 0, 0, 40);
  tor(hangar, PORT_R + 2.9, 0.42, E.glowO, 0, 0, 1.9, 0, 0, 0, 40);
  // 放射状の補強フィン（カラー周囲の鋭角プレート。小さく抑える）
  for (let i = 0; i < 16; i++) {
    const a = i / 16 * Math.PI * 2;
    const petal = cone(hangar, 1.7, 7.5, 4, i % 2 ? G.armor : G.light,
      Math.cos(a) * (PORT_R + 4.6), Math.sin(a) * (PORT_R + 4.6), -0.8,
      0, Math.PI / 4, a - Math.PI / 2);
    petal.scale.set(1, 1, 0.3);
    petal.rotation.x = Math.sin(a) * 0.22;
    petal.rotation.y = -Math.cos(a) * 0.22;
    box(hangar, 2.6, 0.55, 0.55, E.glowO,
      Math.cos(a) * (PORT_R + 3.6), Math.sin(a) * (PORT_R + 3.6), 1.6, 0, 0, a);
  }
  // 誘導灯（リング内周に点々と）
  ringBlocks(hangar, PORT_R - 1.1, 20, 0.85, E.glowY, 2.8,
    { hRatio: 0.7, dRatio: 0.4, seed: 41, skip: i => i % 3 === 2 });
  // ダクト内部（奥へ広がる円筒。格納庫デッキへ連続する）
  const deckMat = mat(0x2c313a, { metalness: 0.5, roughness: 0.55, doubleSide: true });
  const tunnel = new THREE.Mesh(
    new THREE.CylinderGeometry(PORT_R, PORT_R * 1.55, 54, 24, 1, true), deckMat);
  tunnel.rotation.x = Math.PI / 2;
  tunnel.position.z = -24;
  hangar.add(tunnel);
  // ダクト内のリブリング＋熱気の発光（奥行き感）
  for (let j = 0; j < 5; j++) {
    const rr = PORT_R + j * 0.95;
    tor(hangar, rr, 0.55, j % 2 ? G.dark : G.armor, 0, 0, -2 - j * 11, 0, 0, 0, 32);
    tor(hangar, rr - 0.8, 0.32, j % 2 ? E.glowY : E.glowO, 0, 0, -7 - j * 11, 0, 0, 0, 32);
  }
  // 奥の排気ファン（羽根＋中心ハブ。回転はゲーム側の別ファンで表現し、
  // ここでは静止シルエットとして奥行きの目印にする）
  for (let i = 0; i < 7; i++) {
    const a = i / 7 * Math.PI * 2;
    const blade = box(hangar, 2.0, 8.6, 0.5, G.dark2,
      Math.cos(a) * 5.2, Math.sin(a) * 5.2, -40, 0, 0, a + Math.PI / 2);
    blade.rotation.x = 0.5;
  }
  part(hangar, new THREE.CylinderGeometry(2.6, 2.6, 2.4, 10), G.armor, 0, 0, -40)
    .rotation.x = Math.PI / 2;
  part(hangar, new THREE.CircleGeometry(1.5, 10), E.glowR, 0, 0, -38.7);
  // 熱気の発光ディスク（ダクト奥。塞がず発光だけ）
  const heat = part(hangar, new THREE.CircleGeometry(10.5, 20),
    mat(0xff5a1a, { emissive: 0xff5a1a, emissiveIntensity: 0.85, opacity: 0.34, doubleSide: true }),
    0, 0, -46);
  heat.material = heat.material.clone();
  // ダクト床の整備レール（細い2本だけ。発進デッキにはしない）
  for (const laneX of [-3.2, 3.2]) {
    box(hangar, 0.5, 0.35, 46, E.glowO, laneX, -PORT_R * 0.82, -22);
  }
  // 開口脇の対空砲（突入時の最後の抵抗）
  for (const s of [-1, 1]) {
    turrets.push(radialTurret(g, 2.2, [G.dark2, G.dark], E.glowY,
      s * 40, -30, 36, Math.atan2(-30, s * 40), { barrels: 2, elevation: 0.5 }));
  }
  const iris = []; // 旧アイリス扉は廃止（互換のため空配列）

  // ---- シールド発生器 ×2（リング上下のポッド） ----
  const shieldGens = [];
  for (const s of [-1, 1]) {
    const sg = new THREE.Group();
    sg.position.set(0, s * (RING_R + 4), 0);
    if (s < 0) sg.rotation.z = Math.PI;
    g.add(sg);
    cyl(sg, 15, 18, 9, 20, G.dark2, 0, 2, 0);
    cyl(sg, 12, 14.5, 6, 20, G.hull2, 0, 8.5, 0);
    const dome = sph(sg, 10.5, glow(0xff4d12, 1.35), 0, 12, 0, 20, 14);
    const ringA = new THREE.Group(); ringA.position.y = 15; sg.add(ringA);
    tor(ringA, 14, 1.15, G.dark, 0, 0, 0, Math.PI / 2, 0, 0, 36);
    const holderA = new THREE.Group(); holderA.rotation.x = Math.PI / 2; ringA.add(holderA);
    ringBlocks(holderA, 14, 10, 3.0, E.glowR, 0, { hRatio: 0.8, dRatio: 0.8, seed: 51 });
    const ringB = new THREE.Group(); ringB.position.y = 19.5; ringB.rotation.z = 0.45; sg.add(ringB);
    tor(ringB, 11.5, 0.85, G.armor, 0, 0, 0, Math.PI / 2, 0, 0, 32);
    const holderB = new THREE.Group(); holderB.rotation.x = Math.PI / 2; ringB.add(holderB);
    ringBlocks(holderB, 11.5, 8, 2.4, E.glowY, 0, { hRatio: 0.8, dRatio: 0.8, seed: 52 });
    for (let i = 0; i < 4; i++) {
      const a = i / 4 * Math.PI * 2 + 0.4;
      box(sg, 2.2, 15, 2.2, G.dark, Math.cos(a) * 15.5, 6, Math.sin(a) * 15.5,
        Math.sin(a) * 0.2, 0, -Math.cos(a) * 0.2);
    }
    sg.name = 'shieldGen'; dome.name = 'shieldDome'; ringA.name = 'shieldRingA'; ringB.name = 'shieldRingB';
    shieldGens.push({ group: sg, dome, ring: ringA, ring2: ringB });
    spinners.push({ obj: ringA, axis: 'y', speed: 0.9 }, { obj: ringB, axis: 'y', speed: -1.4 });
  }

  g.userData = {
    turrets, shieldGens, spinners,
    hangar: { group: hangar, iris },
    // 通気口は常時開口（格子・シールドバリアはゲーム側で表示）。互換用に残す。
    setHatchOpen(t) { hangar.position.z = 38; }, 
  };
  g.userData.setHatchOpen(0);
  return g;
}


// ============================================================
// 中型敵母艦（モデル全高約166。ゲーム内スケール1.02〜1.42で全高約169〜236、
// 自機全長3.7の約46〜64倍。代表スケール1.28で約213＝約58倍）
// 縦長くさび形（ダガー型）の宇宙船。船体自体は倒せない背景/障害物扱いで、
// コア（弱点）は見せない。代わりに砲台・ミサイルポッド・センサー塔・
// 燃料タンク・胸部脇防衛砲など破壊可能部位を多数配置し、
// 通り抜けながら次々壊せる密度にする（userData.destructibles）。
// ポリゴンは大幅削減（2,000面以下）。経路側の正面・側面だけ作り込み、
// 裏側・細部は簡略化。灰色フラットシェーディング + 赤・オレンジ発光。
// ============================================================
export function createEnemyMediumCarrier(variantSeed = 0) {
  const g = new THREE.Group();
  g.name = 'enemyMediumCarrier';
  const turrets = [];
  const spinners = [];
  const destructibles = [];
  const darkBay = mat(0x101318, { metalness: 0.2, roughness: 0.95 });

  // 発光プレーン（2面）で窓・ライン・砲口を表現して面数を稼がない
  const glowPlane = (p, w, h, m, x, y, z, ry = 0) =>
    part(p, new THREE.PlaneGeometry(w, h), m, x, y, z, 0, ry, 0);

  // ---- 破壊可能部位ビルダー（いずれも数十面） ----
  const register = (obj, kind, hp, score, radius, canFire, explodeScale) => {
    obj.name = `destructible_${kind}`;
    destructibles.push({ obj, kind, hp, score, radius, canFire, explodeScale });
    return obj;
  };
  // 対空砲台: 台座 + 砲塔ヘッド + 双砲身
  const aaTurret = (x, y, z, s, canFire) => {
    const t = new THREE.Group(); t.position.set(x, y, z); t.scale.setScalar(s); g.add(t);
    box(t, 6.4, 1.6, 6.4, G.dark2, 0, 0.8, 0);
    box(t, 5.2, 2.6, 6.2, G.hull2, 0, 2.9, -0.4);
    for (const bx of [-1.5, 1.5]) {
      box(t, 0.75, 0.75, 7.5, G.dark, bx, 3.6, 4.6);
      glowPlane(t, 0.8, 0.8, E.glowO, bx, 3.6, 8.4);
    }
    glowPlane(t, 2.6, 0.9, E.glowR, 0, 3.4, 2.75);
    turrets.push(t);
    return register(t, 'aaTurret', 42, 600, 8, canFire, 1.7);
  };
  // 胸部脇の防衛砲（少し大きい三連装）
  const defenseCannon = (x, y, z, s) => {
    const t = new THREE.Group(); t.position.set(x, y, z); t.scale.setScalar(s); g.add(t);
    cyl(t, 3.4, 4.1, 1.8, 6, G.dark2, 0, 0.9, 0);
    box(t, 6.6, 3.2, 7.2, G.armor, 0, 3.4, -0.5);
    for (const bx of [-2.1, 0, 2.1]) {
      box(t, 0.85, 0.85, 8.6, G.dark, bx, 4.2, 5.2);
      glowPlane(t, 0.9, 0.9, E.glowY, bx, 4.2, 9.55);
    }
    glowPlane(t, 3.4, 1.0, E.glowR, 0, 3.9, 3.15);
    turrets.push(t);
    return register(t, 'defenseCannon', 65, 900, 9.5, true, 2.0);
  };
  // ミサイルポッド: 箱 + 前面の発射口4つ
  const missilePod = (x, y, z, s, ry = 0) => {
    const t = new THREE.Group(); t.position.set(x, y, z); t.rotation.y = ry;
    t.scale.setScalar(s); g.add(t);
    box(t, 7.4, 8.2, 5.4, G.hull2, 0, 0, 0);
    box(t, 8.2, 1.4, 6.0, G.dark2, 0, 4.6, 0);
    for (const px of [-1.9, 1.9]) for (const py of [-2.0, 1.6]) {
      glowPlane(t, 2.5, 2.5, darkBay, px, py, 2.76);
      glowPlane(t, 1.1, 1.1, E.glowO, px, py, 2.82);
    }
    glowPlane(t, 7.4, 0.8, E.glowR, 0, -3.4, 2.76);
    return register(t, 'missilePod', 55, 800, 8.5, false, 2.1);
  };
  // センサー塔: マスト + 皿 + 発光センサー
  const sensorTower = (x, y, z, s) => {
    const t = new THREE.Group(); t.position.set(x, y, z); t.scale.setScalar(s); g.add(t);
    box(t, 4.6, 2.2, 4.6, G.dark2, 0, 1.1, 0);
    cyl(t, 0.55, 0.95, 10.5, 5, G.dark, 0, 7.2, 0);
    box(t, 8.6, 0.7, 0.7, G.dark, 0, 10.6, 0);
    part(t, new THREE.ConeGeometry(3.1, 1.7, 6), G.armor, 0, 12.6, 1.2, Math.PI / 2.6, 0, 0);
    part(t, new THREE.OctahedronGeometry(1.15, 0), E.glowR, 0, 13.4, 0);
    glowPlane(t, 2.2, 0.8, E.glowO, 0, 1.4, 2.36);
    return register(t, 'sensorTower', 36, 700, 7.5, false, 1.6);
  };
  // 燃料タンク: 縦型円筒 + 発光帯
  const fuelTank = (x, y, z, s) => {
    const t = new THREE.Group(); t.position.set(x, y, z); t.scale.setScalar(s); g.add(t);
    cyl(t, 3.3, 3.3, 12.5, 8, G.armor, 0, 0, 0);
    box(t, 3.4, 1.5, 3.4, G.dark2, 0, 6.9, 0);
    glowPlane(t, 4.6, 1.0, E.glowO, 0, 2.2, 3.32);
    glowPlane(t, 4.6, 1.0, E.glowR, 0, -3.4, 3.32);
    return register(t, 'fuelTank', 30, 650, 8, false, 2.4);
  };

  // ---- 主船体: ダガー形プロファイルを押し出し（ベベル付き） ----
  const profile = [
    [-17, 66], [17, 66], [29, 52], [31, 40], [24, 14], [17, -22],
    [9, -52], [0, -84], [-9, -52], [-17, -22], [-24, 14], [-31, 40], [-29, 52],
  ];
  const shape = new THREE.Shape();
  profile.forEach(([x, y], i) => i ? shape.lineTo(x, y) : shape.moveTo(x, y));
  shape.closePath();
  const hullGeo = new THREE.ExtrudeGeometry(shape, {
    depth: 27, bevelEnabled: true, bevelThickness: 3.2,
    bevelSize: 2.7, bevelSegments: 1, steps: 1,
  });
  hullGeo.translate(0, 0, -13.5);
  part(g, hullGeo, G.hull);

  // 前面の装甲パネル（段差だけ。中央の胸部プレートは避ける）
  for (const [x, y, w, h] of [[-19, 50, 11, 9], [19, 50, 11, 9], [-20, -2, 9, 14],
                              [20, -2, 9, 14], [-11, -38, 8, 13], [11, -38, 8, 13]]) {
    box(g, w, h, 2.2, G.hull2, x, y, 17.2);
  }
  // 中央の背骨リッジ + 発光ライン + 先端センサー（弱点表示ではない小さな灯火）
  const ridge = part(g, wedge(7, 5.5, 58, 0.06), G.light, 0, -34, 18.5, Math.PI / 2, 0, 0);
  ridge.rotation.z = Math.PI;
  glowPlane(g, 1.1, 58, E.glowO, 0, -40, 21.6);
  part(g, new THREE.OctahedronGeometry(2.2, 0), E.glowR, 0, -79, 10);
  // 下部側面フィン
  for (const s of [-1, 1]) {
    part(g, wedge(3.2, 28, 16, 0.1), G.armor, s * 12, -34, 0, 0, 0, Math.PI + s * 0.42);
    glowPlane(g, 0.9, 14, E.glowO, s * 15.5, -50, 5).rotation.z = s * 0.42;
  }

  // ---- 上部構造: 箱積みをやめ、船体から滑らかに盛り上がる隆起 + フィン ----
  const bridge = new THREE.Group(); bridge.position.set(0, 64, 0); g.add(bridge);
  // 主隆起: 八角断面ロフトで前面が斜めに立ち上がる流線形の盛り上がり
  part(bridge, loft([
    { z: 17, w: 9, h: 5, y: 2.5 },
    { z: 7, w: 29, h: 21, y: 10.5 },
    { z: -5, w: 34, h: 28, y: 14 },
    { z: -20, w: 10, h: 8, y: 4 },
  ]), G.light);
  // 艦橋窓は細い赤スリットを斜面に沿わせる
  const bridgeSlit = glowPlane(bridge, 17, 1.1, E.glowR, 0, 16.5, 12.4);
  bridgeSlit.rotation.x = -0.62;
  const bridgeSlit2 = glowPlane(bridge, 11, 0.8, E.window, 0, 20.5, 10.6);
  bridgeSlit2.rotation.x = -0.62;
  for (const s of [-1, 1]) {
    // 肩は斜めにカットした装甲フィン（箱にしない）
    part(bridge, wedge(4.5, 17, 26, 0.12), G.armor, s * 19, 0, -3, 0, 0, s * 0.38);
    glowPlane(bridge, 15, 0.9, E.window, s * 17.8, 10, 0, s * Math.PI / 2);
    glowPlane(bridge, 0.9, 11, E.glowO, s * 24.5, 7, 6).rotation.z = s * 0.38;
  }
  // 中央フィン: 後ろへ流れる鋭角の背びれ
  part(bridge, wedge(3.2, 19, 34, 0.08), G.hull2, 0, 20, -7);
  glowPlane(bridge, 0.8, 12, E.glowO, 1.7, 27, -16, Math.PI / 2).rotation.z = 0.5;
  glowPlane(bridge, 0.8, 12, E.glowO, -1.7, 27, -16, -Math.PI / 2).rotation.z = -0.5;
  // 頂部センサーブレード（回転）: 細い刃状
  const radar = new THREE.Group(); radar.position.set(0, 36, -13); bridge.add(radar);
  part(radar, wedge(15, 3.4, 2.2, 0.1), G.dark2, 0, -1.7, 0);
  part(radar, new THREE.OctahedronGeometry(1.4, 0), E.glowR, 0, 1.2, 0);
  spinners.push({ obj: radar, axis: 'y', speed: 0.7 });

  // ---- 左右スポンソン（張り出しポッド。前面にミサイルポッドを載せる） ----
  for (const s of [-1, 1]) {
    box(g, 16, 6, 14, G.dark2, s * 28, 44, 0);           // 接続アーム
    glowPlane(g, 14, 1.1, E.glowO, s * 28, 47.6, 7.1);
    const pod = new THREE.Group(); pod.position.set(s * 38, 42, 0); g.add(pod);
    part(pod, loft([
      { z: 15, w: 4, h: 5, y: 0 }, { z: 4, w: 14, h: 18, y: 0 },
      { z: -13, w: 11, h: 14, y: 0 },
    ]), G.hull2);
    glowPlane(pod, 17, 1.8, E.glowO, s * 6.4, 2.5, 0, s * Math.PI / 2);
    // スポンソン下は開口にせず、装甲面 + 細い発光スリット
    glowPlane(pod, 9, 0.8, E.glowR, 0, -3.4, 8.7);
    glowPlane(pod, 6, 0.7, E.glowO, 0, -6.8, 8.2);
  }

  // ---- 側面: 押し出し船体の側壁が真っ平らに見えないよう段差と張り出しを足す ----
  // 船体半幅（プロファイル）の近似。側面部品を側壁に沿わせるのに使う。
  const halfWAt = (y) => {
    const pts = [[66, 17], [52, 29], [40, 31], [14, 24], [-22, 17], [-52, 9], [-84, 0]];
    for (let i = 0; i < pts.length - 1; i++) {
      const [y1, w1] = pts[i], [y2, w2] = pts[i + 1];
      if (y <= y1 && y >= y2) return w1 + (w2 - w1) * (y1 - y) / (y1 - y2);
    }
    return 0;
  };
  for (const s of [-1, 1]) {
    const ry = s * Math.PI / 2; // 側面を向く発光プレーン用
    // 段差のある装甲プレート列: テーパーに沿って傾け、奥行き位置もずらして段を作る
    const plates = [
      // [y, 高さ, 奥行き, z中心, 材質]
      [47, 15, 17, 2, G.armor], [30, 18, 22, -3, G.hull2], [11, 19, 18, 3, G.dark2],
      [-9, 18, 21, -2, G.armor], [-29, 17, 16, 2, G.hull2], [-47, 14, 13, 0, G.dark2],
    ];
    for (const [y, h, d, z, m] of plates) {
      const x = s * (halfWAt(y) + 0.8);
      const tilt = -s * 0.2;
      box(g, 4.2, h, d, m, x, y, z, 0, 0, tilt);
      // 外面の発光スリット + パネルライン（発光プレーンのみ）
      glowPlane(g, d * 0.62, 0.9, E.glowO, s * (halfWAt(y) + 3.05), y + h * 0.22, z, ry);
    }
    // 側面を縦に通る斜めレール（上部・下部の2本。テーパーに沿う）
    for (const [y, len, z] of [[33, 42, 11], [-19, 70, 10]]) {
      const x = s * (halfWAt(y) + 1.6);
      box(g, 3.4, len, 3.6, G.dark2, x, y, z, 0, 0, -s * 0.2);
      glowPlane(g, 0.8, len * 0.82, E.glowR, s * (halfWAt(y) + 3.4), y, z, ry)
        .rotation.z = -s * 0.2;
    }
    // 中腹の側面スポンソン（張り出し。上に対空砲を載せる）
    const sp = new THREE.Group(); sp.position.set(s * 25.5, -6, 0); g.add(sp);
    part(sp, loft([
      { z: 13, w: 5, h: 6, y: 0 }, { z: 3, w: 13, h: 15, y: 0 },
      { z: -12, w: 10, h: 12, y: 0 },
    ]), G.hull2);
    box(sp, 14, 2.4, 19, G.dark2, 0, 8.2, 0);
    glowPlane(sp, 16, 1.6, E.glowO, s * 6.2, 1.5, 0, ry);
    glowPlane(sp, 8, 0.8, E.glowR, 0, -4.2, 10.2);
    // 側面エンジンポッド（後部側面。ノズルは後ろ向き）
    const eng = new THREE.Group(); eng.position.set(s * 28.5, 33, -7); g.add(eng);
    cyl(eng, 4.4, 5.6, 17, 7, G.armor, 0, 0, 0, Math.PI / 2);
    cyl(eng, 5.9, 5.9, 2.2, 7, G.dark2, 0, 0, 4, Math.PI / 2);
    part(eng, new THREE.CircleGeometry(3.6, 7), E.glowO, 0, 0, -8.6, 0, Math.PI, 0);
    glowPlane(eng, 13, 0.9, E.glowR, s * 5.2, 1.8, 0, ry);
    // 上部側面フィン（斜めに張り出す刃）
    part(g, wedge(19, 3.0, 21, 0.12), G.armor, s * 33, 57, -3, 0, 0, -s * 0.42);
    glowPlane(g, 15, 0.8, E.glowO, s * 39, 61.5, -3, ry).rotation.z = -s * 0.42;
    // 側面カタパルトデッキ: 張り出した発進デッキ + 駐機/発進待ちの敵小型機（破壊可能）
    const deck = new THREE.Group(); deck.position.set(s * 36, -16, 0); g.add(deck);
    box(deck, 34, 2.2, 27, G.dark2, 0, 0, 0);                    // デッキ板
    box(deck, 34, 3.2, 2.0, G.armor, 0, -2.4, 12.5);             // 前縁スカート
    box(deck, 34, 3.2, 2.0, G.armor, 0, -2.4, -12.5);
    for (const rz of [-8, 0, 8]) {                               // 発進レール（上面の発光ライン）
      part(deck, new THREE.PlaneGeometry(31, 0.9), E.glowO, 0, 1.16, rz, -Math.PI / 2, 0, 0);
    }
    glowPlane(deck, 26, 1.0, E.glowR, s * 17.1, 0.4, 0, ry);     // デッキ先端の警告ライン
    for (const sz of [-9, 9]) {                                  // 支持ストラット
      box(deck, 20, 2.4, 2.4, G.dark, -s * 8, -7.5, sz, 0, 0, s * 0.62);
    }
    part(deck, wedge(3.0, 7, 24, 0.15), G.armor, -s * 15.5, 1.1, 0, 0, 0, s * 0.5); // ブラストデフレクター
    // 駐機敵機 6機/側（2列×3レーン、外向き。全部撃って壊せる）
    // 雑魚5種類×色3バリエーションを混成（艦ごとに並びをずらす）
    let parkedIdx = variantSeed * 7 + (s > 0 ? 3 : 0);
    for (const px of [32, 44]) for (const pz of [-8, 0, 8]) {
      const c = createZako(parkedIdx % 5, ZAKO_COLORS[(parkedIdx * 2 + variantSeed) % 3].id);
      parkedIdx++;
      c.position.set(s * px, -11.6, pz); c.rotation.y = s * Math.PI / 2;
      c.scale.setScalar(1.75);
      g.add(c);
      register(c, 'parkedFighter', 22, 450, 7, false, 1.3);
    }
    // 側面の窓列と小ブロック（グリーブル）
    for (let i = 0; i < 4; i++) {
      const y = 42 - i * 20;
      glowPlane(g, 2.4, 1.1, E.window, s * (halfWAt(y) + 3.1), y, -6 + (i % 2) * 9, ry);
    }
  }

  // ---- 中央は開口にせず、船体と連続する装甲面（胸部プレート） ----
  const chest = new THREE.Group();
  chest.position.set(0, 24, 15.8);
  g.add(chest);
  // ダガー形に沿う六角プレートを2層重ねて段差を作る（穴は開けない）。
  // 船体前面は平面なのでプレートも平面で十分（面数節約）。
  const plate = (pts, m, z) => {
    const s = new THREE.Shape();
    pts.forEach(([x, y], i) => i ? s.lineTo(x, y) : s.moveTo(x, y));
    s.closePath();
    return part(chest, new THREE.ShapeGeometry(s), m, 0, 0, z);
  };
  plate([[-13, 23], [13, 23], [17.5, 8], [13.5, -17], [0, -27], [-13.5, -17], [-17.5, 8]],
    G.hull2, 1.2);
  plate([[-9.5, 18], [9.5, 18], [13, 6], [9.5, -13], [0, -21], [-9.5, -13], [-13, 6]],
    G.light, 2.6);
  // 中央の背骨リッジを胸部まで通し、下部のリッジと連続させる
  box(chest, 5.2, 44, 2.6, G.armor, 0, 0, 5.2);
  glowPlane(chest, 1.1, 40, E.glowO, 0, 0, 6.6);
  // パネルライン（細い暗線）と細い発光スリットだけの意匠
  for (const s of [-1, 1]) {
    glowPlane(chest, 0.7, 26, G.dark, s * 8.6, 1, 2.8).rotation.z = s * 0.22;
    glowPlane(chest, 0.8, 15, E.glowR, s * 11.8, 9, 2.9).rotation.z = s * 0.22;
    glowPlane(chest, 7, 0.7, E.glowO, s * 7.5, -15.5, 2.9).rotation.z = -s * 0.35;
  }
  glowPlane(chest, 13, 0.8, E.glowY, 0, 19.5, 2.9);

  // ---- 前面の表面ディテール（スレスレ通過時に高速で流れる窓・ライン列） ----
  for (const s of [-1, 1]) {
    for (let i = 0; i < 10; i++) {
      const y = 56 - i * 12.5;
      const hw = y > 14 ? 28 - (52 - y) * 0.16 : 22 - (14 - y) * 0.18;
      if (hw < 12) continue;
      glowPlane(g, 2.6, 1.15, i % 3 ? E.window : E.glowO, s * (hw - 6.5), y, 18.55);
      glowPlane(g, 1.5, 1.0, E.window, s * (hw - 11), y - 5.5, 18.55);
    }
    for (let i = 0; i < 5; i++) {
      glowPlane(g, 7.5, 0.75, i % 2 ? E.glowO : E.glowR, s * 19.5, 44 - i * 24, 18.5);
    }
  }

  // ---- 窓列（輪郭に沿う発光プレーンのみ） ----
  for (const s of [-1, 1]) {
    for (let i = 0; i < 6; i++) {
      const y = 52 - i * 15;
      const halfW = y > 14 ? 28 - (52 - y) * 0.16 : 22 - (14 - y) * 0.18;
      glowPlane(g, 1.8, 1.2, E.window, s * (halfW - 3), y, 18.4);
    }
    glowPlane(g, 0.9, 32, E.glowO, s * 24.5, 30, 15.5).rotation.z = s * 0.12;
  }

  // ---- 後部エンジン（裏側は簡略: 円錐 + 発光円のみ） ----
  for (const [x, y, r] of [[0, 50, 6.5], [-13, 42, 3.8], [13, 42, 3.8]]) {
    part(g, new THREE.ConeGeometry(r, 10, 7), G.dark, x, y, -19, -Math.PI / 2, 0, 0);
    part(g, new THREE.CircleGeometry(r * 0.72, 7), E.glowO, x, y, -23.6, 0, Math.PI, 0);
  }

  // ---- 破壊可能部位を船体各部に配置（1隻あたり36基（うち側面20基・駐機敵機12機）） ----
  for (const s of [-1, 1]) {
    aaTurret(s * 24, 53, 15, 1.3, true);          // 肩の対空砲
    aaTurret(s * 25.5, 3.2, 0, 1.15, true);        // 中腹・側面スポンソン上の対空砲
    aaTurret(s * 13.5, -44, 15, 1.1, false);     // 下部の対空砲
    aaTurret(s * 38, 51.5, 2, 1.25, true);        // スポンソン上の対空砲
    defenseCannon(s * 19.5, 42, 19, 1.25);         // 胸部脇の防衛砲
    missilePod(s * 38, 40, 13.5, 1.25);            // スポンソン前面のミサイルポッド
    missilePod(s * 17.5, -30, 0, 1.15, s * Math.PI / 2); // 下腹・側面向きミサイルポッド
    sensorTower(s * 26, 60, 13, 1.2);             // 肩のセンサー塔
    fuelTank(s * 26, 16, 15, 1.25);              // 胸部横の燃料タンク
    fuelTank(s * 9.5, -60, 11, 1.1);             // 先端寄りの燃料タンク
    // 側面の破壊可能パーツ（側面からも次々壊せるように）
    fuelTank(s * 27.5, 21, -7, 1.15);            // 側面の燃料タンク
    aaTurret(s * 15.5, -40, 5, 1.05, true)       // 下部側面の対空砲（砲身は外向き）
      .rotation.y = s * Math.PI / 2;
  }

  // 従来と同程度の大きさに収め、中心を原点へ
  const inner = new THREE.Group();
  while (g.children.length) inner.add(g.children[0]);
  inner.scale.setScalar(0.85);
  inner.position.y = -8.5;
  g.add(inner);

  g.userData = { turrets, spinners, destructibles };
  return g;
}

// ============================================================
// 味方戦艦（背景艦隊用、全長約215 ≒ 自機の68倍）
// 紡錘形コア + 二重ワープリング + 放射ポッド。敵の巨大リングとは別モチーフ。
// ============================================================
export function createAllyBattleship() {
  const g = new THREE.Group();
  g.name = 'allyBattleship';
  const turrets = [];
  const spinners = [];
  const r = rng(24680);

  // 紡錘形コア（両端が細いロフト）
  part(g, loft([
    { z: 104, w: 2, h: 3, y: 0 },
    { z: 84, w: 13, h: 15, y: 0 },
    { z: 52, w: 21, h: 24, y: 0 },
    { z: 12, w: 25, h: 28, y: 0 },
    { z: -34, w: 23, h: 26, y: 0 },
    { z: -72, w: 16, h: 19, y: 0 },
    { z: -100, w: 5, h: 7, y: 0 },
  ]), B.hull);
  // 先端センサー球 + 発光ライン
  sph(g, 4.2, B.light, 0, 0, 100, 16, 12);
  sph(g, 1.7, A.glowC, 0, 0, 103.6, 12, 9);
  for (const s of [-1, 1]) {
    box(g, 0.8, 0.8, 130, A.glowC, s * 11.6, 5.5, 2, 0, s * 0.035, 0);
    box(g, 0.8, 0.8, 110, A.glowC, s * 10.8, -7, -4, 0, s * 0.04, 0);
  }
  tor(g, 13.5, 1.0, A.glowC, 0, 0, 62, 0, 0, 0, 40);
  tor(g, 12.2, 1.0, B.dark, 0, 0, -58, 0, 0, 0, 40);
  // コア表面の装甲パネル + 窓
  for (let i = 0; i < 44; i++) {
    const z = 78 - r() * 156;
    const rad = 13.5 - Math.abs(z) * 0.055;
    const a = r() * Math.PI * 2;
    const p = bbox(g, 8 + r() * 7, 1.8, 9 + r() * 8,
      [B.armor, B.light, B.hull2, B.dark2][i % 4],
      Math.cos(a) * rad, Math.sin(a) * rad, z, 0, 0, 0, 0.7);
    p.lookAt(Math.cos(a) * rad * 2, Math.sin(a) * rad * 2, z);
    p.rotateX(Math.PI / 2);
  }
  for (const z of [44, 18, -10, -38]) {
    ringBlocks(g, 14.2 - Math.abs(z) * 0.04, 40, 1.8, A.window, z,
      { hRatio: 0.62, dRatio: 0.35, seed: 60 + z, skip: i => i % 6 === 4 });
  }
  // コア上下の砲塔列
  for (const [y, z, flip] of [[14.5, 34, 0], [15.5, 2, 0], [14.5, -30, 0],
                              [-14.5, 20, 1], [-15, -14, 1]]) {
    const t = turret(g, 2.6, B.hull2, B.dark, A.glowC, 0, y, z,
      { barrels: 3, ry: (r() - 0.5) * 0.7, elevation: 0.22 });
    if (flip) t.rotation.x = Math.PI;
    turrets.push(t);
  }

  // 二重ワープリング（前後2基、回転）
  const warpRings = [];
  for (const [z, R] of [[38, 47], [-40, 52]]) {
    const wr = new THREE.Group(); wr.position.z = z; g.add(wr);
    tor(wr, R, 4.6, B.hull2, 0, 0, 0, 0, 0, 0, 56);
    tor(wr, R, 1.6, A.glowC, 0, 0, 4.8, 0, 0, 0, 56);
    ringBlocks(wr, R + 4.2, 36, 6.5, [B.armor, B.light, B.hull], 0,
      { hRatio: 0.6, dRatio: 1.25, bevel: true, seed: 70 + z, jitter: true });
    ringBlocks(wr, R, 48, 1.9, A.window, 5.2,
      { hRatio: 0.62, dRatio: 0.3, seed: 71 + z, skip: i => i % 5 === 3 });
    // リング上のポッド×4（砲塔+エンジン）
    for (let i = 0; i < 4; i++) {
      const a = i / 4 * Math.PI * 2 + 0.4;
      const x = Math.cos(a) * R, y = Math.sin(a) * R;
      sph(wr, 6.2, B.armor, x, y, 0, 14, 10);
      turrets.push(radialTurret(wr, 2.0, [B.hull2, B.dark], A.glowC, x * 1.06, y * 1.06, 3, a,
        { barrels: 2, elevation: 0.35 }));
      engineNozzle(wr, 3.4, 7, B.dark, A.glowC, x, y, -8);
    }
    // スポーク
    for (let i = 0; i < 4; i++) {
      const a = i / 4 * Math.PI * 2;
      const len = R - 12;
      box(wr, len, 3.6, 5, B.dark2, Math.cos(a) * (12 + len / 2), Math.sin(a) * (12 + len / 2), 0, 0, 0, a);
      box(wr, len * 0.9, 1.1, 1.1, A.glowC, Math.cos(a) * (12 + len / 2), Math.sin(a) * (12 + len / 2), 2.8, 0, 0, a);
    }
    warpRings.push(wr);
    spinners.push({ obj: wr, axis: 'z', speed: z > 0 ? 0.12 : -0.09 });
  }

  // 後部エンジン（中央大 + 周囲小）
  engineNozzle(g, 8.5, 15, B.dark, A.glowC, 0, 0, -106);
  for (let i = 0; i < 4; i++) {
    const a = i / 4 * Math.PI * 2 + 0.4;
    engineNozzle(g, 3.6, 9, B.dark, A.glowB, Math.cos(a) * 11, Math.sin(a) * 11, -96);
  }
  // 浮遊する分離センサープレート
  for (let i = 0; i < 10; i++) {
    const a = i / 10 * Math.PI * 2 + 0.3;
    const z = 60 - i * 13;
    const R = 30 + (i % 2) * 7;
    const p = bbox(g, 11, 6, 1.6, i % 3 ? B.armor : B.light,
      Math.cos(a) * R, Math.sin(a) * R, z, 0, 0, a + Math.PI / 2, 0.6);
    p.rotation.y = (r() - 0.5) * 0.4;
    box(g, 7.5, 0.9, 0.9, A.glowC, Math.cos(a) * R, Math.sin(a) * R, z + 1.4, 0, 0, a + Math.PI / 2);
  }
  antenna(g, 13, B.dark, A.glowC, 5, 13, -52);
  antenna(g, 10, B.dark, A.glowC, -6, 12, 48);

  g.userData = { turrets, spinners, warpRings };
  return g;
}
