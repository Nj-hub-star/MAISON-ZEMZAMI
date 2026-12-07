// Web Audio API Procedural Sound Engine for HONEY LAB Vitrine

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.enabled = false;
    this.ambientPlaying = false;
    this.ambientGain = null;
    this.ambientOscs = [];
  }

  init() {
    if (typeof window === 'undefined') return;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  toggleSound() {
    this.init();
    this.enabled = !this.enabled;
    if (!this.enabled && this.ambientPlaying) {
      this.stopAmbient();
    } else if (this.enabled && !this.ambientPlaying) {
      this.startAmbient();
    }
    return this.enabled;
  }

  playDrop() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(1120, now);
    osc.frequency.exponentialRampToValueAtTime(420, now + 0.14);
    gain.gain.setValueAtTime(0.2, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.34);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.35);
  }

  playChime() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    [587.33, 739.99, 880.0, 1174.66].forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + idx * 0.04);
      gain.gain.setValueAtTime(0.075, now + idx * 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.6 + idx * 0.1);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now + idx * 0.04);
      osc.stop(now + 0.72 + idx * 0.1);
    });
  }

  playBeeLoopBuzz() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const lfo = this.ctx.createOscillator();
    const lfoGain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(215, now);
    osc.frequency.linearRampToValueAtTime(305, now + 0.38);
    osc.frequency.linearRampToValueAtTime(205, now + 0.8);

    lfo.frequency.setValueAtTime(34, now);
    lfoGain.gain.setValueAtTime(28, now);
    lfo.connect(lfoGain);
    lfoGain.connect(osc.frequency);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(620, now);

    gain.gain.setValueAtTime(0.01, now);
    gain.gain.linearRampToValueAtTime(0.075, now + 0.22);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.85);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);

    lfo.start(now);
    osc.start(now);
    lfo.stop(now + 0.86);
    osc.stop(now + 0.86);
  }

  startAmbient() {
    if (!this.ctx) this.init();
    if (!this.ctx || this.ambientPlaying) return;
    const now = this.ctx.currentTime;
    this.ambientGain = this.ctx.createGain();
    this.ambientGain.gain.setValueAtTime(0.001, now);
    this.ambientGain.gain.linearRampToValueAtTime(0.035, now + 1.8);

    this.ambientOscs = [146.83, 220.0, 293.66].map((freq) => {
      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(380, now);
      osc.connect(filter);
      filter.connect(this.ambientGain);
      osc.start();
      return osc;
    });

    this.ambientGain.connect(this.ctx.destination);
    this.ambientPlaying = true;
  }

  stopAmbient() {
    if (!this.ambientGain || !this.ctx) return;
    const now = this.ctx.currentTime;
    this.ambientGain.gain.linearRampToValueAtTime(0.0001, now + 0.9);
    setTimeout(() => {
      this.ambientOscs.forEach((o) => {
        try {
          o.stop();
          o.disconnect();
        } catch {
          // ignore already stopped oscillator
        }
      });
      this.ambientOscs = [];
      this.ambientPlaying = false;
    }, 950);
  }
}

export const soundEngine = new SoundEngine();
