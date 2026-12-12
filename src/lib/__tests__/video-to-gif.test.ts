import { describe, expect, it } from "vitest";
import {
  MAX_CLIP_SECONDS,
  MAX_FRAMES,
  clampTrim,
  formatTime,
  frameDelayMs,
  frameTimes,
  isAcceptedVideo,
  outputSize,
  videoBaseName,
} from "../video-to-gif";

describe("isAcceptedVideo", () => {
  it("accepts mp4/webm/mov by type or extension", () => {
    expect(isAcceptedVideo({ name: "a.mp4", type: "video/mp4" })).toBe(true);
    expect(isAcceptedVideo({ name: "a.webm", type: "" })).toBe(true);
    expect(isAcceptedVideo({ name: "a.MOV", type: "video/quicktime" })).toBe(true);
    expect(isAcceptedVideo({ name: "a.gif", type: "image/gif" })).toBe(false);
    expect(isAcceptedVideo({ name: "a.avi", type: "video/x-msvideo" })).toBe(false);
  });
});

describe("clampTrim", () => {
  it("clamps into duration and keeps end after start", () => {
    expect(clampTrim(-5, 999, 12)).toEqual({ start: 0, end: 12 });
    expect(clampTrim(5, 5, 12).end).toBeGreaterThan(5);
    expect(clampTrim(0, 60, 120).end - 0).toBe(MAX_CLIP_SECONDS);
  });
});

describe("frameTimes / frameDelayMs", () => {
  it("samples [start,end) at fps", () => {
    const t = frameTimes(2, 4, 10);
    expect(t).toHaveLength(20);
    expect(t[0]).toBe(2);
    expect(t.at(-1)).toBeCloseTo(3.9);
  });
  it("caps frame count", () => {
    expect(frameTimes(0, 30, 24)).toHaveLength(MAX_FRAMES);
  });
  it("delay matches fps with GIF floor", () => {
    expect(frameDelayMs(10)).toBe(100);
    expect(frameDelayMs(20)).toBe(50);
    expect(frameDelayMs(24)).toBe(42);
  });
});

describe("outputSize", () => {
  it("scales down, never up, keeps aspect", () => {
    expect(outputSize(1920, 1080, 640)).toEqual({ width: 640, height: 360 });
    expect(outputSize(320, 240, 720)).toEqual({ width: 320, height: 240 });
    expect(outputSize(3840, 2160, 0).width).toBe(1280);
    expect(outputSize(720, 1280, 480)).toEqual({ width: 480, height: 853 });
  });
});

describe("misc", () => {
  it("formats time and base name", () => {
    expect(formatTime(65.25)).toBe("1:05.3");
    expect(formatTime(0)).toBe("0:00.0");
    expect(videoBaseName("my clip.mp4")).toBe("my clip");
    expect(videoBaseName("a/b.mov")).toBe("a_b");
  });
});
