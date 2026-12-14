/**
 * WebMCP tools for in-browser AI agents (proposed standard, Chrome preview).
 *
 * Registration is fully guarded: browsers without `document.modelContext`
 * (or the older `navigator.modelContext`) are completely unaffected, and
 * any registration failure is swallowed so it can never break the page.
 * Tools are read-only/navigation only — file processing still happens when
 * the user picks a file in the tool UI, nothing is uploaded.
 */

export const ZIPGIF_TOOLS = [
  { name: "GIF Compressor", path: "/gif-compressor", limits: "200 MB per GIF, 20 per batch" },
  {
    name: "Compress GIF for Discord",
    path: "/compress-gif-for-discord",
    limits: "Presets: 20 MB attachment, 256 KB emoji, 512 KB sticker",
  },
  { name: "Compress GIF to 1MB", path: "/compress-gif-to-1mb", limits: "Target under 1 MB" },
  { name: "Compress GIF to 512KB", path: "/compress-gif-to-512kb", limits: "Target under 512 KB" },
  { name: "Compress GIF to 256KB", path: "/compress-gif-to-256kb", limits: "Target under 256 KB" },
  { name: "Compress GIF to 100KB", path: "/compress-gif-to-100kb", limits: "Target under 100 KB" },
  {
    name: "Compress GIF for Slack",
    path: "/compress-gif-for-slack",
    limits: "Custom emoji under 128 KB at 128x128",
  },
  {
    name: "Compress GIF for Twitch",
    path: "/compress-gif-for-twitch",
    limits: "Animated emotes at 112x112",
  },
  {
    name: "Compress GIF for Email",
    path: "/compress-gif-for-email",
    limits: "Under 1 MB guidance",
  },
  { name: "Video to GIF", path: "/video-to-gif", limits: "MP4/WebM/MOV, up to 200 MB, 30 s clip" },
  { name: "MP4 to GIF", path: "/mp4-to-gif", limits: "MP4, up to 200 MB, 30 s clip" },
  { name: "GIF Cropper", path: "/gif-cropper", limits: "Crop every frame" },
  { name: "GIF Resizer", path: "/gif-resizer", limits: "Exact pixels or percentage" },
  { name: "GIF Speed Changer", path: "/gif-speed-changer", limits: "0.25x to 4x" },
  { name: "GIF Splitter", path: "/gif-splitter", limits: "Frames as PNG zip" },
  { name: "GIF Trimmer", path: "/gif-trimmer", limits: "Cut to start/end range" },
  { name: "PNG to GIF", path: "/png-to-gif", limits: "Images to animated GIF" },
  { name: "GIF to PNG", path: "/gif-to-png", limits: "Frames as PNG files" },
  { name: "GIF to WebP", path: "/gif-to-webp", limits: "Animated WebP, up to 200 MB, 600 frames" },
  { name: "GIF to Sprite Sheet", path: "/gif-to-sprite-sheet", limits: "PNG grid + JSON/CSS, up to 200 MB, 600 frames" },
] as const;

export const PLATFORM_LIMITS = {
  asOf: "2026-12-12",
  discord: {
    freeAttachment: "20 MB (since August 2026)",
    nitroBasicAttachment: "50 MB",
    nitroAttachment: "up to 1 GB",
    customEmoji: "256 KiB, 128x128",
    sticker: "512 KiB, 320x320, GIF accepted",
    tool: "https://zipgif.com/compress-gif-for-discord",
  },
  slack: {
    customEmoji: "Square, under 128 KB works best, 128x128, up to 50 frames",
    tool: "https://zipgif.com/compress-gif-for-slack",
  },
  twitch: {
    animatedEmote: "112x112; 512 KB manual-safe, 1 MB with auto-resize",
    tool: "https://zipgif.com/compress-gif-for-twitch",
  },
  email: {
    guidance: "Keep GIFs under 1 MB for fast loading",
    gmailAttachmentCap: "25 MB",
    outlookAttachmentCap: "20 MB (Exchange default 10 MB)",
    tool: "https://zipgif.com/compress-gif-for-email",
  },
} as const;

export function toolPathOrNull(path: unknown): string | null {
  if (typeof path !== "string") return null;
  return ZIPGIF_TOOLS.some((t) => t.path === path) ? path : null;
}

function textResult(data: unknown) {
  return { content: [{ type: "text", text: JSON.stringify(data, null, 2) }] };
}

type ModelContextLike = {
  registerTool: (tool: Record<string, unknown>) => unknown;
};

export function registerZipgifWebMcpTools(): boolean {
  try {
    if (typeof window === "undefined") return false;
    const doc = document as Document & { modelContext?: ModelContextLike };
    const nav = navigator as Navigator & { modelContext?: ModelContextLike };
    const modelContext = doc.modelContext ?? nav.modelContext;
    if (!modelContext || typeof modelContext.registerTool !== "function") {
      return false;
    }

    const tools: Record<string, unknown>[] = [
      {
        name: "list_zipgif_tools",
        title: "List ZipGIF tools",
        description:
          "List ZipGIF's free browser-based GIF tools with URLs and limits. All processing is client-side; files are never uploaded.",
        inputSchema: { type: "object", properties: {} },
        annotations: { readOnlyHint: true },
        execute: async () =>
          textResult({
            site: "https://zipgif.com",
            processing: "client-side only, no upload, no watermark, no signup",
            tools: ZIPGIF_TOOLS.map((t) => ({
              name: t.name,
              url: `https://zipgif.com${t.path}`,
              limits: t.limits,
            })),
          }),
      },
      {
        name: "get_gif_platform_limits",
        title: "Get GIF platform limits",
        description:
          "Get current GIF size limits for Discord, Slack, Twitch and email, with the ZipGIF preset tool for each.",
        inputSchema: { type: "object", properties: {} },
        annotations: { readOnlyHint: true },
        execute: async () => textResult(PLATFORM_LIMITS),
      },
      {
        name: "open_zipgif_tool",
        title: "Open a ZipGIF tool",
        description:
          "Navigate this tab to a ZipGIF tool page so the user can pick a file. Only known ZipGIF tool paths are accepted.",
        inputSchema: {
          type: "object",
          properties: {
            path: {
              type: "string",
              enum: ZIPGIF_TOOLS.map((t) => t.path),
              description: "Tool path, e.g. /compress-gif-to-256kb",
            },
          },
          required: ["path"],
        },
        annotations: { readOnlyHint: false },
        execute: async (input: { path?: unknown }) => {
          const path = toolPathOrNull(input?.path);
          if (!path) {
            return textResult({
              error: "Unknown tool path. Call list_zipgif_tools first.",
            });
          }
          window.location.assign(path);
          return textResult({ navigatingTo: `https://zipgif.com${path}` });
        },
      },
    ];

    for (const tool of tools) {
      // registerTool may return a Promise in newer builds; never let a
      // rejection surface as a page error.
      const result = modelContext.registerTool(tool) as Promise<unknown> | undefined;
      result?.catch?.(() => {});
    }
    return true;
  } catch {
    return false;
  }
}
