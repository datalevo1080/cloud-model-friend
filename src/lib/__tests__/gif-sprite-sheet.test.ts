import { describe, expect, it } from "vitest";
import { computeSpriteLayout, spriteCss, spriteJson } from "../gif-sprite-sheet";
describe("sprite sheet layout", () => {
  it("auto columns near-square", () => {
    const l = computeSpriteLayout(12, 320, 240, null, 0);
    expect(l.columns).toBe(4);
    expect(l.rows).toBe(3);
    expect(l.sheetWidth).toBe(1280);
    expect(l.sheetHeight).toBe(720);
  });
  it("positions with spacing", () => {
    const l = computeSpriteLayout(5, 100, 50, 2, 4, [100, 50, 50, 50, 50]);
    expect(l.frames[1]).toMatchObject({ x: 104, y: 0 });
    expect(l.frames[2]).toMatchObject({ x: 0, y: 54 });
    expect(l.sheetWidth).toBe(204);
  });
  it("clamps columns", () => {
    expect(computeSpriteLayout(3, 10, 10, 99, 0).columns).toBe(3);
  });
  it("rejects oversized sheet", () => {
    expect(() => computeSpriteLayout(600, 1000, 1000, 1, 0)).toThrow(/canvas limit/);
  });
  it("json and css coordinates", () => {
    const l = computeSpriteLayout(2, 64, 64, 2, 0, [80, 120]);
    expect(JSON.parse(spriteJson("a.png", l)).frames[1].x).toBe(64);
    expect(spriteCss("hero", "a.png", l)).toContain("background-position: -64px 0");
  });
});
