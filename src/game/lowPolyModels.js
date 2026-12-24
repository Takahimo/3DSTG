import * as THREE from 'three';

function flatMat(color, opts = {}) {
  return new THREE.MeshStandardMaterial({
    color,
    flatShading: true,
    roughness: opts.roughness ?? 0.55,
    metalness: opts.metalness ?? 0.28,
    emissive: opts.emissive ?? 0x000000,
    emissiveIntensity: opts.emissiveIntensity ?? 0,
    transparent: opts.transparent ?? false,
    opacity: opts.opacity ?? 1,
    side: opts.side ?? THREE.FrontSide,
  });
}

export function createScoutMesh() {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.OctahedronGeometry(1.7, 0), flatMat(0xd9463e, { metalness: 0.4 }));
  body.scale.set(1.1, 0.55, 1.8);
  g.add(body);

  const wingGeo = new THREE.ConeGeometry(1.3, 4.4, 3);
  const wingMat = flatMat(0x28364a, { metalness: 0.5 });
  const leftWing = new THREE.Mesh(wingGeo, wingMat);
  leftWing.rotation.z = Math.PI / 2;
  leftWing.position.set(-2.0, 0, 0.2);
  g.add(leftWing);

  const rightWing = new THREE.Mesh(wingGeo, wingMat);
  rightWing.rotation.z = -Math.PI / 2;
  rightWing.position.set(2.0, 0, 0.2);
  g.add(rightWing);

  const eye = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.65, 0),
    flatMat(0xffd23f, { emissive: 0xffaa00, emissiveIntensity: 0.85 })
  );
  eye.position.set(0, 0.3, 1.3);
  g.add(eye);
  return g;
}

export function createInterceptorMesh() {
  const g = new THREE.Group();
  const fuselage = new THREE.Mesh(new THREE.ConeGeometry(1.35, 5.4, 5), flatMat(0x3b4d63, { metalness: 0.55 }));
  fuselage.rotation.x = Math.PI / 2;
  g.add(fuselage);

  const delta = new THREE.Mesh(new THREE.BoxGeometry(6.4, 0.35, 2.2), flatMat(0xe76f2a, { metalness: 0.35 }));
  delta.position.set(0, -0.1, -0.4);
  g.add(delta);

  const cockpit = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.8, 0),
    flatMat(0x22e5ff, { emissive: 0x10b8d8, emissiveIntensity: 0.7 })
  );
  cockpit.scale.set(0.8, 0.55, 1.5);
  cockpit.position.set(0, 0.65, 0.5);
  g.add(cockpit);

  const finGeo = new THREE.BoxGeometry(0.25, 1.5, 1.4);
  const finMat = flatMat(0x233042);
  const finL = new THREE.Mesh(finGeo, finMat);
  finL.position.set(-2.3, 0.55, -0.8);
  finL.rotation.z = 0.28;
  g.add(finL);
  const finR = new THREE.Mesh(finGeo, finMat);
  finR.position.set(2.3, 0.55, -0.8);
  finR.rotation.z = -0.28;
  g.add(finR);
  return g;
}

export function createCruiserMesh() {
  const g = new THREE.Group();
  const hull = new THREE.Mesh(new THREE.BoxGeometry(5.6, 2.8, 10.5), flatMat(0x475569, { metalness: 0.5 }));
  g.add(hull);

  const prow = new THREE.Mesh(new THREE.ConeGeometry(3.2, 4.5, 4), flatMat(0xb91c1c, { metalness: 0.4 }));
  prow.rotation.x = Math.PI / 2;
  prow.rotation.y = Math.PI / 4;
  prow.position.set(0, 0, 7.0);
  g.add(prow);

  const bridge = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.8, 3.2), flatMat(0x334155));
  bridge.position.set(0, 2.1, -1.2);
  g.add(bridge);

  const coreGlow = new THREE.Mesh(
    new THREE.OctahedronGeometry(1.3, 0),
    flatMat(0xff9f1c, { emissive: 0xff7b00, emissiveIntensity: 1.0 })
  );
  coreGlow.position.set(0, 0.2, 5.4);
  g.add(coreGlow);

  const podGeo = new THREE.CylinderGeometry(1.1, 1.4, 5.5, 6);
  const podMat = flatMat(0x273447);
  const podL = new THREE.Mesh(podGeo, podMat);
  podL.rotation.x = Math.PI / 2;
  podL.position.set(-4.2, -0.4, -0.5);
  g.add(podL);
  const podR = new THREE.Mesh(podGeo, podMat);
  podR.rotation.x = Math.PI / 2;
  podR.position.set(4.2, -0.4, -0.5);
  g.add(podR);
  return g;
}

export function createTurretMesh() {
  const g = new THREE.Group();
  const base = new THREE.Mesh(new THREE.CylinderGeometry(2.8, 3.8, 2.6, 6), flatMat(0x3f4c5e, { metalness: 0.45 }));
  g.add(base);

  const dome = new THREE.Mesh(new THREE.DodecahedronGeometry(2.1, 0), flatMat(0x526175));
  dome.position.set(0, 1.7, 0);
  g.add(dome);

  const barrelGeo = new THREE.CylinderGeometry(0.32, 0.4, 4.6, 5);
  const barrelMat = flatMat(0x1f2937, { metalness: 0.7 });
  const bL = new THREE.Mesh(barrelGeo, barrelMat);
  bL.rotation.x = Math.PI / 2.6;
  bL.position.set(-0.9, 2.5, 1.8);
  g.add(bL);
  const bR = new THREE.Mesh(barrelGeo, barrelMat);
  bR.rotation.x = Math.PI / 2.6;
  bR.position.set(0.9, 2.5, 1.8);
  g.add(bR);

  const beacon = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.85, 0),
    flatMat(0xff4433, { emissive: 0xff2200, emissiveIntensity: 1.0 })
  );
  beacon.position.set(0, 3.2, 0.4);
  g.add(beacon);
  return g;
}

export function createMeteorMesh() {
  const g = new THREE.Group();
  const rock = new THREE.Mesh(
    new THREE.DodecahedronGeometry(3.4, 0),
    flatMat(0x5c3a2b, { roughness: 0.85, emissive: 0xc2410c, emissiveIntensity: 0.45 })
  );
  g.add(rock);

  const flare = new THREE.Mesh(
    new THREE.ConeGeometry(3.8, 8.5, 6),
    flatMat(0xff7b29, { emissive: 0xff5500, emissiveIntensity: 0.9, transparent: true, opacity: 0.65 })
  );
  flare.rotation.x = -Math.PI / 2;
  flare.position.set(0, 0, -4.2);
  g.add(flare);
  return g;
}

export function createBossWeakpointMesh(kind) {
  const g = new THREE.Group();
  const isCore = kind.endsWith('_core');
  const isCannon = kind.startsWith('boss_cannon');

  const size = isCore ? 4.4 : 3.0;
  const shellColor = isCore ? (isCannon ? 0xff3b2f : 0xff6b1a) : 0x3b495e;
  const glowColor = isCore ? 0xffb703 : (isCannon ? 0x22e5ff : 0xff4d4d);

  const outer = new THREE.Mesh(
    isCore ? new THREE.OctahedronGeometry(size, 0) : new THREE.CylinderGeometry(size * 0.85, size, size * 0.9, 6),
    flatMat(shellColor, {
      metalness: 0.45,
      emissive: isCore ? 0xff4500 : 0x1e293b,
      emissiveIntensity: isCore ? 0.75 : 0.25,
    })
  );
  if (!isCore) outer.rotation.x = Math.PI / 2;
  g.add(outer);

  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(size * 1.15, 0.35, 5, 10),
    flatMat(glowColor, { emissive: glowColor, emissiveIntensity: 1.0 })
  );
  g.add(ring);
  g.userData.spinRing = ring;

  const crystal = new THREE.Mesh(
    new THREE.OctahedronGeometry(size * 0.55, 0),
    flatMat(0xffffff, { emissive: glowColor, emissiveIntensity: 1.2 })
  );
  crystal.position.z = size * 0.45;
  g.add(crystal);
  return g;
}

export function createBattleshipHull() {
  const g = new THREE.Group();
  const armorMat = flatMat(0x283244, { metalness: 0.55, roughness: 0.45 });
  const accentMat = flatMat(0x991b1b, { metalness: 0.45, roughness: 0.4 });
  const trimMat = flatMat(0x475569, { metalness: 0.6 });
  const glowMat = flatMat(0xff5a1f, { emissive: 0xff4500, emissiveIntensity: 0.9 });

  // Main dreadnought body
  const spine = new THREE.Mesh(new THREE.BoxGeometry(24, 12, 46), armorMat);
  g.add(spine);

  // Swept armored wings
  const wingL = new THREE.Mesh(new THREE.BoxGeometry(24, 5, 22), accentMat);
  wingL.position.set(-20, 1, -2);
  wingL.rotation.z = 0.14;
  g.add(wingL);

  const wingR = new THREE.Mesh(new THREE.BoxGeometry(24, 5, 22), accentMat);
  wingR.position.set(20, 1, -2);
  wingR.rotation.z = -0.14;
  g.add(wingR);

  // Lower keel fins
  const keelL = new THREE.Mesh(new THREE.BoxGeometry(16, 4.5, 18), trimMat);
  keelL.position.set(-16, -7, 1);
  keelL.rotation.z = -0.22;
  g.add(keelL);

  const keelR = new THREE.Mesh(new THREE.BoxGeometry(16, 4.5, 18), trimMat);
  keelR.position.set(16, -7, 1);
  keelR.rotation.z = 0.22;
  g.add(keelR);

  // Command bridge tower
  const tower = new THREE.Mesh(new THREE.BoxGeometry(11, 10, 14), trimMat);
  tower.position.set(0, 10, -8);
  g.add(tower);

  const visor = new THREE.Mesh(new THREE.BoxGeometry(9.5, 1.8, 2), glowMat);
  visor.position.set(0, 11.5, -0.8);
  g.add(visor);

  // Twin prow mandibles framing the central reactor
  const mandL = new THREE.Mesh(new THREE.BoxGeometry(5.5, 6.5, 18), armorMat);
  mandL.position.set(-9.5, 0, 22);
  g.add(mandL);
  const mandR = new THREE.Mesh(new THREE.BoxGeometry(5.5, 6.5, 18), armorMat);
  mandR.position.set(9.5, 0, 22);
  g.add(mandR);

  // Reactor housing frame
  const reactorFrame = new THREE.Mesh(new THREE.TorusGeometry(7.2, 1.4, 6, 8), trimMat);
  reactorFrame.position.set(0, 1, 16);
  g.add(reactorFrame);

  return g;
}

export function createGiantCannonHull() {
  const g = new THREE.Group();
  const fortressMat = flatMat(0x2b3440, { metalness: 0.5, roughness: 0.5 });
  const darkArmor = flatMat(0x1b222c, { metalness: 0.65 });
  const hazardMat = flatMat(0xd97706, { metalness: 0.35 });
  const energyMat = flatMat(0xff4d1a, { emissive: 0xff3b00, emissiveIntensity: 1.1 });

  // Colossal crater fortress base
  const base = new THREE.Mesh(new THREE.CylinderGeometry(36, 52, 26, 8), fortressMat);
  base.position.set(0, -24, -10);
  g.add(base);

  // Twin armored fortress pylons
  const pylonL = new THREE.Mesh(new THREE.BoxGeometry(16, 36, 20), darkArmor);
  pylonL.position.set(-25, 0, -4);
  pylonL.rotation.z = -0.14;
  g.add(pylonL);

  const pylonR = new THREE.Mesh(new THREE.BoxGeometry(16, 36, 20), darkArmor);
  pylonR.position.set(25, 0, -4);
  pylonR.rotation.z = 0.14;
  g.add(pylonR);

  // Hazard armor shoulders
  const shL = new THREE.Mesh(new THREE.BoxGeometry(14, 5, 14), hazardMat);
  shL.position.set(-22, 16, 2);
  g.add(shL);
  const shR = new THREE.Mesh(new THREE.BoxGeometry(14, 5, 14), hazardMat);
  shR.position.set(22, 16, 2);
  g.add(shR);

  // Giant central railgun barrel pointing directly downrange!
  const barrelOuter = new THREE.Mesh(new THREE.CylinderGeometry(10.5, 13.5, 42, 8), darkArmor);
  barrelOuter.rotation.x = Math.PI / 2;
  barrelOuter.position.set(0, 3, -6);
  g.add(barrelOuter);

  // Pulsing energy charge rings along the barrel
  const chargeRings = [];
  for (let i = 0; i < 3; i++) {
    const r = new THREE.Mesh(new THREE.TorusGeometry(11.6 - i * 0.8, 1.0, 5, 10), energyMat.clone());
    r.position.set(0, 3, -8 + i * 10);
    g.add(r);
    chargeRings.push(r);
  }
  g.userData.chargeRings = chargeRings;

  // Muzzle charge sphere (scales with boss charge!)
  const chargeOrb = new THREE.Mesh(
    new THREE.IcosahedronGeometry(4.5, 0),
    flatMat(0xfff3b0, { emissive: 0xff6b00, emissiveIntensity: 1.5, transparent: true, opacity: 0.85 })
  );
  chargeOrb.position.set(0, 3, 18);
  g.add(chargeOrb);
  g.userData.chargeOrb = chargeOrb;

  return g;
}

export function createProjectileMesh(isHeavy) {
  const g = new THREE.Group();
  const radius = isHeavy ? 2.1 : 1.35;
  const color = isHeavy ? 0xff4500 : 0xffb703;

  const core = new THREE.Mesh(
    new THREE.OctahedronGeometry(radius, 0),
    flatMat(0xffffff, { emissive: color, emissiveIntensity: 1.4 })
  );
  g.add(core);

  const aura = new THREE.Mesh(
    new THREE.OctahedronGeometry(radius * 1.45, 0),
    flatMat(color, { emissive: color, emissiveIntensity: 1.0, transparent: true, opacity: 0.5 })
  );
  g.add(aura);
  g.userData.aura = aura;
  return g;
}

export function createCarrierHangar() {
  const g = new THREE.Group();
  const deckMat = flatMat(0x283447, { metalness: 0.55, roughness: 0.45 });
  const ribMat = flatMat(0x3b4d66, { metalness: 0.5 });
  const stripMat = flatMat(0x22e5ff, { emissive: 0x22e5ff, emissiveIntensity: 0.95 });
  const warnMat = flatMat(0xf59e0b, { emissive: 0xd97706, emissiveIntensity: 0.65 });

  // Launch bay floor deck
  const floor = new THREE.Mesh(new THREE.BoxGeometry(46, 3, 560), deckMat);
  floor.position.set(0, -14, -240);
  g.add(floor);

  // Center glowing catapult rail
  const railCenter = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.6, 540), stripMat);
  railCenter.position.set(0, -12.3, -240);
  g.add(railCenter);

  // Catapult structural ribs/arches along the tunnel
  for (let i = 0; i < 14; i++) {
    const z = -20 - i * 38;
    const archL = new THREE.Mesh(new THREE.BoxGeometry(4, 30, 5), ribMat);
    archL.position.set(-22, 1, z);
    g.add(archL);

    const archR = new THREE.Mesh(new THREE.BoxGeometry(4, 30, 5), ribMat);
    archR.position.set(22, 1, z);
    g.add(archR);

    const beamTop = new THREE.Mesh(new THREE.BoxGeometry(48, 4, 5), ribMat);
    beamTop.position.set(0, 16, z);
    g.add(beamTop);

    // Runway guide lights
    const lightL = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1.2, 8), i % 2 === 0 ? stripMat : warnMat);
    lightL.position.set(-15, -12, z);
    g.add(lightL);

    const lightR = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1.2, 8), i % 2 === 0 ? stripMat : warnMat);
    lightR.position.set(15, -12, z);
    g.add(lightR);
  }

  return g;
}

export function createPlanetMesh() {
  const g = new THREE.Group();
  const sphere = new THREE.Mesh(
    new THREE.IcosahedronGeometry(380, 2),
    flatMat(0x1d4ed8, { roughness: 0.7, metalness: 0.1 })
  );
  g.add(sphere);

  // Low-poly stylized continental patches
  const landMat = flatMat(0x2f855a, { roughness: 0.85 });
  const patches = [
    [160, 140, 290, 145],
    [-190, 90, 280, 130],
    [40, -170, 310, 155],
    [-110, -120, 320, 110],
  ];
  for (const [px, py, pz, r] of patches) {
    const p = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 1), landMat);
    p.position.set(px, py, pz);
    p.scale.set(1, 0.75, 0.55);
    g.add(p);
  }

  // Atmosphere halo shell
  const atmo = new THREE.Mesh(
    new THREE.IcosahedronGeometry(408, 2),
    flatMat(0x38bdf8, {
      emissive: 0x0ea5e9,
      emissiveIntensity: 0.45,
      transparent: true,
      opacity: 0.22,
      side: THREE.BackSide,
    })
  );
  g.add(atmo);
  return g;
}

export function createEnemyMeshByKind(kind) {
  switch (kind) {
    case 'scout':
      return createScoutMesh();
    case 'interceptor':
      return createInterceptorMesh();
    case 'cruiser':
      return createCruiserMesh();
    case 'turret':
      return createTurretMesh();
    case 'meteor':
      return createMeteorMesh();
    case 'boss_ship_part':
    case 'boss_ship_core':
    case 'boss_cannon_part':
    case 'boss_cannon_core':
      return createBossWeakpointMesh(kind);
    default:
      return createScoutMesh();
  }
}
