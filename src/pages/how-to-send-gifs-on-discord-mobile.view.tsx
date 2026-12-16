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
  ["which-way-should-you-send-a-gif-on-mobile", "Which way should you send a GIF on mobile?"],
  ["how-do-you-use-the-gif-picker-on-mobile", "How do you use the GIF picker on mobile?"],
  ["how-do-you-upload-your-own-gif-on-mobile", "How do you upload your own GIF on mobile?"],
  ["how-do-you-resend-a-favourite-gif-on-mobile", "How do you resend a favourite GIF on mobile?"],
  ["why-wont-my-gif-send-on-discord-mobile", "Why won't my GIF send on Discord mobile?"],
  ["frequently-asked-questions", "Frequently asked questions"],
  ["send-it-in-two-taps", "Send it in two taps"],
  ["sources-checked-december-16-2026", "Sources checked December 16, 2026"],
] as const;

function HowToSendGifsOnDiscordMobile() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main className="flex-1 px-4 py-12 sm:px-6 md:py-16">
        <article className="mx-auto max-w-3xl">
          <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
            <ol className="flex flex-wrap gap-2">
              <li><L to="/" className="hover:text-foreground">Home</L> /</li>
              <li><L to="/blog" className="hover:text-foreground">Blog</L> /</li>
              <li aria-current="page" className="text-foreground">How to send GIFs on Discord mobile</li>
            </ol>
          </nav>
          <h1 className="mt-6 text-4xl font-bold tracking-tight text-balance sm:text-5xl">
            How to Send GIFs on Discord Mobile: Picker &amp; Uploads
          </h1>
          <p className="mt-5 text-sm text-foreground">
            By{" "}
            <L to="/about" className="font-medium text-primary underline underline-offset-2">Shafiullah Tareen</L>
            , creator of ZipGIF · Published <time dateTime="2026-12-16">December 16, 2026</time>
          </p>
          <figure className="mt-8 overflow-hidden rounded-2xl border border-border bg-muted">
            <img src="/og-how-to-send-gifs-on-discord-mobile.jpg" alt="How to send GIFs on Discord mobile: the GIF picker button, uploading your own file up to 20 MB free, and pasting a GIF link in the app, explained by ZipGIF" width={1200} height={630} loading="eager" fetchPriority="high" decoding="async" className="aspect-[1200/630] w-full object-cover" />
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
          <P>On Discord mobile, tap the GIF button in the message box to search the built-in picker — choosing a result sends it immediately. To send your own GIF file, tap the plus button, pick it from your gallery or files, and send; free accounts can upload up to 20 MB per file. Pasting a GIF link also works and shows an animated preview.</P>
          <P>This is the phone version of <In to="/blog/how-to-send-gifs-on-discord">how to send GIFs on Discord</In>. The routes are the same; the buttons and the file-picking quirks are mobile-specific.</P>
          <figure className="mt-8 overflow-hidden rounded-2xl border border-border bg-muted">
            <img src="/blog/how-to-send-gifs-on-discord-mobile-ways.svg" alt="Diagram of the three ways to send a GIF on Discord mobile: the GIF picker button where tapping sends, the plus button for your own file up to 20 MB free, and a pasted link with animated preview" width={960} height={540} loading="lazy" decoding="async" className="w-full" />
            <figcaption className="px-4 py-3 text-sm text-muted-foreground">Picker, upload or link — all three work in the app.</figcaption>
          </figure>
          <H2 id="which-way-should-you-send-a-gif-on-mobile">Which way should you send a GIF on mobile?</H2>
          <div className="mt-6 overflow-x-auto rounded-xl border border-border"><table className="w-full min-w-[640px] text-sm"><thead><tr>
            <th scope="col" className={th}>Route</th>
            <th scope="col" className={th}>Best for</th>
            <th scope="col" className={th}>Size limit</th>
            <th scope="col" className={th}>Mobile note</th>
          </tr></thead><tbody>
            <tr><td className={td}>GIF picker</td><td className={td}>A quick reaction</td><td className={td}>None — sends as a link</td><td className={td}>Choosing sends instantly; no confirm step</td></tr>
            <tr><td className={td}>Your own file</td><td className={td}>A GIF you made or saved</td><td className={td}>20 MB free, 50 MB Nitro Basic, up to 1 GB Nitro</td><td className={td}>Pick from gallery or Files via the plus button</td></tr>
            <tr><td className={td}>Pasted link</td><td className={td}>A GIF already online</td><td className={td}>No upload limit</td><td className={td}>Preview embeds automatically if embeds are allowed</td></tr>
            <tr><td className={td}>Favourite</td><td className={td}>Resending a picker GIF</td><td className={td}>None</td><td className={td}>Star it once, resend from the Favorites tab</td></tr>
          </tbody></table></div>
          <P>Limits checked against Discord's official support pages on December 16, 2026. The free upload limit rose from 10 MB to 20 MB in August 2026, so older guides quoting 10 MB are out of date.</P>
          <H2 id="how-do-you-use-the-gif-picker-on-mobile">How do you use the GIF picker on mobile?</H2>
          <ol className="mt-4 list-decimal space-y-2 pl-6 leading-7 text-muted-foreground">
            <li>Open the channel or direct message.</li>
            <li>Tap the GIF button in the message box (it sits with the emoji and sticker buttons).</li>
            <li>Search for a word, or browse the trending and Favorites tabs.</li>
            <li>Tap a GIF — it sends immediately, so check you are in the right chat first.</li>
          </ol>
          <P>Because a tap sends, the picker is fast but unforgiving. If a GIF lands in the wrong channel, delete the message straight away if you have permission.</P>
          <H2 id="how-do-you-upload-your-own-gif-on-mobile">How do you upload your own GIF on mobile?</H2>
          <ol className="mt-4 list-decimal space-y-2 pl-6 leading-7 text-muted-foreground">
            <li>Open the chat and tap the plus button beside the message box.</li>
            <li>Choose the GIF from your photo gallery, or browse Files/Downloads if that is where it saved.</li>
            <li>Add a caption if you want one, then tap send. Several GIFs attached to one message display as a mosaic.</li>
          </ol>
          <P>iPhone quirk: a GIF downloaded in Safari often saves to Files rather than Photos, so it may not appear in the gallery picker. Save it to Photos first, or pick it from Files. If the file is over 20 MB, shrink it with the <In to="/compress-gif-for-discord">Discord GIF compressor</In> — mobile checks the original size before compression, so there is no grace margin. Need to make the GIF first? See <In to="/blog/how-to-make-gifs-on-discord-mobile">how to make GIFs on Discord mobile</In>.</P>
          <figure className="mt-8 overflow-hidden rounded-2xl border border-border bg-muted">
            <img src="/blog/how-to-send-gifs-on-discord-mobile-favourites.svg" alt="Diagram of resending a favourite GIF on Discord mobile: star the GIF in chat, find it in the Favorites tab of the picker, and resend it in two taps" width={960} height={540} loading="lazy" decoding="async" className="w-full" />
            <figcaption className="px-4 py-3 text-sm text-muted-foreground">Star once, resend in two taps — no searching again.</figcaption>
          </figure>
          <H2 id="how-do-you-resend-a-favourite-gif-on-mobile">How do you resend a favourite GIF on mobile?</H2>
          <P>Tap the star on a GIF in chat (or long-press it and choose the favourite option, depending on app version) to save it to your Favorites. Next time, open the GIF picker, switch to the Favorites tab, and tap it to send again. Favourites are picker links, so they never count against your upload limit.</P>
          <H2 id="why-wont-my-gif-send-on-discord-mobile">Why won't my GIF send on Discord mobile?</H2>
          <div className="mt-6 overflow-x-auto rounded-xl border border-border"><table className="w-full min-w-[640px] text-sm"><thead><tr>
            <th scope="col" className={th}>Symptom</th>
            <th scope="col" className={th}>Likely cause</th>
            <th scope="col" className={th}>Fix</th>
          </tr></thead><tbody>
            <tr><td className={td}>“File too large”</td><td className={td}>Over 20 MB free</td><td className={td}>Trim, narrow, or compress the GIF for Discord</td></tr>
            <tr><td className={td}>GIF not in the picker list</td><td className={td}>Saved to Files, not Photos (iPhone)</td><td className={td}>Save to Photos or browse Files from the plus menu</td></tr>
            <tr><td className={td}>GIF arrives as a still</td><td className={td}>File is a still image, not animated</td><td className={td}>Re-export as a real animated GIF</td></tr>
            <tr><td className={td}>No plus or GIF button</td><td className={td}>Channel permissions block attachments/embeds</td><td className={td}>Ask a moderator, or use a DM or another channel</td></tr>
            <tr><td className={td}>Link sends without preview</td><td className={td}>Not a direct GIF link, or embeds blocked</td><td className={td}>Paste the direct file address; check embed permission</td></tr>
          </tbody></table></div>
          <H2 id="frequently-asked-questions">Frequently asked questions</H2>
          <H3>Can I send GIFs on Discord mobile without Nitro?</H3>
          <P>Yes. The picker is free with no file limit, and free accounts upload GIF files up to 20 MB each. Nitro only raises the upload ceiling.</P>
          <H3>Do picker GIFs use my mobile data like an upload?</H3>
          <P>Far less: a picker GIF sends as a link, so your phone is not uploading a file. Uploading your own multi-megabyte GIF on mobile data is the expensive route — another reason to keep files small.</P>
          <H3>Can I send a GIF in a direct message on mobile?</H3>
          <P>Yes — picker, upload and links all work in DMs exactly as in server channels, with the same limits.</P>
          <H3>How do I spoiler a GIF on mobile?</H3>
          <P>Wrap a GIF link in double vertical bars, ||like this||, before sending, or mark an upload as a spoiler in the attachment options where available. Full detail: <In to="/blog/how-to-spoiler-gifs-on-discord">how to spoiler GIFs on Discord</In>.</P>
          <H2 id="send-it-in-two-taps">Send it in two taps</H2>
          <P>Reaction? GIF button, search, tap. Your own GIF? Plus button, pick, send — under 20 MB free. Star the ones you reuse and they are always two taps away.</P>
          <H2 id="sources-checked-december-16-2026">Sources checked December 16, 2026</H2>
          <ul className="mt-4 list-disc space-y-3 pl-6 leading-7 text-muted-foreground">
            <li>Discord Support, <Cite href="https://support.discord.com/hc/en-us/articles/360021235192-Sending-GIFs-on-Discord">Sending GIFs on Discord</Cite> — picker, search and favourites.</li>
            <li>Discord Support, <Cite href="https://support.discord.com/hc/en-us/articles/25444343291031-File-Attachments-FAQ">File Attachments FAQ</Cite> — 20 MB free since August 2026, Nitro tiers, mobile size check.</li>
          </ul>
          <RelatedArticles current="/blog/how-to-send-gifs-on-discord-mobile" />
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}

export default HowToSendGifsOnDiscordMobile;
