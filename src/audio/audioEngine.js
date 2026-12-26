import { VOICE_CUES } from '../../shared/constants.js';

// MIDI note -> Hz
function midiToHz(midi) {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

// 90s Namco arcade-inspired multi-phase synth patterns (16-step loops)
// 明るく勇ましい方向: 長調 / ミクソリディアン中心のコード進行で、
// 短調の哀愁（下降するリード・半音の沈み）を避け、跳ねるアルペジオと
// 四つ打ち寄りのドラムで疾走感を出す。フェーズ連動は従来通り。
const BGM_PATTERNS = {
  // ロビー: Cメジャー I-V-vi-IV。期待感のある明るい待機曲
  lobby: {
    bpm: 114,
    bass: [48, 0, 55, 0, 43, 0, 50, 0, 45, 0, 52, 0, 41, 0, 48, 0],
    lead: [72, 0, 76, 79, 74, 0, 71, 0, 72, 0, 76, 81, 77, 0, 76, 0],
    arp:  [60, 64, 67, 72, 59, 62, 67, 71, 57, 60, 64, 69, 57, 60, 65, 69],
    drums: [1, 0, 3, 0, 2, 0, 3, 0, 1, 0, 3, 0, 2, 0, 3, 3],
  },
  // 発進: Dメジャー I-V-IV-V。カタパルトの加速感
  launch: {
    bpm: 140,
    bass: [38, 38, 50, 38, 45, 45, 57, 45, 43, 43, 55, 43, 45, 45, 57, 47],
    lead: [74, 0, 78, 81, 76, 0, 73, 76, 79, 0, 74, 78, 81, 0, 78, 74],
    arp:  [62, 66, 69, 74, 61, 64, 69, 73, 59, 62, 67, 71, 61, 64, 69, 76],
    drums: [1, 3, 2, 3, 1, 3, 2, 3, 1, 3, 2, 3, 1, 3, 2, 2],
  },
  // 宇宙戦: Gメジャー I-V-IV-V。前向きに駆け抜ける主旋律
  space: {
    bpm: 150,
    bass: [43, 43, 55, 43, 38, 38, 50, 38, 48, 48, 60, 48, 50, 50, 62, 50],
    lead: [79, 0, 74, 76, 78, 0, 74, 0, 76, 0, 72, 76, 74, 0, 79, 0],
    arp:  [59, 62, 67, 71, 57, 62, 66, 69, 60, 64, 67, 72, 57, 62, 66, 74],
    drums: [1, 3, 2, 3, 1, 3, 2, 3, 1, 3, 2, 3, 1, 3, 2, 2],
  },
  // 母船戦: Aミクソリディアン I-bVII-IV-I。勇ましくも暗くならない
  boss_ship: {
    bpm: 158,
    bass: [45, 45, 57, 45, 43, 43, 55, 43, 50, 50, 62, 50, 45, 45, 57, 52],
    lead: [81, 0, 76, 73, 79, 0, 74, 71, 78, 0, 74, 69, 76, 0, 81, 0],
    arp:  [57, 61, 64, 69, 55, 59, 62, 67, 54, 57, 62, 66, 57, 61, 64, 69],
    drums: [1, 3, 2, 3, 1, 3, 2, 3, 1, 3, 2, 3, 1, 3, 2, 2],
  },
  // 艦内: Eメジャー I-IV-V-IV。明るい疾走感で突き進む
  reentry: {
    bpm: 156,
    bass: [40, 40, 52, 40, 45, 45, 57, 45, 47, 47, 59, 47, 45, 45, 57, 45],
    lead: [76, 0, 80, 83, 81, 0, 76, 80, 83, 0, 78, 83, 81, 0, 76, 0],
    arp:  [52, 56, 59, 64, 57, 61, 64, 69, 59, 63, 66, 71, 57, 61, 64, 69],
    drums: [1, 3, 2, 3, 1, 3, 2, 3, 1, 3, 2, 3, 1, 3, 2, 2],
  },
  // 市街（未使用フェーズ）: Cメジャー I-IV-V-I
  city: {
    bpm: 148,
    bass: [48, 0, 55, 48, 41, 0, 48, 41, 43, 0, 50, 43, 48, 0, 55, 60],
    lead: [72, 0, 76, 79, 77, 0, 72, 76, 79, 0, 74, 79, 84, 0, 79, 76],
    arp:  [60, 64, 67, 72, 57, 60, 65, 69, 59, 62, 67, 71, 60, 64, 67, 72],
    drums: [1, 3, 2, 3, 1, 3, 2, 3, 1, 3, 2, 3, 1, 3, 2, 2],
  },
  // 山岳（未使用フェーズ）: Gメジャー I-IV-I-V
  mountain: {
    bpm: 150,
    bass: [43, 43, 55, 43, 48, 48, 60, 48, 43, 43, 55, 43, 50, 50, 62, 50],
    lead: [74, 0, 79, 0, 76, 0, 72, 76, 74, 0, 79, 0, 78, 0, 74, 0],
    arp:  [59, 62, 67, 71, 60, 64, 67, 72, 59, 62, 67, 71, 57, 62, 66, 69],
    drums: [1, 3, 2, 3, 1, 3, 2, 3, 1, 3, 2, 3, 1, 3, 2, 2],
  },
  // コア戦: Dミクソリディアン I-bVII-IV-I。最高潮だが前向きに
  boss_final: {
    bpm: 166,
    bass: [38, 38, 50, 38, 48, 48, 60, 48, 43, 43, 55, 43, 38, 38, 50, 45],
    lead: [74, 0, 78, 81, 84, 0, 79, 76, 79, 0, 74, 78, 81, 0, 86, 81],
    arp:  [50, 54, 57, 62, 48, 52, 55, 60, 43, 50, 55, 59, 50, 54, 57, 62],
    drums: [1, 3, 2, 3, 1, 3, 2, 3, 1, 3, 2, 3, 1, 2, 2, 2],
  },
  // 勝利: Cメジャーのファンファーレ
  victory: {
    bpm: 128,
    bass: [48, 0, 48, 0, 50, 0, 50, 0, 52, 0, 55, 0, 48, 0, 0, 0],
    lead: [72, 0, 76, 79, 84, 0, 79, 0, 81, 0, 79, 76, 72, 0, 0, 0],
    arp:  [60, 64, 67, 72, 62, 65, 69, 74, 64, 67, 71, 76, 60, 64, 67, 72],
    drums: [1, 0, 3, 0, 2, 0, 3, 1, 1, 0, 3, 0, 2, 2, 1, 0],
  },
};

export class AudioEngine {
  constructor(onVoiceCaption) {
    this.ctx = null;
    this.masterGain = null;
    this.bgmGain = null;
    this.sfxGain = null;
    this.noiseBuffer = null;

    this.bgmEnabled = true;
    this.sfxEnabled = true;
    this.voiceEnabled = true;

    this.bgmMode = 'lobby';
    this.stepIndex = 0;
    this.nextNoteTime = 0;
    this.schedulerId = null;

    this.onVoiceCaption = onVoiceCaption || (() => {});
    this.enVoices = [];

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      const loadVoices = () => {
        const list = window.speechSynthesis.getVoices() || [];
        this.enVoices = list.filter((v) => v.lang && v.lang.toLowerCase().startsWith('en'));
      };
      loadVoices();
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }
  }

  unlock() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.8;
      this.masterGain.connect(this.ctx.destination);

      this.bgmGain = this.ctx.createGain();
      this.bgmGain.gain.value = this.bgmEnabled ? 0.34 : 0;
      this.bgmGain.connect(this.masterGain);

      this.sfxGain = this.ctx.createGain();
      this.sfxGain.gain.value = this.sfxEnabled ? 0.55 : 0;
      this.sfxGain.connect(this.masterGain);

      // Shared white noise buffer for percussion & explosions
      const sampleRate = this.ctx.sampleRate;
      const buf = this.ctx.createBuffer(1, sampleRate * 1.5, sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
      this.noiseBuffer = buf;
      this._startWindLoop();
      this.startSequencer();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  // 風切り音＋エンジン唸りのループ（速度に連動して音量・音程が上がる）
  _startWindLoop() {
    if (!this.ctx || this.windGain) return;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    src.loop = true;
    this.windFilter = this.ctx.createBiquadFilter();
    this.windFilter.type = 'bandpass';
    this.windFilter.frequency.value = 420;
    this.windFilter.Q.value = 0.7;
    this.windGain = this.ctx.createGain();
    this.windGain.gain.value = 0;
    src.connect(this.windFilter).connect(this.windGain).connect(this.sfxGain);
    src.start();
    // エンジン基音（低いうなり）
    this.engineOsc = this.ctx.createOscillator();
    this.engineOsc.type = 'sawtooth';
    this.engineOsc.frequency.value = 52;
    const eFilter = this.ctx.createBiquadFilter();
    eFilter.type = 'lowpass';
    eFilter.frequency.value = 240;
    this.engineGain = this.ctx.createGain();
    this.engineGain.gain.value = 0;
    this.engineOsc.connect(eFilter).connect(this.engineGain).connect(this.sfxGain);
    this.engineOsc.start();
    this._windLevel = -1;
  }

  // level: 0..1 の疾走度。inside: 艦内では風切りを抑えエンジンを強める
  setWind(level, inside = 0) {
    if (!this.ctx || !this.windGain) return;
    const lv = Math.max(0, Math.min(1, level || 0));
    if (Math.abs(lv - this._windLevel) < 0.015) return;
    this._windLevel = lv;
    const now = this.ctx.currentTime;
    const windVol = this.sfxEnabled ? Math.pow(lv, 1.6) * 0.34 * (1 - inside * 0.55) : 0;
    this.windGain.gain.setTargetAtTime(windVol, now, 0.14);
    this.windFilter.frequency.setTargetAtTime(360 + lv * 1900, now, 0.16);
    const engVol = this.sfxEnabled ? 0.012 + lv * 0.075 : 0;
    this.engineGain.gain.setTargetAtTime(engVol, now, 0.18);
    this.engineOsc.frequency.setTargetAtTime(48 + lv * 74, now, 0.2);
  }

  // カタパルト充填（溜めの上昇音）
  playCatapultCharge() {
    if (!this.sfxEnabled || !this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(72, now);
    osc.frequency.exponentialRampToValueAtTime(640, now + 3.1);
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(300, now);
    filter.frequency.exponentialRampToValueAtTime(2600, now + 3.1);
    g.gain.setValueAtTime(0.001, now);
    g.gain.exponentialRampToValueAtTime(0.13, now + 2.9);
    g.gain.exponentialRampToValueAtTime(0.001, now + 3.35);
    osc.connect(filter).connect(g).connect(this.sfxGain);
    osc.start(now); osc.stop(now + 3.4);
    // 充填の刻み音
    for (let i = 0; i < 6; i++) {
      const beep = this.ctx.createOscillator();
      const bg = this.ctx.createGain();
      beep.type = 'sine';
      beep.frequency.value = 880 + i * 160;
      const bt = now + 0.4 + i * 0.48;
      bg.gain.setValueAtTime(0.07, bt);
      bg.gain.exponentialRampToValueAtTime(0.001, bt + 0.09);
      beep.connect(bg).connect(this.sfxGain);
      beep.start(bt); beep.stop(bt + 0.1);
    }
  }

  // カタパルト発進（一気の加速の轟音＋風切り）
  playCatapultLaunch() {
    if (!this.sfxEnabled || !this.ctx || !this.noiseBuffer) return;
    const now = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    src.loop = true;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.value = 0.8;
    filter.frequency.setValueAtTime(240, now);
    filter.frequency.exponentialRampToValueAtTime(3400, now + 1.6);
    filter.frequency.exponentialRampToValueAtTime(900, now + 3.2);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.001, now);
    g.gain.exponentialRampToValueAtTime(0.5, now + 0.35);
    g.gain.exponentialRampToValueAtTime(0.001, now + 3.4);
    src.connect(filter).connect(g).connect(this.sfxGain);
    src.start(now); src.stop(now + 3.5);
    const sub = this.ctx.createOscillator();
    const sg = this.ctx.createGain();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(120, now);
    sub.frequency.exponentialRampToValueAtTime(34, now + 1.8);
    sg.gain.setValueAtTime(0.42, now);
    sg.gain.exponentialRampToValueAtTime(0.001, now + 2.0);
    sub.connect(sg).connect(this.sfxGain);
    sub.start(now); sub.stop(now + 2.1);
  }

  // 巨大母船ワープアウト（低いうなり＋衝撃波＋きらめき）
  playWarp() {
    if (!this.sfxEnabled || !this.ctx || !this.noiseBuffer) return;
    const now = this.ctx.currentTime;
    const sub = this.ctx.createOscillator();
    const sg = this.ctx.createGain();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(38, now);
    sub.frequency.exponentialRampToValueAtTime(96, now + 2.6);
    sub.frequency.exponentialRampToValueAtTime(30, now + 5.2);
    sg.gain.setValueAtTime(0.001, now);
    sg.gain.exponentialRampToValueAtTime(0.5, now + 2.4);
    sg.gain.exponentialRampToValueAtTime(0.001, now + 5.6);
    sub.connect(sg).connect(this.sfxGain);
    sub.start(now); sub.stop(now + 5.7);
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    src.loop = true;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(180, now);
    filter.frequency.exponentialRampToValueAtTime(2400, now + 3.0);
    filter.frequency.exponentialRampToValueAtTime(160, now + 5.4);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.001, now);
    g.gain.exponentialRampToValueAtTime(0.34, now + 2.8);
    g.gain.exponentialRampToValueAtTime(0.001, now + 5.6);
    src.connect(filter).connect(g).connect(this.sfxGain);
    src.start(now); src.stop(now + 5.7);
    // 衝撃波のドン（出現の瞬間）
    const boomAt = now + 3.1;
    const boom = this.ctx.createOscillator();
    const bg = this.ctx.createGain();
    boom.type = 'sine';
    boom.frequency.setValueAtTime(150, boomAt);
    boom.frequency.exponentialRampToValueAtTime(26, boomAt + 1.6);
    bg.gain.setValueAtTime(0.55, boomAt);
    bg.gain.exponentialRampToValueAtTime(0.001, boomAt + 1.8);
    boom.connect(bg).connect(this.sfxGain);
    boom.start(boomAt); boom.stop(boomAt + 1.9);
    this.playWarning();
  }

  setBgmEnabled(enabled) {
    this.bgmEnabled = enabled;
    if (this.bgmGain && this.ctx) {
      this.bgmGain.gain.setTargetAtTime(enabled ? 0.34 : 0, this.ctx.currentTime, 0.04);
    }
  }

  setSfxEnabled(enabled) {
    this.sfxEnabled = enabled;
    if (this.sfxGain && this.ctx) {
      this.sfxGain.gain.setTargetAtTime(enabled ? 0.55 : 0, this.ctx.currentTime, 0.04);
    }
  }

  setVoiceEnabled(enabled) {
    this.voiceEnabled = enabled;
    if (!enabled && typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }

  setBgmMode(mode) {
    if (BGM_PATTERNS[mode]) {
      this.bgmMode = mode;
    }
  }

  startSequencer() {
    if (this.schedulerId) return;
    this.nextNoteTime = this.ctx.currentTime + 0.06;
    this.schedulerId = setInterval(() => {
      if (!this.ctx || this.ctx.state !== 'running') return;
      while (this.nextNoteTime < this.ctx.currentTime + 0.14) {
        this.scheduleStep(this.stepIndex, this.nextNoteTime);
        const pat = BGM_PATTERNS[this.bgmMode] || BGM_PATTERNS.space;
        const stepDur = 60 / pat.bpm / 4; // 16th note
        this.nextNoteTime += stepDur;
        this.stepIndex = (this.stepIndex + 1) % 16;
      }
    }, 35);
  }

  scheduleStep(step, time) {
    if (!this.bgmEnabled || !this.ctx) return;
    const pat = BGM_PATTERNS[this.bgmMode] || BGM_PATTERNS.space;
    const stepDur = 60 / pat.bpm / 4;

    // 1. Punchy sawtooth bass
    const bassNote = pat.bass[step];
    if (bassNote > 0) {
      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const g = this.ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(midiToHz(bassNote), time);
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(920, time);
      filter.frequency.exponentialRampToValueAtTime(220, time + stepDur * 0.9);
      g.gain.setValueAtTime(0.32, time);
      g.gain.exponentialRampToValueAtTime(0.001, time + stepDur * 0.95);
      osc.connect(filter).connect(g).connect(this.bgmGain);
      osc.start(time);
      osc.stop(time + stepDur);
    }

    // 2. Crisp arcade arpeggio
    const arpNote = pat.arp[step];
    if (arpNote > 0) {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(midiToHz(arpNote), time);
      g.gain.setValueAtTime(0.14, time);
      g.gain.exponentialRampToValueAtTime(0.001, time + stepDur * 0.85);
      osc.connect(g).connect(this.bgmGain);
      osc.start(time);
      osc.stop(time + stepDur);
    }


    // 2b. コードパッド（小節頭で和音を伸ばす。明るい厚み）
    if (step % 4 === 0) {
      for (const padNote of [pat.arp[step], pat.arp[step + 1], pat.arp[step + 2]]) {
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(midiToHz(padNote), time);
        g.gain.setValueAtTime(0.045, time);
        g.gain.exponentialRampToValueAtTime(0.001, time + stepDur * 4.2);
        osc.connect(g).connect(this.bgmGain);
        osc.start(time);
        osc.stop(time + stepDur * 4.3);
      }
    }

    // 3. Heroic square/saw lead synth
    const leadNote = pat.lead[step];
    if (leadNote > 0) {
      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const g = this.ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(midiToHz(leadNote), time);
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(2600, time);
      g.gain.setValueAtTime(0.15, time);
      g.gain.exponentialRampToValueAtTime(0.001, time + stepDur * 1.75);
      osc.connect(filter).connect(g).connect(this.bgmGain);
      osc.start(time);
      osc.stop(time + stepDur * 1.8);
    }

    // 4. Drum synth: 1=kick, 2=snare, 3=hihat
    const drum = pat.drums[step];
    if (drum === 1) {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(145, time);
      osc.frequency.exponentialRampToValueAtTime(42, time + 0.11);
      g.gain.setValueAtTime(0.45, time);
      g.gain.exponentialRampToValueAtTime(0.001, time + 0.13);
      osc.connect(g).connect(this.bgmGain);
      osc.start(time);
      osc.stop(time + 0.14);
    } else if (drum === 2 && this.noiseBuffer) {
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'highpass';
      filter.frequency.setValueAtTime(1100, time);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.24, time);
      g.gain.exponentialRampToValueAtTime(0.001, time + 0.12);
      src.connect(filter).connect(g).connect(this.bgmGain);
      src.start(time);
      src.stop(time + 0.13);
    } else if (drum === 3 && this.noiseBuffer) {
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'highpass';
      filter.frequency.setValueAtTime(6500, time);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.08, time);
      g.gain.exponentialRampToValueAtTime(0.001, time + 0.045);
      src.connect(filter).connect(g).connect(this.bgmGain);
      src.start(time);
      src.stop(time + 0.05);
    }
  }

  playLaser(seat = 1, isHeavy = false) {
    if (!this.sfxEnabled || !this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    const seatPitch = 1 + ((seat - 1) % 6) * 0.07;

    if (isHeavy) {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(520 * seatPitch, now);
      osc.frequency.exponentialRampToValueAtTime(95, now + 0.34);
      g.gain.setValueAtTime(0.38, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.36);
      osc.connect(g).connect(this.sfxGain);
      osc.start(now);
      osc.stop(now + 0.38);
    } else {
      osc.type = 'square';
      osc.frequency.setValueAtTime(980 * seatPitch, now);
      osc.frequency.exponentialRampToValueAtTime(240 * seatPitch, now + 0.085);
      g.gain.setValueAtTime(0.14, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
      osc.connect(g).connect(this.sfxGain);
      osc.start(now);
      osc.stop(now + 0.095);
    }
  }

  playHit(shielded = false) {
    if (!this.sfxEnabled || !this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = shielded ? 'sine' : 'triangle';
    osc.frequency.setValueAtTime(shielded ? 620 : 1240, now);
    osc.frequency.exponentialRampToValueAtTime(shielded ? 480 : 620, now + 0.055);
    g.gain.setValueAtTime(0.14, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
    osc.connect(g).connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.065);
  }

  playExplosion(scale = 1.2) {
    if (!this.sfxEnabled || !this.ctx || !this.noiseBuffer) return;
    const now = this.ctx.currentTime;
    const dur = Math.min(1.2, 0.25 + scale * 0.16);

    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(scale > 2.2 ? 950 : 1400, now);
    filter.frequency.exponentialRampToValueAtTime(90, now + dur);

    const g = this.ctx.createGain();
    g.gain.setValueAtTime(Math.min(0.65, 0.24 + scale * 0.1), now);
    g.gain.exponentialRampToValueAtTime(0.001, now + dur);
    src.connect(filter).connect(g).connect(this.sfxGain);
    src.start(now);
    src.stop(now + dur + 0.02);

    // Sub boom for boss/cruiser kills
    if (scale >= 2.0) {
      const sub = this.ctx.createOscillator();
      const sg = this.ctx.createGain();
      sub.type = 'sine';
      sub.frequency.setValueAtTime(110, now);
      sub.frequency.exponentialRampToValueAtTime(28, now + dur * 0.9);
      sg.gain.setValueAtTime(0.42, now);
      sg.gain.exponentialRampToValueAtTime(0.001, now + dur);
      sub.connect(sg).connect(this.sfxGain);
      sub.start(now);
      sub.stop(now + dur);
    }
  }

  playDamage() {
    if (!this.sfxEnabled || !this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(175, now);
    osc.frequency.exponentialRampToValueAtTime(48, now + 0.26);
    g.gain.setValueAtTime(0.45, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
    osc.connect(g).connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.3);
  }

  playEvade() {
    if (!this.sfxEnabled || !this.ctx) return;
    const now = this.ctx.currentTime;
    [660, 990].forEach((hz, idx) => {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(hz, now + idx * 0.055);
      g.gain.setValueAtTime(0.16, now + idx * 0.055);
      g.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.055 + 0.12);
      osc.connect(g).connect(this.sfxGain);
      osc.start(now + idx * 0.055);
      osc.stop(now + idx * 0.055 + 0.13);
    });
  }

  playWarning() {
    if (!this.sfxEnabled || !this.ctx) return;
    const now = this.ctx.currentTime;
    for (let i = 0; i < 2; i++) {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(760, now + i * 0.22);
      osc.frequency.linearRampToValueAtTime(520, now + i * 0.22 + 0.16);
      g.gain.setValueAtTime(0.22, now + i * 0.22);
      g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.22 + 0.18);
      osc.connect(g).connect(this.sfxGain);
      osc.start(now + i * 0.22);
      osc.stop(now + i * 0.22 + 0.19);
    }
  }

  playRadioBeep() {
    if (!this.sfxEnabled || !this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(1480, now);
    osc.frequency.setValueAtTime(1860, now + 0.045);
    g.gain.setValueAtTime(0.12, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
    osc.connect(g).connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.12);
  }

  speakCue(cueId) {
    const cue = VOICE_CUES[cueId];
    if (!cue) return;

    this.playRadioBeep();
    this.onVoiceCaption(cue);

    if (!this.voiceEnabled) return;
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;

    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(cue.en);
      utter.lang = 'en-US';
      utter.volume = 1.0;

      if (cue.speaker === 'AI') {
        utter.pitch = 1.15;
        utter.rate = 1.08;
      } else {
        utter.pitch = 0.9;
        utter.rate = 1.04;
      }

      if (this.enVoices.length > 0) {
        const preferred = cue.speaker === 'AI'
          ? (this.enVoices.find((v) => /google us|samantha|zira|female/i.test(v.name)) || this.enVoices[0])
          : (this.enVoices.find((v) => /david|daniel|alex|google uk|male/i.test(v.name)) || this.enVoices[0]);
        if (preferred) utter.voice = preferred;
      }

      window.speechSynthesis.speak(utter);
    } catch {
      // Gracefully ignore if browser speech synthesis is unavailable
    }
  }
}
