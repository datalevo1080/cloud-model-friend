import { describe, expect, it } from "vitest";
import { TOOL_CATALOGUE, filterTools, isNewTool, toolsInCategory } from "../tool-catalogue";

const label = (t: (typeof TOOL_CATALOGUE)[number]) => t.key;

describe("tool catalogue", () => {
  it("has unique hrefs and every tool in a category", () => {
    const hrefs = TOOL_CATALOGUE.map((t) => t.href);
    expect(new Set(hrefs).size).toBe(hrefs.length);
    const total = (["compress", "edit", "convert"] as const).reduce(
      (n, c) => n + toolsInCategory(c).length,
      0,
    );
    expect(total).toBe(TOOL_CATALOGUE.length);
    expect(TOOL_CATALOGUE.length).toBe(20);
  });

  it("badges only recently launched tools as new", () => {
    const webp = TOOL_CATALOGUE.find((t) => t.href === "/gif-to-webp")!;
    const sprite = TOOL_CATALOGUE.find((t) => t.href === "/gif-to-sprite-sheet")!;
    const compressor = TOOL_CATALOGUE.find((t) => t.href === "/gif-compressor")!;
    expect(isNewTool(webp, new Date("2026-12-14T00:00:00Z"))).toBe(true);
    expect(isNewTool(sprite, new Date("2026-12-14T00:00:00Z"))).toBe(true);
    expect(isNewTool(webp, new Date("2027-06-01T00:00:00Z"))).toBe(false);
    expect(isNewTool(compressor, new Date("2026-12-14T00:00:00Z"))).toBe(false);
  });

  it("filters by keyword, format and href", () => {
    expect(filterTools("webp", label).map((t) => t.href)).toEqual(["/gif-to-webp"]);
    expect(filterTools("discord", label).map((t) => t.href)).toContain("/compress-gif-for-discord");
    expect(filterTools("  ", label)).toHaveLength(20);
    expect(filterTools("zzzz", label)).toHaveLength(0);
  });
});
