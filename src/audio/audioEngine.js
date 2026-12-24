import { VOICE_CUES } from '../../shared/constants.js';

// MIDI note -> Hz
function midiToHz(midi) {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

// 90s Namco arcade-inspired multi-phase synth patterns (16-step loops)
const BGM_PATTERNS = {
  lobby: {
    bpm: 108,
    bass: [38, 0, 38, 0, 41, 0, 41, 0, 43, 0, 43, 0, 45, 0, 43, 0],
    lead: [62, 0, 0, 65, 69, 0, 0, 0, 67, 0, 65, 0, 64, 0, 0, 0],
    arp:  [50, 57, 62, 57, 53, 57, 65, 57, 55, 62, 67, 62, 57, 64, 69, 64],
    drums: [1, 0, 0, 0, 2, 0, 0, 0, 1, 0, 1, 0, 2, 0, 0, 3],
  },
  launch: {
    bpm: 132,
    bass: [40, 40, 52, 40, 40, 40, 52, 40, 43, 43, 55, 43, 45, 45, 57, 47],
    lead: [64, 0, 67, 0, 71, 0, 76, 0, 74, 0, 71, 0, 69, 71, 74, 76],
    arp:  [52, 59, 64, 59, 52, 59, 64, 67, 55, 62, 67, 62, 57, 64, 69, 71],
    drums: [1, 3, 1, 3, 2, 3, 1, 3, 1, 3, 1, 3, 2, 3, 2, 3],
  },
  space: {
    bpm: 142,
    bass: [45, 45, 57, 45, 43, 43, 55, 43, 41, 41, 53, 41, 43, 43, 45, 48],
    lead: [69, 0, 72, 74, 76, 0, 72, 0, 74, 0, 72, 69, 67, 0, 69, 72],
    arp:  [57, 60, 64, 69, 55, 59, 62, 67, 53, 57, 60, 65, 55, 59, 64, 67],
    drums: [1, 3, 3, 1, 2, 3, 1, 3, 1, 3, 1, 3, 2, 3, 1, 2],
  },
  boss_ship: {
    bpm: 152,
    bass: [38, 38, 38, 50, 39, 39, 39, 51, 41, 41, 41, 53, 39, 39, 38, 36],
    lead: [62, 65, 69, 0, 70, 69, 65, 0, 67, 70, 74, 0, 73, 0, 69, 0],
    arp:  [50, 53, 57, 62, 51, 55, 58, 63, 53, 57, 60, 65, 52, 55, 61, 64],
    drums: [1, 1, 3, 1, 2, 3, 1, 1, 1, 3, 1, 3, 2, 2, 1, 2],
  },
  reentry: {
    bpm: 156,
    bass: [40, 40, 40, 40, 41, 41, 41, 41, 43, 43, 43, 43, 41, 41, 40, 38],
    lead: [76, 0, 75, 0, 76, 79, 76, 0, 74, 0, 72, 0, 71, 72, 74, 0],
    arp:  [52, 55, 59, 64, 53, 57, 60, 65, 55, 59, 62, 67, 53, 56, 62, 65],
    drums: [1, 3, 1, 3, 2, 3, 1, 3, 1, 1, 2, 3, 1, 2, 2, 3],
  },
  city: {
    bpm: 146,
    bass: [43, 0, 55, 43, 46, 0, 58, 46, 48, 0, 60, 48, 46, 43, 41, 43],
    lead: [67, 70, 74, 0, 77, 0, 74, 70, 72, 0, 75, 74, 70, 0, 67, 0],
    arp:  [55, 58, 62, 67, 58, 62, 65, 70, 60, 63, 67, 72, 58, 62, 65, 67],
    drums: [1, 3, 1, 3, 2, 3, 3, 1, 1, 3, 1, 3, 2, 3, 1, 2],
  },
  mountain: {
    bpm: 148,
    bass: [45, 45, 57, 45, 48, 48, 60, 48, 50, 50, 62, 50, 48, 45, 43, 40],
    lead: [69, 0, 76, 0, 79, 76, 74, 72, 74, 0, 76, 0, 72, 69, 67, 64],
    arp:  [57, 64, 69, 64, 60, 67, 72, 67, 62, 69, 74, 69, 60, 64, 67, 64],
    drums: [1, 3, 1, 1, 2, 3, 1, 3, 1, 3, 1, 1, 2, 3, 2, 2],
  },
  boss_final: {
    bpm: 162,
    bass: [38, 50, 38, 50, 41, 53, 41, 53, 43, 55, 43, 55, 44, 56, 45, 57],
    lead: [74, 0, 74, 77, 81, 0, 79, 77, 76, 0, 79, 76, 74, 73, 74, 77],
    arp:  [50, 57, 62, 69, 53, 60, 65, 72, 55, 62, 67, 74, 56, 61, 68, 73],
    drums: [1, 1, 2, 1, 2, 1, 1, 2, 1, 1, 2, 1, 2, 2, 2, 2],
  },
  victory: {
    bpm: 126,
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

      this.startSequencer();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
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
