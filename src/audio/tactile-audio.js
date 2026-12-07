(function (global) {
  'use strict';

  class TactileAudioEngine {
    constructor() {
      this.ctx = null;
      this.muted = false;
      this.noiseBuffer = null;
      this.lastHoverAt = 0;
    }

    _ensureContext() {
      if (this.muted) return null;
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      if (!this.noiseBuffer && this.ctx) {
        const sr = this.ctx.sampleRate;
        const len = Math.floor(sr * 0.25);
        const buf = this.ctx.createBuffer(1, len, sr);
        const data = buf.getChannelData(0);
        // Pink-ish warm noise for paper/mechanical textures
        let b0 = 0, b1 = 0, b2 = 0;
        for (let i = 0; i < len; i++) {
          const white = Math.random() * 2 - 1;
          b0 = 0.997 * b0 + white * 0.029;
          b1 = 0.985 * b1 + white * 0.032;
          b2 = 0.950 * b2 + white * 0.048;
          data[i] = (b0 + b1 + b2 + white * 0.18) * 1.4;
        }
        this.noiseBuffer = buf;
      }
      return this.ctx;
    }

    setMuted(m) {
      this.muted = !!m;
    }

    isMuted() {
      return this.muted;
    }

    toggleMute() {
      this.muted = !this.muted;
      if (!this.muted) {
        this.zoom();
      }
      return this.muted;
    }

    // Ultra-subtle dry paper/stylus micro-detent on hover
    hover() {
      const nowMs = performance.now();
      if (nowMs - this.lastHoverAt < 58) return;
      this.lastHoverAt = nowMs;

      const ctx = this._ensureContext();
      if (!ctx || !this.noiseBuffer) return;
      const t = ctx.currentTime;

      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(2600 + Math.random() * 300, t);
      filter.Q.setValueAtTime(3.2, t);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(0.028, t + 0.002);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.016);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      src.start(t, Math.random() * 0.12, 0.022);
    }

    // Crisp damped wooden/ceramic detent on anatomical selection
    select() {
      const ctx = this._ensureContext();
      if (!ctx || !this.noiseBuffer) return;
      const t = ctx.currentTime;

      // Body: warm woody thump
      const osc = ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(270, t);
      osc.frequency.exponentialRampToValueAtTime(102, t + 0.032);

      const oscGain = ctx.createGain();
      oscGain.gain.setValueAtTime(0.0001, t);
      oscGain.gain.exponentialRampToValueAtTime(0.11, t + 0.0025);
      oscGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.042);

      osc.connect(oscGain);
      oscGain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.048);

      // Transient: crisp dry mechanical click
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1850, t);
      filter.Q.setValueAtTime(2.4, t);

      const nGain = ctx.createGain();
      nGain.gain.setValueAtTime(0.0001, t);
      nGain.gain.exponentialRampToValueAtTime(0.085, t + 0.0018);
      nGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.018);

      src.connect(filter);
      filter.connect(nGain);
      nGain.connect(ctx.destination);
      src.start(t, 0.01, 0.024);
    }

    // Delicate folio page turn on tab switch
    tab() {
      const ctx = this._ensureContext();
      if (!ctx || !this.noiseBuffer) return;
      const t = ctx.currentTime;

      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1100, t);
      filter.frequency.exponentialRampToValueAtTime(2400, t + 0.045);
      filter.Q.setValueAtTime(1.6, t);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(0.055, t + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.058);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      src.start(t, 0.02, 0.07);

      // Soft index tap
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(480, t);
      osc.frequency.exponentialRampToValueAtTime(290, t + 0.022);
      const oGain = ctx.createGain();
      oGain.gain.setValueAtTime(0.032, t);
      oGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.026);
      osc.connect(oGain);
      oGain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.03);
    }

    // Heavier archival plate switch (two-stage brass latch + folio settle)
    plate() {
      const ctx = this._ensureContext();
      if (!ctx || !this.noiseBuffer) return;
      const t = ctx.currentTime;

      // Stage 1: low walnut settle
      const osc1 = ctx.createOscillator();
      osc1.type = 'triangle';
      osc1.frequency.setValueAtTime(175, t);
      osc1.frequency.exponentialRampToValueAtTime(76, t + 0.048);
      const g1 = ctx.createGain();
      g1.gain.setValueAtTime(0.0001, t);
      g1.gain.exponentialRampToValueAtTime(0.12, t + 0.004);
      g1.gain.exponentialRampToValueAtTime(0.0001, t + 0.058);
      osc1.connect(g1);
      g1.connect(ctx.destination);
      osc1.start(t);
      osc1.stop(t + 0.065);

      // Stage 2: folio slide + brass detent
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(1450, t + 0.015);
      bp.frequency.exponentialRampToValueAtTime(2200, t + 0.08);
      bp.Q.setValueAtTime(2.0, t);
      const ng = ctx.createGain();
      ng.gain.setValueAtTime(0.0001, t + 0.015);
      ng.gain.linearRampToValueAtTime(0.06, t + 0.032);
      ng.gain.exponentialRampToValueAtTime(0.0001, t + 0.095);
      src.connect(bp);
      bp.connect(ng);
      ng.connect(ctx.destination);
      src.start(t + 0.015, 0.03, 0.09);

      const osc2 = ctx.createOscillator();
      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(840, t + 0.055);
      osc2.frequency.exponentialRampToValueAtTime(620, t + 0.085);
      const g2 = ctx.createGain();
      g2.gain.setValueAtTime(0.0001, t + 0.055);
      g2.gain.exponentialRampToValueAtTime(0.045, t + 0.058);
      g2.gain.exponentialRampToValueAtTime(0.0001, t + 0.095);
      osc2.connect(g2);
      g2.connect(ctx.destination);
      osc2.start(t + 0.055);
      osc2.stop(t + 0.1);
    }

    // Vernier / optical lens click for zoom & filter controls
    zoom() {
      const ctx = this._ensureContext();
      if (!ctx || !this.noiseBuffer) return;
      const t = ctx.currentTime;

      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const filter = ctx.createBiquadFilter();
      filter.type = 'highpass';
      filter.frequency.setValueAtTime(2200, t);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(0.05, t + 0.0015);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.012);
      src.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      src.start(t, 0.05, 0.018);

      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(1180, t);
      osc.frequency.exponentialRampToValueAtTime(740, t + 0.014);
      const og = ctx.createGain();
      og.gain.setValueAtTime(0.025, t);
      og.gain.exponentialRampToValueAtTime(0.0001, t + 0.016);
      osc.connect(og);
      og.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.02);
    }

    // Restrained warm wooden two-tone confirmation for active recall
    correct() {
      const ctx = this._ensureContext();
      if (!ctx) return;
      const t = ctx.currentTime;
      [440, 554.37].forEach((freq, idx) => {
        const start = t + idx * 0.075;
        const osc = ctx.createOscillator();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, start);
        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.exponentialRampToValueAtTime(0.075, start + 0.006);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.14);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + 0.15);
      });
    }

    // Low muted wooden thud for incorrect active recall answer
    incorrect() {
      const ctx = this._ensureContext();
      if (!ctx) return;
      const t = ctx.currentTime;
      const osc = ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(185, t);
      osc.frequency.exponentialRampToValueAtTime(125, t + 0.11);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(0.085, t + 0.006);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.13);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.14);
    }
  }

  global.TactileAudio = new TactileAudioEngine();
})(window);
