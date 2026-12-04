(function (root) {
  class AirAudioEngine {
    constructor() {
      this.ctx = null;
      this.enabled = true;
      this.volume = 0.25;
      this.speechEnabled = true;
    }

    init() {
      if (!this.ctx && typeof window !== 'undefined') {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) this.ctx = new AC();
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
    }

    setEnabled(val) { this.enabled = Boolean(val); }
    setVolume(val) { this.volume = Math.max(0.02, Math.min(0.8, Number(val) || 0.25)); }

    tone(freq = 440, duration = 0.14, type = 'sine', delay = 0) {
      if (!this.enabled) return;
      try {
        this.init();
        if (!this.ctx) return;
        const now = this.ctx.currentTime + delay;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(this.volume, now + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + duration + 0.02);
      } catch (_) {}
    }

    playCorrect() {
      this.tone(523.25, 0.1, 'sine', 0);
      this.tone(659.25, 0.14, 'sine', 0.09);
    }

    playWrong() {
      this.tone(240, 0.18, 'triangle', 0);
      this.tone(190, 0.22, 'triangle', 0.12);
    }

    playTick() {
      this.tone(880, 0.04, 'sine', 0);
    }

    playComplete() {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => this.tone(f, 0.18, 'sine', i * 0.09));
    }

    playNoteIndex(idx, duration = 0.28) {
      const scale = [261.63, 293.66, 329.63, 349.23, 392.00, 440.00, 493.88, 523.25];
      this.tone(scale[Math.abs(idx) % scale.length], duration, 'sine', 0);
    }

    speak(text, rate = 1.0) {
      if (!this.enabled || !this.speechEnabled) return;
      try {
        if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
          window.speechSynthesis.cancel();
          const u = new SpeechSynthesisUtterance(String(text));
          u.rate = rate;
          u.volume = Math.min(1, this.volume * 3);
          window.speechSynthesis.speak(u);
        } else {
          this.playTick();
        }
      } catch (_) {}
    }
  }

  const audioEngine = new AirAudioEngine();
  if (typeof module !== 'undefined' && module.exports) module.exports = { AirAudioEngine, audioEngine };
  if (typeof window !== 'undefined') { window.AirBrain = window.AirBrain || {}; window.AirBrain.AirAudioEngine = AirAudioEngine; window.AirBrain.audioEngine = audioEngine; }
})(typeof globalThis !== 'undefined' ? globalThis : this);
