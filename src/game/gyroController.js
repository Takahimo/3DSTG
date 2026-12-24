import * as THREE from 'three';

const DEG2RAD = Math.PI / 180;
export const MAX_YAW_DEG = 80;   // ±80° = 160° total horizontal sweep
export const MAX_PITCH_DEG = 45; // ±45° = 90° total vertical sweep

const ZEE = new THREE.Vector3(0, 0, 1);
const Q1 = new THREE.Quaternion(-Math.SQRT1_2, 0, 0, Math.SQRT1_2); // -90° around X (back camera)

export class GyroController {
  constructor() {
    this.enabled = false;
    this.supported = typeof window !== 'undefined' && 'DeviceOrientationEvent' in window;
    this.hasReading = false;

    this.targetYaw = 0;   // radians, clamped to ±80°
    this.targetPitch = 0; // radians, clamped to ±45°
    this.yaw = 0;
    this.pitch = 0;

    this._baseQuatInv = null;
    this._euler = new THREE.Euler();
    this._q0 = new THREE.Quaternion();
    this._qCurrent = new THREE.Quaternion();
    this._qRel = new THREE.Quaternion();
    this._relEuler = new THREE.Euler(0, 0, 0, 'YXZ');

    this._onOrientation = (e) => this.handleOrientation(e);
  }

  getScreenOrientationRad() {
    if (window.screen && window.screen.orientation && typeof window.screen.orientation.angle === 'number') {
      return window.screen.orientation.angle * DEG2RAD;
    }
    if (typeof window.orientation === 'number') {
      return window.orientation * DEG2RAD;
    }
    return 0;
  }

  async enable() {
    if (!this.supported) {
      return { ok: false, reason: 'この端末・ブラウザはジャイロセンサーに対応していません（タッチドラッグで操作できます）' };
    }

    try {
      if (typeof DeviceOrientationEvent.requestPermission === 'function') {
        const res = await DeviceOrientationEvent.requestPermission();
        if (res !== 'granted') {
          return { ok: false, reason: 'ジャイロセンサーの許可が拒否されました' };
        }
      }
    } catch {
      return { ok: false, reason: 'ジャイロ権限のリクエストに失敗しました（HTTPS環境が必要な場合があります）' };
    }

    if (!this.enabled) {
      window.addEventListener('deviceorientation', this._onOrientation, true);
      this.enabled = true;
    }
    this.recenter();
    return { ok: true };
  }

  disable() {
    if (this.enabled) {
      window.removeEventListener('deviceorientation', this._onOrientation, true);
      this.enabled = false;
    }
    this.hasReading = false;
    this._baseQuatInv = null;
  }

  recenter() {
    this._baseQuatInv = null;
    this.targetYaw = 0;
    this.targetPitch = 0;
  }

  // Fallback drag/touch panning when gyro is off or unavailable
  addManualDelta(dxRad, dyRad) {
    const maxYaw = MAX_YAW_DEG * DEG2RAD;
    const maxPitch = MAX_PITCH_DEG * DEG2RAD;
    this.targetYaw = Math.max(-maxYaw, Math.min(maxYaw, this.targetYaw + dxRad));
    this.targetPitch = Math.max(-maxPitch, Math.min(maxPitch, this.targetPitch + dyRad));
  }

  handleOrientation(evt) {
    if (evt.alpha == null || evt.beta == null || evt.gamma == null) return;

    const alpha = evt.alpha * DEG2RAD;
    const beta = evt.beta * DEG2RAD;
    const gamma = evt.gamma * DEG2RAD;
    const orient = this.getScreenOrientationRad();

    // Standard gimbal-lock-free device orientation quaternion
    this._euler.set(beta, alpha, -gamma, 'YXZ');
    this._qCurrent.setFromEuler(this._euler);
    this._qCurrent.multiply(Q1);
    this._qCurrent.multiply(this._q0.setFromAxisAngle(ZEE, -orient));

    if (!this._baseQuatInv) {
      this._baseQuatInv = this._qCurrent.clone().invert();
      this.hasReading = true;
    }

    this._qRel.copy(this._baseQuatInv).multiply(this._qCurrent);
    this._relEuler.setFromQuaternion(this._qRel, 'YXZ');

    const maxYaw = MAX_YAW_DEG * DEG2RAD;
    const maxPitch = MAX_PITCH_DEG * DEG2RAD;

    this.targetYaw = Math.max(-maxYaw, Math.min(maxYaw, this._relEuler.y));
    this.targetPitch = Math.max(-maxPitch, Math.min(maxPitch, this._relEuler.x));
    this.hasReading = true;
  }

  update(dt) {
    const alpha = Math.min(1, dt * 16);
    this.yaw += (this.targetYaw - this.yaw) * alpha;
    this.pitch += (this.targetPitch - this.pitch) * alpha;
  }

  getYawDeg() {
    return Math.round(this.yaw / DEG2RAD);
  }

  getPitchDeg() {
    return Math.round(this.pitch / DEG2RAD);
  }
}
