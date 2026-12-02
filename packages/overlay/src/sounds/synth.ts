// Pilot's sounds (mountPilot({ sounds: true })), drawn with Web Audio at play time: no audio files to ship or
// load, nothing taken from the host app. One family of soft bell tones: Sent rises, Done resolves upward, Reply
// calls downward ("bing-bong", the cabin's call), Stuck is lower and duller. Each is under a second.
// The project owner's: approved as they are. The notes, timbres and levels are all here; ask before changing them.
// And the wheel's (ScrubHandle), while it's dragged: a short click per line that turns past its middle, like the
// iOS timer picker. The owner's, approved.

export type SoundName = "sent" | "done" | "reply" | "stuck" | "tick";

export const SOUND_NAMES: readonly SoundName[] = ["sent", "done", "reply", "stuck", "tick"];

/** The level of every sound: quiet, as they play while the designer works. */
const VOLUME = 0.22;

interface Tone {
  /** Hz. */
  freq: number;
  /** Seconds after the sound starts. */
  at: number;
  /** Seconds to fade out (exponentially, to silence). */
  decay: number;
  gain: number;
  type?: OscillatorType;
  /** Overtones, as [multiple of freq, gain relative to the tone]: what makes it a bell rather than a beep. */
  partials?: Array<[number, number]>;
  /** Glide to this frequency over `glide` seconds (Sent's sweep). */
  to?: number;
  glide?: number;
  /** Seconds to rise to `gain`: 6ms by default, no click; less for a click that's meant. */
  attack?: number;
  /** A burst of noise around `freq` instead of a tone, this narrow (the band-pass's Q): a click's body. */
  noise?: number;
  /** Each play a little off `freq`, up to this share either way: a run of clicks doesn't sound machine-made. */
  jitter?: number;
}

const BELL: Array<[number, number]> = [
  [2, 0.18],
  [3, 0.06],
];

const SOUNDS: Record<SoundName, Tone[]> = {
  // A quick sweep up: off it goes.
  sent: [{ freq: 520, to: 1040, glide: 0.11, at: 0, decay: 0.16, gain: 0.5, partials: [[2, 0.08]] }],
  // G5 then C6, close together: settled.
  done: [
    { freq: 783.99, at: 0, decay: 0.5, gain: 0.7, partials: BELL },
    { freq: 1046.5, at: 0.085, decay: 0.8, gain: 0.8, partials: BELL },
  ],
  // C6 then G5, slower: the agent wants you.
  reply: [
    { freq: 1046.5, at: 0, decay: 0.6, gain: 0.7, partials: BELL },
    { freq: 783.99, at: 0.17, decay: 1.0, gain: 0.75, partials: BELL },
  ],
  // G4 then E4, triangle under a low-pass: something needs a look, not an alarm.
  stuck: [
    { freq: 392, at: 0, decay: 0.45, gain: 0.8, type: "triangle", partials: [[2, 0.12]] },
    { freq: 329.63, at: 0.2, decay: 0.7, gain: 0.8, type: "triangle", partials: [[2, 0.12]] },
  ],
  // A line of the wheel turning past its middle: a dry click, noise for its body and a high blip for its pitch.
  tick: [
    { freq: 3400, at: 0, decay: 0.022, gain: 0.55, attack: 0.001, noise: 1.6, jitter: 0.05 },
    { freq: 2100, at: 0, decay: 0.014, gain: 0.18, attack: 0.001, jitter: 0.05 },
  ],
};

/** Plays Pilot's sounds on one AudioContext, made on the first user gesture (browsers block audio before one). */
export class SoundPlayer {
  private context: AudioContext | null = null;
  private output: AudioNode | null = null;

  /**
   * Browsers start audio suspended until the page gets a click or a key (their autoplay rule): every gesture
   * on the page resumes it, so a sound due later (a job done while the designer looks elsewhere) can play.
   */
  private readonly unlock = () => {
    const context = this.ensure();
    if (context?.state === "suspended") void context.resume().catch(() => {});
  };

  constructor() {
    window.addEventListener("pointerdown", this.unlock, true);
    window.addEventListener("keydown", this.unlock, true);
  }

  play(name: SoundName): void {
    const context = this.ensure();
    if (!context || !this.output) return;
    // Not unlocked yet (no gesture since the page loaded): this one is skipped, never queued to play late.
    if (context.state !== "running") return;
    // The wheel's clicks at once, with the pointer; the others a moment ahead, so their notes keep time.
    const start = context.currentTime + (name === "tick" ? 0 : 0.01);
    for (const tone of SOUNDS[name]) this.tone(context, this.output, start, tone);
  }

  destroy(): void {
    window.removeEventListener("pointerdown", this.unlock, true);
    window.removeEventListener("keydown", this.unlock, true);
    void this.context?.close().catch(() => {});
    this.context = null;
  }

  private noiseBuffer: AudioBuffer | null = null;

  /** A tenth of a second of white noise, made once: the clicks' body. */
  private noise(context: AudioContext): AudioBuffer {
    if (this.noiseBuffer) return this.noiseBuffer;
    const buffer = context.createBuffer(1, Math.ceil(context.sampleRate * 0.1), context.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    this.noiseBuffer = buffer;
    return buffer;
  }

  private ensure(): AudioContext | null {
    if (this.context) return this.context;
    const Context = window.AudioContext ?? (window as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Context) return null;
    try {
      this.context = new Context();
    } catch {
      return null;
    }
    const master = this.context.createGain();
    master.gain.value = VOLUME;
    // A gentle low-pass over everything: the overtones stay soft on laptop speakers.
    const soften = this.context.createBiquadFilter();
    soften.type = "lowpass";
    soften.frequency.value = 5200;
    master.connect(soften).connect(this.context.destination);
    this.output = master;
    return this.context;
  }

  private tone(context: AudioContext, output: AudioNode, start: number, tone: Tone): void {
    const at = start + tone.at;
    const end = at + tone.decay;
    const freq = tone.freq * (1 + (tone.jitter ? (Math.random() * 2 - 1) * tone.jitter : 0));
    const envelope = context.createGain();
    // A 6ms attack, no click (unless asked); then an exponential fall to silence.
    const attack = tone.attack ?? 0.006;
    envelope.gain.setValueAtTime(0, at);
    envelope.gain.linearRampToValueAtTime(tone.gain, at + attack);
    envelope.gain.exponentialRampToValueAtTime(0.0001, Math.max(end, at + attack + 0.001));
    if (tone.noise) {
      const source = context.createBufferSource();
      source.buffer = this.noise(context);
      const band = context.createBiquadFilter();
      band.type = "bandpass";
      band.frequency.value = freq;
      band.Q.value = tone.noise;
      source.connect(band).connect(envelope).connect(output);
      source.start(at);
      source.stop(end + 0.02);
      return;
    }
    if (tone.type === "triangle") {
      const filter = context.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 1400;
      envelope.connect(filter).connect(output);
    } else {
      envelope.connect(output);
    }
    for (const [multiple, gain] of [[1, 1] as [number, number], ...(tone.partials ?? [])]) {
      const osc = context.createOscillator();
      osc.type = multiple === 1 ? (tone.type ?? "sine") : "sine";
      osc.frequency.setValueAtTime(freq * multiple, at);
      if (tone.to && tone.glide) osc.frequency.exponentialRampToValueAtTime((tone.to * freq * multiple) / tone.freq, at + tone.glide);
      const level = context.createGain();
      // Overtones fade faster than the fundamental, as a struck bell's do.
      level.gain.setValueAtTime(gain, at);
      if (multiple !== 1) level.gain.exponentialRampToValueAtTime(0.0001, at + tone.decay / (multiple * 0.8));
      osc.connect(level).connect(envelope);
      osc.start(at);
      osc.stop(end + 0.02);
    }
  }
}
