import type { ReactNode } from "react";
import { L } from "@/components/l";
import { SiteFooter } from "@/components/site-footer";
import { RelatedArticles } from "@/components/related-articles";
import { SiteHeader } from "@/components/site-header";

function Cite({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="break-all text-primary underline underline-offset-2">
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
  ["what-are-discords-mobile-gif-limits", "What are Discord's mobile GIF limits?"],
  ["how-do-you-make-a-gif-from-a-phone-clip", "How do you make a GIF from a phone clip?"],
  ["how-do-you-make-a-gif-from-a-screen-recording", "How do you make a GIF from a screen recording?"],
  ["how-do-you-send-it-once-its-made", "How do you send it once it's made?"],
  ["why-wont-my-gif-upload-from-my-phone", "Why won't my GIF upload from my phone?"],
  ["frequently-asked-questions", "Frequently asked questions"],
  ["make-it-on-the-phone-send-it-in-the-app", "Make it on the phone, send it in the app"],
  ["sources-checked-december-16-2026", "Sources checked December 16, 2026"],
] as const;

function HowToMakeGifsOnDiscordMobile() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main className="flex-1 px-4 py-12 sm:px-6 md:py-16">
        <article className="mx-auto max-w-3xl">
          <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
            <ol className="flex flex-wrap gap-2">
              <li><L to="/" className="hover:text-foreground">Home</L> /</li>
              <li><L to="/blog" className="hover:text-foreground">Blog</L> /</li>
              <li aria-current="page" className="text-foreground">How to make GIFs on Discord mobile</li>
            </ol>
          </nav>
          <h1 className="mt-6 text-4xl font-bold tracking-tight text-balance sm:text-5xl">
            How to Make GIFs on Discord Mobile (iPhone &amp; Android)
          </h1>
          <p className="mt-5 text-sm text-foreground">
            By{" "}
            <L to="/about" className="font-medium text-primary underline underline-offset-2">Shafiullah Tareen</L>
            , creator of ZipGIF · Published <time dateTime="2026-12-16">December 16, 2026</time>
          </p>
          <figure className="mt-8 overflow-hidden rounded-2xl border border-border bg-muted">
            <img src="/og-how-to-make-gifs-on-discord-mobile.jpg" alt="How to make GIFs on Discord mobile: turn a phone clip into a GIF in the browser, keep it under 20 MB, then upload it in the Discord app, explained by ZipGIF" width={1200} height={630} loading="eager" fetchPriority="high" decoding="async" className="aspect-[1200/630] w-full object-cover" />
          </figure>
          <nav aria-labelledby="toc-title" className="mt-10 rounded-xl border border-border bg-card p-6">
            <p id="toc-title" className="font-semibold">In this guide</p>
            <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm">
              {toc.map(([id, label]) => (
                <li key={id}><a href={`#${id}`} className="text-primary hover:underline">{label}</a></li>
              ))}
            </ol>
          </nav>
          <H2 id="direct-answer">Direct answer</H2>
          <P>Discord's mobile app has no built-in GIF maker, so you make the GIF first and upload it second. The fastest phone-only route: open a video-to-GIF converter in your mobile browser, turn a short clip or screen recording into a GIF under Discord's 20 MB free upload limit, download it, then attach it in the Discord app with the plus button.</P>
          <P>This is the mobile companion to <In to="/blog/how-to-make-a-gif-on-discord">how to make a GIF on Discord</In>, which covers desktop routes and emoji/sticker limits in depth. Here everything happens on the phone.</P>
          <figure className="mt-8 overflow-hidden rounded-2xl border border-border bg-muted">
            <img src="/blog/how-to-make-gifs-on-discord-mobile-routes.svg" alt="Diagram of the three ways to make a GIF for Discord mobile: convert a phone clip in the mobile browser, convert a screen recording, or compress a ready GIF under 20 MB and upload it" width={960} height={540} loading="lazy" decoding="async" className="w-full" />
            <figcaption className="px-4 py-3 text-sm text-muted-foreground">Make first, upload second — the app itself only does the uploading.</figcaption>
          </figure>
          <H2 id="what-are-discords-mobile-gif-limits">What are Discord's mobile GIF limits?</H2>
          <P>A GIF you upload in chat follows your account's file limit, the same on mobile as desktop. Discord raised the free limit to 20 MB in August 2026, and phones now check the original file size before any compression — so the number on your phone is the number that counts.</P>
          <div className="mt-6 overflow-x-auto rounded-xl border border-border"><table className="w-full min-w-[640px] text-sm"><thead><tr>
            <th scope="col" className={th}>Where the GIF goes</th>
            <th scope="col" className={th}>Limit (checked Dec 16, 2026)</th>
            <th scope="col" className={th}>Notes</th>
          </tr></thead><tbody>
            <tr><td className={td}>Chat message, free account</td><td className={td}>20 MB per file</td><td className={td}>Raised from 10 MB in August 2026</td></tr>
            <tr><td className={td}>Chat message, Nitro Basic / Nitro</td><td className={td}>50 MB / up to 1 GB</td><td className={td}>Same limits on mobile and desktop</td></tr>
            <tr><td className={td}>Animated server emoji</td><td className={td}>Under 256 KB, 128×128 recommended</td><td className={td}>Upload via server settings; easier on desktop</td></tr>
            <tr><td className={td}>Animated sticker</td><td className={td}>512 KB, exactly 320×320, up to 5 seconds</td><td className={td}>The only Discord GIF with a duration cap</td></tr>
          </tbody></table></div>
          <P>For a chat GIF, 20 MB is generous if you keep the loop short and the width modest. A 480-pixel-wide GIF of a few seconds usually lands at a few megabytes.</P>
          <H2 id="how-do-you-make-a-gif-from-a-phone-clip">How do you make a GIF from a phone clip?</H2>
          <ol className="mt-4 list-decimal space-y-2 pl-6 leading-7 text-muted-foreground">
            <li>Open the <In to="/video-to-gif">ZIPGIF video to GIF tool</In> in Safari or Chrome on your phone — it runs in the browser, so the clip is not uploaded anywhere.</li>
            <li>Pick the video from your camera roll and trim it to the moment that matters; two to five seconds loops best in chat.</li>
            <li>Set the width to around 480 pixels and a frame rate of 12–15 fps. That keeps faces readable without ballooning the file.</li>
            <li>Convert and download the GIF. On iPhone it may land in Files; save it to Photos if Discord's picker does not show it.</li>
            <li>Open Discord, tap the plus button beside the message box, pick the GIF, and send.</li>
          </ol>
          <figure className="mt-8 overflow-hidden rounded-2xl border border-border bg-muted">
            <img src="/blog/how-to-make-gifs-on-discord-mobile-steps.svg" alt="Diagram of making a GIF on Discord mobile in three steps: open the video to GIF tool in the phone browser, trim and size the clip, then upload it in the Discord app with the plus button" width={960} height={540} loading="lazy" decoding="async" className="w-full" />
            <figcaption className="px-4 py-3 text-sm text-muted-foreground">Browser makes it, Discord sends it — no desktop needed.</figcaption>
          </figure>
          <H2 id="how-do-you-make-a-gif-from-a-screen-recording">How do you make a GIF from a screen recording?</H2>
          <P>Record the moment with your phone's built-in screen recorder, then treat the recording like any other clip: trim hard, crop to the action, convert. Screen recordings are tall and detailed, so cropping matters more than usual — a full-screen 1080p recording converted as-is makes an enormous GIF. Crop first with the <In to="/gif-cropper">GIF cropper</In> or set a smaller width in the converter.</P>
          <P>If the result is still over 20 MB, run it through the <In to="/compress-gif-for-discord">Discord GIF compressor</In> rather than re-recording. Shortening the loop usually saves more size than any quality slider.</P>
          <H2 id="how-do-you-send-it-once-its-made">How do you send it once it's made?</H2>
          <P>In the Discord app, open the channel or DM, tap the plus button, choose the GIF from your gallery or files, and tap send. To reuse it later, star it into your favourites after sending. The full sending guide, including the picker and links, is <In to="/blog/how-to-send-gifs-on-discord-mobile">how to send GIFs on Discord mobile</In>.</P>
          <H2 id="why-wont-my-gif-upload-from-my-phone">Why won't my GIF upload from my phone?</H2>
          <div className="mt-6 overflow-x-auto rounded-xl border border-border"><table className="w-full min-w-[640px] text-sm"><thead><tr>
            <th scope="col" className={th}>Symptom</th>
            <th scope="col" className={th}>Likely cause</th>
            <th scope="col" className={th}>Fix</th>
          </tr></thead><tbody>
            <tr><td className={td}>“File too large”</td><td className={td}>Over 20 MB free; mobile checks original size</td><td className={td}>Trim, narrow to ~480 px, or compress for Discord</td></tr>
            <tr><td className={td}>GIF missing from Discord's picker</td><td className={td}>Downloaded to Files, not Photos (iPhone)</td><td className={td}>Save it to Photos, or pick it from Files instead</td></tr>
            <tr><td className={td}>GIF sends as a still image</td><td className={td}>File is really a JPG/PNG, or one frame only</td><td className={td}>Re-export as an animated GIF and preview it first</td></tr>
            <tr><td className={td}>Upload stalls on mobile data</td><td className={td}>Large file on a slow connection</td><td className={td}>Shrink the GIF; a few MB sends far more reliably</td></tr>
          </tbody></table></div>
          <H2 id="frequently-asked-questions">Frequently asked questions</H2>
          <H3>Can you make a GIF inside the Discord mobile app?</H3>
          <P>No. The app can search the GIF picker, upload files and favourite GIFs, but creating a GIF from your own clip happens outside Discord — in a browser tool, a camera app, or a converter.</P>
          <H3>What size should a Discord mobile GIF be?</H3>
          <P>Under 20 MB on a free account, and practically a few megabytes: around 480 pixels wide, 12–15 fps, and a loop of a few seconds. Emoji and stickers have their own far smaller limits, shown in the table above.</P>
          <H3>Do I need Nitro to send my own GIFs on mobile?</H3>
          <P>No. Free accounts upload up to 20 MB per file since August 2026. Nitro Basic (50 MB) and Nitro (up to 1 GB) only raise the ceiling.</P>
          <H3>Can I make an animated emoji or sticker on mobile?</H3>
          <P>You can prepare the file on your phone — under 256 KB for emoji, 320×320 and under 512 KB for stickers — but uploading to server settings is easier on desktop. See <In to="/blog/how-to-upload-gifs-to-discord">how to upload GIFs to Discord</In>.</P>
          <H2 id="make-it-on-the-phone-send-it-in-the-app">Make it on the phone, send it in the app</H2>
          <P>Trim a short clip, convert it in your mobile browser at chat-friendly size, and upload it with the plus button. Keep it under 20 MB and Discord mobile handles the rest.</P>
          <H2 id="sources-checked-december-16-2026">Sources checked December 16, 2026</H2>
          <ul className="mt-4 list-disc space-y-3 pl-6 leading-7 text-muted-foreground">
            <li>Discord Support, <Cite href="https://support.discord.com/hc/en-us/articles/25444343291031-File-Attachments-FAQ">File Attachments FAQ</Cite> — 20 MB free since August 2026, Nitro Basic 50 MB, Nitro up to 1 GB, mobile size check.</li>
            <li>Discord Support, <Cite href="https://support.discord.com/hc/en-us/articles/360021235192-Sending-GIFs-on-Discord">Sending GIFs on Discord</Cite> — picker and favourites.</li>
          </ul>
          <RelatedArticles current="/blog/how-to-make-gifs-on-discord-mobile" />
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}

export default HowToMakeGifsOnDiscordMobile;
