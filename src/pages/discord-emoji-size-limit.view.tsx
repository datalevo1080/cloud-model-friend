import type { ReactNode } from "react";
import { L } from "@/components/l";
import { SiteFooter } from "@/components/site-footer";
import { RelatedArticles } from "@/components/related-articles";
import { SiteHeader } from "@/components/site-header";

function Cite({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="break-all text-primary underline underline-offset-2"
    >
      {children}
    </a>
  );
}
function In({ to, children }: { to: string; children: ReactNode }) {
  return (
    <L to={to} className="font-medium text-primary underline underline-offset-2">
      {children}
    </L>
  );
}
function H2({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h2 id={id} className="mt-14 scroll-mt-28 text-3xl font-bold tracking-tight">
      {children}
    </h2>
  );
}
function H3({ children }: { children: ReactNode }) {
  return <h3 className="mt-8 text-xl font-semibold tracking-tight">{children}</h3>;
}
function P({ children }: { children: ReactNode }) {
  return <p className="mt-4 leading-7 text-muted-foreground">{children}</p>;
}
const th = "border-b border-border px-4 py-3 text-left font-semibold";
const td = "border-b border-border px-4 py-3 text-muted-foreground";

const toc = [
  ["direct-answer", "Direct answer"],
  [
    "the-limits-as-discord-publishes-them-checked-december-12-2026",
    "The limits, as Discord publishes them (checked December 12, 2026)",
  ],
  [
    "static-emoji-why-they-almost-never-hit-the-limit",
    "Static emoji: why they almost never hit the limit",
  ],
  [
    "animated-emoji-the-limit-is-the-same-the-problem-is-different",
    "Animated emoji: the limit is the same, the problem is different",
  ],
  ["emoji-limits-are-not-sticker-limits", "Emoji limits are not sticker limits"],
  ["why-discord-rejected-your-emoji-a-checklist", "Why Discord rejected your emoji: a checklist"],
  ["faq", "FAQ"],
  ["sources-verified-december-12-2026", "Sources (verified December 12, 2026)"],
] as const;

function DiscordEmojiSizeLimit() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main className="flex-1 px-4 py-12 sm:px-6 md:py-16">
        <article className="mx-auto max-w-3xl">
          <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
            <ol className="flex flex-wrap gap-2">
              <li>
                <L to="/" className="hover:text-foreground">
                  Home
                </L>{" "}
                /
              </li>
              <li>
                <L to="/blog" className="hover:text-foreground">
                  Blog
                </L>{" "}
                /
              </li>
              <li aria-current="page" className="text-foreground">
                Discord emoji size limit 2026
              </li>
            </ol>
          </nav>
          <h1 className="mt-6 text-4xl font-bold tracking-tight text-balance sm:text-5xl">
            Discord Emoji Size Limit 2026: 128×128 and Under 256 KB
          </h1>
          <p className="mt-5 text-sm text-foreground">
            By{" "}
            <L to="/about" className="font-medium text-primary underline underline-offset-2">
              Shafiullah Tareen
            </L>
            , creator of ZipGIF · Published <time dateTime="2026-12-12">December 12, 2026</time>
          </p>
          <figure className="mt-8 overflow-hidden rounded-2xl border border-border bg-muted">
            <img
              src="/og-discord-emoji-size-limit.jpg"
              alt="Discord emoji size limit 2026: a 128 by 128 custom emoji under 256 KB, shown at 32 by 32 in chat, explained by ZipGIF"
              width={1200}
              height={630}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="aspect-[1200/630] w-full object-cover"
            />
          </figure>
          <nav
            aria-labelledby="toc-title"
            className="mt-10 rounded-xl border border-border bg-card p-6"
          >
            <p id="toc-title" className="font-semibold">
              In this guide
            </p>
            <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm">
              {toc.map(([id, label]) => (
                <li key={id}>
                  <a href={`#${id}`} className="text-primary hover:underline">
                    {label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <H2 id="direct-answer">Direct answer</H2>
          <P>
            A Discord custom emoji must be{" "}
            <strong className="text-foreground">smaller than 256 KB</strong> and can be uploaded at
            up to <strong className="text-foreground">128×128 pixels</strong>; Discord then displays
            it at <strong className="text-foreground">32×32 pixels</strong> in chat. That is the
            whole rule for a static emoji, and the same file-size ceiling applies to an animated GIF
            emoji. Discord's support article states the limit as "smaller than 256KB" with uploads
            "up to 128x128 pixels" resized to 32x32, while Discord's developer documentation states
            the same ceiling more precisely as a maximum file size of{" "}
            <strong className="text-foreground">256 KiB</strong> — that is 262,144 bytes. If your
            file is under 262,144 bytes, square, and no larger than 128×128, it fits the published
            size rules. Everything else in this guide is about the details that make uploads fail
            anyway: the difference between KB and KiB, why an animated emoji is a different problem
            from a static one, how emoji limits differ from sticker limits, and what to change first
            when Discord rejects a file that looks small enough.
          </P>
          <H2 id="the-limits-as-discord-publishes-them-checked-december-12-2026">
            The limits, as Discord publishes them (checked December 12, 2026)
          </H2>
          <div className="mt-6 overflow-x-auto rounded-xl border border-border">
            <table className="w-full min-w-[640px] text-sm">
              <thead>
                <tr>
                  <th scope="col" className={th}>
                    Requirement
                  </th>
                  <th scope="col" className={th}>
                    Custom emoji limit
                  </th>
                  <th scope="col" className={th}>
                    Source
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={td}>File size</td>
                  <td className={td}>
                    Smaller than 256 KB (support); maximum 256 KiB = 262,144 bytes (developer docs)
                  </td>
                  <td className={td}>
                    Discord Support, "How to Add Emojis on Discord"; Discord Developer Docs, Emoji
                    Resource
                  </td>
                </tr>
                <tr>
                  <td className={td}>Upload dimensions</td>
                  <td className={td}>Up to 128×128 pixels</td>
                  <td className={td}>Discord Support</td>
                </tr>
                <tr>
                  <td className={td}>Display size</td>
                  <td className={td}>Resized to 32×32 pixels in chat</td>
                  <td className={td}>Discord Support</td>
                </tr>
                <tr>
                  <td className={td}>Formats</td>
                  <td className={td}>JPEG, PNG, GIF, WEBP (developer docs also list AVIF)</td>
                  <td className={td}>Discord Support; Discord Developer Docs</td>
                </tr>
                <tr>
                  <td className={td}>Name</td>
                  <td className={td}>
                    At least 2 characters, alphanumeric characters and underscores only
                  </td>
                  <td className={td}>Discord Support</td>
                </tr>
                <tr>
                  <td className={td}>Default slots</td>
                  <td className={td}>
                    50 custom emojis per server; servers with Nitro or Nitro Basic can add an
                    additional 50 animated custom emojis
                  </td>
                  <td className={td}>Discord Support</td>
                </tr>
              </tbody>
            </table>
          </div>
          <P>
            Two of those rows deserve attention because they are where most confusion starts. First,
            the file-size row: Discord publishes the same limit in two units. "256KB" in the support
            article and "256 KiB" in the developer documentation are not identical numbers — 256 KiB
            is 262,144 bytes, while 256 KB read as a decimal unit is 256,000 bytes. The safe way to
            handle this is to target the smaller number. A file under 256,000 bytes satisfies both
            readings, and the roughly 6 KB difference is rarely worth fighting for. If a compressor
            asks for a target size, entering 250 KB leaves a small margin for rounding in how tools
            and operating systems report file sizes, and that margin costs nothing visible at emoji
            scale.
          </P>
          <P>
            Second, the dimensions row: 128×128 is the upload size, not the size anyone sees.
            Discord scales the emoji down to 32×32 in chat, which means fine detail, thin lines, and
            small text in your source image will mostly disappear. It also means uploading larger
            than 128×128 buys nothing — the extra pixels are discarded, and for an animated GIF they
            inflate the file before Discord ever sees it. Design and export at 128×128, and judge
            the result at 32×32, because that is the size your server members will actually look at.
            An emoji that reads clearly at 32 pixels — one subject, bold shapes, strong contrast —
            will always beat a detailed image that happens to fit the byte limit.
          </P>
          <H2 id="static-emoji-why-they-almost-never-hit-the-limit">
            Static emoji: why they almost never hit the limit
          </H2>
          <P>
            A static emoji is a single still image, and a 128×128 PNG, JPEG, or WEBP of ordinary
            artwork is typically far below 256 KB. If a static upload is rejected for size, the
            cause is almost always that the file was exported at a much larger canvas — for example
            a 1024×1024 or 2048×2048 PNG straight from a drawing app or image generator. Resizing
            the export to 128×128 fixes that in one step. Choose PNG or WEBP when the emoji needs a
            transparent background, because JPEG cannot store transparency and will flatten your
            cut-out onto a solid box. Choose JPEG only for a full-bleed photographic square where
            transparency does not matter. Whatever format you pick, check the exported file's actual
            byte size rather than trusting the canvas size: dimensions tell you how many pixels
            there are, not how many bytes the encoder needed to describe them.
          </P>
          <H2 id="animated-emoji-the-limit-is-the-same-the-problem-is-different">
            Animated emoji: the limit is the same, the problem is different
          </H2>
          <P>
            An animated custom emoji is a GIF, and it must fit under the same 256 KB ceiling — but
            now that budget has to cover every frame of the animation, not one image. This is why
            animated emoji uploads fail so much more often than static ones. A short loop exported
            at 480×480 with dozens of frames can be several megabytes, and no amount of wishing
            makes it a 256 KB file. The fix is to reduce the three things that make a GIF heavy, in
            the order that loses the least quality.
          </P>
          <P>
            First, resize to 128×128 before doing anything else. Pixel count is the biggest lever in
            GIF file size, and every pixel above the upload size is wasted anyway. Second, shorten
            or thin the animation: trim the loop to the moment that matters, and if the frame rate
            is high, drop frames so the motion still reads at a lower rate — at 32×32 display size,
            viewers cannot see the difference between a very smooth loop and a moderately smooth
            one, but the byte count can. Third, compress what remains: reducing the colour palette
            and applying lossy GIF compression trade a small amount of visual fidelity for a large
            reduction in bytes, and at emoji scale that trade is usually invisible. If you want a
            tool that targets the byte limit directly instead of guessing slider values, use the{" "}
            <In to="/compress-gif-for-discord">Compress GIF for Discord tool</In> presets or set an
            exact 256 KB target with <In to="/compress-gif-to-256kb">compress GIF to 256KB tool</In>
            , then verify the downloaded file is under the limit before uploading.
          </P>
          <P>
            One more animated-emoji constraint is not about the file at all: slots. Discord's
            support article says every server can add up to 50 custom emojis by default, and servers
            with Nitro or Nitro Basic can add an additional 50 animated custom emojis. If your
            server has no animated slot available, a perfectly sized GIF will still not upload as an
            animated emoji — check Server Settings → Emoji to see which slots your server actually
            has before spending time compressing a file for a slot that does not exist.
          </P>
          <H2 id="emoji-limits-are-not-sticker-limits">Emoji limits are not sticker limits</H2>
          <P>
            Discord stickers are a separate system with separate numbers, and mixing the two up is a
            common cause of rejected uploads. A custom sticker must be exactly 320×320 pixels with a
            file size limit of 512 KB — Discord's own sticker upload guidance lists 320x320 exact
            resolution, PNG for static stickers, APNG or GIF for animated stickers, and a 512 KB
            maximum, and the developer documentation states the sticker file "must be a PNG, APNG,
            GIF, or Lottie JSON file, max 512 KiB". Every server starts with five custom sticker
            slots. So a sticker gets four times the pixels and twice the bytes of an emoji, but it
            cannot be used as a reaction or inline in text the way an emoji can. If your artwork
            needs the larger canvas, make it a sticker; if it needs to sit inside a sentence or
            under a message as a reaction, it has to live within the emoji limits. Preparing one
            export per system — 128×128 under 256 KB for emoji, 320×320 under 512 KB for sticker —
            is simpler than trying to make one file serve both.
          </P>
          <P>
            Note one inconsistency in Discord's own documentation, because it affects animated
            stickers: the developer documentation and Discord's sticker blog post list GIF as an
            accepted animated sticker format, while Discord's support FAQ for custom stickers
            describes PNG for static and APNG for animated stickers. If you upload an animated GIF
            sticker, test it in Discord's own upload flow rather than assuming either page is the
            final word.
          </P>
          <H2 id="why-discord-rejected-your-emoji-a-checklist">
            Why Discord rejected your emoji: a checklist
          </H2>
          <P>
            Work through these in order; they cover the failures that size alone does not explain.
          </P>
          <ol className="mt-4 list-decimal space-y-3 pl-6 leading-7 text-muted-foreground">
            <li>
              <strong className="text-foreground">
                The file is over the byte limit, even though it "looks" small.
              </strong>{" "}
              Check bytes, not the rounded size in a file manager. Aim under 256,000 bytes to
              satisfy both the KB and KiB readings of the limit.
            </li>
            <li>
              <strong className="text-foreground">The canvas is larger than 128×128.</strong>{" "}
              Especially for GIFs, oversized dimensions are the main reason the byte count explodes.
              Resize first, compress second.
            </li>
            <li>
              <strong className="text-foreground">The name is invalid.</strong> Emoji names need at
              least 2 characters and may contain only alphanumeric characters and underscores — no
              spaces, no hyphens.
            </li>
            <li>
              <strong className="text-foreground">There is no slot.</strong> The server may have
              used its 50 default emoji slots, or may have no animated slots. Compression cannot fix
              a slot problem.
            </li>
            <li>
              <strong className="text-foreground">The format is wrong for the job.</strong> A JPEG
              cannot hold transparency; a static format cannot animate. Use PNG or WEBP for a
              transparent still, GIF for animation.
            </li>
            <li>
              <strong className="text-foreground">You prepared a sticker, not an emoji.</strong> A
              320×320 file under 512 KB is a valid sticker spec and an invalid emoji spec. Re-export
              at emoji size.
            </li>
          </ol>
          <P>
            For the general workflow behind steps 1 and 2 — how resizing, frame reduction, and
            palette compression interact — the <In to="/gif-compressor">GIF compressor</In> tool
            applies the same levers to any GIF, and the Discord-specific presets are at{" "}
            <In to="/compress-gif-for-discord">Compress GIF for Discord tool</In>.
          </P>
          <H2 id="faq">FAQ</H2>
          <H3>What size should a Discord emoji be?</H3>
          <P>
            Upload at up to 128×128 pixels, in a file smaller than 256 KB. Discord displays the
            emoji at 32×32 pixels in chat, so judge readability at that size.
          </P>
          <H3>Is the limit 256 KB or 256 KiB?</H3>
          <P>
            Discord's support article says smaller than 256KB; its developer documentation says a
            maximum of 256 KiB, which is 262,144 bytes. Targeting under 256,000 bytes satisfies
            both.
          </P>
          <H3>Can a Discord emoji be animated?</H3>
          <P>
            Yes — animated custom emoji are GIFs under the same 256 KB ceiling. Discord's support
            article notes servers with Nitro or Nitro Basic can add an additional 50 animated custom
            emojis beyond the 50 default slots.
          </P>
          <H3>Why is my animated emoji so much bigger than a static one?</H3>
          <P>
            The byte budget covers every frame. Resize to 128×128 first, then trim or drop frames,
            then compress colours — in that order. An exact-target tool such as{" "}
            <In to="/compress-gif-to-256kb">compress GIF to 256KB tool</In> removes the guesswork.
          </P>
          <H3>What formats can I upload?</H3>
          <P>
            Discord support lists JPEG, PNG, GIF, and WEBP for custom emojis; the developer
            documentation also lists AVIF. Use PNG or WEBP for transparency, GIF for animation.
          </P>
          <H3>How is an emoji different from a sticker?</H3>
          <P>
            An emoji is up to 128×128 and under 256 KB and can be used inline and as a reaction. A
            sticker is exactly 320×320, up to 512 KB, sent as its own message element, and every
            server starts with five sticker slots.
          </P>
          <H2 id="sources-verified-december-12-2026">Sources (verified December 12, 2026)</H2>
          <ul className="mt-4 list-disc space-y-3 pl-6 leading-7 text-muted-foreground">
            <li>Discord Support — How to Add Emojis on Discord:</li>
          </ul>
          <P>
            <Cite href="https://support.discord.com/hc/en-us/articles/360041139231-How-to-Add-Emojis-on-Discord">
              https://support.discord.com/hc/en-us/articles/360041139231-How-to-Add-Emojis-on-Discord
            </Cite>{" "}
            (128x128 upload, 32x32 display, smaller than 256KB, formats, naming, 50 slots + 50
            animated with Nitro/Nitro Basic)
          </P>
          <ul className="mt-4 list-disc space-y-3 pl-6 leading-7 text-muted-foreground">
            <li>Discord Developer Documentation — Emoji Resource:</li>
          </ul>
          <P>
            <Cite href="https://docs.discord.com/developers/resources/emoji">
              https://docs.discord.com/developers/resources/emoji
            </Cite>{" "}
            (maximum file size 256 KiB; JPEG/PNG/GIF/WebP/AVIF uploads)
          </P>
          <ul className="mt-4 list-disc space-y-3 pl-6 leading-7 text-muted-foreground">
            <li>Discord — How to Create & Upload Your Own Stickers on Discord:</li>
          </ul>
          <P>
            <Cite href="https://Discord.com/blog/how-to-create-upload-your-own-stickers-on-discord">
              https://Discord.com/blog/how-to-create-upload-your-own-stickers-on-discord
            </Cite>{" "}
            (320x320 exact, PNG static, APNG/GIF animated, 512 KB max, five free slots)
          </P>
          <ul className="mt-4 list-disc space-y-3 pl-6 leading-7 text-muted-foreground">
            <li>Discord Developer Documentation — Sticker Resource:</li>
          </ul>
          <P>
            <Cite href="https://docs.discord.com/developers/resources/sticker#sticker-object">
              https://docs.discord.com/developers/resources/sticker#sticker-object
            </Cite>{" "}
            (PNG/APNG/GIF/Lottie JSON, max 512 KiB)
          </P>
          <ul className="mt-4 list-disc space-y-3 pl-6 leading-7 text-muted-foreground">
            <li>Discord Support — Custom Stickers FAQ:</li>
          </ul>
          <P>
            <Cite href="https://support.discord.com/hc/en-us/articles/4403089981975-Custom-Stickers-FAQ">
              https://support.discord.com/hc/en-us/articles/4403089981975-Custom-Stickers-FAQ
            </Cite>{" "}
            (five free sticker slots; PNG/APNG wording noted above)
          </P>
          <RelatedArticles current="/blog/discord-emoji-size-limit" />
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}

export default DiscordEmojiSizeLimit;
