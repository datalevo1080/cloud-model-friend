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
  ["what-are-the-discord-gif-limits", "What are the Discord GIF limits?"],
  ["can-you-make-a-gif-inside-discord", "Can you make a GIF inside Discord?"],
  ["how-do-you-send-your-own-gif-in-discord-chat", "How do you send your own GIF in Discord chat?"],
  [
    "how-do-you-make-a-custom-animated-emoji-for-discord",
    "How do you make a custom animated emoji for Discord?",
  ],
  ["how-do-you-make-a-discord-sticker-from-a-gif", "How do you make a Discord sticker from a GIF?"],
  ["what-mistakes-make-discord-reject-a-gif", "What mistakes make Discord reject a GIF?"],
  ["frequently-asked-questions", "Frequently asked questions"],
  ["make-the-gif-then-match-it-to-the-job", "Make the GIF, then match it to the job"],
  ["sources-checked-december-13-2026", "Sources checked December 13, 2026"],
] as const;

function HowToMakeAGifOnDiscord() {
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
                How to make a GIF on Discord
              </li>
            </ol>
          </nav>
          <h1 className="mt-6 text-4xl font-bold tracking-tight text-balance sm:text-5xl">
            How to Make a GIF on Discord: Chat, Emoji & Sticker (2026)
          </h1>
          <p className="mt-5 text-sm text-foreground">
            By{" "}
            <L to="/about" className="font-medium text-primary underline underline-offset-2">
              Shafiullah Tareen
            </L>
            , creator of ZipGIF · Published <time dateTime="2026-12-13">December 13, 2026</time>
          </p>
          <figure className="mt-8 overflow-hidden rounded-2xl border border-border bg-muted">
            <img
              src="/og-how-to-make-a-gif-on-discord.jpg"
              alt="How to make a GIF on Discord: chat GIF, 128 by 128 animated emoji under 256 KB, and 320 by 320 sticker under 512 KB, explained by ZipGIF"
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
            Discord has no built-in GIF maker, so make the GIF first, then add it for your job.
            Chat: use the GIF picker or upload under 20 MB free. Custom animated emoji: square GIF,
            up to 128×128 pixels, under 256 KB. Sticker: exactly 320×320 pixels, at most 512 KB.
          </P>
          <P>
            “Make a GIF on Discord” is three jobs with three limits, and a chat GIF can be far too
            large as an emoji. This guide covers all three. Already rejected? Start with our{" "}
            <In to="/compress-gif-for-discord">Discord GIF compressor</In>.
          </P>
          <H2 id="what-are-the-discord-gif-limits">What are the Discord GIF limits?</H2>
          <P>
            The limit depends on where the GIF will live, not just on the file. Check this table
            before you export anything.
          </P>
          <div className="mt-6 overflow-x-auto rounded-xl border border-border">
            <table className="w-full min-w-[640px] text-sm">
              <thead>
                <tr>
                  <th scope="col" className={th}>
                    Where it goes
                  </th>
                  <th scope="col" className={th}>
                    File limit
                  </th>
                  <th scope="col" className={th}>
                    Pixel size
                  </th>
                  <th scope="col" className={th}>
                    Format
                  </th>
                  <th scope="col" className={th}>
                    Who can add it
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={td}>Chat message, free account</td>
                  <td className={td}>20 MB per file</td>
                  <td className={td}>No fixed size; about 480 px wide is a good start</td>
                  <td className={td}>GIF upload, or a GIF from the picker</td>
                  <td className={td}>Anyone who can post and attach files there</td>
                </tr>
                <tr>
                  <td className={td}>Custom animated emoji</td>
                  <td className={td}>
                    Under 256 KB (help centre); 256 KiB maximum (developer docs)
                  </td>
                  <td className={td}>Up to 128×128 px, square</td>
                  <td className={td}>GIF for animation</td>
                  <td className={td}>Server owner or Create Expressions permission</td>
                </tr>
                <tr>
                  <td className={td}>Custom sticker</td>
                  <td className={td}>512 KB maximum (help centre); 512 KiB (developer docs)</td>
                  <td className={td}>Exactly 320×320 px</td>
                  <td className={td}>
                    Help centre: PNG static, APNG animated; developer docs also list GIF
                  </td>
                  <td className={td}>Server owner or Create Expressions; desktop/web only</td>
                </tr>
              </tbody>
            </table>
          </div>
          <P>
            <em>
              Checked against Discord's official support and developer documentation on December 13,
              2026. Sources are at the end.
            </em>
          </P>
          <P>
            Note: 256 KiB is 262,144 bytes, so aiming just under a decimal 256 KB leaves a safety
            margin. And the free chat limit really is 20 MB now — Discord's File Attachments FAQ
            says it rose from 10 MB in August 2026, so 8 MB/10 MB guides are outdated. Discord is
            also experimenting with limits for some users; your account's number counts.
          </P>
          <H2 id="can-you-make-a-gif-inside-discord">Can you make a GIF inside Discord?</H2>
          <P>
            No — Discord lets you search for and send GIFs, but not create or edit them. On desktop,
            click the <strong className="text-foreground">GIF</strong> icon beside the emoji picker
            in the message bar, then search or browse categories. On mobile, tap the message box,
            tap the emoji icon, and open the <strong className="text-foreground">GIF</strong> tab.
            Selecting a GIF sends it. On desktop or in the browser you can also star a GIF to save
            it under Favorites in the picker.
          </P>
          <P>
            If your usual reaction is harder to find, the library changed. The picker previously
            used Tenor; Google shut down the Tenor API for outside apps on June 30, 2026, and
            Discord's search reportedly moved to Klipy (“Search Klipy”). Discord's help article
            names no provider and we found no official announcement, so treat that as reported, not
            Discord-confirmed. Search by what happens in the GIF, and star favourites.
          </P>
          <P>For your own clip or server in-joke, make the file and upload it.</P>
          <H2 id="how-do-you-send-your-own-gif-in-discord-chat">
            How do you send your own GIF in Discord chat?
          </H2>
          <P>
            Upload it as an attachment, like a photo: click or tap the{" "}
            <strong className="text-foreground">plus sign</strong> in the message box, choose{" "}
            <strong className="text-foreground">Upload a File</strong>, select the GIF, add a
            message if you like, and send. Several GIFs in one message display together as a mosaic.
          </P>
          <P>Starting from a video clip instead?</P>
          <ol className="mt-4 list-decimal space-y-3 pl-6 leading-7 text-muted-foreground">
            <li>
              Open ZIPGIF's <In to="/video-to-gif">video-to-GIF converter</In> and choose your clip.
            </li>
            <li>
              Trim to <strong className="text-foreground">2–5 seconds</strong>. Short loops react
              better and make smaller files.
            </li>
            <li>
              Export at about <strong className="text-foreground">480 pixels wide</strong> and{" "}
              <strong className="text-foreground">12–15 fps</strong> first. That reads clearly in a
              channel without wasting megabytes.
            </li>
            <li>
              Check the file is under <strong className="text-foreground">20 MB</strong> on a free
              account. Most short clips at these settings land far below it.
            </li>
            <li>Upload with the plus button, or drag the file into the message box on desktop.</li>
          </ol>
          <P>
            Over 20 MB? Compress the GIF rather than starting over: shorten it first, then reduce
            width toward 320 px, then frame rate toward 10 fps. Cutting a second removes every frame
            in that second, so duration usually saves the most size for the least visible loss. Our{" "}
            <In to="/compress-gif-for-discord">
              compressor for Discord's chat, emoji and sticker limits
            </In>{" "}
            lets you pick the destination instead of guessing a percentage.
          </P>
          <P>
            Phone note: since August 2026 Discord checks your file's size before its own
            compression, on mobile and desktop — Android users may hit the limit more often despite
            the higher number. Judge by the size on your device.
          </P>
          <H2 id="how-do-you-make-a-custom-animated-emoji-for-discord">
            How do you make a custom animated emoji for Discord?
          </H2>
          <P>
            Make a square GIF no larger than 128×128 pixels and smaller than 256 KB, then upload it
            in <strong className="text-foreground">Server Settings → Emoji</strong>. You must own
            the server or have <strong className="text-foreground">Create Expressions</strong>{" "}
            permission. Discord's help centre says emoji can be uploaded at up to 128×128 pixels for
            best resolution, are resized for display, and must be smaller than 256 KB; its developer
            docs state the cap as 256 KiB maximum and call the upload the 128×128 emoji image.
          </P>
          <P>Settings that reliably fit:</P>
          <ol className="mt-4 list-decimal space-y-3 pl-6 leading-7 text-muted-foreground">
            <li>
              <strong className="text-foreground">Length:</strong> 1–2 seconds, one simple movement,
              plain background. Busy scenes cost colours and frames.
            </li>
            <li>
              <strong className="text-foreground">Crop:</strong> square (1:1), subject filling the
              frame. Emoji display small; empty space makes the subject vanish.
            </li>
            <li>
              <strong className="text-foreground">Size:</strong> resize to{" "}
              <strong className="text-foreground">128×128 pixels</strong>. Larger only gives Discord
              pixels to discard while inflating your file.
            </li>
            <li>
              <strong className="text-foreground">Frame rate:</strong> about{" "}
              <strong className="text-foreground">10–12 fps</strong>. At 12 fps a two-second loop is
              24 frames, leaving roughly 10 KiB per frame inside 256 KiB — which is why long,
              smooth, detailed clips almost never fit as emoji.
            </li>
            <li>
              <strong className="text-foreground">Compress to target:</strong> use the{" "}
              <In to="/compress-gif-to-256kb">256 KB GIF compressor</In>, then verify the result is
              genuinely under 256 KB.
            </li>
            <li>
              <strong className="text-foreground">Upload and name it:</strong> Server Settings →
              Emoji. Names need at least two characters, using only letters, numbers and underscores
              — that is what members type between colons.
            </li>
            <li>
              <strong className="text-foreground">Test it:</strong> send the emoji alone to see the
              enlarged version, and inside a sentence to check it reads at text size.
            </li>
          </ol>
          <P>
            Desktop/browser alternative: Emoji Studio (emoji picker →{" "}
            <strong className="text-foreground">Add Emoji</strong> → adjust, name, pick server,{" "}
            <strong className="text-foreground">Upload Emoji</strong>). Not on mobile, and it does
            not waive the 256 KB limit.
          </P>
          <P>
            Slots/access: 50 custom emojis by default; Discord says Nitro/Nitro Basic servers can
            add 50 more animated ones. Without Nitro, an emoji works only in its own server. See our{" "}
            <In to="/blog/discord-emoji-size-limit">Discord emoji size limit guide</In>.
          </P>
          <H2 id="how-do-you-make-a-discord-sticker-from-a-gif">
            How do you make a Discord sticker from a GIF?
          </H2>
          <P>
            Make the artwork exactly 320×320 pixels, keep it at or under 512 KB, and upload in{" "}
            <strong className="text-foreground">Server Settings → Stickers</strong> on desktop or
            web — sticker management is not available in the mobile apps. Every server starts with
            five free sticker slots, with more at higher Boost levels. You need to be the owner or
            have Create Expressions, enter a name, and choose a related Unicode emoji for
            suggestions. A short description is optional but recommended for screen-reader users.
          </P>
          <P>
            Format rules need care, because Discord's own pages differ. Its “Tips for Sticker
            Creators” article lists <strong className="text-foreground">APNG</strong> for animated
            stickers and <strong className="text-foreground">PNG</strong> for static, 512 KB
            maximum, 320×320 pixels exactly. Its developer documentation says a sticker file “must
            be a PNG, APNG, GIF, or Lottie JSON file, max 512 KiB”, lists GIF as an accepted format,
            and limits animated stickers to five seconds at 320×320. A Discord blog post on
            uploading stickers likewise lists APNG or GIF for animated stickers.
          </P>
          <P>
            Safe reading: APNG is what Discord tells creators to use. GIF is accepted in the
            developer docs, but if a GIF sticker fails, convert to APNG. Either way 320×320 is
            exact, animated stickers stay within five seconds, and the subject should fill the frame
            (stickers render about 160×160 in desktop chat).
          </P>
          <P>
            Our guide on{" "}
            <In to="/blog/how-to-make-a-gif-into-a-sticker">turning a GIF into a sticker</In> covers
            resizing; compression logic matches emoji with twice the budget: shorten, cut
            frames/colours, verify size.
          </P>
          <H2 id="what-mistakes-make-discord-reject-a-gif">
            What mistakes make Discord reject a GIF?
          </H2>
          <ul className="mt-4 list-disc space-y-3 pl-6 leading-7 text-muted-foreground">
            <li>
              <strong className="text-foreground">Chat GIF reused as emoji.</strong> A 4 MB chat GIF
              is about sixteen times the 256 KB emoji limit. Resize to 128×128 and compress to the
              emoji target.
            </li>
            <li>
              <strong className="text-foreground">Old limits.</strong> 8 MB and 10 MB free-chat
              figures predate August 2026. But the emoji (256 KB) and sticker (512 KB) limits did
              not rise with the chat limit.
            </li>
            <li>
              <strong className="text-foreground">Too long, too smooth.</strong> Duration × frame
              rate is your frame count. Five seconds at 24 fps is 120 frames sharing 256 KB. Shorten
              before destroying quality.
            </li>
            <li>
              <strong className="text-foreground">Wrong shape.</strong> Emoji: square, at most
              128×128. Stickers: exactly 320×320. “Close enough” means blur or rejection.
            </li>
            <li>
              <strong className="text-foreground">Permissions and slots.</strong> No upload option
              usually means no Create Expressions permission, sticker management attempted on
              mobile, or no free slots. Compression cannot fix permissions.
            </li>
            <li>
              <strong className="text-foreground">Expecting Discord to shrink it.</strong> Discord
              checks your file's size before its own compression, on mobile and desktop. The size on
              your device counts.
            </li>
          </ul>
          <H2 id="frequently-asked-questions">Frequently asked questions</H2>
          <H3>Can I make a GIF directly in Discord?</H3>
          <P>
            No. The picker sends existing GIFs and you can upload files, but Discord has no GIF
            maker. Convert a clip first (e.g. ZIPGIF's video-to-GIF tool), then upload to chat — or
            as an emoji/sticker if it meets those limits.
          </P>
          <H3>What size GIF can I upload to Discord for free?</H3>
          <P>
            Up to 20 MB per file in chat on a free account, since Discord raised the limit from 10
            MB in August 2026. Nitro Basic allows 50 MB and Nitro up to 1 GB for attachments. Those
            limits do not change the separate 256 KB emoji or 512 KB sticker caps.
          </P>
          <H3>Why did my animated emoji fail to upload?</H3>
          <P>
            Usually size: under 256 KB, up to 128×128. Shorten to 1–2 seconds, crop square, resize,
            lower frame rate, compress to a 256 KB target. If size is fine, check Create Expressions
            permission and animated slots.
          </P>
          <H3>Can a Discord sticker be a GIF?</H3>
          <P>
            Discord's pages differ. Its creator help article lists APNG (animated) and PNG (static),
            exactly 320×320, 512 KB maximum. Its developer docs also list GIF as accepted, max 512
            KiB, animated stickers within five seconds. APNG is safest; if a GIF upload fails,
            convert to APNG.
          </P>
          <H3>Do I need Nitro to use GIFs on Discord?</H3>
          <P>
            No. Anyone can use the picker, upload GIFs up to the free 20 MB limit, and use a
            server's custom emoji and stickers inside that server. Nitro mainly adds larger uploads
            and using custom emoji and stickers across other servers and DMs.
          </P>
          <H3>Why can't I find my favourite GIF in the picker anymore?</H3>
          <P>
            The library changed: Discord used Tenor until Google shut down its API on June 30, 2026;
            search reportedly moved to Klipy. Describe the action/emotion, and star GIFs you reuse.
          </P>
          <H2 id="make-the-gif-then-match-it-to-the-job">Make the GIF, then match it to the job</H2>
          <P>
            Separate the three jobs and the task gets simple. Chat: picker, or upload under 20 MB.
            Animated emoji: square, 128×128, under 256 KB. Sticker: exactly 320×320, at most 512 KB,
            APNG for safety.
          </P>
          <P>
            Start with the <In to="/compress-gif-for-discord">ZIPGIF Discord compressor</In>, choose
            your destination, and check the final size before uploading. Go deeper:{" "}
            <In to="/blog/discord-emoji-size-limit">Discord emoji size limit</In> or{" "}
            <In to="/blog/how-to-make-a-gif-into-a-sticker">how to make a GIF into a sticker</In>.
          </P>
          <H2 id="sources-checked-december-13-2026">Sources checked December 13, 2026</H2>
          <ul className="mt-4 list-disc space-y-3 pl-6 leading-7 text-muted-foreground">
            <li>
              Discord Support,{" "}
              <Cite href="https://support.discord.com/hc/en-us/articles/360021235192-Sending-GIFs-on-Discord">
                Sending GIFs on Discord
              </Cite>
            </li>
            <li>
              Discord Support,{" "}
              <Cite href="https://support.discord.com/hc/en-us/articles/25444343291031-File-Attachments-FAQ">
                File Attachments FAQ
              </Cite>{" "}
              — 20 MB free since August 2026.
            </li>
            <li>
              Discord Support,{" "}
              <Cite href="https://support.discord.com/hc/en-us/articles/360041139231-How-to-Add-Emojis-on-Discord">
                How to Add Emojis on Discord
              </Cite>
            </li>
            <li>
              Discord Developer Docs,{" "}
              <Cite href="https://docs.discord.com/developers/resources/emoji">Emoji Resource</Cite>{" "}
              — 256 KiB, 128×128.
            </li>
            <li>
              Discord Support,{" "}
              <Cite href="https://support.discord.com/hc/en-us/articles/4402687377815">
                Tips for Sticker Creators FAQ
              </Cite>{" "}
              — APNG/PNG, 512 KB, 320×320.
            </li>
            <li>
              Discord Support,{" "}
              <Cite href="https://support.discord.com/hc/en-us/articles/4403089981975-Custom-Stickers-FAQ">
                Custom Stickers FAQ
              </Cite>
            </li>
            <li>
              Discord Developer Docs,{" "}
              <Cite href="https://docs.discord.com/developers/resources/sticker#sticker-object">
                Sticker Resource
              </Cite>{" "}
              — GIF listed, 512 KiB, five seconds.
            </li>
            <li>
              VaultCord,{" "}
              <Cite href="https://www.vaultcord.wtf/why-did-discord-switch-to-klipy">
                Why Did Discord Switch to Klipy From Tenor?
              </Cite>{" "}
              — reported, no official Discord announcement found.
            </li>
          </ul>
          <RelatedArticles current="/blog/how-to-make-a-gif-on-discord" />
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}

export default HowToMakeAGifOnDiscord;
