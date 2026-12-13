import { describe, expect, it } from "vitest";
import {
  buildAnimatedWebP,
  extractWebpFrameChunks,
  parseGifLoopCount,
  type WebpFrameInput,
} from "../gif-to-webp";

function chunk(fourcc: string, payload: number[]): Uint8Array {
  const out = new Uint8Array(8 + payload.length + (payload.length % 2));
  for (let i = 0; i < 4; i++) out[i] = fourcc.charCodeAt(i);
  new DataView(out.buffer).setUint32(4, payload.length, true);
  out.set(payload, 8);
  return out;
}

function stillWebp(chunks: Uint8Array[]): Uint8Array {
  const body = chunks.reduce((sum, c) => sum + c.length, 0);
  const out = new Uint8Array(12 + body);
  out.set([0x52, 0x49, 0x46, 0x46]); // RIFF
  new DataView(out.buffer).setUint32(4, 4 + body, true);
  out.set([0x57, 0x45, 0x42, 0x50], 8); // WEBP
  let offset = 12;
  for (const c of chunks) {
    out.set(c, offset);
    offset += c.length;
  }
  return out;
}

function listChunks(webp: Uint8Array): { fourcc: string; size: number; offset: number }[] {
  const view = new DataView(webp.buffer, webp.byteOffset, webp.byteLength);
  const out: { fourcc: string; size: number; offset: number }[] = [];
  let offset = 12;
  while (offset + 8 <= webp.length) {
    const fourcc = String.fromCharCode(
      webp[offset]!,
      webp[offset + 1]!,
      webp[offset + 2]!,
      webp[offset + 3]!,
    );
    const size = view.getUint32(offset + 4, true);
    out.push({ fourcc, size, offset });
    offset += 8 + size + (size % 2);
  }
  return out;
}

const vp8 = chunk("VP8 ", [0x10, 0x20, 0x30, 0x40, 0x50]);
const alph = chunk("ALPH", [1, 2, 3]);

describe("extractWebpFrameChunks", () => {
  it("keeps VP8 bitstream from a simple lossy still", () => {
    const { chunkData, hasAlpha } = extractWebpFrameChunks(stillWebp([vp8]));
    expect(hasAlpha).toBe(false);
    expect(Array.from(chunkData)).toEqual(Array.from(vp8));
  });

  it("keeps ALPH + VP8 and drops VP8X wrapper, flagging alpha", () => {
    const vp8x = chunk("VP8X", [0x10, 0, 0, 0, 63, 0, 0, 47, 0, 0]);
    const { chunkData, hasAlpha } = extractWebpFrameChunks(stillWebp([vp8x, alph, vp8]));
    expect(hasAlpha).toBe(true);
    expect(Array.from(chunkData)).toEqual([...alph, ...vp8]);
  });

  it("rejects non-WebP bytes", () => {
    expect(() => extractWebpFrameChunks(new Uint8Array([1, 2, 3, 4]))).toThrow();
  });
});

describe("buildAnimatedWebP", () => {
  const frames: WebpFrameInput[] = [
    { chunkData: vp8, durationMs: 100, hasAlpha: false },
    { chunkData: new Uint8Array([...alph, ...vp8]), durationMs: 250, hasAlpha: true },
    { chunkData: vp8, durationMs: 40, hasAlpha: false },
  ];

  it("writes RIFF/WEBP with VP8X animation+alpha flags and canvas size", () => {
    const webp = buildAnimatedWebP(frames, 320, 240, 0);
    expect(String.fromCharCode(...webp.slice(0, 4))).toBe("RIFF");
    expect(String.fromCharCode(...webp.slice(8, 12))).toBe("WEBP");
    const riffSize = new DataView(webp.buffer).getUint32(4, true);
    expect(riffSize).toBe(webp.length - 8);
    const chunks = listChunks(webp);
    expect(chunks.map((c) => c.fourcc)).toEqual(["VP8X", "ANIM", "ANMF", "ANMF", "ANMF"]);
    const vp8x = chunks[0]!;
    expect(webp[vp8x.offset + 8]! & 0x02).toBe(0x02); // animation
    expect(webp[vp8x.offset + 8]! & 0x10).toBe(0x10); // alpha
    const w =
      webp[vp8x.offset + 12]! | (webp[vp8x.offset + 13]! << 8) | (webp[vp8x.offset + 14]! << 16);
    const h =
      webp[vp8x.offset + 15]! | (webp[vp8x.offset + 16]! << 8) | (webp[vp8x.offset + 17]! << 16);
    expect(w + 1).toBe(320);
    expect(h + 1).toBe(240);
  });

  it("stores loop count and per-frame durations/dimensions", () => {
    const webp = buildAnimatedWebP(frames, 320, 240, 5);
    const chunks = listChunks(webp);
    const anim = chunks[1]!;
    const loop = webp[anim.offset + 12]! | (webp[anim.offset + 13]! << 8);
    expect(loop).toBe(5);
    const durations = chunks.slice(2).map((c) => {
      const p = c.offset + 8;
      return webp[p + 12]! | (webp[p + 13]! << 8) | (webp[p + 14]! << 16);
    });
    expect(durations).toEqual([100, 250, 40]);
    for (const c of chunks.slice(2)) {
      const p = c.offset + 8;
      const fw = (webp[p + 6]! | (webp[p + 7]! << 8) | (webp[p + 8]! << 16)) + 1;
      const fh = (webp[p + 9]! | (webp[p + 10]! << 8) | (webp[p + 11]! << 16)) + 1;
      expect([fw, fh]).toEqual([320, 240]);
      expect(webp[p + 15]).toBe(0x03); // dispose to background + no blend
    }
  });

  it("omits alpha flag when no frame has alpha", () => {
    const webp = buildAnimatedWebP(
      [{ chunkData: vp8, durationMs: 100, hasAlpha: false }],
      10,
      10,
      0,
    );
    const vp8x = listChunks(webp)[0]!;
    expect(webp[vp8x.offset + 8]).toBe(0x02);
  });
});

describe("parseGifLoopCount", () => {
  it("reads NETSCAPE2.0 loop counts", () => {
    const gif = new Uint8Array([
      ...new TextEncoder().encode("GIF89a"),
      0x21,
      0xff,
      0x0b,
      ...new TextEncoder().encode("NETSCAPE2.0"),
      0x03,
      0x01,
      0x05,
      0x00,
      0x00,
    ]);
    expect(parseGifLoopCount(gif.buffer as ArrayBuffer)).toBe(5);
  });

  it("returns 0 for loop-forever and null when absent", () => {
    const forever = new Uint8Array([
      ...new TextEncoder().encode("NETSCAPE2.0"),
      0x03,
      0x01,
      0x00,
      0x00,
      0x00,
    ]);
    expect(parseGifLoopCount(forever.buffer as ArrayBuffer)).toBe(0);
    expect(parseGifLoopCount(new ArrayBuffer(16))).toBeNull();
  });
});
