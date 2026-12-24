// src/lib/audioEngine.js
// Procedural Web Audio API engine for DARREN'S REALM.
// Zero external audio downloads; muted by default until explicitly enabled by the user.

class RealmAudioEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.droneGain = null;
    this.droneOscA = null;
    this.droneOscB = null;
    this.droneFilter = null;
    this.droneLfo = null;
    this.enabled = false;
    this.initialized = false;
    this.lastScatterTime = 0;
  }

  _ensureContext() {
    if (typeof window === 'undefined') return null;
    if (this.initialized && this.ctx) return this.ctx;

    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;

    this.ctx = new AudioCtx();
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = 0.0;
    this.masterGain.connect(this.ctx.destination);

    // Subtle atmospheric dark-shonen drone (low-passed detuned triangle + sine)
    this.droneFilter = this.ctx.createBiquadFilter();
    this.droneFilter.type = 'lowpass';
    this.droneFilter.frequency.value = 210;
    this.droneFilter.Q.value = 2.4;

    this.droneGain = this.ctx.createGain();
    this.droneGain.gain.value = 0.12;

    this.droneOscA = this.ctx.createOscillator();
    this.droneOscA.type = 'sawtooth';
    this.droneOscA.frequency.value = 55; // A1

    this.droneOscB = this.ctx.createOscillator();
    this.droneOscB.type = 'triangle';
    this.droneOscB.frequency.value = 82.41; // E2 fifth

    this.droneLfo = this.ctx.createOscillator();
    const lfoGain = this.ctx.createGain();
    this.droneLfo.frequency.value = 0.14;
    lfoGain.gain.value = 75;
    this.droneLfo.connect(lfoGain);
    lfoGain.connect(this.droneFilter.frequency);

    this.droneOscA.connect(this.droneFilter);
    this.droneOscB.connect(this.droneFilter);
    this.droneFilter.connect(this.droneGain);
    this.droneGain.connect(this.masterGain);

    this.droneOscA.start();
    this.droneOscB.start();
    this.droneLfo.start();

    this.initialized = true;
    return this.ctx;
  }

  toggle() {
    this.enabled = !this.enabled;
    const ctx = this._ensureContext();
    if (!ctx) return this.enabled;

    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }

    const now = ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setTargetAtTime(this.enabled ? 0.32 : 0.0, now, 0.25);

    if (this.enabled) {
      this.playHover(660, 0.06);
    }
    return this.enabled;
  }

  setEnabled(value) {
    if (Boolean(value) === this.enabled) return this.enabled;
    return this.toggle();
  }

  // Crisp subtle pixel/UI hover chime
  playHover(freq = 520, volume = 0.05) {
    if (!this.enabled) return;
    const ctx = this._ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.18, now + 0.09);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.18);
  }

  // Crystalline harmonic resonance for 3D Glass Crystal hover/click
  playCrystal(isEnter = false) {
    if (!this.enabled) return;
    const ctx = this._ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const freqs = isEnter ? [329.63, 493.88, 659.25, 987.77] : [440, 659.25];
    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = idx % 2 === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(f, now + idx * 0.035);
      osc.frequency.exponentialRampToValueAtTime(f * 1.02, now + 0.55 + idx * 0.05);

      const peak = isEnter ? 0.08 / (idx + 1) : 0.045 / (idx + 1);
      gain.gain.setValueAtTime(0.0001, now + idx * 0.035);
      gain.gain.linearRampToValueAtTime(peak, now + idx * 0.035 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + (isEnter ? 0.95 : 0.45));

      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now + idx * 0.035);
      osc.stop(now + (isEnter ? 1.0 : 0.5));
    });
  }

  // Soft granular wind/particle scatter whisper (throttled)
  playScatter(intensity = 0.5) {
    if (!this.enabled) return;
    const nowMs = performance.now();
    if (nowMs - this.lastScatterTime < 140) return;
    this.lastScatterTime = nowMs;

    const ctx = this._ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const duration = 0.14;
    const sampleCount = Math.floor(ctx.sampleRate * duration);
    const buffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < sampleCount; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / sampleCount);
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1100 + intensity * 1400, now);
    filter.Q.value = 3.2;

    const gain = ctx.createGain();
    const vol = Math.min(0.045, 0.015 + intensity * 0.025);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(vol, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    noise.start(now);
  }

  // Deep resonant transition sweep for Gateway & Monument Morph
  playMorphSweep(isGateway = false) {
    if (!this.enabled) return;
    const ctx = this._ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const dur = isGateway ? 1.1 : 0.65;

    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(isGateway ? 72 : 110, now);
    osc.frequency.exponentialRampToValueAtTime(isGateway ? 196 : 220, now + dur * 0.45);
    osc.frequency.exponentialRampToValueAtTime(isGateway ? 55 : 92, now + dur);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(180, now);
    filter.frequency.exponentialRampToValueAtTime(isGateway ? 920 : 640, now + dur * 0.45);
    filter.frequency.exponentialRampToValueAtTime(140, now + dur);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(isGateway ? 0.09 : 0.055, now + dur * 0.25);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + dur + 0.05);
  }

  // Crisp click feedback
  playClick() {
    if (!this.enabled) return;
    const ctx = this._ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(280, now);
    osc.frequency.exponentialRampToValueAtTime(95, now + 0.06);

    gain.gain.setValueAtTime(0.04, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.07);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.08);
  }
}

export const audioEngine = new RealmAudioEngine();
