/**
 * Single source of truth for tool navigation.
 * Future tools: add one entry here with its category and it appears in the
 * mobile menu, desktop dropdown and search automatically.
 */
export type ToolCategory = "compress" | "edit" | "convert";

export interface CatalogueTool {
  href: string;
  /** i18n prefix: `${key}.label` and `${key}.blurb` */
  key: string;
  category: ToolCategory;
  /** Extra English search terms (platforms, synonyms, formats). */
  keywords: string;
  /** ISO launch date; drives the automatic "New" badge on the homepage. */
  addedAt?: string;
}

/** Tools show a "New" badge for this many days after launch. */
export const NEW_TOOL_DAYS = 45;

export function isNewTool(tool: CatalogueTool, now: Date = new Date()): boolean {
  if (!tool.addedAt) return false;
  const ageMs = now.getTime() - new Date(`${tool.addedAt}T00:00:00Z`).getTime();
  return ageMs >= 0 && ageMs <= NEW_TOOL_DAYS * 24 * 60 * 60 * 1000;
}

export const TOOL_CATEGORIES: { id: ToolCategory; labelKey: string }[] = [
  { id: "compress", labelKey: "nav.cat.compress" },
  { id: "edit", labelKey: "nav.cat.edit" },
  { id: "convert", labelKey: "nav.cat.convert" },
];

export const TOOL_CATALOGUE: CatalogueTool[] = [
  // Compress
  {
    href: "/gif-compressor",
    key: "tool.compressor",
    category: "compress",
    keywords: "shrink smaller optimize size",
  },
  {
    href: "/compress-gif-for-discord",
    key: "tool.discord",
    category: "compress",
    keywords: "discord emoji sticker 20mb 256kb 512kb",
  },
  {
    href: "/compress-gif-for-slack",
    key: "tool.slack",
    category: "compress",
    keywords: "slack emoji 128kb",
  },
  {
    href: "/compress-gif-for-twitch",
    key: "tool.twitch",
    category: "compress",
    keywords: "twitch emote 112",
  },
  {
    href: "/compress-gif-for-email",
    key: "tool.email",
    category: "compress",
    keywords: "email gmail outlook 1mb",
  },
  {
    href: "/compress-gif-to-1mb",
    key: "tool.to1mb",
    category: "compress",
    keywords: "1mb exact size target",
  },
  {
    href: "/compress-gif-to-512kb",
    key: "tool.to512kb",
    category: "compress",
    keywords: "512kb exact size sticker",
  },
  {
    href: "/compress-gif-to-256kb",
    key: "tool.to256kb",
    category: "compress",
    keywords: "256kb exact size emoji",
  },
  {
    href: "/compress-gif-to-100kb",
    key: "tool.to100kb",
    category: "compress",
    keywords: "100kb exact size tiny",
  },
  // Edit
  { href: "/gif-cropper", key: "tool.cropper", category: "edit", keywords: "crop cut frame" },
  {
    href: "/gif-resizer",
    key: "tool.resizer",
    category: "edit",
    keywords: "resize dimensions pixels scale",
  },
  {
    href: "/gif-trimmer",
    key: "tool.trimmer",
    category: "edit",
    keywords: "trim cut shorten duration",
  },
  {
    href: "/gif-speed-changer",
    key: "tool.speed",
    category: "edit",
    keywords: "speed faster slower fps loop",
  },
  {
    href: "/gif-splitter",
    key: "tool.splitter",
    category: "edit",
    keywords: "split frames extract png zip",
  },
  // Convert
  {
    href: "/video-to-gif",
    key: "tool.videoToGif",
    category: "convert",
    keywords: "video mp4 webm mov convert",
  },
  { href: "/mp4-to-gif", key: "tool.mp4ToGif", category: "convert", keywords: "mp4 video convert" },
  {
    href: "/png-to-gif",
    key: "tool.pngToGif",
    category: "convert",
    keywords: "png images stills make animation",
  },
  {
    href: "/gif-to-png",
    key: "tool.gifToPng",
    category: "convert",
    keywords: "png frames extract still",
  },
  {
    href: "/gif-to-webp",
    key: "tool.gifToWebp",
    category: "convert",
    keywords: "webp animated convert",
    addedAt: "2026-12-13",
  },
  {
    href: "/gif-to-sprite-sheet",
    key: "tool.gifToSpriteSheet",
    category: "convert",
    keywords: "sprite sheet grid png json css frames game",
    addedAt: "2026-12-14",
  },
];

export function toolsInCategory(category: ToolCategory): CatalogueTool[] {
  return TOOL_CATALOGUE.filter((tool) => tool.category === category);
}

/** Case-insensitive filter over label, blurb, keywords and href. */
export function filterTools(
  query: string,
  labelOf: (tool: CatalogueTool) => string,
): CatalogueTool[] {
  const q = query.trim().toLowerCase();
  if (!q) return TOOL_CATALOGUE;
  return TOOL_CATALOGUE.filter((tool) =>
    `${labelOf(tool)} ${tool.keywords} ${tool.href}`.toLowerCase().includes(q),
  );
}
