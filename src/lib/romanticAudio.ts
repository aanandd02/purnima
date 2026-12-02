"use client";

/**
 * Self-contained Web Audio API ambient romantic music-box / warm pad generator.
 * Requires zero external MP3 assets, works offline and on GitHub Pages.
 */

type Listener = (playing: boolean) => void;

// Warm, dreamy progression in C Major / A Minor (frequencies in Hz)
// Cmaj9 -> Am9 -> Fmaj9 -> G6
const PROGRESSION: number[][] = [
  [261.63, 329.63, 392.0, 493.88, 587.33],
  [220.0, 261.63, 329.63, 392.0, 493.88],
  [174.61, 220.0, 261.63, 329.63, 392.0],
  [196.0, 246.94, 293.66, 329.63, 440.0],
];

const ARPEGGIO_PATTERN = [0, 2, 3, 4, 2, 3, 1, 4];

class RomanticAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private filterNode: BiquadFilterNode | null = null;
  private delayNode: DelayNode | null = null;
  private timerId: ReturnType<typeof setInterval> | null = null;
  private step = 0;
  private isPlaying = false;
  private listeners = new Set<Listener>();

  subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    listener(this.isPlaying);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notify() {
    for (const listener of this.listeners) {
      listener(this.isPlaying);
    }
  }

  getPlaying(): boolean {
    return this.isPlaying;
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;

    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;

      try {
        const ctx = new AudioCtx();
        const master = ctx.createGain();
        master.gain.value = 0.0001;

        const filter = ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.value = 1450;
        filter.Q.value = 0.7;

        const delay = ctx.createDelay(1.0);
        delay.delayTime.value = 0.36;

        const feedback = ctx.createGain();
        feedback.gain.value = 0.28;

        const wetGain = ctx.createGain();
        wetGain.gain.value = 0.32;

        // Dry + Warm Echo Routing
        filter.connect(master);
        filter.connect(delay);
        delay.connect(feedback);
        feedback.connect(delay);
        delay.connect(wetGain);
        wetGain.connect(master);
        master.connect(ctx.destination);

        this.ctx = ctx;
        this.masterGain = master;
        this.filterNode = filter;
        this.delayNode = delay;
      } catch {
        return null;
      }
    }

    return this.ctx;
  }

  private playNote(freq: number, duration: number, volume: number) {
    const ctx = this.ctx;
    const target = this.filterNode;
    if (!ctx || !target) return;

    const now = ctx.currentTime;
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const noteGain = ctx.createGain();

    osc1.type = "sine";
    osc1.frequency.setValueAtTime(freq, now);

    osc2.type = "triangle";
    osc2.frequency.setValueAtTime(freq * 2, now);

    const overtoneGain = ctx.createGain();
    overtoneGain.gain.setValueAtTime(0.08, now);

    noteGain.gain.setValueAtTime(0.0001, now);
    noteGain.gain.exponentialRampToValueAtTime(volume, now + 0.055);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc1.connect(noteGain);
    osc2.connect(overtoneGain);
    overtoneGain.connect(noteGain);
    noteGain.connect(target);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + duration + 0.05);
    osc2.stop(now + duration + 0.05);
  }

  private tick() {
    if (!this.isPlaying || !this.ctx) return;

    const chordIndex = Math.floor(this.step / 8) % PROGRESSION.length;
    const chord = PROGRESSION[chordIndex];
    const stepInBar = this.step % 8;

    // Gentle warm bass root on beat 1
    if (stepInBar === 0) {
      this.playNote(chord[0] * 0.5, 3.2, 0.14);
    }

    // Delicate music-box arpeggio note
    const noteFreq = chord[ARPEGGIO_PATTERN[stepInBar]];
    this.playNote(noteFreq, 1.9, 0.11);

    // Occasional high shimmer bell on beat 5
    if (stepInBar === 4) {
      this.playNote(chord[4] * 2, 1.6, 0.035);
    }

    this.step += 1;
  }

  async start(): Promise<void> {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    if (ctx.state === "suspended") {
      try {
        await ctx.resume();
      } catch {
        return;
      }
    }

    if (this.isPlaying) return;
    this.isPlaying = true;
    this.notify();

    const now = ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(
      Math.max(this.masterGain.gain.value, 0.0001),
      now
    );
    this.masterGain.gain.exponentialRampToValueAtTime(0.45, now + 0.8);

    this.tick();
    this.timerId = setInterval(() => this.tick(), 620);
  }

  stop(): void {
    if (!this.isPlaying) return;
    this.isPlaying = false;
    this.notify();

    if (this.timerId) {
      clearInterval(this.timerId);
      this.timerId = null;
    }

    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(
        Math.max(this.masterGain.gain.value, 0.0001),
        now
      );
      this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);
    }
  }

  async toggle(): Promise<void> {
    if (this.isPlaying) {
      this.stop();
    } else {
      await this.start();
    }
  }
}

export const romanticAudio = new RomanticAudioEngine();
