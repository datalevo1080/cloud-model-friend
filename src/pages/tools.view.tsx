import { L } from "@/components/l";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

const groups = [
  {
    heading: "Compress to an exact size",
    blurb:
      "State the ceiling and the tool stops as soon as your GIF fits — measured, never estimated.",
    tools: [
      {
        href: "/gif-compressor",
        name: "GIF compressor",
        blurb: "Smart, manual and target-size modes. Up to 200 MB per GIF, 20 per batch.",
      },
      {
        href: "/compress-gif-to-1mb",
        name: "Compress GIF to 1MB",
        blurb: "For forms, forums and email that reject anything bigger.",
      },
      {
        href: "/compress-gif-to-512kb",
        name: "Compress GIF to 512KB",
        blurb: "Sticker-size target with gentle-first compression.",
      },
      {
        href: "/compress-gif-to-256kb",
        name: "Compress GIF to 256KB",
        blurb: "Emoji-size target for Discord and avatars.",
      },
      {
        href: "/compress-gif-to-100kb",
        name: "Compress GIF to 100KB",
        blurb: "Tiny-file target for signatures and strict limits.",
      },
    ],
  },
  {
    heading: "Compress for a platform",
    blurb: "Presets matched to each platform's published limits, checked 12 December 2026.",
    tools: [
      {
        href: "/compress-gif-for-discord",
        name: "Compress GIF for Discord",
        blurb: "20 MB uploads, 256 KB emoji, 512 KB stickers.",
      },
      {
        href: "/compress-gif-for-slack",
        name: "Compress GIF for Slack",
        blurb: "Custom emoji under 128 KB at 128×128.",
      },
      {
        href: "/compress-gif-for-twitch",
        name: "Compress GIF for Twitch",
        blurb: "Animated emotes at 112×112.",
      },
      {
        href: "/compress-gif-for-email",
        name: "Compress GIF for email",
        blurb: "Under 1 MB so messages load fast and don't clip.",
      },
    ],
  },
  {
    heading: "Edit a GIF",
    blurb: "Crop, resize, re-time, trim and split — every frame, in your browser.",
    tools: [
      {
        href: "/gif-cropper",
        name: "GIF cropper",
        blurb: "Drag a crop box and cut every frame at once.",
      },
      {
        href: "/gif-resizer",
        name: "GIF resizer",
        blurb: "Exact pixels, percentage or platform preset, aspect locked.",
      },
      {
        href: "/gif-trimmer",
        name: "GIF trimmer / cutter",
        blurb: "Keep only the moment that matters, on a visual timeline.",
      },
      {
        href: "/gif-speed-changer",
        name: "GIF speed changer",
        blurb: "Speed up or slow down and set the loop count.",
      },
      {
        href: "/gif-splitter",
        name: "GIF splitter",
        blurb: "Extract every frame as PNGs in one zip.",
      },
    ],
  },
  {
    heading: "Convert",
    blurb: "Build a GIF from video or images, convert to animated WebP, or pull frames out as PNGs.",
    tools: [
      {
        href: "/png-to-gif",
        name: "PNG to GIF",
        blurb: "One image or a sequence, with your own frame delay.",
      },
      {
        href: "/video-to-gif",
        name: "Video to GIF",
        blurb: "MP4, WebM or MOV to GIF — trim, fps and width, no upload.",
      },
      {
        href: "/mp4-to-gif",
        name: "MP4 to GIF",
        blurb: "Turn an MP4 clip into a looping GIF.",
      },
      {
        href: "/gif-to-webp",
        name: "GIF to WebP",
        blurb: "Convert a GIF to animated WebP — frames, timing and transparency kept.",
      },
      {
        href: "/gif-to-sprite-sheet",
        name: "GIF to sprite sheet",
        blurb: "Every frame in one PNG grid, with JSON and CSS coordinates.",
      },
      {
        href: "/gif-to-png",
        name: "GIF to PNG",
        blurb: "First frame or every frame as clean PNG files.",
      },
      {
        href: "/research/gif-compression-test",
        name: "GIF compression research",
        blurb: "Our 16-GIF test: 37.0% overall batch reduction, method and data.",
      },
    ],
  },
];

export function ToolsHub() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader />
      <main className="flex-1">
        <article className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
          <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
            <ol className="flex gap-2">
              <li>
                <L to="/" className="underline underline-offset-2 hover:text-foreground">
                  Home
                </L>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page">Tools</li>
            </ol>
          </nav>
          <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl">All ZipGIF tools</h1>
          <p className="mt-6 text-lg leading-relaxed">
            Every ZipGIF tool runs entirely in your browser with a WebAssembly build of Gifsicle: no
            uploads, no signup, no watermark, no daily limit. Pick an exact size target, a platform
            preset, or an editing tool below.
          </p>
          {groups.map((group) => (
            <section key={group.heading} className="mt-12">
              <h2 className="text-2xl font-bold tracking-tight">{group.heading}</h2>
              <p className="mt-2 text-muted-foreground">{group.blurb}</p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {group.tools.map((tool) => (
                  <div key={tool.href} className="rounded-2xl border border-border bg-card p-6">
                    <h3 className="text-lg font-semibold">
                      <L to={tool.href} className="text-primary underline-offset-4 hover:underline">
                        {tool.name}
                      </L>
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {tool.blurb}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          ))}
          <p className="mt-12 text-muted-foreground">
            New here? Start with the{" "}
            <L to="/gif-compressor" className="text-primary underline underline-offset-4">
              free GIF compressor
            </L>
            , read{" "}
            <L
              to="/blog/how-to-make-a-gif-size-smaller"
              className="text-primary underline underline-offset-4"
            >
              how to make a GIF smaller
            </L>
            , or see what changed recently in the{" "}
            <L to="/changelog" className="text-primary underline underline-offset-4">
              changelog
            </L>
            .
          </p>
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}

export const Page = ToolsHub;
export default ToolsHub;
