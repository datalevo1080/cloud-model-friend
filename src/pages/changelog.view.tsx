import { L } from "@/components/l";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

const entries = [
  {
    date: "16 December 2026",
    title: "Four new guides: Live Photos, Discord mobile and WhatsApp",
    items: [
      "New guides: how to make a GIF a Live Photo on iPhone (honestly noting ZIPGIF has no Live Photo tool yet), how to make GIFs on Discord mobile, how to send GIFs on Discord mobile, and how to make a GIF for WhatsApp under its six-second rule.",
      "Each guide checks its limits against Discord's, WhatsApp's and Apple's official pages and includes step diagrams inside the article.",
    ],
  },
  {
    date: "15 December 2026",
    title: "Five new guides: posting, sending, downloading and GIF history",
    items: [
      "New guides: how to post a GIF on Instagram (Stories, feed, DMs and comments), what GIF stands for (Graphics Interchange Format, 1987), how to send GIFs on Discord (picker, upload and favourites), how long a GIF can be on Discord (only stickers have a 5-second cap), and how to download a GIF from Discord on desktop and mobile.",
      "Each guide checks its limits against Instagram's, Discord's and the GIF specification's official pages and includes step diagrams inside the article.",
    ],
  },
  {
    date: "14 December 2026",
    title: "GIF to sprite sheet tool, five new guides",
    items: [
      "New tool: GIF to Sprite Sheet — lay every frame out in a PNG grid in your browser, with columns, spacing and background controls plus JSON and CSS coordinate downloads for games and CSS animation.",

      "New guides: uploading GIFs to Discord (chat, emoji and sticker routes), adding GIFs to Discord (Favorites, emoji and stickers), spoilering GIFs on Discord, how many GIFs you can have on Discord (including the reported 250 favourite cap), and the GIF format that works on WhatsApp.",
      "Each guide checks its limits against Discord's and WhatsApp's official help pages and includes step diagrams inside the article.",
      "Mobile menu rebuilt: tools are grouped under Compress, Edit and Convert in a compact two-column grid with a search box, so every tool is a tap or two away instead of one long scroll. The desktop tools dropdown uses the same categories.",
      "Clear Home button added at the top of the mobile menu (the logo also links home, as before).",
      "Homepage rebuilt: tools are now presented by category (Compress, Edit, Convert) with New badges on the latest tools, the three newest blog guides appear as cards under the tools and update automatically as posts publish, and a Why ZipGIF trust strip sits before the FAQ.",
    ],
  },
  {
    date: "13 December 2026",
    title: "GIF to WebP converter, five new guides, video guides corrected",
    items: [
      "New tool: GIF to WebP — convert a GIF to animated WebP in your browser with quality, width and looping controls. Frames, timing and transparency are kept; nothing is uploaded.",
      "New guides: making a GIF for Instagram, the GIF format Instagram accepts, making a GIF on Discord (chat, emoji and sticker limits), sending GIFs on iPhone, and why Discord's GIF picker cannot be changed back to Tenor.",
      "Corrected two older guides that still said ZipGIF cannot convert video: the video-to-GIF guide and the best free GIF maker comparison now reflect the in-browser MP4, MOV and WebM converter launched on 12 December 2026.",
    ],
  },
  {
    date: "12 December 2026",
    title: "Agent-ready improvements",
    items: [
      "WebMCP tools registered for in-browser AI agents (tool catalogue, platform limits, open-tool navigation); no effect in normal browsers.",
      "robots.txt now declares Content-Signal preferences: search and AI citation welcome, AI training not consented.",
      "Homepage available as Markdown for agents that request it; llms.txt advertised via Link headers.",
      "Link, HSTS and security headers now set on HTML pages themselves, not only on static files.",
    ],
  },
  {
    date: "12 December 2026",
    title: "Video to GIF converter",
    items: [
      "New Video to GIF and MP4 to GIF tools: MP4, WebM and MOV convert in your browser with trim, fps, width and quality controls — no upload, no watermark.",
      "HSTS security header enabled now that SSL and the CDN are verified.",
    ],
  },
  {
    date: "12 December 2026",
    title: "Exact-size and platform pages, tools hub",
    items: [
      "New pages: compress GIF to 1MB, 512KB, 256KB and 100KB, plus Slack, Twitch and email presets — each with the tool preset to its target.",
      "New /tools hub grouping every tool, size target and platform preset.",
      "This changelog, two new guides, and JPG social images for guides.",
    ],
  },
  {
    date: "12 December 2026",
    title: "SEO/GEO Phase 1 fixes",
    items: [
      "Homepage now opens with a working compressor instead of a demo.",
      "Discord limits re-checked against Discord's official FAQ (free uploads are 20 MB since August 2026).",
      "Sitemaps rebuilt with accurate last-modified dates; llms.txt rewritten with every tool.",
      "Localised pages in Indonesian, French, Japanese and Spanish remain live but are temporarily excluded from search indexing while English and Portuguese are prioritised.",
      "ads.txt published and privacy policy updated to disclose advertising accurately.",
    ],
  },
  {
    date: "15 November 2026",
    title: "Advertising",
    items: ["Google AdSense script added sitewide."],
  },
  {
    date: "26 October 2026",
    title: "Guides and accuracy pass",
    items: [
      "Guide library expanded and claims checked against primary sources, including Discord's 20 MB free limit.",
      "Privacy, terms, contact and About wording corrected; author photo added.",
    ],
  },
  {
    date: "26 September 2026",
    title: "Compression research published",
    items: [
      "16-GIF compression test published with method and aggregate results (37.0% overall batch reduction, 69.4% best observed).",
    ],
  },
  {
    date: "August 2026",
    title: "ZipGIF launched",
    items: [
      "Browser-based GIF toolbox launched: compressor, cropper, resizer, speed changer, splitter, trimmer, PNG to GIF and GIF to PNG, all running locally with Gifsicle WebAssembly — no uploads.",
    ],
  },
];

export function Changelog() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader />
      <main className="flex-1">
        <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
          <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
            <ol className="flex gap-2">
              <li>
                <L to="/" className="underline underline-offset-2 hover:text-foreground">
                  Home
                </L>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page">Changelog</li>
            </ol>
          </nav>
          <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl">Changelog</h1>
          <p className="mt-6 text-lg leading-relaxed">
            What changed on ZipGIF, newest first. Tool behaviour, limits and guides are dated so you
            can tell what was checked when.
          </p>
          {entries.map((entry) => (
            <section key={`${entry.date}-${entry.title}`} className="mt-10">
              <p className="text-sm font-medium text-primary">{entry.date}</p>
              <h2 className="mt-1 text-2xl font-bold tracking-tight">{entry.title}</h2>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
                {entry.items.map((item) => (
                  <li key={item} className="leading-relaxed">
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          ))}
          <p className="mt-12 text-muted-foreground">
            See{" "}
            <L to="/tools" className="text-primary underline underline-offset-4">
              all tools
            </L>{" "}
            or read the{" "}
            <L to="/blog" className="text-primary underline underline-offset-4">
              guides
            </L>
            .
          </p>
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}

export const Page = Changelog;
export default Changelog;
