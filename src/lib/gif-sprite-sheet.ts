/** Client-side GIF -> sprite sheet. gifuct-js decode/composite, canvas PNG. No upload. */
export const MAX_SPRITE_FRAMES = 600;
export const MAX_SHEET_DIMENSION = 16384;

export type SpriteLayout = {
  columns: number;
  rows: number;
  frameWidth: number;
  frameHeight: number;
  spacing: number;
  sheetWidth: number;
  sheetHeight: number;
  frames: {
    index: number;
    x: number;
    y: number;
    width: number;
    height: number;
    durationMs: number;
  }[];
};

export function computeSpriteLayout(
  frameCount: number,
  frameWidth: number,
  frameHeight: number,
  columns: number | null,
  spacing: number,
  durationsMs: number[] = [],
): SpriteLayout {
  if (!Number.isInteger(frameCount) || frameCount < 1)
    throw new Error("That GIF has no frames we can read.");
  if (frameWidth < 1 || frameHeight < 1) throw new Error("That GIF has invalid dimensions.");
  const cols = Math.max(
    1,
    Math.min(frameCount, Math.round(columns ?? Math.ceil(Math.sqrt(frameCount)))),
  );
  const rows = Math.ceil(frameCount / cols);
  const gap = Math.max(0, Math.round(spacing));
  const sheetWidth = cols * frameWidth + (cols - 1) * gap;
  const sheetHeight = rows * frameHeight + (rows - 1) * gap;
  if (sheetWidth > MAX_SHEET_DIMENSION || sheetHeight > MAX_SHEET_DIMENSION)
    throw new Error(
      `That layout would make a ${sheetWidth}×${sheetHeight} sheet, over the ${MAX_SHEET_DIMENSION}px browser canvas limit. Use more columns, less spacing, or trim/resize the GIF first.`,
    );
  return {
    columns: cols,
    rows,
    frameWidth,
    frameHeight,
    spacing: gap,
    sheetWidth,
    sheetHeight,
    frames: Array.from({ length: frameCount }, (_, i) => ({
      index: i,
      x: (i % cols) * (frameWidth + gap),
      y: Math.floor(i / cols) * (frameHeight + gap),
      width: frameWidth,
      height: frameHeight,
      durationMs: Math.max(20, Math.round(durationsMs[i] ?? 100)),
    })),
  };
}

export function spriteJson(fileName: string, layout: SpriteLayout): string {
  return JSON.stringify(
    {
      image: fileName,
      sheet: {
        width: layout.sheetWidth,
        height: layout.sheetHeight,
        columns: layout.columns,
        rows: layout.rows,
        spacing: layout.spacing,
      },
      frame: { width: layout.frameWidth, height: layout.frameHeight, count: layout.frames.length },
      frames: layout.frames,
    },
    null,
    2,
  );
}

export function spriteCss(className: string, fileName: string, layout: SpriteLayout): string {
  const safe = className.replace(/[^a-zA-Z0-9_-]/g, "-") || "gif-sprite";
  const lines = [
    `.${safe} {`,
    `  width: ${layout.frameWidth}px;`,
    `  height: ${layout.frameHeight}px;`,
    `  background-image: url("${fileName}");`,
    `  background-repeat: no-repeat;`,
    `}`,
  ];
  for (const f of layout.frames)
    lines.push(
      `.${safe}-${f.index + 1} { background-position: ${f.x === 0 ? "0" : `-${f.x}px`} ${f.y === 0 ? "0" : `-${f.y}px`}; } /* ${f.durationMs}ms */`,
    );
  return lines.join("\n") + "\n";
}

export type SpriteInfo = { width: number; height: number; frameCount: number; durationMs: number };
export type SpriteOptions = {
  columns: number | null;
  spacing: number;
  background: string | null;
  onProgress?: (done: number, total: number) => void;
  signal?: AbortSignal;
};
export type SpriteResult = { blob: Blob; layout: SpriteLayout; durationMs: number };

async function decodeGif(file: File) {
  const { parseGIF, decompressFrames } = await import("gifuct-js");
  const gif = parseGIF(await file.arrayBuffer());
  return { width: gif.lsd.width, height: gif.lsd.height, frames: decompressFrames(gif, true) };
}
export async function inspectSpriteGif(file: File): Promise<SpriteInfo> {
  const { width, height, frames } = await decodeGif(file);
  if (!frames.length) throw new Error("That GIF has no frames we can read.");
  return {
    width,
    height,
    frameCount: frames.length,
    durationMs: frames.reduce((s, f) => s + Math.max(20, f.delay || 100), 0),
  };
}
export async function convertGifToSpriteSheet(
  file: File,
  options: SpriteOptions,
): Promise<SpriteResult> {
  const { width, height, frames } = await decodeGif(file);
  if (!frames.length) throw new Error("That GIF has no frames we can read.");
  if (frames.length > MAX_SPRITE_FRAMES)
    throw new Error(
      `That GIF has ${frames.length} frames — over the ${MAX_SPRITE_FRAMES}-frame limit for an in-browser sprite sheet. Trim it first with the GIF Trimmer.`,
    );
  const durations = frames.map((f) => Math.max(20, f.delay || 100));
  const layout = computeSpriteLayout(
    frames.length,
    width,
    height,
    options.columns,
    options.spacing,
    durations,
  );
  const full = document.createElement("canvas");
  full.width = width;
  full.height = height;
  const fctx = full.getContext("2d", { willReadFrequently: true });
  const patch = document.createElement("canvas");
  const pctx = patch.getContext("2d");
  const sheet = document.createElement("canvas");
  sheet.width = layout.sheetWidth;
  sheet.height = layout.sheetHeight;
  const sctx = sheet.getContext("2d");
  if (!fctx || !pctx || !sctx) throw new Error("This browser blocked canvas access.");
  if (options.background) {
    sctx.fillStyle = options.background;
    sctx.fillRect(0, 0, layout.sheetWidth, layout.sheetHeight);
  }
  let restore: ImageData | null = null;
  for (let i = 0; i < frames.length; i++) {
    if (options.signal?.aborted) throw new Error("Conversion cancelled.");
    const frame = frames[i]!;
    if (frame.disposalType === 3) restore = fctx.getImageData(0, 0, width, height);
    const bytes = new Uint8ClampedArray(frame.patch.length);
    bytes.set(frame.patch);
    patch.width = frame.dims.width;
    patch.height = frame.dims.height;
    pctx.putImageData(new ImageData(bytes, frame.dims.width, frame.dims.height), 0, 0);
    fctx.drawImage(patch, frame.dims.left, frame.dims.top);
    const pos = layout.frames[i]!;
    sctx.drawImage(full, pos.x, pos.y);
    options.onProgress?.(i + 1, frames.length);
    if (frame.disposalType === 2)
      fctx.clearRect(frame.dims.left, frame.dims.top, frame.dims.width, frame.dims.height);
    else if (frame.disposalType === 3 && restore) {
      fctx.putImageData(restore, 0, 0);
      restore = null;
    }
  }
  const blob = await new Promise<Blob | null>((r) => sheet.toBlob(r, "image/png"));
  if (!blob)
    throw new Error(
      "This browser could not create the PNG sprite sheet. Try fewer frames or a smaller GIF.",
    );
  return { blob, layout, durationMs: durations.reduce((a, b) => a + b, 0) };
}
