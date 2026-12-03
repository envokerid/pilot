// @vitest-environment happy-dom
import { afterEach, describe, expect, it } from "vitest";
import { LOOKAHEAD, SOUND_NAMES, SoundPlayer } from "./synth.ts";

/** A stand-in AudioContext: records when sources start and buffers are made. */
class FakeContext {
  static last: FakeContext | null = null;
  state: AudioContextState = "running";
  currentTime = 3.2;
  sampleRate = 48000;
  destination = {};
  starts: number[] = [];
  buffers = 0;
  constructor() {
    FakeContext.last = this;
  }
  private param() {
    return { value: 0, setValueAtTime() {}, linearRampToValueAtTime() {}, exponentialRampToValueAtTime() {} };
  }
  private node<T extends object>(extra: T) {
    return { ...extra, connect: (next: unknown) => next };
  }
  createGain() {
    return this.node({ gain: this.param() });
  }
  createBiquadFilter() {
    return this.node({ type: "", frequency: this.param(), Q: this.param() });
  }
  createOscillator() {
    return this.node({ type: "", frequency: this.param(), start: (at: number) => this.starts.push(at), stop() {} });
  }
  createBufferSource() {
    return this.node({ buffer: null, start: (at: number) => this.starts.push(at), stop() {} });
  }
  createBuffer(_channels: number, length: number) {
    this.buffers++;
    const data = new Float32Array(length);
    return { getChannelData: () => data };
  }
  resume() {
    return Promise.resolve();
  }
  close() {
    return Promise.resolve();
  }
}

const original = window.AudioContext;
let player: SoundPlayer | null = null;
afterEach(() => {
  player?.destroy();
  window.AudioContext = original;
});

describe("SoundPlayer", () => {
  it("starts every sound a moment past the audio clock, so its attack isn't cut off; the clicks' noise is made with the context", () => {
    window.AudioContext = FakeContext as unknown as typeof AudioContext;
    player = new SoundPlayer();
    window.dispatchEvent(new Event("pointerdown"));
    const context = FakeContext.last!;
    // Made on the gesture that unlocks audio, before any click.
    expect(context.buffers).toBe(1);
    for (const name of SOUND_NAMES) {
      context.starts = [];
      player.play(name);
      expect(Math.min(...context.starts), name).toBeCloseTo(context.currentTime + LOOKAHEAD, 6);
    }
    // Made once.
    expect(context.buffers).toBe(1);
  });

  it("skips a sound while audio is still locked, never playing it late", () => {
    window.AudioContext = FakeContext as unknown as typeof AudioContext;
    player = new SoundPlayer();
    player.play("wheel");
    const context = FakeContext.last!;
    context.state = "suspended";
    context.starts = [];
    player.play("wheel");
    expect(context.starts).toEqual([]);
  });
});
