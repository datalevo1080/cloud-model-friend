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
  ["is-there-a-gif-length-limit-in-discord-chat", "Is there a GIF length limit in Discord chat?"],
  ["how-long-can-a-discord-sticker-gif-be", "How long can a Discord sticker GIF be?"],
  ["how-long-can-an-animated-emoji-be", "How long can an animated emoji be?"],
  ["how-many-seconds-fit-under-20mb", "How many seconds fit under 20 MB?"],
  ["how-do-you-shorten-a-gif-for-discord", "How do you shorten a GIF for Discord?"],
  ["frequently-asked-questions", "Frequently asked questions"],
  ["the-short-version", "The short version"],
  ["sources-checked-december-15-2026", "Sources checked December 15, 2026"],
] as const;

function HowLongCanAGifBeOnDiscord() {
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
                How long can a GIF be on Discord
              </li>
            </ol>
          </nav>
          <h1 className="mt-6 text-4xl font-bold tracking-tight text-balance sm:text-5xl">
            How Long Can a GIF Be on Discord? Chat, Emoji &amp; Sticker
          </h1>
          <p className="mt-5 text-sm text-foreground">
            By{" "}
            <L to="/about" className="font-medium text-primary underline underline-offset-2">
              Shafiullah Tareen
            </L>
            , creator of ZipGIF · Published <time dateTime="2026-12-15">December 15, 2026</time>
          </p>
          <figure className="mt-8 overflow-hidden rounded-2xl border border-border bg-muted">
            <img
              src="/og-how-long-can-a-gif-be-on-discord.jpg"
              alt="How long a GIF can be on Discord: no published duration limit for chat or animated emoji, where file size binds, and a five-second cap for animated stickers, explained by ZipGIF"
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
            Discord publishes no duration limit for GIFs sent in chat or uploaded as animated emoji:
            file size is the binding limit, at 20 MB for free chat uploads and under 256 KB at up to
            128×128 pixels for emoji. Only animated stickers have a stated length cap: five seconds,
            at exactly 320×320 pixels and at most 512 KB.
          </P>
          <P>
            A long chat GIF is rejected when its frames add up to too many megabytes, not for being
            long. For GIF duration outside Discord, see{" "}
            <In to="/blog/how-long-can-a-gif-be">how long a GIF can be in general</In>.
          </P>
          <figure className="mt-8 overflow-hidden rounded-2xl border border-border bg-muted">
            <img
              src="/blog/how-long-can-a-gif-be-on-discord-limits.svg"
              alt="Cards showing Discord GIF duration rules by destination: chat has no published duration limit and a 20 MB free file limit, animated emoji has no published duration cap and must be under 256 KB at up to 128 by 128 pixels, and animated stickers are capped at five seconds, exactly 320 by 320 pixels and at most 512 KB"
              width={960}
              height={540}
              loading="lazy"
              decoding="async"
              className="w-full"
            />
            <figcaption className="px-4 py-3 text-sm text-muted-foreground">
              Only stickers carry a published seconds cap. Chat and emoji are governed by file size.
            </figcaption>
          </figure>
          <H2 id="is-there-a-gif-length-limit-in-discord-chat">
            Is there a GIF length limit in Discord chat?
          </H2>
          <P>
            No duration limit is published for chat attachments. Discord&apos;s file guidance sets
            the limit in megabytes instead: 20 MB per file on a free account, with higher chat
            allowances for Nitro Basic and Nitro. It does not say that a chat GIF must stop after a
            particular number of seconds.
          </P>
          <P>
            In practice, duration still decides whether the file fits. Every extra second adds more
            frames, and every frame adds data. A short, narrow GIF can run far longer than a wide,
            detailed one before reaching 20 MB. Conversely, a visually busy GIF can exceed the limit
            in only a few seconds. The upload check therefore feels like a length limit, even though
            the stated rule is size.
          </P>
          <div className="mt-6 overflow-x-auto rounded-xl border border-border">
            <table className="w-full min-w-[680px] text-sm">
              <thead>
                <tr>
                  <th scope="col" className={th}>
                    Destination
                  </th>
                  <th scope="col" className={th}>
                    Duration rule
                  </th>
                  <th scope="col" className={th}>
                    File size
                  </th>
                  <th scope="col" className={th}>
                    Pixels
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={td}>Chat, free account</td>
                  <td className={td}>No published duration limit</td>
                  <td className={td}>20 MB per file</td>
                  <td className={td}>No fixed size</td>
                </tr>
                <tr>
                  <td className={td}>Custom animated emoji</td>
                  <td className={td}>No published duration cap</td>
                  <td className={td}>Under 256 KB</td>
                  <td className={td}>Up to 128×128 px, square</td>
                </tr>
                <tr>
                  <td className={td}>Animated sticker</td>
                  <td className={td}>Maximum 5 seconds</td>
                  <td className={td}>Maximum 512 KB</td>
                  <td className={td}>Exactly 320×320 px</td>
                </tr>
              </tbody>
            </table>
          </div>
          <P>
            <em>
              Checked against Discord&apos;s official support and developer documentation on
              December 15, 2026. Sources are at the end.
            </em>
          </P>
          <P>
            Once the GIF is the right size, the upload route is covered in{" "}
            <In to="/blog/how-to-upload-gifs-to-discord">how to upload GIFs to Discord</In>.
          </P>
          <H2 id="how-long-can-a-discord-sticker-gif-be">How long can a Discord sticker GIF be?</H2>
          <P>
            Five seconds at most. Discord&apos;s developer documentation describes animated stickers
            as lasting up to five seconds, with a maximum file size of 512 KB and dimensions of
            exactly 320×320 pixels. Unlike chat, a sticker can fail on duration even when the file
            is small enough.
          </P>
          <P>
            The size budget is tight as well. As arithmetic only — not a measured test — five
            seconds at 12 frames per second is 5 × 12 = 60 frames. Dividing a 512 KiB budget by 60
            gives roughly 8.5 KiB per frame. At 20 frames per second, the same five seconds holds
            100 frames, or about 5.1 KiB per frame. Simple shapes, limited movement and a clean
            background therefore suit stickers better than detailed video.
          </P>
          <P>
            Shorter than five seconds is not enough on its own: duration, dimensions and file size
            are three separate checks.
          </P>
          <H2 id="how-long-can-an-animated-emoji-be">How long can an animated emoji be?</H2>
          <P>
            Discord publishes no seconds cap for animated emoji. The binding rules are that the file
            must be under 256 KB and no larger than 128×128 pixels. A longer emoji is allowed by the
            stated duration rules, but it has to share that small 256 KB budget across more frames.
          </P>
          <figure className="mt-8 overflow-hidden rounded-2xl border border-border bg-muted">
            <img
              src="/blog/how-long-can-a-gif-be-on-discord-frames.svg"
              alt="Diagram showing that frame count equals seconds multiplied by frames per second: two seconds at fifteen frames per second equals thirty frames, and a 256 KiB emoji budget divided by thirty frames allows about 8.5 KiB per frame"
              width={960}
              height={540}
              loading="lazy"
              decoding="async"
              className="w-full"
            />
            <figcaption className="px-4 py-3 text-sm text-muted-foreground">
              Frames = seconds × frames per second. More frames means fewer bytes available for each
              one.
            </figcaption>
          </figure>
          <P>
            Take a two-second emoji at 15 frames per second. The arithmetic is 2 × 15 = 30 frames,
            and 256 KiB ÷ 30 is about 8.5 KiB per frame. Stretch the same idea to four seconds at 15
            frames per second and it becomes 60 frames, leaving roughly 4.3 KiB per frame. These
            figures are arithmetic, not measured results: real GIF frames vary in size, and
            compression does not divide a file evenly.
          </P>
          <P>
            That is why successful animated emoji are usually brief loops with bold shapes. If the
            joke needs several seconds, chat or a sticker may be the better destination. If it must
            be an emoji, shorten the loop first, simplify the movement, and only then chase the
            final kilobytes.
          </P>
          <H2 id="how-many-seconds-fit-under-20mb">How many seconds fit under 20 MB?</H2>
          <P>
            There is no single answer, because seconds alone do not determine file size. Width,
            height, frame rate, colour detail and movement all change the bytes per frame. The table
            below is illustrative arithmetic using an approximate 20,000 KiB budget; it is not a set
            of measured Discord uploads.
          </P>
          <div className="mt-6 overflow-x-auto rounded-xl border border-border">
            <table className="w-full min-w-[680px] text-sm">
              <thead>
                <tr>
                  <th scope="col" className={th}>
                    Frame rate
                  </th>
                  <th scope="col" className={th}>
                    At 50 KiB/frame
                  </th>
                  <th scope="col" className={th}>
                    At 100 KiB/frame
                  </th>
                  <th scope="col" className={th}>
                    At 200 KiB/frame
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={td}>10 fps</td>
                  <td className={td}>About 40 seconds</td>
                  <td className={td}>About 20 seconds</td>
                  <td className={td}>About 10 seconds</td>
                </tr>
                <tr>
                  <td className={td}>15 fps</td>
                  <td className={td}>About 27 seconds</td>
                  <td className={td}>About 13 seconds</td>
                  <td className={td}>About 7 seconds</td>
                </tr>
                <tr>
                  <td className={td}>25 fps</td>
                  <td className={td}>About 16 seconds</td>
                  <td className={td}>About 8 seconds</td>
                  <td className={td}>About 4 seconds</td>
                </tr>
              </tbody>
            </table>
          </div>
          <P>
            The method is duration × frames per second × assumed KiB per frame. For example, 10
            seconds at 15 fps and an assumed 100 KiB per frame gives 10 × 15 × 100 = 15,000 KiB,
            below the approximate budget. At an assumed 200 KiB per frame, the same GIF would be
            30,000 KiB and too large. Always check the finished file rather than trusting an
            estimate.
          </P>
          <H2 id="how-do-you-shorten-a-gif-for-discord">How do you shorten a GIF for Discord?</H2>
          <P>
            Trim first, then reduce width, then lower the frame rate. That order removes whole
            frames before sacrificing sharpness or smoothness.
          </P>
          <ol className="mt-4 list-decimal space-y-3 pl-6 leading-7 text-muted-foreground">
            <li>
              <strong className="text-foreground">Trim the dead time.</strong> Use the{" "}
              <In to="/gif-trimmer">ZIPGIF GIF trimmer</In> to keep the reaction, punchline or loop
              and remove pauses at either end. For a sticker, trim to five seconds or less before
              doing anything else.
            </li>
            <li>
              <strong className="text-foreground">Reduce the width.</strong> Chat GIFs rarely need
              to be as wide as the source video. Emoji must be no larger than 128×128 pixels, while
              stickers must be exactly 320×320.
            </li>
            <li>
              <strong className="text-foreground">Lower the frame rate if needed.</strong> Fewer
              frames per second means fewer frames to store. The{" "}
              <In to="/gif-speed-changer">GIF speed changer</In> can help when playback speed,
              rather than the chosen section, is the problem.
            </li>
            <li>
              <strong className="text-foreground">Compress for the destination.</strong> Finish with
              the <In to="/compress-gif-for-discord">Discord GIF compressor</In> and verify the
              final size: under 20 MB for free chat, under 256 KB for emoji, or at most 512 KB for a
              sticker.
            </li>
          </ol>
          <P>
            Avoid speeding a long GIF up to fit the sticker cap: it can become unreadable and does
            not reduce the frame count.
          </P>
          <H2 id="frequently-asked-questions">Frequently asked questions</H2>
          <H3>Can a Discord chat GIF be longer than five seconds?</H3>
          <P>
            Yes. The five-second cap applies to animated stickers, not chat attachments. A chat GIF
            must fit the account&apos;s file-size limit — 20 MB free — but Discord publishes no
            separate chat duration limit.
          </P>
          <H3>Can an animated Discord emoji be longer than five seconds?</H3>
          <P>
            No published emoji duration cap prevents it, provided the file stays under 256 KB and
            within 128×128 pixels. In practice, extra seconds make that size budget much harder to
            meet.
          </P>
          <H3>What happens if a sticker GIF is 5.1 seconds?</H3>
          <P>
            It exceeds the stated five-second maximum, so trim it to five seconds or less. Also
            confirm that it is exactly 320×320 pixels and no larger than 512 KB before uploading.
          </P>
          <H3>Does Nitro let stickers or emoji run longer?</H3>
          <P>
            Nitro raises chat attachment allowances; it does not change the sticker five-second cap,
            the 512 KB sticker maximum or the under-256 KB emoji limit described here.
          </P>
          <H3>Why was my short GIF rejected?</H3>
          <P>
            Short does not always mean small. High dimensions, a high frame rate and detailed
            movement can produce a large file in a few seconds. Check file size and pixel dimensions
            for the destination, then trim, resize and compress in that order.
          </P>
          <H2 id="the-short-version">The short version</H2>
          <P>
            For chat, ask “Is it under 20 MB?” rather than “How many seconds is it?” For emoji, ask
            whether it is under 256 KB at up to 128×128 pixels. For stickers, all three limits
            apply: five seconds maximum, exactly 320×320 pixels and at most 512 KB.
          </P>
          <P>
            Start with the <In to="/gif-trimmer">GIF trimmer</In>, then use the{" "}
            <In to="/compress-gif-for-discord">Discord compressor</In> for the destination you
            actually intend to use.
          </P>
          <H2 id="sources-checked-december-15-2026">Sources checked December 15, 2026</H2>
          <ul className="mt-4 list-disc space-y-3 pl-6 leading-7 text-muted-foreground">
            <li>
              Discord Support,{" "}
              <Cite href="https://support.discord.com/hc/en-us/articles/25444343291031-File-Attachments-FAQ">
                File Attachments FAQ
              </Cite>{" "}
              — chat file-size limits, including 20 MB for free accounts.
            </li>
            <li>
              Discord Developer Docs,{" "}
              <Cite href="https://docs.discord.com/developers/resources/sticker#sticker-object">
                Sticker Resource
              </Cite>{" "}
              — animated stickers up to five seconds, exactly 320×320 pixels, maximum 512 KB.
            </li>
            <li>
              Discord Developer Docs,{" "}
              <Cite href="https://docs.discord.com/developers/resources/emoji">Emoji Resource</Cite>{" "}
              — custom emoji requirements, including under 256 KB and up to 128×128 pixels.
            </li>
          </ul>
          <RelatedArticles current="/blog/how-long-can-a-gif-be-on-discord" />
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}

export default HowLongCanAGifBeOnDiscord;
