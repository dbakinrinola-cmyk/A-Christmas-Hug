/**
 * Gentle, original Web Audio API instrumental Christmas soundtrack:
 * warm felt-piano rendition inspired by "Silent Night" & tender carol harmonies,
 * paired with soft orchestral string pads and sparkling celesta/Christmas bells.
 * Zero external audio files required — works smoothly offline & across deployments.
 */

interface NoteEvent {
  time: number; // beats from start of loop
  melody?: number; // MIDI note
  melodyDur?: number;
  bass?: number; // MIDI note
  chord?: number[]; // MIDI notes for warm strings & piano arpeggio
  bell?: boolean;
}

const BPM = 78;
const BEAT_SEC = 60 / BPM;
const LOOP_BEATS = 48; // 16 measures of gentle 3/4 waltz time

// Gentle waltz melody arranged in F major (warm, nostalgic, comforting)
// F4=65, G4=67, A4=69, Bb4=70, C5=72, D5=74, E5=76, F5=77
// Low F3=53, A3=57, Bb3=58, C4=60, D4=62
const SCORE: NoteEvent[] = [
  // Measure 1–2 (F major) — "Silent night, holy night" opening contour
  { time: 0, melody: 72, melodyDur: 1.5, bass: 53, chord: [60, 65, 69], bell: true },
  { time: 1.5, melody: 74, melodyDur: 0.5 },
  { time: 2, melody: 72, melodyDur: 1.0 },
  { time: 3, melody: 69, melodyDur: 3.0, bass: 53, chord: [60, 65, 69] },

  // Measure 3–4 (F major)
  { time: 6, melody: 72, melodyDur: 1.5, bass: 53, chord: [60, 65, 69], bell: true },
  { time: 7.5, melody: 74, melodyDur: 0.5 },
  { time: 8, melody: 72, melodyDur: 1.0 },
  { time: 9, melody: 69, melodyDur: 3.0, bass: 53, chord: [60, 65, 69] },

  // Measure 5–6 (C7)
  { time: 12, melody: 79, melodyDur: 2.0, bass: 48, chord: [55, 60, 64, 70], bell: true },
  { time: 14, melody: 79, melodyDur: 1.0 },
  { time: 15, melody: 76, melodyDur: 3.0, bass: 55, chord: [58, 64, 67] },

  // Measure 7–8 (F)
  { time: 18, melody: 77, melodyDur: 2.0, bass: 53, chord: [60, 65, 69], bell: true },
  { time: 20, melody: 77, melodyDur: 1.0 },
  { time: 21, melody: 72, melodyDur: 3.0, bass: 53, chord: [60, 65, 69] },

  // Measure 9–10 (Bb major)
  { time: 24, melody: 74, melodyDur: 2.0, bass: 46, chord: [58, 62, 65], bell: true },
  { time: 26, melody: 74, melodyDur: 1.0 },
  { time: 27, melody: 77, melodyDur: 1.5, bass: 50, chord: [58, 62, 65] },
  { time: 28.5, melody: 76, melodyDur: 0.5 },
  { time: 29, melody: 74, melodyDur: 1.0 },

  // Measure 11–12 (F)
  { time: 30, melody: 72, melodyDur: 1.5, bass: 53, chord: [60, 65, 69], bell: true },
  { time: 31.5, melody: 74, melodyDur: 0.5 },
  { time: 32, melody: 72, melodyDur: 1.0 },
  { time: 33, melody: 69, melodyDur: 3.0, bass: 53, chord: [60, 65, 69] },

  // Measure 13–14 (C7 -> F cadence)
  { time: 36, melody: 74, melodyDur: 2.0, bass: 46, chord: [58, 62, 65] },
  { time: 38, melody: 74, melodyDur: 1.0 },
  { time: 39, melody: 77, melodyDur: 1.5, bass: 48, chord: [58, 60, 64, 67], bell: true },
  { time: 40.5, melody: 76, melodyDur: 0.5 },
  { time: 41, melody: 74, melodyDur: 1.0 },

  // Measure 15–16 (Warm peaceful resolution to F major)
  { time: 42, melody: 72, melodyDur: 1.5, bass: 53, chord: [60, 65, 69] },
  { time: 43.5, melody: 70, melodyDur: 0.5 },
  { time: 44, melody: 67, melodyDur: 1.0 },
  { time: 45, melody: 65, melodyDur: 3.0, bass: 53, chord: [60, 65, 69, 72], bell: true },
];

function midiToFreq(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

class ChristmasAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private reverbNode: ConvolverNode | null = null;
  private isPlaying = false;
  private schedulerTimer: number | null = null;
  private loopStartTime = 0;
  private nextEventIndex = 0;
  private currentLoop = 0;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.0001;

      const reverb = this.createSoftReverb(this.ctx, 2.8, 2.4);
      this.reverbNode = reverb;

      const dryGain = this.ctx.createGain();
      dryGain.gain.value = 0.65;
      const wetGain = this.ctx.createGain();
      wetGain.gain.value = 0.35;

      this.masterGain.connect(dryGain);
      dryGain.connect(this.ctx.destination);

      this.masterGain.connect(reverb);
      reverb.connect(wetGain);
      wetGain.connect(this.ctx.destination);
    }
    return this.ctx;
  }

  private createSoftReverb(ctx: AudioContext, duration: number, decay: number): ConvolverNode {
    const rate = ctx.sampleRate;
    const length = Math.floor(rate * duration);
    const impulse = ctx.createBuffer(2, length, rate);
    for (let ch = 0; ch < 2; ch++) {
      const data = impulse.getChannelData(ch);
      for (let i = 0; i < length; i++) {
        const t = i / length;
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - t, decay) * 0.6;
      }
    }
    const convolver = ctx.createConvolver();
    convolver.buffer = impulse;
    return convolver;
  }

  private playPianoNote(freq: number, startTime: number, duration: number, velocity: number) {
    if (!this.ctx || !this.masterGain) return;
    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const env = this.ctx.createGain();

    osc1.type = 'triangle';
    osc2.type = 'sine';
    osc1.frequency.setValueAtTime(freq, startTime);
    osc2.frequency.setValueAtTime(freq * 2, startTime);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1600, startTime);
    filter.frequency.exponentialRampToValueAtTime(520, startTime + duration);

    const osc2Gain = this.ctx.createGain();
    osc2Gain.gain.value = 0.14;

    osc1.connect(filter);
    osc2.connect(osc2Gain);
    osc2Gain.connect(filter);
    filter.connect(env);
    env.connect(this.masterGain);

    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(velocity, startTime + 0.035);
    env.gain.exponentialRampToValueAtTime(velocity * 0.45, startTime + 0.28);
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + Math.max(duration, 0.5) + 0.6);

    osc1.start(startTime);
    osc2.start(startTime);
    osc1.stop(startTime + duration + 0.7);
    osc2.stop(startTime + duration + 0.7);
  }

  private playStringPad(freqs: number[], startTime: number, duration: number) {
    if (!this.ctx || !this.masterGain) return;
    const filter = this.ctx.createBiquadFilter();
    const env = this.ctx.createGain();

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(720, startTime);

    filter.connect(env);
    env.connect(this.masterGain);

    const peak = 0.045 / Math.max(freqs.length, 1);
    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(peak, startTime + 0.65);
    env.gain.setValueAtTime(peak, startTime + Math.max(duration - 0.5, 0.7));
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + duration + 0.9);

    freqs.forEach((f, idx) => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      osc.type = idx % 2 === 0 ? 'sawtooth' : 'triangle';
      osc.frequency.setValueAtTime(f * (idx % 2 === 0 ? 1.0018 : 0.9985), startTime);
      osc.connect(filter);
      osc.start(startTime);
      osc.stop(startTime + duration + 1.0);
    });
  }

  private playBellChime(freq: number, startTime: number) {
    if (!this.ctx || !this.masterGain) return;
    const osc = this.ctx.createOscillator();
    const overtone = this.ctx.createOscillator();
    const env = this.ctx.createGain();
    const overGain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq * 2, startTime);
    overtone.type = 'sine';
    overtone.frequency.setValueAtTime(freq * 4.02, startTime);
    overGain.gain.value = 0.16;

    osc.connect(env);
    overtone.connect(overGain);
    overGain.connect(env);
    env.connect(this.masterGain);

    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(0.055, startTime + 0.015);
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + 2.4);

    osc.start(startTime);
    overtone.start(startTime);
    osc.stop(startTime + 2.5);
    overtone.stop(startTime + 2.5);
  }

  public playSparkleChime() {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    const now = ctx.currentTime;
    const notes = [77, 81, 84, 89]; // F5 A5 C6 F6 gentle harp chime
    notes.forEach((n, i) => {
      this.playBellChime(midiToFreq(n - 12), now + i * 0.08);
    });
  }

  private scheduleAhead = () => {
    if (!this.isPlaying || !this.ctx) return;
    const lookAhead = 0.45; // seconds
    const now = this.ctx.currentTime;

    while (true) {
      const event = SCORE[this.nextEventIndex];
      const eventTime = this.loopStartTime + (this.currentLoop * LOOP_BEATS + event.time) * BEAT_SEC;
      if (eventTime > now + lookAhead) break;

      if (event.melody !== undefined) {
        this.playPianoNote(
          midiToFreq(event.melody),
          eventTime,
          (event.melodyDur ?? 1) * BEAT_SEC,
          0.16
        );
      }
      if (event.bass !== undefined) {
        this.playPianoNote(midiToFreq(event.bass), eventTime, 3 * BEAT_SEC, 0.1);
      }
      if (event.chord) {
        // Gentle rolled arpeggio + soft string pad
        event.chord.forEach((note, idx) => {
          this.playPianoNote(midiToFreq(note), eventTime + idx * 0.075, 2.6 * BEAT_SEC, 0.055);
        });
        this.playStringPad(event.chord.map(midiToFreq), eventTime, 3.0 * BEAT_SEC);
      }
      if (event.bell && event.melody !== undefined) {
        this.playBellChime(midiToFreq(event.melody), eventTime);
      }

      this.nextEventIndex += 1;
      if (this.nextEventIndex >= SCORE.length) {
        this.nextEventIndex = 0;
        this.currentLoop += 1;
      }
    }
  };

  public async start(): Promise<boolean> {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return false;
    try {
      if (ctx.state === 'suspended') {
        await ctx.resume();
      }
    } catch {
      return false;
    }

    if (this.isPlaying) return true;
    this.isPlaying = true;
    this.loopStartTime = ctx.currentTime + 0.12;
    this.nextEventIndex = 0;
    this.currentLoop = 0;

    this.masterGain.gain.cancelScheduledValues(ctx.currentTime);
    this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), ctx.currentTime);
    this.masterGain.gain.exponentialRampToValueAtTime(0.75, ctx.currentTime + 1.2);

    this.scheduleAhead();
    this.schedulerTimer = window.setInterval(this.scheduleAhead, 150);
    return true;
  }

  public pause(): void {
    if (!this.isPlaying || !this.ctx || !this.masterGain) return;
    this.isPlaying = false;
    if (this.schedulerTimer !== null) {
      window.clearInterval(this.schedulerTimer);
      this.schedulerTimer = null;
    }
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
    this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.65);
  }

  public getPlaying(): boolean {
    return this.isPlaying;
  }
}

export const christmasAudio = new ChristmasAudioEngine();
