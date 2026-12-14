import { describe, expect, it } from "vitest";
import { TOOL_CATALOGUE, filterTools, toolsInCategory } from "../tool-catalogue";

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

  it("filters by keyword, format and href", () => {
    expect(filterTools("webp", label).map((t) => t.href)).toEqual(["/gif-to-webp"]);
    expect(filterTools("discord", label).map((t) => t.href)).toContain("/compress-gif-for-discord");
    expect(filterTools("  ", label)).toHaveLength(20);
    expect(filterTools("zzzz", label)).toHaveLength(0);
  });
});
