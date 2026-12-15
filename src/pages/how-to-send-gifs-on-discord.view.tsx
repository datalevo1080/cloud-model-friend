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
  ["which-way-should-you-send-a-gif", "Which way should you send a GIF?"],
  ["how-do-you-send-a-gif-from-discords-gif-picker", "How do you send a GIF from Discord's GIF picker?"],
  ["how-do-you-send-your-own-gif-file", "How do you send your own GIF file?"],
  ["how-do-you-send-a-gif-link", "How do you send a GIF link?"],
  ["how-do-you-resend-a-favourite-gif-quickly", "How do you resend a favourite GIF quickly?"],
  ["why-wont-my-gif-send-or-animate", "Why won't my GIF send or animate?"],
  ["frequently-asked-questions", "Frequently asked questions"],
  ["send-it-the-simplest-way-that-fits", "Send it the simplest way that fits"],
  ["sources-checked-december-15-2026", "Sources checked December 15, 2026"],
] as const;

function HowToSendGifsOnDiscord() {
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
                How to send GIFs on Discord
              </li>
            </ol>
          </nav>
          <h1 className="mt-6 text-4xl font-bold tracking-tight text-balance sm:text-5xl">
            How to Send GIFs on Discord: Picker, Upload & Favourites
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
              src="/og-how-to-send-gifs-on-discord.jpg"
              alt="How to send GIFs on Discord: the GIF picker with no file limit, your own file up to 20 MB free, and a pasted GIF link with an animated preview, explained by ZipGIF"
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
            The quickest way to send a GIF on Discord is the GIF picker: tap or click the GIF
            button in the message box, search, then choose a result and it sends straight away.
            To send your own file, use the plus button, drag it in, or paste it. You can also
            paste a GIF link.
          </P>
          <P>
            This guide covers sending in chat. Making a server emoji or sticker is a different
            job — see <In to="/blog/how-to-upload-gifs-to-discord">how to upload GIFs to Discord</In>{" "}
            and <In to="/blog/how-to-add-gifs-to-discord">how to add GIFs to Discord</In>.
          </P>
          <figure className="mt-8 overflow-hidden rounded-2xl border border-border bg-muted">
            <img
              src="/blog/how-to-send-gifs-on-discord-ways.svg"
              alt="Diagram of the three ways to send a GIF on Discord: the GIF picker sending a link with no file limit, your own file uploaded up to 20 MB free, and a pasted GIF link with an animated preview"
              width={960}
              height={540}
              loading="lazy"
              decoding="async"
              className="w-full"
            />
            <figcaption className="px-4 py-3 text-sm text-muted-foreground">
              Picker, file or link — the right route depends on where the GIF already lives.
            </figcaption>
          </figure>
          <H2 id="which-way-should-you-send-a-gif">Which way should you send a GIF?</H2>
          <P>
            Use the picker for a ready-made reaction, upload for a GIF of your own, and paste a
            link when the GIF is already online somewhere.
          </P>
          <div className="mt-6 overflow-x-auto rounded-xl border border-border">
            <table className="w-full min-w-[640px] text-sm">
              <thead>
                <tr>
                  <th scope="col" className={th}>
                    Route
                  </th>
                  <th scope="col" className={th}>
                    Best for
                  </th>
                  <th scope="col" className={th}>
                    Size limit
                  </th>
                  <th scope="col" className={th}>
                    What arrives in chat
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={td}>GIF picker</td>
                  <td className={td}>A quick reaction you do not own</td>
                  <td className={td}>None — it sends as a link, not a file</td>
                  <td className={td}>An animated embed, sent in one tap or click</td>
                </tr>
                <tr>
                  <td className={td}>Your own file</td>
                  <td className={td}>A GIF you made or saved</td>
                  <td className={td}>20 MB free, 50 MB Nitro Basic, up to 1 GB Nitro</td>
                  <td className={td}>An attachment; several in one message form a mosaic</td>
                </tr>
                <tr>
                  <td className={td}>Pasted link</td>
                  <td className={td}>A GIF already hosted online</td>
                  <td className={td}>No upload limit — nothing is uploaded</td>
                  <td className={td}>The URL plus an animated preview embed</td>
                </tr>
                <tr>
                  <td className={td}>Favourite</td>
                  <td className={td}>Resending a picker GIF you use often</td>
                  <td className={td}>None — same link as the picker</td>
                  <td className={td}>The same animated embed, from the “Favorites” tab</td>
                </tr>
              </tbody>
            </table>
          </div>
          <P>
            <em>
              Checked against Discord's official support documentation on December 15, 2026.
              Sources are at the end.
            </em>
          </P>
          <H2 id="how-do-you-send-a-gif-from-discords-gif-picker">
            How do you send a GIF from Discord's GIF picker?
          </H2>
          <P>
            Click or tap the GIF button in the message box, search for the reaction you want, then
            choose a result — choosing is sending, with no separate confirm step.
          </P>
          <figure className="mt-8 overflow-hidden rounded-2xl border border-border bg-muted">
            <img
              src="/blog/how-to-send-gifs-on-discord-picker.svg"
              alt="Step diagram for Discord's GIF picker: open the GIF button in the message box, search for a reaction, check you are in the right channel, then tap or click the GIF to send it"
              width={960}
              height={540}
              loading="lazy"
              decoding="async"
              className="w-full"
            />
            <figcaption className="px-4 py-3 text-sm text-muted-foreground">
              Four steps, and the last one is instant — check the channel before you choose.
            </figcaption>
          </figure>
          <H3>On desktop or web</H3>
          <ol className="mt-4 list-decimal space-y-3 pl-6 leading-7 text-muted-foreground">
            <li>
              Open the channel or direct message and click the{" "}
              <strong className="text-foreground">GIF button</strong> at the right of the message
              box, beside the emoji button.
            </li>
            <li>
              Type a search such as “excited” or “facepalm”, or browse the suggested GIFs and
              categories.
            </li>
            <li>
              Click the GIF you want. It sends immediately, so glance at the channel name first —
              there is no preview-and-confirm stage to catch a mistake.
            </li>
          </ol>
          <H3>On mobile</H3>
          <ol className="mt-4 list-decimal space-y-3 pl-6 leading-7 text-muted-foreground">
            <li>
              Open the channel or direct message and tap the{" "}
              <strong className="text-foreground">emoji icon</strong> beside the message box,
              then open the <strong className="text-foreground">GIF tab</strong> — or tap the GIF
              button directly where your app shows one.
            </li>
            <li>Search for the reaction, or scroll the suggested GIFs.</li>
            <li>
              Tap the GIF and it sends straight away, exactly as on desktop.
            </li>
          </ol>
          <P>
            Picker GIFs are links, not uploads, so no file-size limit applies. The trade-off is
            choice: you can only send what the picker offers.
          </P>
          <H2 id="how-do-you-send-your-own-gif-file">How do you send your own GIF file?</H2>
          <P>
            Use the plus button beside the message box and choose the file — or drag it into
            Discord, or paste a copied GIF — then send.
          </P>
          <ol className="mt-4 list-decimal space-y-3 pl-6 leading-7 text-muted-foreground">
            <li>
              Click or tap the <strong className="text-foreground">plus sign</strong> beside the
              message box and choose{" "}
              <strong className="text-foreground">Upload a File</strong> (on mobile, pick the GIF
              from your photos or files). On desktop you can also drag and drop the file into the
              message box, or paste it with your usual paste shortcut.
            </li>
            <li>
              Check the preview actually animates, add a message if you like, and send. Attach
              several GIFs to one message and Discord displays them together as a mosaic rather
              than a column of separate posts.
            </li>
          </ol>
          <P>
            An uploaded GIF is an attachment, so your upload limit applies:{" "}
            <strong className="text-foreground">20 MB per file free</strong> (since August 2026),
            50 MB with Nitro Basic, up to 1 GB with Nitro. Discord checks size before its own
            compression, so slightly-over files are refused, not shrunk. Over the limit? Shorten
            first, then narrow, then lower frame rate with ZIPGIF's{" "}
            <In to="/compress-gif-for-discord">Discord GIF compressor</In>.
          </P>
          <H2 id="how-do-you-send-a-gif-link">How do you send a GIF link?</H2>
          <P>
            Paste the GIF's web address into the message box and send: Discord adds an animated
            preview embed under the link automatically.
          </P>
          <P>
            Use a direct link to the GIF file, from a page anyone can open. Nothing is uploaded,
            so there is no size limit, but if the host moves or blocks hotlinking, only a bare
            URL remains. Angle brackets, like{" "}
            <code className="text-foreground">{"<https://example.com/cat.gif>"}</code>, suppress
            the preview — and the animation with it.
          </P>
          <P>
            To hide a GIF until clicked, wrap the link in double vertical bars:{" "}
            <code className="text-foreground">||https://example.com/cat.gif||</code>. Our{" "}
            <In to="/blog/how-to-spoiler-gifs-on-discord">guide to spoilering GIFs on Discord</In>{" "}
            covers uploads as well as links.
          </P>
          <H2 id="how-do-you-resend-a-favourite-gif-quickly">
            How do you resend a favourite GIF quickly?
          </H2>
          <P>
            Star the GIF in the picker once, then resend it any time from the “Favorites” tab —
            Discord's own label uses the American spelling.
          </P>
          <ol className="mt-4 list-decimal space-y-3 pl-6 leading-7 text-muted-foreground">
            <li>
              In the GIF picker, click or tap the{" "}
              <strong className="text-foreground">star icon</strong> on a GIF to save it as a
              favourite. Starring saves it; it does not send it.
            </li>
            <li>
              Next time, open the picker and switch to the{" "}
              <strong className="text-foreground">“Favorites” tab</strong>, where your starred
              GIFs are gathered in one place.
            </li>
            <li>
              Tap or click the GIF to send it again — instantly, as with any picker GIF.
            </li>
          </ol>
          <P>
            Favourites only cover picker GIFs, because they save the link. For your own GIF sent
            often, make it a server emoji or sticker via{" "}
            <In to="/blog/how-to-add-gifs-to-discord">how to add GIFs to Discord</In>.
          </P>
          <H2 id="why-wont-my-gif-send-or-animate">Why won't my GIF send or animate?</H2>
          <P>
            Work through the likely causes in order: file too large, file not really animated,
            missing permission, or a link Discord cannot preview.
          </P>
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
                  <td className={td}>“File too large” when sending</td>
                  <td className={td}>Over 20 MB free (50 MB Nitro Basic, 1 GB Nitro)</td>
                  <td className={td}>
                    Shorten, narrow, then lower frame rate, or use the{" "}
                    <In to="/compress-gif-for-discord">Discord compressor</In>
                  </td>
                </tr>
                <tr>
                  <td className={td}>GIF sends but sits still</td>
                  <td className={td}>The file is really a still image, or only one frame survived</td>
                  <td className={td}>Re-export as an animated GIF and check the preview before sending</td>
                </tr>
                <tr>
                  <td className={td}>No plus or GIF button, or sending is blocked</td>
                  <td className={td}>The channel does not allow you to attach files or embed links</td>
                  <td className={td}>Ask a moderator about permissions, or send it in a channel or DM where you can post</td>
                </tr>
                <tr>
                  <td className={td}>Link sends with no animated preview</td>
                  <td className={td}>Not a direct GIF link, preview suppressed with angle brackets, or embeds blocked</td>
                  <td className={td}>Use the direct file address, remove the brackets, and check embed permission</td>
                </tr>
                <tr>
                  <td className={td}>Picker GIF went to the wrong place</td>
                  <td className={td}>Choosing a picker GIF sends immediately, with no confirm step</td>
                  <td className={td}>Delete the message if you can, and check the channel before choosing next time</td>
                </tr>
              </tbody>
            </table>
          </div>
          <P>
            Remember: picker GIFs and links cannot be “too large” — nothing is uploaded. A size
            error always means a file attachment.
          </P>
          <H2 id="frequently-asked-questions">Frequently asked questions</H2>
          <H3>Can I send GIFs on Discord without Nitro?</H3>
          <P>
            Yes. The picker is free with no file limit, and free accounts can upload GIF files up
            to 20 MB each. Nitro Basic (50 MB) and Nitro (up to 1 GB) only raise the upload
            ceiling.
          </P>
          <H3>Do picker GIFs count towards my upload limit?</H3>
          <P>
            No. A picker GIF is sent as a link, not uploaded as a file, so no size limit applies
            to it at all. Only GIFs you attach yourself count against the limit.
          </P>
          <H3>Can I send several GIFs in one message?</H3>
          <P>
            Yes, with uploads: attach multiple GIF files to one message and Discord shows them
            together as a mosaic. Picker GIFs send one at a time, because each tap or click sends
            immediately.
          </P>
          <H3>Can I send a GIF in a direct message?</H3>
          <P>
            Yes — the picker, file upload and links all work in direct messages exactly as they do
            in server channels, with the same limits.
          </P>
          <H3>How do I send a GIF without it showing straight away?</H3>
          <P>
            Wrap a GIF link in double vertical bars, ||like this||, and the preview hides behind a
            spoiler cover until clicked. See{" "}
            <In to="/blog/how-to-spoiler-gifs-on-discord">how to spoiler GIFs on Discord</In> for
            uploads too.
          </P>
          <H2 id="send-it-the-simplest-way-that-fits">Send it the simplest way that fits</H2>
          <P>
            For a reaction, open the picker, search and choose — choosing sends. Star favourites
            for reuse. Upload your own GIF under 20 MB free, or paste a link, spoilered with
            ||bars|| if it deserves a warning.
          </P>
          <P>
            File too big? Use the{" "}
            <In to="/compress-gif-for-discord">ZIPGIF Discord compressor</In> first.
          </P>
          <H2 id="sources-checked-december-15-2026">Sources checked December 15, 2026</H2>
          <ul className="mt-4 list-disc space-y-3 pl-6 leading-7 text-muted-foreground">
            <li>
              Discord Support,{" "}
              <Cite href="https://support.discord.com/hc/en-us/articles/360021235192-Sending-GIFs-on-Discord">
                Sending GIFs on Discord
              </Cite>{" "}
              — the GIF picker, searching, and starring favourites.
            </li>
            <li>
              Discord Support,{" "}
              <Cite href="https://support.discord.com/hc/en-us/articles/25444343291031-File-Attachments-FAQ">
                File Attachments FAQ
              </Cite>{" "}
              — 20 MB free since August 2026, Nitro Basic 50 MB, Nitro up to 1 GB.
            </li>
          </ul>
          <RelatedArticles current="/blog/how-to-send-gifs-on-discord" />
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}

export default HowToSendGifsOnDiscord;
