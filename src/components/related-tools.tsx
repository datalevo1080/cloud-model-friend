import { L } from "@/components/l";

type ToolPath =
  | "/gif-compressor"
  | "/gif-cropper"
  | "/gif-resizer"
  | "/gif-speed-changer"
  | "/gif-splitter"
  | "/gif-trimmer"
  | "/png-to-gif"
  | "/gif-to-png"
  | "/compress-gif-for-discord"
  | "/compress-gif-to-1mb"
  | "/compress-gif-to-256kb"
  | "/compress-gif-to-512kb"
  | "/compress-gif-to-100kb"
  | "/compress-gif-for-slack"
  | "/compress-gif-for-twitch"
  | "/compress-gif-for-email"
  | "/video-to-gif"
  | "/mp4-to-gif"
  | "/gif-to-webp"
  | "/gif-to-sprite-sheet"
  | "/tools";

const TOOLS: Record<ToolPath, { name: string; blurb: string }> = {
  "/gif-compressor": {
    name: "GIF compressor",
    blurb: "Same GIF, smaller file. Smart mode or an exact size target, still no upload.",
  },
  "/gif-cropper": {
    name: "GIF cropper",
    blurb: "Drag a crop box, snap to a preset, and cut every frame at once.",
  },
  "/gif-resizer": {
    name: "GIF resizer",
    blurb: "Scale to exact pixels, a percentage, or a platform preset.",
  },
  "/gif-speed-changer": {
    name: "GIF speed changer",
    blurb: "Re-time the animation and decide how many times it loops.",
  },
  "/gif-splitter": {
    name: "GIF splitter",
    blurb: "Explode a GIF into every frame and download them as PNGs in one zip.",
  },
  "/gif-trimmer": {
    name: "GIF trimmer",
    blurb: "Pick a start and end point on the timeline and keep only that part.",
  },
  "/png-to-gif": {
    name: "PNG to GIF",
    blurb: "Turn one image into a GIF, or several into an animation with your own delay.",
  },
  "/gif-to-png": {
    name: "GIF to PNG",
    blurb: "Pull the first frame, or every frame, out of a GIF as clean PNG files.",
  },
  "/compress-gif-for-discord": {
    name: "Compress a GIF for Discord",
    blurb: "Hit the 20 MB attachment, 256 KB emoji and 512 KB sticker limits.",
  },
  "/compress-gif-to-1mb": {
    name: "Compress GIF to 1MB",
    blurb: "Exact under-1MB target for forms, forums and email.",
  },
  "/compress-gif-to-256kb": {
    name: "Compress GIF to 256KB",
    blurb: "Emoji-size target with measured results.",
  },
  "/compress-gif-to-512kb": {
    name: "Compress GIF to 512KB",
    blurb: "Sticker-size target, gentle-first compression.",
  },
  "/compress-gif-to-100kb": {
    name: "Compress GIF to 100KB",
    blurb: "Tiny-file target for avatars and signatures.",
  },
  "/compress-gif-for-slack": {
    name: "Compress GIF for Slack",
    blurb: "Custom emoji under 128 KB at 128×128.",
  },
  "/compress-gif-for-twitch": {
    name: "Compress GIF for Twitch",
    blurb: "Animated emotes at 112×112, exact target.",
  },
  "/compress-gif-for-email": {
    name: "Compress GIF for email",
    blurb: "Under 1 MB so messages load fast everywhere.",
  },
  "/video-to-gif": {
    name: "Video to GIF",
    blurb: "MP4, WebM or MOV to GIF with trim, fps and width controls. No upload.",
  },
  "/mp4-to-gif": {
    name: "MP4 to GIF",
    blurb: "Turn an MP4 clip into a looping GIF in your browser.",
  },
  "/gif-to-webp": {
    name: "GIF to WebP",
    blurb: "Animated WebP out — every frame kept, usually far smaller. No upload.",
  },
  "/gif-to-sprite-sheet": {
    name: "GIF to sprite sheet",
    blurb: "Every frame in one PNG grid, with JSON and CSS coordinates.",
  },
  "/tools": {
    name: "All GIF tools",
    blurb: "Every ZipGIF tool, size target and platform preset in one place.",
  },
};

/**
 * Hub-and-spoke internal linking block. The compressor is always first (it is
 * the money page) and every block links back to the homepage hub, so any page
 * reaches any other page in at most two clicks.
 */
export function RelatedTools({
  current,
  picks,
}: {
  current: ToolPath;
  picks?: ReadonlyArray<ToolPath>;
}) {
  const chosen = (
    picks ?? (["/gif-compressor", "/gif-cropper", "/gif-resizer"] as ToolPath[])
  ).filter((p) => p !== current);
  const list = chosen.includes("/gif-compressor")
    ? chosen
    : (["/gif-compressor", ...chosen] as ToolPath[]);

  return (
    <section aria-labelledby="related" className="mx-auto max-w-3xl px-4 pb-20 sm:px-6">
      <h2 id="related" className="text-3xl font-bold tracking-tight">
        Related tools
      </h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {list.slice(0, 4).map((href) => (
          <div key={href} className="rounded-2xl border border-border bg-card p-6">
            <h3 className="text-lg font-semibold">
              <L to={href} className="text-primary underline-offset-4 hover:underline">
                {TOOLS[href].name}
              </L>
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {TOOLS[href].blurb}
            </p>
          </div>
        ))}
      </div>
      <p className="mt-6 text-sm text-muted-foreground">
        Or head back to the{" "}
        <L to="/" className="text-primary underline underline-offset-4">
          ZipGIF homepage
        </L>{" "}
        to see all tools in one place.
      </p>
    </section>
  );
}
