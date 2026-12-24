import * as THREE from 'three';
import { RAIL_TOTAL_Z } from '../../shared/railPath.js';
import { createCarrierHangar, createPlanetMesh } from './lowPolyModels.js';

function lerpColor(a, b, t) {
  return new THREE.Color(a).lerp(new THREE.Color(b), Math.max(0, Math.min(1, t)));
}

// Deterministic pseudo-random helper so every player sees identical scenery!
function mulberry32(seed) {
  let a = seed;
  return function () {
    let t = (a += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export class WorldBuilder {
  constructor(scene) {
    this.scene = scene;
    this.rand = mulberry32(19900606);

    this.group = new THREE.Group();
    this.scene.add(this.group);

    this.ambientLight = new THREE.HemisphereLight(0x88ccff, 0x1a2030, 0.9);
    this.scene.add(this.ambientLight);

    this.sunLight = new THREE.DirectionalLight(0xffffff, 1.65);
    this.sunLight.position.set(120, 200, 90);
    this.scene.add(this.sunLight);

    this.buildStarfield();
    this.buildCarrierAndEscorts();
    this.buildPlanet();
    this.buildAsteroids();
    this.buildReentryStreaks();
    this.buildMetropolis();
    this.buildMountains();
    this.buildFortressCrater();
  }

  buildStarfield() {
    const count = 2200;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const c = new THREE.Color();
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (this.rand() - 0.5) * 1800;
      positions[i * 3 + 1] = (this.rand() - 0.35) * 1100 + 220;
      positions[i * 3 + 2] = -this.rand() * 11500;
      const tint = this.rand();
      c.setHex(tint < 0.7 ? 0xeef6ff : tint < 0.88 ? 0x93c5fd : 0xfde68a);
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    this.starMat = new THREE.PointsMaterial({
      size: 2.8,
      vertexColors: true,
      transparent: true,
      opacity: 0.95,
      fog: false,
    });
    this.stars = new THREE.Points(geo, this.starMat);
    this.group.add(this.stars);
  }

  buildCarrierAndEscorts() {
    // Phase 0: Space Carrier Launch Tunnel at z = 0..-560, y = 220
    this.hangar = createCarrierHangar();
    this.hangar.position.set(0, 220, 30);
    this.group.add(this.hangar);

    // Allied orbital escort cruisers flanking the launch path
    const shipMat = new THREE.MeshStandardMaterial({ color: 0x64748b, flatShading: true, metalness: 0.5, roughness: 0.45 });
    const glowMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0ea5e9, emissiveIntensity: 1.0, flatShading: true });
    const escortCoords = [
      [-95, 250, -950],
      [115, 205, -1350],
      [-120, 195, -1850],
      [105, 265, -2450],
    ];
    for (const [x, y, z] of escortCoords) {
      const ship = new THREE.Group();
      const body = new THREE.Mesh(new THREE.BoxGeometry(16, 9, 68), shipMat);
      ship.add(body);
      const bridge = new THREE.Mesh(new THREE.BoxGeometry(7, 8, 16), shipMat);
      bridge.position.set(0, 7.5, -10);
      ship.add(bridge);
      const engine = new THREE.Mesh(new THREE.BoxGeometry(10, 4, 2), glowMat);
      engine.position.set(0, 0, 35);
      ship.add(engine);
      ship.position.set(x, y, z);
      this.group.add(ship);
    }
  }

  buildPlanet() {
    this.planet = createPlanetMesh();
    this.planet.position.set(0, -140, -7600);
    this.group.add(this.planet);
  }

  buildAsteroids() {
    // Phase 1: Deep space low-poly asteroids (z = -1800..-6400)
    const count = 180;
    const geo = new THREE.DodecahedronGeometry(1, 0);
    const mat = new THREE.MeshStandardMaterial({ color: 0x6b7280, flatShading: true, roughness: 0.85, metalness: 0.15 });
    const mesh = new THREE.InstancedMesh(geo, mat, count);
    const dummy = new THREE.Object3D();

    for (let i = 0; i < count; i++) {
      const side = this.rand() < 0.5 ? -1 : 1;
      const x = side * (48 + this.rand() * 240);
      const y = 130 + this.rand() * 220;
      const z = -1700 - this.rand() * 4800;
      const s = 4 + this.rand() * 18;
      dummy.position.set(x, y, z);
      dummy.rotation.set(this.rand() * Math.PI, this.rand() * Math.PI, this.rand() * Math.PI);
      dummy.scale.set(s, s * (0.7 + this.rand() * 0.6), s);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    this.group.add(mesh);
  }

  buildReentryStreaks() {
    // Attached near camera during Phase 2 (Atmospheric Re-entry)
    this.reentryGroup = new THREE.Group();
    const count = 75;
    const geo = new THREE.BoxGeometry(0.28, 0.28, 16);
    const mat = new THREE.MeshBasicMaterial({
      color: 0xff7b29,
      transparent: true,
      opacity: 0.78,
    });
    this.reentryStreaks = [];
    for (let i = 0; i < count; i++) {
      const m = new THREE.Mesh(geo, mat);
      const angle = this.rand() * Math.PI * 2;
      const rad = 11 + this.rand() * 26;
      m.position.set(Math.cos(angle) * rad, Math.sin(angle) * rad * 0.75, -10 - this.rand() * 140);
      this.reentryGroup.add(m);
      this.reentryStreaks.push(m);
    }
    this.reentryGroup.visible = false;
    this.scene.add(this.reentryGroup);
  }

  buildMetropolis() {
    // Phase 3: Futuristic low-poly metropolis (z = -8400..-12500)
    const cityGround = new THREE.Mesh(
      new THREE.PlaneGeometry(1600, 4400, 12, 24),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, flatShading: true, roughness: 0.9 })
    );
    cityGround.rotation.x = -Math.PI / 2;
    cityGround.position.set(0, 0, -10450);
    this.group.add(cityGround);

    // Glowing highway ribbon running down the avenue
    const highway = new THREE.Mesh(
      new THREE.PlaneGeometry(28, 4100),
      new THREE.MeshBasicMaterial({ color: 0x0f172a })
    );
    highway.rotation.x = -Math.PI / 2;
    highway.position.set(0, 0.5, -10450);
    this.group.add(highway);

    const laneMat = new THREE.MeshBasicMaterial({ color: 0xf59e0b });
    const laneL = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 4100), laneMat);
    laneL.rotation.x = -Math.PI / 2;
    laneL.position.set(-11, 0.7, -10450);
    this.group.add(laneL);
    const laneR = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 4100), laneMat);
    laneR.rotation.x = -Math.PI / 2;
    laneR.position.set(11, 0.7, -10450);
    this.group.add(laneR);

    // Instanced low-poly skyscrapers lining both sides of the flight corridor
    const bCount = 460;
    const bGeo = new THREE.BoxGeometry(1, 1, 1);
    const bMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      flatShading: true,
      roughness: 0.55,
      metalness: 0.35,
    });
    const buildings = new THREE.InstancedMesh(bGeo, bMat, bCount);
    const dummy = new THREE.Object3D();
    const palette = [0x334155, 0x475569, 0x1e293b, 0x3b4d63, 0x52657c, 0x2c3e50];
    const color = new THREE.Color();

    for (let i = 0; i < bCount; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      const row = Math.floor(this.rand() * 4);
      const x = side * (46 + row * 48 + (this.rand() - 0.5) * 24);
      const z = -8500 - this.rand() * 3900;
      const w = 16 + this.rand() * 24;
      const d = 16 + this.rand() * 26;
      const h = 38 + this.rand() * (row === 0 ? 115 : 165);

      dummy.position.set(x, h / 2, z);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(w, h, d);
      dummy.updateMatrix();
      buildings.setMatrixAt(i, dummy.matrix);

      color.setHex(palette[Math.floor(this.rand() * palette.length)]);
      buildings.setColorAt(i, color);
    }
    this.group.add(buildings);

    // Glowing rooftop beacons & skybridges across the avenue
    const beaconGeo = new THREE.BoxGeometry(14, 2.2, 14);
    const beaconMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
    const beacons = new THREE.InstancedMesh(beaconGeo, beaconMat, 90);
    for (let i = 0; i < 90; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      dummy.position.set(side * (50 + this.rand() * 140), 75 + this.rand() * 95, -8600 - this.rand() * 3600);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      beacons.setMatrixAt(i, dummy.matrix);
    }
    this.group.add(beacons);

    // Dramatic overhead arch bridges spanning the city avenue
    const bridgeMat = new THREE.MeshStandardMaterial({ color: 0x475569, flatShading: true, metalness: 0.5 });
    for (let i = 0; i < 6; i++) {
      const z = -9000 - i * 580;
      const span = new THREE.Mesh(new THREE.BoxGeometry(140, 5, 14), bridgeMat);
      span.position.set(0, 92 + (i % 2) * 18, z);
      this.group.add(span);
    }
  }

  buildMountains() {
    // Phase 4 & 5: Rugged low-poly mountain range & canyon (z = -12300..-18600)
    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(2200, 6500, 20, 32),
      new THREE.MeshStandardMaterial({ color: 0x3f4f3c, flatShading: true, roughness: 0.95 })
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.set(0, -4, -15500);
    this.group.add(ground);

    // Faceted low-poly mountain peaks lining both sides of the canyon
    const mCount = 260;
    const peakGeo = new THREE.ConeGeometry(1, 1, 5);
    const peakMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      flatShading: true,
      roughness: 0.92,
      metalness: 0.05,
    });
    const peaks = new THREE.InstancedMesh(peakGeo, peakMat, mCount);
    const dummy = new THREE.Object3D();
    const mPalette = [0x4a5568, 0x5c5346, 0x3b4d3e, 0x6b5b4b, 0x52606d];
    const color = new THREE.Color();

    for (let i = 0; i < mCount; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      const tier = Math.floor(this.rand() * 3);
      const z = -12300 - this.rand() * 6000;
      // Follow approximate canyon curve
      const canyonCenter = Math.sin(((z + 12300) / -2700) * Math.PI * 3.5) * 30;
      const x = canyonCenter + side * (72 + tier * 90 + this.rand() * 65);
      const radius = 38 + this.rand() * 58 + tier * 24;
      const height = 85 + this.rand() * 145 + tier * 70;

      dummy.position.set(x, height * 0.48 - 6, z);
      dummy.rotation.set(0, this.rand() * Math.PI * 2, 0);
      dummy.scale.set(radius, height, radius);
      dummy.updateMatrix();
      peaks.setMatrixAt(i, dummy.matrix);

      color.setHex(mPalette[Math.floor(this.rand() * mPalette.length)]);
      peaks.setColorAt(i, color);
    }
    this.group.add(peaks);

    // Snow caps on tall alpine peaks
    const capGeo = new THREE.ConeGeometry(1, 1, 5);
    const capMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, flatShading: true, roughness: 0.7 });
    const caps = new THREE.InstancedMesh(capGeo, capMat, 80);
    for (let i = 0; i < 80; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      const z = -12400 - this.rand() * 5600;
      const x = side * (160 + this.rand() * 220);
      const r = 34 + this.rand() * 30;
      const h = 65 + this.rand() * 55;
      dummy.position.set(x, 155 + this.rand() * 75, z);
      dummy.rotation.set(0, this.rand() * Math.PI, 0);
      dummy.scale.set(r, h, r);
      dummy.updateMatrix();
      caps.setMatrixAt(i, dummy.matrix);
    }
    this.group.add(caps);
  }

  buildFortressCrater() {
    // Phase 5 Finale: Dramatic glowing lava/industrial crater rim at the end of the rail
    const ring = new THREE.Mesh(
      new THREE.CylinderGeometry(210, 260, 48, 12, 1, true),
      new THREE.MeshStandardMaterial({
        color: 0x2d3748,
        flatShading: true,
        roughness: 0.85,
        side: THREE.DoubleSide,
      })
    );
    ring.position.set(0, 12, -RAIL_TOTAL_Z - 140);
    this.group.add(ring);

    // Searchlight cones sweeping the fortress sky
    const beamMat = new THREE.MeshBasicMaterial({
      color: 0xf59e0b,
      transparent: true,
      opacity: 0.14,
      side: THREE.DoubleSide,
    });
    this.searchlights = [];
    for (let i = 0; i < 4; i++) {
      const beam = new THREE.Mesh(new THREE.ConeGeometry(28, 320, 6, 1, true), beamMat);
      beam.position.set((i - 1.5) * 95, 140, -RAIL_TOTAL_Z - 60);
      beam.rotation.z = (i % 2 === 0 ? 1 : -1) * 0.28;
      this.group.add(beam);
      this.searchlights.push(beam);
    }
  }

  update(rail, cameraPos, dt, elapsed) {
    const p = rail.phaseIndex;
    const lp = rail.localProgress;

    // 1. Dynamic sky, fog, and lighting transitions across all 6 phases
    let skyColor;
    let fogColor;
    let fogDensity = 0.00055;
    let starOpacity = 0.95;

    if (p === 0 || p === 1) {
      // Deep space
      skyColor = new THREE.Color(0x030712);
      fogColor = new THREE.Color(0x050b18);
      fogDensity = 0.00025;
      starOpacity = 0.98;
      this.sunLight.color.setHex(0xe2f1ff);
      this.sunLight.intensity = 1.65;
    } else if (p === 2) {
      // Atmospheric Re-entry: black -> burning plasma orange -> golden horizon
      if (lp < 0.5) {
        const t = lp * 2;
        skyColor = lerpColor(0x050b18, 0xb8330e, t);
        fogColor = lerpColor(0x0a1324, 0xd9480f, t);
      } else {
        const t = (lp - 0.5) * 2;
        skyColor = lerpColor(0xb8330e, 0xd96b38, t);
        fogColor = lerpColor(0xd9480f, 0xe88b55, t);
      }
      fogDensity = 0.0018;
      starOpacity = Math.max(0, 1 - lp * 1.6);
      this.sunLight.color.setHex(0xffb56b);
      this.sunLight.intensity = 1.9;
    } else if (p === 3) {
      // Metropolis sunset / amber dusk skyline
      skyColor = lerpColor(0xd96b38, 0x1e3a5f, lp * 0.85);
      fogColor = lerpColor(0xe88b55, 0x3b5978, lp * 0.85);
      fogDensity = 0.00145;
      starOpacity = Math.max(0, (lp - 0.5) * 0.6);
      this.sunLight.color.setHex(0xffcfa3);
      this.sunLight.intensity = 1.6;
    } else if (p === 4) {
      // Alpine mountain canyon at crisp twilight
      skyColor = lerpColor(0x1e3a5f, 0x17253b, lp);
      fogColor = lerpColor(0x3b5978, 0x2c3e55, lp);
      fogDensity = 0.00135;
      starOpacity = 0.35 + lp * 0.35;
      this.sunLight.color.setHex(0xffe4c4);
      this.sunLight.intensity = 1.5;
    } else {
      // Phase 5: Giant Cannon Fortress dramatic crimson-amber twilight
      skyColor = new THREE.Color(0x1b1521);
      fogColor = new THREE.Color(0x3a201d);
      fogDensity = 0.0012;
      starOpacity = 0.6;
      this.sunLight.color.setHex(0xff9b6a);
      this.sunLight.intensity = 1.7;
    }

    this.scene.background = skyColor;
    if (!this.scene.fog) {
      this.scene.fog = new THREE.FogExp2(fogColor.getHex(), fogDensity);
    } else {
      this.scene.fog.color.copy(fogColor);
      this.scene.fog.density = fogDensity;
    }
    this.starMat.opacity = starOpacity;
    this.stars.visible = starOpacity > 0.03;

    // Gently rotate planet in space phases
    if (this.planet) {
      this.planet.rotation.y = elapsed * 0.03;
      this.planet.visible = p <= 2;
    }

    // Re-entry plasma streaks around camera
    this.reentryGroup.visible = p === 2;
    if (p === 2) {
      this.reentryGroup.position.copy(cameraPos);
      for (const s of this.reentryStreaks) {
        s.position.z += 220 * dt;
        if (s.position.z > 8) {
          s.position.z = -125 - Math.random() * 40;
        }
      }
    }

    // Fortress searchlight sweep
    if (p === 5 && this.searchlights) {
      this.searchlights.forEach((b, idx) => {
        b.rotation.z = Math.sin(elapsed * 0.9 + idx * 1.4) * 0.42;
      });
    }
  }
}
