// STAR DRAGOON 6 — 複合モデルビルダー
// テクスチャなし / フラットシェーディング + 発光部のみで「面数多めのローポリ」を作る。
// 部品（ベベル箱・台形・くさび・円柱・円錐・パイプ・砲塔・窓・グリーブル）を
// 組み立てる方式。船首方向は +Z、上は +Y。
import * as THREE from 'three';

// ---------- マテリアル ----------
const matCache = new Map();
export function mat(color, opts = {}) {
  const key = [color, opts.emissive ?? 0, opts.emissiveIntensity ?? 0,
    opts.metalness ?? 0.35, opts.roughness ?? 0.5, opts.opacity ?? 1, opts.doubleSide ? 1 : 0].join('|');
  if (!matCache.has(key)) {
    matCache.set(key, new THREE.MeshStandardMaterial({
      color,
      flatShading: true,
      metalness: opts.metalness ?? 0.35,
      roughness: opts.roughness ?? 0.5,
      emissive: opts.emissive ?? 0x000000,
      emissiveIntensity: opts.emissiveIntensity ?? 0,
      transparent: (opts.opacity ?? 1) < 1,
      opacity: opts.opacity ?? 1,
      side: opts.doubleSide ? THREE.DoubleSide : THREE.FrontSide,
    }));
  }
  return matCache.get(key);
}
export const glow = (color, intensity = 1.6) =>
  mat(color, { emissive: color, emissiveIntensity: intensity, metalness: 0, roughness: 0.4 });

// ---------- 乱数（シード固定で毎回同じ形） ----------
export function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

// ---------- 基本部品 ----------
// ベベル付き箱: ExtrudeGeometry のベベルで面取り。単なる箱(12面)より
// ハイライトの入り方が段違いによくなる。
export function bevelBox(w, h, d, bevel = 0.08) {
  const b = Math.min(bevel, w / 2.01, h / 2.01, d / 2.01);
  const shape = new THREE.Shape();
  const x = -w / 2 + b, y = -h / 2 + b, W = w - 2 * b, H = h - 2 * b;
  shape.moveTo(x, y); shape.lineTo(x + W, y); shape.lineTo(x + W, y + H); shape.lineTo(x, y + H);
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: Math.max(d - 2 * b, 0.01), bevelEnabled: true,
    bevelThickness: b, bevelSize: b, bevelSegments: 1, steps: 1,
  });
  geo.translate(0, 0, -d / 2 + b);
  return geo;
}

// 台形プリズム: 前面(wFront,hFront) → 背面(wBack,hBack) を長さ d でつなぐ。
// 船体・胴体のテーパーに使う。
export function taperBox(wF, hF, wB, hB, d, yOffF = 0, yOffB = 0) {
  const f = [[-wF/2,-hF/2+yOffF],[wF/2,-hF/2+yOffF],[wF/2,hF/2+yOffF],[-wF/2,hF/2+yOffF]];
  const bk = [[-wB/2,-hB/2+yOffB],[wB/2,-hB/2+yOffB],[wB/2,hB/2+yOffB],[-wB/2,hB/2+yOffB]];
  const F = f.map(([x,y]) => [x,y,d/2]), B = bk.map(([x,y]) => [x,y,-d/2]);
  const quads = [
    [F[0],F[1],F[2],F[3]],            // front
    [B[1],B[0],B[3],B[2]],            // back
    [F[1],B[1],B[2],F[2]],            // right
    [B[0],F[0],F[3],B[3]],            // left
    [F[3],F[2],B[2],B[3]],            // top
    [F[1],F[0],B[0],B[1]],            // bottom
  ];
  return quadGeometry(quads);
}

// くさび: 底面 w×d、高さ h、上面が後ろ側に寄る（翼・フィン・艦首）
export function wedge(w, h, d, topRatio = 0.15) {
  const td = d * topRatio;
  const A=[-w/2,0,d/2], B=[w/2,0,d/2], C=[w/2,0,-d/2], D=[-w/2,0,-d/2];
  const E=[-w/2,h,-d/2+td], F=[w/2,h,-d/2+td];
  return quadGeometry([
    [A,B,C,D], [D,C,F,E], [B,A,E,F], [A,D,E], [C,B,F],
  ].map(q => q.length === 3 ? [q[0],q[1],q[2],q[2]] : q));
}

function quadGeometry(quads) {
  const pos = [];
  for (const [a,b,c,d] of quads) {
    pos.push(...a,...b,...c, ...a,...c,...d);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(pos.length / 3 * 2), 2));
  geo.computeVertexNormals(); // 非インデックスなのでフラットになる
  return geo;
}

// ロフト: 断面（幅・高さ・Yオフセット・Z位置）の列から胴体を作る
export function loft(sections, sides = 8) {
  // sections: [{z, w, h, y}]  断面は角を落とした八角形
  const ring = (s) => {
    const pts = [];
    const cw = s.w/2, ch = s.h/2, cut = 0.38;
    const corners = [
      [-cw*(1-cut), ch],[cw*(1-cut), ch],[cw, ch*(1-cut)],[cw,-ch*(1-cut)],
      [cw*(1-cut),-ch],[-cw*(1-cut),-ch],[-cw,-ch*(1-cut)],[-cw, ch*(1-cut)],
    ];
    for (const [x,y] of corners) pts.push([x, y + (s.y||0), s.z]);
    return pts;
  };
  const rings = sections.map(ring);
  const quads = [];
  for (let i = 0; i < rings.length - 1; i++) {
    for (let j = 0; j < sides; j++) {
      const j2 = (j + 1) % sides;
      quads.push([rings[i][j], rings[i+1][j], rings[i+1][j2], rings[i][j2]]);
    }
  }
  // 端面キャップ（扇形）
  const cap = (r, flip) => {
    const c = [0, r.reduce((a,p)=>a+p[1],0)/r.length, r[0][2]];
    for (let j = 0; j < sides; j++) {
      const j2 = (j+1)%sides;
      quads.push(flip ? [c, r[j2], r[j], r[j]] : [c, r[j], r[j2], r[j2]]);
    }
  };
  cap(rings[0], false); cap(rings[rings.length-1], true);
  return quadGeometry(quads);
}

// ---------- 配置ヘルパー ----------
export function part(parent, geo, material, x=0, y=0, z=0, rx=0, ry=0, rz=0) {
  const m = new THREE.Mesh(geo, material);
  m.position.set(x, y, z); m.rotation.set(rx, ry, rz);
  parent.add(m);
  return m;
}
export const box = (p, w,h,d, material, x,y,z, rx=0,ry=0,rz=0) =>
  part(p, new THREE.BoxGeometry(w,h,d), material, x,y,z, rx,ry,rz);
export const bbox = (p, w,h,d, material, x,y,z, rx=0,ry=0,rz=0, bevel) =>
  part(p, bevelBox(w,h,d, bevel ?? Math.min(w,h,d)*0.18), material, x,y,z, rx,ry,rz);
export const cyl = (p, r1,r2,len,seg, material, x,y,z, rx=0,ry=0,rz=0) =>
  part(p, new THREE.CylinderGeometry(r1,r2,len,seg), material, x,y,z, rx,ry,rz);
export const cone = (p, r,len,seg, material, x,y,z, rx=0,ry=0,rz=0) =>
  part(p, new THREE.ConeGeometry(r,len,seg), material, x,y,z, rx,ry,rz);

// エンジンノズル: 外殻（開いた円錐台）+ 内側の発光ディスク + 中心コーン
export function engineNozzle(parent, r, len, shellMat, glowMat, x, y, z) {
  const g = new THREE.Group(); g.position.set(x,y,z); parent.add(g);
  cyl(g, r*0.72, r, len, 12, shellMat, 0,0,0, Math.PI/2);
  cyl(g, r*0.98, r*0.8, len*0.35, 12, mat(0x1a1d24,{metalness:0.6,roughness:0.35}), 0,0,-len*0.32, Math.PI/2);
  const disc = part(g, new THREE.CircleGeometry(r*0.78, 14), glowMat, 0,0,-len*0.46, 0, Math.PI, 0);
  disc.material = glowMat;
  cone(g, r*0.34, len*0.7, 10, mat(0x2b2f38,{metalness:0.7,roughness:0.3}), 0,0,-len*0.2, -Math.PI/2);
  // ノズル周りのフィン
  for (let i = 0; i < 6; i++) {
    const a = i / 6 * Math.PI * 2;
    box(g, r*0.1, r*0.42, len*0.8, shellMat,
      Math.cos(a)*r*0.92, Math.sin(a)*r*0.92, 0, 0, 0, a + Math.PI/2);
  }
  return g;
}

// 砲塔: 台座 + 回転部 + 砲身×n + 発光センサー。戻り値の group.userData.head を回せる
export function turret(parent, scale, hullMat, darkMat, glowMat, x, y, z, opts = {}) {
  const barrels = opts.barrels ?? 2;
  const g = new THREE.Group(); g.name = 'turret'; g.position.set(x,y,z); g.rotation.y = opts.ry ?? 0;
  parent.add(g);
  cyl(g, scale*1.15, scale*1.35, scale*0.5, 10, darkMat, 0, scale*0.25, 0);
  const head = new THREE.Group(); head.position.y = scale*0.5; g.add(head);
  bbox(head, scale*1.9, scale*0.95, scale*2.5, hullMat, 0, scale*0.45, -scale*0.15);
  bbox(head, scale*1.5, scale*0.5, scale*1.1, darkMat, 0, scale*1.05, -scale*0.7);
  const pitch = new THREE.Group(); pitch.position.set(0, scale*0.55, scale*0.9); head.add(pitch);
  pitch.rotation.x = -(opts.elevation ?? 0.12);
  for (let i = 0; i < barrels; i++) {
    const bx = barrels === 1 ? 0 : (i - (barrels-1)/2) * scale * 0.62;
    cyl(pitch, scale*0.16, scale*0.2, scale*3.4, 8, darkMat, bx, 0, scale*1.7, Math.PI/2);
    cyl(pitch, scale*0.24, scale*0.24, scale*0.5, 8, hullMat, bx, 0, scale*3.15, Math.PI/2);
    part(pitch, new THREE.CircleGeometry(scale*0.13, 8), glowMat, bx, 0, scale*3.41);
  }
  box(head, scale*0.5, scale*0.22, scale*0.1, glowMat, 0, scale*0.72, scale*1.12);
  g.userData.head = head; g.userData.pitch = pitch;
  return g;
}

// 窓の列（発光する小さい箱）。艦の生活感とスケール感の要。
export function windowRow(parent, count, spacing, w, h, glowMat, x, y, z, ry = 0, jitterSeed = 0) {
  const r = rng(jitterSeed || 12345);
  const g = new THREE.Group(); g.position.set(x,y,z); g.rotation.y = ry; parent.add(g);
  const geo = new THREE.PlaneGeometry(w, h);
  for (let i = 0; i < count; i++) {
    if (r() < 0.18) continue; // 消灯している窓
    const m = new THREE.Mesh(geo, glowMat);
    m.position.set((i - (count-1)/2) * spacing, 0, 0);
    g.add(m);
  }
  return g;
}

// グリーブル: 船体表面の小さい箱・配管の集合。面数と密度感を稼ぐ。
export function greebles(parent, area, count, mats, seed, opts = {}) {
  // area: {x:[min,max], y:[min,max], z:[min,max]} の表面付近にランダム配置
  const r = rng(seed);
  const g = new THREE.Group(); parent.add(g);
  const maxS = opts.maxSize ?? 1;
  for (let i = 0; i < count; i++) {
    const m = mats[Math.floor(r() * mats.length)];
    const sx = (0.3 + r()*1.4) * maxS, sy = (0.25 + r()*0.9) * maxS, sz = (0.3 + r()*1.8) * maxS;
    const x = area.x[0] + r()*(area.x[1]-area.x[0]);
    const y = area.y[0] + r()*(area.y[1]-area.y[0]);
    const z = area.z[0] + r()*(area.z[1]-area.z[0]);
    if (r() < 0.22) {
      // 配管
      const len = sz * 2.2;
      cyl(g, sx*0.22, sx*0.22, len, 8, m, x, y, z, Math.PI/2, 0, 0);
    } else {
      box(g, sx, sy, sz, m, x, y, z, 0, (opts.alignY ? 0 : (r()-0.5)*0.12), 0);
    }
  }
  return g;
}

// アンテナ群
export function antenna(parent, h, darkMat, glowMat, x, y, z) {
  const g = new THREE.Group(); g.position.set(x,y,z); parent.add(g);
  cyl(g, 0.05, 0.12, h, 6, darkMat, 0, h/2, 0);
  box(g, h*0.55, 0.07, 0.07, darkMat, 0, h*0.78, 0);
  box(g, h*0.38, 0.07, 0.07, darkMat, 0, h*0.92, 0);
  part(g, new THREE.SphereGeometry(0.16, 7, 5), glowMat, 0, h + 0.1, 0);
  return g;
}

// 面数カウント（三角形数）
export function countTriangles(obj) {
  let tris = 0, meshes = 0;
  obj.traverse(o => {
    if (o.isMesh) {
      meshes++;
      const g = o.geometry;
      tris += (g.index ? g.index.count : g.attributes.position.count) / 3;
    }
  });
  return { tris: Math.round(tris), meshes };
}

// 静的パーツをマテリアルごとに結合してドローコールを削減する（ゲーム組み込み用）。
// exclude に入れたサブツリー（砲塔・ハッチ・リング等のアニメ対象）は結合せず残す。
// 元オブジェクトは変更せず、新しい Group を返す。
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
export function mergeStatic(obj, exclude = new Set()) {
  obj.updateMatrixWorld(true);
  const byMat = new Map();
  const walk = (node, excluded) => {
    const ex = excluded || exclude.has(node);
    if (node.isMesh && !ex) {
      const geo = node.geometry.clone().applyMatrix4(node.matrixWorld);
      const g = geo.index ? geo.toNonIndexed() : geo;
      for (const name of Object.keys(g.attributes)) {
        if (!['position', 'normal', 'uv', 'color'].includes(name)) g.deleteAttribute(name);
      }
      if (!byMat.has(node.material)) byMat.set(node.material, []);
      byMat.get(node.material).push(g);
    }
    for (const c of node.children) walk(c, ex);
  };
  walk(obj, false);
  const out = new THREE.Group();
  out.name = obj.name + '-merged';
  for (const [material, geos] of byMat) {
    const merged = mergeGeometries(geos, false);
    if (merged) out.add(new THREE.Mesh(merged, material));
  }
  // 除外サブツリーはクローンして元のワールド変換で配置
  for (const node of exclude) {
    const clone = node.clone(true);
    clone.matrixAutoUpdate = false;
    clone.matrix.copy(node.matrixWorld);
    out.add(clone);
  }
  return out;
}
