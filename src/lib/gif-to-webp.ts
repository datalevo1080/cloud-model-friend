/**
 * Client-side GIF → animated WebP conversion. No upload, no new dependency:
 * frames are decoded with gifuct-js (already shipped for the cropper),
 * composited on a canvas, encoded as WebP stills by the browser's own
 * encoder, then muxed into a true animated WebP (RIFF/VP8X/ANIM/ANMF)
 * by the small pure-JS muxer below.
 */

export const MAX_WEBP_FRAMES = 600;

export type WebpFrameInput = {
  /** Raw ALPH/VP8/VP8L chunk bytes (headers included) for one frame. */
  chunkData: Uint8Array;
  durationMs: number;
  hasAlpha: boolean;
};

function writeU24LE(out: number[], value: number): void {
  out.push(value & 0xff, (value >> 8) & 0xff, (value >> 16) & 0xff);
}

function chunkHeader(fourcc: string, size: number): Uint8Array {
  const bytes = new Uint8Array(8);
  for (let i = 0; i < 4; i++) bytes[i] = fourcc.charCodeAt(i);
  new DataView(bytes.buffer).setUint32(4, size, true);
  return bytes;
}

function concatBytes(parts: Uint8Array[]): Uint8Array {
  const total = parts.reduce((sum, p) => sum + p.length, 0);
  const out = new Uint8Array(total);
  let offset = 0;
  for (const part of parts) {
    out.set(part, offset);
    offset += part.length;
  }
  return out;
}

function paddedChunk(fourcc: string, payload: Uint8Array): Uint8Array {
  const parts = [chunkHeader(fourcc, payload.length), payload];
  if (payload.length % 2 === 1) parts.push(new Uint8Array([0]));
  return concatBytes(parts);
}

/**
 * Extracts the frame bitstream chunks (optional ALPH + VP8/VP8L) from a
 * still WebP file produced by canvas.toBlob('image/webp'). VP8X/ICCP/EXIF
 * wrapper chunks are dropped; the returned bytes can be embedded verbatim
 * inside an ANMF chunk. Throws on anything that is not a WebP still.
 */
export function extractWebpFrameChunks(webp: Uint8Array): {
  chunkData: Uint8Array;
  hasAlpha: boolean;
} {
  const fourccAt = (offset: number) =>
    String.fromCharCode(webp[offset]!, webp[offset + 1]!, webp[offset + 2]!, webp[offset + 3]!);
  if (webp.length < 20 || fourccAt(0) !== "RIFF" || fourccAt(8) !== "WEBP") {
    throw new Error("This browser produced something that is not a WebP image.");
  }
  const view = new DataView(webp.buffer, webp.byteOffset, webp.byteLength);
  const kept: Uint8Array[] = [];
  let hasAlpha = false;
  let offset = 12;
  while (offset + 8 <= webp.length) {
    const fourcc = fourccAt(offset);
    const size = view.getUint32(offset + 4, true);
    const end = offset + 8 + size + (size % 2);
    if (end > webp.length) break;
    if (fourcc === "ALPH") {
      hasAlpha = true;
      kept.push(webp.slice(offset, end));
    } else if (fourcc === "VP8 " || fourcc === "VP8L") {
      // VP8L carries its own alpha channel inside the bitstream.
      if (fourcc === "VP8L" && size > 4 && (webp[offset + 8 + 4]! & 0x10) !== 0) {
        hasAlpha = true;
      }
      kept.push(webp.slice(offset, end));
    } else if (fourcc === "VP8X" && size >= 1 && (webp[offset + 8]! & 0x10) !== 0) {
      hasAlpha = true;
    }
    offset = end;
  }
  if (!kept.length) {
    throw new Error("This browser could not encode WebP frames.");
  }
  return { chunkData: concatBytes(kept), hasAlpha };
}

/**
 * Muxes full-canvas WebP stills into one animated WebP file.
 * Every frame is stored full-size with "dispose to background" and
 * "do not blend", so each frame replaces the previous one exactly —
 * the same picture the GIF showed, including transparency.
 * loopCount 0 = loop forever.
 */
export function buildAnimatedWebP(
  frames: WebpFrameInput[],
  width: number,
  height: number,
  loopCount: number,
): Uint8Array {
  if (!frames.length) throw new Error("No frames to mux.");
  if (width < 1 || height < 1 || width > 0xffffff || height > 0xffffff) {
    throw new Error("Those dimensions cannot be stored in a WebP file.");
  }
  const anyAlpha = frames.some((f) => f.hasAlpha);

  // VP8X: feature flags (animation 0x02, alpha 0x10), reserved, canvas size.
  const vp8xPayload: number[] = [0x02 | (anyAlpha ? 0x10 : 0), 0, 0, 0];
  writeU24LE(vp8xPayload, width - 1);
  writeU24LE(vp8xPayload, height - 1);

  // ANIM: background colour (BGRA, transparent) + loop count (uint16 LE).
  const animPayload = new Uint8Array(6);
  new DataView(animPayload.buffer).setUint16(4, Math.min(0xffff, Math.max(0, loopCount)), true);

  const parts: Uint8Array[] = [
    paddedChunk("VP8X", new Uint8Array(vp8xPayload)),
    paddedChunk("ANIM", animPayload),
  ];

  for (const frame of frames) {
    const header: number[] = [];
    writeU24LE(header, 0); // frame X / 2
    writeU24LE(header, 0); // frame Y / 2
    writeU24LE(header, width - 1);
    writeU24LE(header, height - 1);
    writeU24LE(header, Math.min(0xffffff, Math.max(1, Math.round(frame.durationMs))));
    // Flags: disposal = background (bit 1), blending = do not blend (bit 0).
    header.push(0x03);
    parts.push(paddedChunk("ANMF", concatBytes([new Uint8Array(header), frame.chunkData])));
  }

  const body = concatBytes(parts);
  const riffSize = 4 + body.length; // "WEBP" + chunks
  const header = new Uint8Array(12);
  header.set([0x52, 0x49, 0x46, 0x46]); // RIFF
  new DataView(header.buffer).setUint32(4, riffSize, true);
  header.set([0x57, 0x45, 0x42, 0x50], 8); // WEBP
  return concatBytes([header, body]);
}

/**
 * Reads the NETSCAPE2.0 loop count from a GIF. Returns null when the GIF
 * has no looping extension (plays once), 0 for loop-forever.
 */
export function parseGifLoopCount(buffer: ArrayBuffer): number | null {
  const bytes = new Uint8Array(buffer);
  const marker = "NETSCAPE2.0";
  outer: for (let i = 0; i + marker.length + 5 <= bytes.length; i++) {
    for (let j = 0; j < marker.length; j++) {
      if (bytes[i + j] !== marker.charCodeAt(j)) continue outer;
    }
    // Sub-block: 0x03 0x01 <loop uint16 LE> 0x00
    const p = i + marker.length;
    if (bytes[p] === 3 && bytes[p + 1] === 1) {
      return bytes[p + 2]! | (bytes[p + 3]! << 8);
    }
  }
  return null;
}

export type GifWebpInfo = {
  width: number;
  height: number;
  frameCount: number;
  durationMs: number;
  loopCount: number | null;
};

export type ConvertOptions = {
  /** 0.1–1, passed to the browser WebP encoder */
  quality: number;
  /** output width in px; height scales proportionally. null = original */
  targetWidth: number | null;
  /** 0 = forever, 1 = once, null = keep the GIF's own loop setting */
  loopCount: number | null;
  onProgress?: (done: number, total: number) => void;
  signal?: AbortSignal;
};

export type ConvertResult = {
  blob: Blob;
  width: number;
  height: number;
  frameCount: number;
  durationMs: number;
  animated: boolean;
};

async function decodeGif(file: File) {
  const { parseGIF, decompressFrames } = await import("gifuct-js");
  const buffer = await file.arrayBuffer();
  const gif = parseGIF(buffer);
  const frames = decompressFrames(gif, true);
  return { buffer, width: gif.lsd.width, height: gif.lsd.height, frames };
}

/** Reads dimensions, frame count, duration and loop setting without converting. */
export async function inspectGif(file: File): Promise<GifWebpInfo> {
  const { buffer, width, height, frames } = await decodeGif(file);
  if (!frames.length) throw new Error("That GIF has no frames we can read.");
  return {
    width,
    height,
    frameCount: frames.length,
    durationMs: frames.reduce((sum, f) => sum + Math.max(20, f.delay || 100), 0),
    loopCount: parseGifLoopCount(buffer),
  };
}

/**
 * Converts a GIF to (animated) WebP entirely in the browser.
 * GIF frames are composited honouring disposal methods 1/2/3, each
 * composited frame is encoded by canvas.toBlob('image/webp'), and the
 * stills are muxed with buildAnimatedWebP. A single-frame GIF produces
 * a plain static WebP.
 */
export async function convertGifToWebp(
  file: File,
  options: ConvertOptions,
): Promise<ConvertResult> {
  const { buffer, width, height, frames } = await decodeGif(file);
  if (!frames.length) throw new Error("That GIF has no frames we can read.");
  if (frames.length > MAX_WEBP_FRAMES) {
    throw new Error(
      `That GIF has ${frames.length} frames — over the ${MAX_WEBP_FRAMES}-frame limit for in-browser WebP conversion. Trim it first with the GIF Trimmer.`,
    );
  }

  const outWidth = options.targetWidth
    ? Math.max(1, Math.min(width, Math.round(options.targetWidth)))
    : width;
  const outHeight = Math.max(1, Math.round((height * outWidth) / width));

  const full = document.createElement("canvas");
  full.width = width;
  full.height = height;
  const fctx = full.getContext("2d", { willReadFrequently: true });
  const patch = document.createElement("canvas");
  const pctx = patch.getContext("2d");
  const out = document.createElement("canvas");
  out.width = outWidth;
  out.height = outHeight;
  const octx = out.getContext("2d");
  if (!fctx || !pctx || !octx) throw new Error("This browser blocked canvas access.");

  const quality = Math.min(1, Math.max(0.1, options.quality));
  const stills: WebpFrameInput[] = [];
  let restoreSnapshot: ImageData | null = null;
  let durationMs = 0;

  for (let i = 0; i < frames.length; i++) {
    if (options.signal?.aborted) throw new Error("Conversion cancelled.");
    const frame = frames[i]!;

    // Disposal 3 = restore to the picture before this frame was drawn.
    if (frame.disposalType === 3) {
      restoreSnapshot = fctx.getImageData(0, 0, width, height);
    }
    const bytes = new Uint8ClampedArray(frame.patch.length);
    bytes.set(frame.patch);
    patch.width = frame.dims.width;
    patch.height = frame.dims.height;
    pctx.putImageData(new ImageData(bytes, frame.dims.width, frame.dims.height), 0, 0);
    fctx.drawImage(patch, frame.dims.left, frame.dims.top);

    octx.clearRect(0, 0, outWidth, outHeight);
    octx.imageSmoothingEnabled = outWidth !== width;
    octx.drawImage(full, 0, 0, outWidth, outHeight);

    const blob = await new Promise<Blob | null>((resolve) =>
      out.toBlob(resolve, "image/webp", quality),
    );
    if (!blob || blob.type !== "image/webp") {
      throw new Error(
        "This browser cannot encode WebP (Safari before 14 and some in-app browsers can't). Try Chrome, Edge or Firefox.",
      );
    }
    const { chunkData, hasAlpha } = extractWebpFrameChunks(
      new Uint8Array(await blob.arrayBuffer()),
    );
    const frameMs = Math.max(20, frame.delay || 100);
    durationMs += frameMs;
    stills.push({ chunkData, durationMs: frameMs, hasAlpha });
    options.onProgress?.(i + 1, frames.length);

    // Apply this frame's disposal before compositing the next one.
    if (frame.disposalType === 2) {
      fctx.clearRect(frame.dims.left, frame.dims.top, frame.dims.width, frame.dims.height);
    } else if (frame.disposalType === 3 && restoreSnapshot) {
      fctx.putImageData(restoreSnapshot, 0, 0);
      restoreSnapshot = null;
    }
  }

  if (stills.length === 1) {
    // Static GIF → static WebP, no animation wrapper needed.
    const only = stills[0]!;
    const riffSize = 4 + only.chunkData.length;
    const header = new Uint8Array(12);
    header.set([0x52, 0x49, 0x46, 0x46]);
    new DataView(header.buffer).setUint32(4, riffSize, true);
    header.set([0x57, 0x45, 0x42, 0x50], 8);
    const bytes = concatBytes([header, only.chunkData]);
    return {
      blob: new Blob([bytes.buffer as ArrayBuffer], { type: "image/webp" }),
      width: outWidth,
      height: outHeight,
      frameCount: 1,
      durationMs,
      animated: false,
    };
  }

  const loopCount = options.loopCount ?? parseGifLoopCount(buffer) ?? 1;
  const bytes = buildAnimatedWebP(stills, outWidth, outHeight, loopCount);
  return {
    blob: new Blob([bytes.buffer as ArrayBuffer], { type: "image/webp" }),
    width: outWidth,
    height: outHeight,
    frameCount: stills.length,
    durationMs,
    animated: true,
  };
}
