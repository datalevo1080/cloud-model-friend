/**
 * Video (MP4/WebM/MOV) → GIF, entirely in the browser.
 *
 * The browser's own video decoder does the hard part: we seek a muted
 * <video> element frame by frame, draw each frame to a canvas, quantize
 * with gifenc (already a dependency for PNG→GIF) and finish with the
 * shared Gifsicle -O3 pass. Nothing is uploaded.
 *
 * Honest limits: decoding depends on the codecs the visitor's browser
 * ships (H.264 MP4 works nearly everywhere; HEVC/H.265 MOV often does
 * not outside Safari). Frames are held in memory, so long/high-fps clips
 * are capped — see MAX_CLIP_SECONDS / MAX_FRAMES.
 */
import { runGifsicleCommand } from "./gif-engine";

export const MAX_VIDEO_BYTES = 200 * 1024 * 1024;
export const MAX_CLIP_SECONDS = 30;
export const MAX_FRAMES = 450;
export const FPS_CHOICES = [10, 15, 20, 24] as const;
export const WIDTH_CHOICES = [320, 480, 640, 720] as const;

export type VideoQuality = "high" | "medium" | "low";
export const QUALITY_COLORS: Record<VideoQuality, number> = {
  high: 256,
  medium: 192,
  low: 128,
};

export function isAcceptedVideo(file: { name: string; type: string }): boolean {
  if (/^video\/(mp4|webm|quicktime|x-m4v)$/.test(file.type)) return true;
  return /\.(mp4|webm|mov|m4v)$/i.test(file.name);
}

/** Clamp a trim range into [0, duration], keep end > start, cap length. */
export function clampTrim(
  start: number,
  end: number,
  duration: number,
): { start: number; end: number } {
  const d = Math.max(0, duration || 0);
  let s = Math.min(Math.max(0, start || 0), d);
  let e = Math.min(Math.max(0, end || 0), d);
  if (e <= s) e = Math.min(d, s + 0.1);
  if (e - s > MAX_CLIP_SECONDS) e = s + MAX_CLIP_SECONDS;
  if (e <= s) s = Math.max(0, e - 0.1);
  return { start: round2(s), end: round2(e) };
}

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

/** Frame timestamps for [start, end) at fps, capped at MAX_FRAMES. */
export function frameTimes(start: number, end: number, fps: number): number[] {
  const safeFps = Math.min(30, Math.max(1, fps || 10));
  const span = Math.max(0, end - start);
  const count = Math.min(MAX_FRAMES, Math.max(1, Math.round(span * safeFps)));
  return Array.from({ length: count }, (_, i) => start + i / safeFps);
}

export function frameDelayMs(fps: number): number {
  // GIF delays are whole hundredths of a second; gifenc takes ms.
  return Math.max(20, Math.round(1000 / Math.min(30, Math.max(1, fps || 10))));
}

/** Output size: target width (0 = original, capped 1280), aspect kept, even-ish. */
export function outputSize(
  srcW: number,
  srcH: number,
  targetWidth: number,
): { width: number; height: number } {
  const w0 = Math.max(2, srcW || 2);
  const h0 = Math.max(2, srcH || 2);
  const cap = targetWidth > 0 ? targetWidth : 1280;
  const width = Math.max(2, Math.min(w0, cap));
  const height = Math.max(2, Math.round((h0 * width) / w0));
  return { width, height };
}

export function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00.0";
  const m = Math.floor(seconds / 60);
  const s = seconds - m * 60;
  return `${m}:${s.toFixed(1).padStart(4, "0")}`;
}

export type VideoMeta = { duration: number; width: number; height: number };

const CODEC_ERROR =
  "This browser couldn't decode that video. The file may use a codec it doesn't ship — HEVC/H.265 MOV files from iPhones are the usual culprit outside Safari. Try an H.264 MP4 or WebM, or convert the clip first.";

function loadVideo(url: string): Promise<HTMLVideoElement> {
  return new Promise((resolve, reject) => {
    const video = document.createElement("video");
    video.muted = true;
    video.playsInline = true;
    video.preload = "auto";
    const timer = setTimeout(() => reject(new Error(CODEC_ERROR)), 20000);
    video.onloadedmetadata = () => {
      clearTimeout(timer);
      resolve(video);
    };
    video.onerror = () => {
      clearTimeout(timer);
      reject(new Error(CODEC_ERROR));
    };
    video.src = url;
  });
}

export async function inspectVideo(file: File): Promise<VideoMeta> {
  const url = URL.createObjectURL(file);
  try {
    const video = await loadVideo(url);
    let duration = video.duration;
    // Some WebM files report Infinity until seeked to the end.
    if (!Number.isFinite(duration)) {
      duration = await new Promise<number>((resolve) => {
        const done = () => resolve(Number.isFinite(video.duration) ? video.duration : 0);
        video.onseeked = done;
        setTimeout(done, 3000);
        video.currentTime = Number.MAX_SAFE_INTEGER;
      });
    }
    if (!video.videoWidth || !duration) throw new Error(CODEC_ERROR);
    return { duration, width: video.videoWidth, height: video.videoHeight };
  } finally {
    URL.revokeObjectURL(url);
  }
}

function seekTo(video: HTMLVideoElement, time: number): Promise<void> {
  return new Promise((resolve) => {
    if (Math.abs(video.currentTime - time) < 0.001 && video.readyState >= 2) {
      resolve();
      return;
    }
    const timer = setTimeout(() => {
      video.removeEventListener("seeked", onSeeked);
      resolve(); // draw whatever frame we have rather than hang
    }, 2500);
    const onSeeked = () => {
      clearTimeout(timer);
      video.removeEventListener("seeked", onSeeked);
      resolve();
    };
    video.addEventListener("seeked", onSeeked);
    video.currentTime = time;
  });
}

export type ConvertOptions = {
  start: number;
  end: number;
  fps: number;
  targetWidth: number;
  quality: VideoQuality;
};

export type ConvertResult = {
  blob: Blob;
  width: number;
  height: number;
  frameCount: number;
};

export async function convertVideoToGif(
  file: File,
  opts: ConvertOptions,
  onProgress?: (done: number, total: number) => void,
  isCancelled?: () => boolean,
): Promise<ConvertResult> {
  const url = URL.createObjectURL(file);
  try {
    const video = await loadVideo(url);
    if (!video.videoWidth) throw new Error(CODEC_ERROR);
    const { width, height } = outputSize(video.videoWidth, video.videoHeight, opts.targetWidth);
    const times = frameTimes(opts.start, opts.end, opts.fps);
    const delay = frameDelayMs(opts.fps);
    const maxColors = QUALITY_COLORS[opts.quality];

    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) throw new Error("This browser blocked canvas access.");

    const { GIFEncoder, quantize, applyPalette } = await import("gifenc");
    const gif = GIFEncoder();

    for (let i = 0; i < times.length; i++) {
      if (isCancelled?.()) throw new Error("Conversion cancelled.");
      await seekTo(video, times[i]!);
      ctx.drawImage(video, 0, 0, width, height);
      const rgba = ctx.getImageData(0, 0, width, height).data;
      const palette = quantize(rgba, maxColors, { format: "rgb565" });
      const index = applyPalette(rgba, palette, "rgb565");
      gif.writeFrame(index, width, height, {
        palette,
        delay,
        repeat: 0,
        first: i === 0,
      });
      onProgress?.(i + 1, times.length);
      // Yield so the progress bar paints on long conversions.
      if (i % 10 === 9) await new Promise((r) => setTimeout(r, 0));
    }

    gif.finish();
    const bytes = gif.bytes();
    const raw = new Blob([bytes as unknown as BlobPart], { type: "image/gif" });

    let blob = raw;
    try {
      const optimized = await runGifsicleCommand(
        new File([raw], "input.gif", { type: "image/gif" }),
        (name) => `-O3 ${name} -o /out/out.gif`,
      );
      if (optimized.size > 0 && optimized.size < raw.size) {
        blob = new Blob([optimized], { type: "image/gif" });
      }
    } catch {
      /* the un-optimized GIF is still a valid GIF */
    }
    return { blob, width, height, frameCount: times.length };
  } finally {
    URL.revokeObjectURL(url);
  }
}

export function videoBaseName(name: string): string {
  const dot = name.lastIndexOf(".");
  return (dot > 0 ? name.slice(0, dot) : name).replace(/[\\/:*?"<>|]+/g, "_") || "video";
}
