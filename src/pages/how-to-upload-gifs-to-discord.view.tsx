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
  ["what-are-the-upload-limits-for-each-destination", "What are the upload limits for each destination?"],
  ["how-do-you-upload-a-gif-to-discord-chat-on-desktop", "How do you upload a GIF to Discord chat on desktop?"],
  ["how-do-you-upload-a-gif-to-discord-chat-on-mobile", "How do you upload a GIF to Discord chat on mobile?"],
  ["how-do-you-upload-a-gif-as-a-custom-emoji", "How do you upload a GIF as a custom emoji?"],
  ["how-do-you-upload-a-gif-as-a-sticker", "How do you upload a GIF as a sticker?"],
  ["why-did-my-gif-upload-fail", "Why did my GIF upload fail?"],
  ["frequently-asked-questions", "Frequently asked questions"],
  ["upload-it-once-at-the-right-size", "Upload it once, at the right size"],
  ["sources-checked-december-14-2026", "Sources checked December 14, 2026"],
] as const;

function HowToUploadGifsToDiscord() {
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
                How to upload GIFs to Discord
              </li>
            </ol>
          </nav>
          <h1 className="mt-6 text-4xl font-bold tracking-tight text-balance sm:text-5xl">
            How to Upload GIFs to Discord: Chat, Emoji & Stickers
          </h1>
          <p className="mt-5 text-sm text-foreground">
            By{" "}
            <L to="/about" className="font-medium text-primary underline underline-offset-2">
              Shafiullah Tareen
            </L>
            , creator of ZipGIF · Published <time dateTime="2026-12-14">December 14, 2026</time>
          </p>
          <figure className="mt-8 overflow-hidden rounded-2xl border border-border bg-muted">
            <img
              src="/og-how-to-upload-gifs-to-discord.jpg"
              alt="How to upload GIFs to Discord: chat upload up to 20 MB free, animated emoji under 256 KB, and sticker at 320 by 320 pixels under 512 KB, explained by ZipGIF"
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
            To upload a GIF to Discord chat, use the plus button beside the message box and choose
            your file: free accounts allow 20 MB per file. Animated emoji go through Server
            Settings → Emoji and must be under 256 KB. Stickers go through Server Settings →
            Stickers, at exactly 320×320 pixels and 512 KB maximum.
          </P>
          <P>
            The same GIF can upload happily to chat yet be rejected as an emoji, because each
            destination has its own limit. Still need to create the GIF? Start with{" "}
            <In to="/blog/how-to-make-a-gif-on-discord">how to make a GIF on Discord</In>.
          </P>
          <figure className="mt-8 overflow-hidden rounded-2xl border border-border bg-muted">
            <img
              src="/blog/how-to-upload-gifs-to-discord-routes.svg"
              alt="Diagram of the three Discord GIF upload routes: chat via the plus button up to 20 MB free, custom emoji via Server Settings under 256 KB, and stickers via Server Settings at 320 by 320 pixels under 512 KB"
              width={960}
              height={540}
              loading="lazy"
              decoding="async"
              className="w-full"
            />
            <figcaption className="px-4 py-3 text-sm text-muted-foreground">
              Three destinations, three upload routes and three very different size limits.
            </figcaption>
          </figure>
          <H2 id="what-are-the-upload-limits-for-each-destination">
            What are the upload limits for each destination?
          </H2>
          <P>
            Chat allows megabytes, while emoji and stickers allow only kilobytes — check your
            destination in this table before uploading anything.
          </P>
          <div className="mt-6 overflow-x-auto rounded-xl border border-border">
            <table className="w-full min-w-[640px] text-sm">
              <thead>
                <tr>
                  <th scope="col" className={th}>
                    Destination
                  </th>
                  <th scope="col" className={th}>
                    File limit
                  </th>
                  <th scope="col" className={th}>
                    Pixel size
                  </th>
                  <th scope="col" className={th}>
                    Who can upload
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={td}>Chat, free account</td>
                  <td className={td}>20 MB per file (since August 2026; was 10 MB)</td>
                  <td className={td}>No fixed size</td>
                  <td className={td}>Anyone who can post and attach files there</td>
                </tr>
                <tr>
                  <td className={td}>Chat, Nitro Basic / Nitro</td>
                  <td className={td}>50 MB / up to 1 GB per file</td>
                  <td className={td}>No fixed size</td>
                  <td className={td}>The subscribed account</td>
                </tr>
                <tr>
                  <td className={td}>Custom animated emoji</td>
                  <td className={td}>Under 256 KB</td>
                  <td className={td}>Up to 128×128 px, square</td>
                  <td className={td}>Server owner or Create Expressions permission</td>
                </tr>
                <tr>
                  <td className={td}>Custom sticker</td>
                  <td className={td}>512 KB maximum</td>
                  <td className={td}>Exactly 320×320 px</td>
                  <td className={td}>Server owner or Create Expressions; desktop/web only</td>
                </tr>
              </tbody>
            </table>
          </div>
          <P>
            <em>
              Checked against Discord's official support and developer documentation on December 14,
              2026. Sources are at the end.
            </em>
          </P>
          <P>
            Discord checks your file's size before its own compression, so the size on your
            device counts. Picker GIFs are not uploads at all — they are links, so no limit
            applies.
          </P>
          <H2 id="how-do-you-upload-a-gif-to-discord-chat-on-desktop">
            How do you upload a GIF to Discord chat on desktop?
          </H2>
          <P>
            Click the plus button in the message box, choose your GIF, and send — or simply drag
            the file into Discord.
          </P>
          <ol className="mt-4 list-decimal space-y-3 pl-6 leading-7 text-muted-foreground">
            <li>
              Open the channel or direct message, then click the{" "}
              <strong className="text-foreground">plus sign</strong> at the left of the message
              box.
            </li>
            <li>
              Choose <strong className="text-foreground">Upload a File</strong> and select your
              GIF. You can also drag and drop it straight into the message box, or paste a copied
              GIF.
            </li>
            <li>
              Add a message if you like, check the preview animates, then press{" "}
              <strong className="text-foreground">Enter</strong> to send. Several GIFs in one
              message display together as a mosaic.
            </li>
          </ol>
          <P>
            A worked size example shows why chat is the forgiving route. A 480-pixel-wide GIF
            running 3 seconds at 15 frames per second holds 3 × 15 = 45 frames. Even at a generous
            200 KiB per frame — arithmetic only, not a measured test — that is about 9,000 KiB,
            roughly 9 MB, comfortably inside the free 20 MB chat limit. The same 45 frames squeezed
            into the 256 KiB emoji budget would allow only about 5.7 KiB per frame, which is why
            chat GIFs almost never work as emoji unchanged.
          </P>
          <P>
            Over 20 MB free? Shorten first, then reduce width, then frame rate, using ZIPGIF's{" "}
            <In to="/compress-gif-for-discord">Discord GIF compressor</In>. Starting from a clip?
            Convert it with the{" "}
            <In to="/video-to-gif">video-to-GIF converter</In> first, trimmed to a few seconds.
          </P>
          <H2 id="how-do-you-upload-a-gif-to-discord-chat-on-mobile">
            How do you upload a GIF to Discord chat on mobile?
          </H2>
          <P>
            Tap the plus button beside the message box, pick the GIF from your photos or files, and
            send it.
          </P>
          <ol className="mt-4 list-decimal space-y-3 pl-6 leading-7 text-muted-foreground">
            <li>
              Open the channel or direct message and tap the{" "}
              <strong className="text-foreground">plus sign</strong> beside the message box.
            </li>
            <li>
              Choose the GIF from your photo library or files. If it sits in Downloads rather than
              Photos, use the file option so you can browse to it.
            </li>
            <li>
              Check the preview, add a message if you like, and tap{" "}
              <strong className="text-foreground">Send</strong>.
            </li>
          </ol>
          <P>
            The same limits apply on mobile, and because Discord checks size before its own
            compression, a GIF slightly over the limit fails — judge by the size in your file
            manager. For a ready-made reaction, tap the emoji icon and open the GIF tab; picker
            GIFs are links, so no limit applies. On desktop, star favourites into Favorites.
          </P>
          <H2 id="how-do-you-upload-a-gif-as-a-custom-emoji">
            How do you upload a GIF as a custom emoji?
          </H2>
          <P>
            Upload a square GIF under 256 KB, up to 128×128 pixels, through Server Settings →
            Emoji — you need to own the server or hold the Create Expressions permission.
          </P>
          <ol className="mt-4 list-decimal space-y-3 pl-6 leading-7 text-muted-foreground">
            <li>
              Prepare the file first: square, at most{" "}
              <strong className="text-foreground">128×128 pixels</strong>, and genuinely{" "}
              <strong className="text-foreground">under 256 KB</strong>. Short, simple loops of
              1–2 seconds fit far more easily than long detailed clips.
            </li>
            <li>
              Open <strong className="text-foreground">Server Settings → Emoji</strong> and choose
              the upload option, then select your GIF.
            </li>
            <li>
              Give it a name of at least two characters, using only letters, numbers and
              underscores — that name is what members type between colons.
            </li>
            <li>
              Save, then test it: send the emoji alone to see the enlarged version, and inside a
              sentence to check it still reads at text size.
            </li>
          </ol>
          <P>
            Close but over? Use the{" "}
            <In to="/compress-gif-to-256kb">256 KB GIF compressor</In> and verify the result. See
            our <In to="/blog/discord-emoji-size-limit">Discord emoji size limit guide</In> for
            slots and sizing. No upload option usually means missing permission or full animated
            slots.
          </P>
          <H2 id="how-do-you-upload-a-gif-as-a-sticker">How do you upload a GIF as a sticker?</H2>
          <P>
            Upload artwork that is exactly 320×320 pixels and at most 512 KB through Server
            Settings → Stickers, on desktop or web only.
          </P>
          <ol className="mt-4 list-decimal space-y-3 pl-6 leading-7 text-muted-foreground">
            <li>
              Prepare the file at exactly{" "}
              <strong className="text-foreground">320×320 pixels</strong> and{" "}
              <strong className="text-foreground">512 KB or smaller</strong>, with the subject
              filling the frame.
            </li>
            <li>
              On desktop or in a browser, open{" "}
              <strong className="text-foreground">Server Settings → Stickers</strong> and choose
              the upload option. Sticker management is not available in the mobile apps.
            </li>
            <li>
              Enter a name and choose a related Unicode emoji, which Discord uses for sticker
              suggestions. A short description is optional but helps screen-reader users.
            </li>
            <li>Save, then send the sticker in chat to check it animates and reads clearly.</li>
          </ol>
          <P>
            Discord's own pages differ on format: its help centre lists APNG (animated) and PNG
            (static), while its developer documentation also lists GIF, maximum 512 KiB, animated
            within five seconds. A GIF sticker may upload — if refused, convert to APNG, the format
            Discord tells creators to use.
          </P>
          <H2 id="why-did-my-gif-upload-fail">Why did my GIF upload fail?</H2>
          <P>
            Almost every failed upload is one of four things: too big, wrong shape, wrong format,
            or missing permission or slots.
          </P>
          <figure className="mt-8 overflow-hidden rounded-2xl border border-border bg-muted">
            <img
              src="/blog/how-to-upload-gifs-to-discord-troubleshooting.svg"
              alt="Decision diagram for a failed Discord GIF upload: check whether the file is too big, the shape is wrong, you lack permission, or the server has no free slots"
              width={960}
              height={600}
              loading="lazy"
              decoding="async"
              className="w-full"
            />
            <figcaption className="px-4 py-3 text-sm text-muted-foreground">
              Work through the four checks in order — size first, because it is the usual culprit.
            </figcaption>
          </figure>
          <div className="mt-6 overflow-x-auto rounded-xl border border-border">
            <table className="w-full min-w-[640px] text-sm">
              <thead>
                <tr>
                  <th scope="col" className={th}>
                    Symptom
                  </th>
                  <th scope="col" className={th}>
                    Likely cause
                  </th>
                  <th scope="col" className={th}>
                    Fix
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={td}>“File too large” in chat</td>
                  <td className={td}>Over 20 MB free (50 MB Nitro Basic, 1 GB Nitro)</td>
                  <td className={td}>
                    Shorten, narrow, then lower frame rate, or use the{" "}
                    <In to="/compress-gif-for-discord">Discord compressor</In>
                  </td>
                </tr>
                <tr>
                  <td className={td}>Emoji upload rejected</td>
                  <td className={td}>256 KB or larger, or bigger than 128×128</td>
                  <td className={td}>
                    Resize square to 128×128 and compress under 256 KB
                  </td>
                </tr>
                <tr>
                  <td className={td}>Sticker upload rejected</td>
                  <td className={td}>Not exactly 320×320, over 512 KB, or GIF refused</td>
                  <td className={td}>Resize to exactly 320×320, shrink under 512 KB, try APNG</td>
                </tr>
                <tr>
                  <td className={td}>No upload option in settings</td>
                  <td className={td}>No Create Expressions permission, or sticker upload tried on mobile</td>
                  <td className={td}>Ask an admin for permission; manage stickers on desktop/web</td>
                </tr>
                <tr>
                  <td className={td}>Upload blocked despite right size</td>
                  <td className={td}>Emoji or sticker slots full</td>
                  <td className={td}>Remove an unused expression or boost the server for more slots</td>
                </tr>
                <tr>
                  <td className={td}>GIF sends but does not animate</td>
                  <td className={td}>File is actually a still image, or only one frame survived</td>
                  <td className={td}>Re-export as an animated GIF and check the preview before sending</td>
                </tr>
              </tbody>
            </table>
          </div>
          <P>
            Older guides quoting 8 MB or 10 MB free chat limits predate the August 2026 rise to
            20 MB — but the emoji and sticker limits did not rise with it.
          </P>
          <H2 id="frequently-asked-questions">Frequently asked questions</H2>
          <H3>How do I upload a GIF to Discord for free?</H3>
          <P>
            Use the plus button beside the message box. Free accounts upload up to 20 MB per file
            in chat; the picker is also free with no limit, because picker GIFs are links.
          </P>
          <H3>Why is my GIF too large for Discord when it looks small?</H3>
          <P>
            Duration multiplied by frame rate is your frame count, and every frame adds bytes, so
            a long, smooth GIF can exceed 20 MB at modest dimensions. Shorten it first.
          </P>
          <H3>Can I upload a GIF as a Discord emoji from my phone?</H3>
          <P>
            You need Create Expressions permission and a file under 256 KB at up to 128×128.
            Desktop or browser is the reliable route; sticker management is desktop/web only.
          </P>
          <H3>Does Nitro raise the emoji and sticker limits?</H3>
          <P>
            No. Nitro Basic (50 MB) and Nitro (up to 1 GB) raise chat attachment limits only. The
            custom emoji cap stays under 256 KB and the sticker cap stays at 512 KB regardless of
            subscription.
          </P>
          <H3>Can a Discord sticker be a GIF?</H3>
          <P>
            Discord's help centre lists APNG/PNG, while its developer docs also list GIF (512 KiB
            maximum, animated within five seconds, exactly 320×320). If refused, use APNG.
          </P>
          <H2 id="upload-it-once-at-the-right-size">Upload it once, at the right size</H2>
          <P>
            Match the file to the destination before you upload: chat under 20 MB free, emoji under
            256 KB at 128×128, sticker exactly 320×320 under 512 KB. Most rejections disappear once
            those three numbers are respected.
          </P>
          <P>
            Start with the <In to="/compress-gif-for-discord">ZIPGIF Discord compressor</In>, pick
            your destination, and check the final size before uploading. Need the GIF first? See{" "}
            <In to="/blog/how-to-make-a-gif-on-discord">how to make a GIF on Discord</In> or the{" "}
            <In to="/blog/discord-emoji-size-limit">Discord emoji size limit guide</In>.
          </P>
          <H2 id="sources-checked-december-14-2026">Sources checked December 14, 2026</H2>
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
              — 20 MB free since August 2026, Nitro Basic 50 MB, Nitro up to 1 GB.
            </li>
            <li>
              Discord Support,{" "}
              <Cite href="https://support.discord.com/hc/en-us/articles/360041139231-How-to-Add-Emojis-on-Discord">
                How to Add Emojis on Discord
              </Cite>{" "}
              — under 256 KB, up to 128×128.
            </li>
            <li>
              Discord Support,{" "}
              <Cite href="https://support.discord.com/hc/en-us/articles/4403089981975-Custom-Stickers-FAQ">
                Custom Stickers FAQ
              </Cite>{" "}
              — 320×320, 512 KB, APNG/PNG.
            </li>
            <li>
              Discord Developer Docs,{" "}
              <Cite href="https://docs.discord.com/developers/resources/emoji">Emoji Resource</Cite>
            </li>
            <li>
              Discord Developer Docs,{" "}
              <Cite href="https://docs.discord.com/developers/resources/sticker#sticker-object">
                Sticker Resource
              </Cite>{" "}
              — GIF also listed, 512 KiB maximum, animated within five seconds.
            </li>
          </ul>
          <RelatedArticles current="/blog/how-to-upload-gifs-to-discord" />
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}

export default HowToUploadGifsToDiscord;
