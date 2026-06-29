class LuxuryAudioEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.isPlaying = false;
    this.oscillators = [];
  }

  init() {
    if (this.ctx) return;
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    this.ctx = new AudioContext();

    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.setValueAtTime(0.001, this.ctx.currentTime);
    
    // Low pass filter for soft luxury warmth
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(320, this.ctx.currentTime);

    // Reverb / Delay effect buffer mock simulation with stereo panning
    const panner = this.ctx.createStereoPanner ? this.ctx.createStereoPanner() : null;

    if (panner) {
      this.masterGain.connect(filter);
      filter.connect(panner);
      panner.connect(this.ctx.destination);
    } else {
      this.masterGain.connect(filter);
      filter.connect(this.ctx.destination);
    }
  }

  toggle() {
    if (!this.ctx) {
      this.init();
    }

    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }

    if (this.isPlaying) {
      this.stop();
    } else {
      this.start();
    }
    return this.isPlaying;
  }

  start() {
    if (this.isPlaying || !this.ctx) return;
    this.isPlaying = true;
    const now = this.ctx.currentTime;

    // Soft warm chords (A Minor 9th harmonic pad: A2, E3, G3, B3, C4)
    const freqs = [110.00, 164.81, 196.00, 246.94, 261.63];

    this.oscillators = freqs.map((freq, i) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      // Sine wave with subtle detuning for natural warmth
      osc.type = i % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      osc.detune.setValueAtTime((Math.random() - 0.5) * 8, now);

      // LFO for breathing amplitude modulation
      const lfo = this.ctx.createOscillator();
      const lfoGain = this.ctx.createGain();
      lfo.frequency.setValueAtTime(0.1 + i * 0.05, now);
      lfoGain.gain.setValueAtTime(0.15, now);

      lfo.connect(lfoGain);
      lfoGain.connect(gain.gain);

      gain.gain.setValueAtTime(0.05 / freqs.length, now);

      osc.connect(gain);
      gain.connect(this.masterGain);

      osc.start(now);
      lfo.start(now);

      return { osc, lfo, gain };
    });

    // Fade in master gain smoothly
    this.masterGain.gain.linearRampToValueAtTime(0.3, now + 3);
  }

  stop() {
    if (!this.isPlaying || !this.ctx) return;
    const now = this.ctx.currentTime;
    
    this.masterGain.gain.linearRampToValueAtTime(0.001, now + 1.5);
    setTimeout(() => {
      this.oscillators.forEach(({ osc, lfo }) => {
        try {
          osc.stop();
          lfo.stop();
        } catch (e) {}
      });
      this.oscillators = [];
      this.isPlaying = false;
    }, 1600);
  }
}

export const luxuryAudio = new LuxuryAudioEngine();
