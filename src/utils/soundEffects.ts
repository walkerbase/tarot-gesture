// Pure Web Audio API synthesizer for mystical Tarot sound effects (zero external assets)

class MysticAudioEngine {
  private ctx: AudioContext | null = null;
  private muted = false;

  private getContext(): AudioContext | null {
    if (this.muted || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public setMuted(mute: boolean) {
    this.muted = mute;
  }

  public isMuted(): boolean {
    return this.muted;
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'sine',
    gainPeak = 0.08,
    delay = 0
  ) {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.05);
  }

  /** Ethereal crystal chime when drawing a card */
  public playDraw() {
    this.playTone(523.25, 0.55, 'sine', 0.07, 0); // C5
    this.playTone(783.99, 0.65, 'triangle', 0.05, 0.06); // G5
    this.playTone(1046.5, 0.8, 'sine', 0.04, 0.12); // C6
  }

  /** Shimmering arpeggio when flipping or revealing cards */
  public playFlip() {
    const notes = [440, 554.37, 659.25, 880]; // A major shimmer
    notes.forEach((f, i) => {
      this.playTone(f, 0.5, 'sine', 0.055, i * 0.055);
    });
  }

  /** Deep cosmic swirl when shuffling */
  public playShuffle() {
    const notes = [293.66, 369.99, 440, 587.33, 440];
    notes.forEach((f, i) => {
      this.playTone(f, 0.45, 'triangle', 0.045, i * 0.07);
    });
  }

  /** Grand mystic chord when opening full reading */
  public playRevealAll() {
    const chord = [261.63, 329.63, 392.0, 493.88, 659.25, 783.99];
    chord.forEach((f, i) => {
      this.playTone(f, 1.1, 'sine', 0.045, i * 0.06);
    });
  }
}

export const mysticAudio = new MysticAudioEngine();
