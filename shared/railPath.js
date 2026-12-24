import { PHASES } from './constants.js';

export const RAIL_TOTAL_Z = 18000;

export function getPhaseInfo(missionTime, duration) {
  const frac = Math.max(0, Math.min(1, missionTime / Math.max(1, duration)));
  for (let i = 0; i < PHASES.length; i++) {
    const p = PHASES[i];
    if (frac < p.endFrac || i === PHASES.length - 1) {
      const span = Math.max(0.0001, p.endFrac - p.startFrac);
      const localProgress = Math.max(0, Math.min(1, (frac - p.startFrac) / span));
      return {
        phase: p,
        phaseIndex: i,
        frac,
        localProgress,
      };
    }
  }
  return { phase: PHASES[0], phaseIndex: 0, frac: 0, localProgress: 0 };
}

/**
 * Deterministic 3D rail trajectory for Dragoon-6 across all 6 phases.
 * Shared identically between the authoritative server and Three.js client.
 */
export function getRailState(missionTime, duration) {
  const { phase, phaseIndex, frac, localProgress } = getPhaseInfo(missionTime, duration);
  const z = -frac * RAIL_TOTAL_Z;

  let x = 0;
  let y = 180;
  let bank = 0;
  let pitch = 0;

  if (phaseIndex === 0) {
    // Phase 1: Inside carrier catapult -> shoot out and bank slightly into space
    const launchBoost = Math.max(0, (localProgress - 0.35) / 0.65);
    x = Math.sin(launchBoost * Math.PI * 1.1) * 14;
    y = 220 + Math.sin(launchBoost * Math.PI * 0.7) * 12;
    bank = -Math.cos(launchBoost * Math.PI * 1.1) * 0.14 * launchBoost;
    pitch = launchBoost * 0.05;
  } else if (phaseIndex === 1) {
    // Phase 2: Deep space battle & dramatic sweeping pass around the Enemy Dreadnought
    const sweep = localProgress * Math.PI * 3.0;
    x = Math.sin(sweep) * 28;
    y = 220 + Math.cos(sweep * 0.7) * 14;
    bank = -Math.cos(sweep) * 0.22;
    pitch = -Math.sin(sweep * 0.7) * 0.06;
  } else if (phaseIndex === 2) {
    // Phase 3: Steep atmospheric re-entry dive from 220 down to 55
    const ease = localProgress * localProgress * (3 - 2 * localProgress);
    x = Math.sin(localProgress * Math.PI * 2.5) * 18;
    y = 220 * (1 - ease) + 52 * ease;
    bank = -Math.cos(localProgress * Math.PI * 2.5) * 0.16;
    pitch = -0.26 * Math.sin(localProgress * Math.PI);
  } else if (phaseIndex === 3) {
    // Phase 4: Low-altitude weaving through futuristic metropolis skyscraper avenues
    const avenue = localProgress * Math.PI * 4.0;
    x = Math.sin(avenue) * 24;
    y = 46 + Math.sin(localProgress * Math.PI * 3.0) * 10;
    bank = -Math.cos(avenue) * 0.24;
    pitch = Math.cos(localProgress * Math.PI * 3.0) * 0.05;
  } else if (phaseIndex === 4) {
    // Phase 5: High-speed mountain canyon run winding between peaks
    const canyon = localProgress * Math.PI * 3.5;
    x = Math.sin(canyon) * 34;
    y = 42 + Math.sin(localProgress * Math.PI * 2.0) * 14;
    bank = -Math.cos(canyon) * 0.28;
    pitch = 0.04;
  } else {
    // Phase 6: Final approach and sweeping assault orbit in front of the Giant Cannon
    const orbit = localProgress * Math.PI * 2.4;
    x = Math.sin(orbit) * 32;
    y = 58 + Math.sin(localProgress * Math.PI * 1.8) * 12;
    bank = -Math.cos(orbit) * 0.2;
    pitch = 0.03;
  }

  return {
    x,
    y,
    z,
    bank,
    pitch,
    frac,
    phase,
    phaseIndex,
    localProgress,
  };
}
