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
  ["provider-timeline-what-changed-and-when", "Provider timeline: what changed and when?"],
  [
    "can-you-change-discord-s-gif-provider-back-to-tenor",
    "Can you change Discord's GIF provider back to Tenor?",
  ],
  ["did-your-favourite-gifs-survive-the-switch", "Did your favourite GIFs survive the switch?"],
  ["how-do-you-send-a-tenor-gif-on-discord-now", "How do you send a Tenor GIF on Discord now?"],
  ["what-if-your-gif-file-is-too-large-to-upload", "What if your GIF file is too large to upload?"],
  ["common-mistakes-to-avoid", "Common mistakes to avoid"],
  ["frequently-asked-questions", "Frequently asked questions"],
  ["the-bottom-line", "The bottom line"],
  ["sources", "Sources"],
] as const;

function HowToChangeDiscordGifToTenor() {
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
                Change Discord GIF to Tenor?
              </li>
            </ol>
          </nav>
          <h1 className="mt-6 text-4xl font-bold tracking-tight text-balance sm:text-5xl">
            Change Discord GIF to Tenor? You Can't — Here's What Works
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
              src="/og-how-to-change-discord-gif-to-tenor.jpg"
              alt="Change Discord GIF to Tenor: Discord's GIF picker now searches Klipy after the Tenor API shutdown, with link and upload workarounds explained by ZipGIF"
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
            You cannot change Discord's GIF picker back to Tenor, because Google shut down the Tenor
            API for outside apps on June 30, 2026, and Discord now uses Klipy. There is no Discord
            setting to switch providers. You can still paste Tenor links, use your favourites, or
            upload your own GIF files.
          </P>
          <P>
            This guide explains what changed, what happened to favourite GIFs, and the workarounds
            that actually work. If your own GIF file is too large to send,{" "}
            <In to="/compress-gif-for-discord">compress it for Discord</In> first.
          </P>
          <H2 id="provider-timeline-what-changed-and-when">
            Provider timeline: what changed and when?
          </H2>
          <P>
            Discord did not drop Tenor on a whim: Google removed the connection its picker relied
            on, so Discord had to pick a replacement.
          </P>
          <div className="mt-6 overflow-x-auto rounded-xl border border-border">
            <table className="w-full min-w-[520px] text-sm">
              <thead>
                <tr>
                  <th scope="col" className={th}>
                    Date
                  </th>
                  <th scope="col" className={th}>
                    What happened
                  </th>
                  <th scope="col" className={th}>
                    Source
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={td}>January 13, 2026</td>
                  <td className={td}>
                    Google stopped accepting new Tenor API key sign-ups and new integrations.
                  </td>
                  <td className={td}>
                    <Cite href="https://support.google.com/tenor/answer/10455265">
                      Google Tenor Help
                    </Cite>
                  </td>
                </tr>
                <tr>
                  <td className={td}>January 14, 2026</td>
                  <td className={td}>
                    Discord was reported testing Giphy and Klipy as replacements, with users split
                    into test groups. Favourited GIFs were expected to keep working because they are
                    stored on Discord's servers.
                  </td>
                  <td className={td}>
                    <Cite href="https://piunikaweb.com/2026/01/14/discord-gif-search-change-tenor-api-shutdown/">
                      PiunikaWeb, January 14, 2026
                    </Cite>
                  </td>
                </tr>
                <tr>
                  <td className={td}>Spring 2026</td>
                  <td className={td}>
                    Discord kept testing both Klipy and Giphy while moving away from Tenor before
                    the shutdown.
                  </td>
                  <td className={td}>
                    <Cite href="https://www.pcgamesn.com/discord/not-losing-gifs">
                      PCGamesN, June 30, 2026
                    </Cite>
                  </td>
                </tr>
                <tr>
                  <td className={td}>June 30, 2026</td>
                  <td className={td}>
                    Google sunset the Tenor API: API agreements terminated, current integrations
                    fully decommissioned, and later API requests fail with an error. Discord's GIF
                    search box read "Search Klipy."
                  </td>
                  <td className={td}>
                    <Cite href="https://support.google.com/tenor/answer/10455265">
                      Google Tenor Help
                    </Cite>
                    ;{" "}
                    <Cite href="https://www.pcgamesn.com/discord/not-losing-gifs">
                      PCGamesN, June 30, 2026
                    </Cite>
                  </td>
                </tr>
                <tr>
                  <td className={td}>September 8, 2026</td>
                  <td className={td}>
                    Discord's own patch notes said it had "improved GIF picker search suggestions to
                    work with Klipy," confirming Klipy as the live provider.
                  </td>
                  <td className={td}>
                    <Cite href="https://discord.com/blog/discord-patch-notes-september-8-2026">
                      Discord Patch Notes, September 8, 2026
                    </Cite>
                  </td>
                </tr>
                <tr>
                  <td className={td}>December 13, 2026</td>
                  <td className={td}>
                    We checked Google's Tenor Help page, Discord Support, and Discord's patch notes
                    for a provider setting. None describes a user option to choose Tenor, Klipy, or
                    Giphy.
                  </td>
                  <td className={td}>Sources checked December 13, 2026, listed at the end</td>
                </tr>
              </tbody>
            </table>
          </div>
          <P>
            Tenor itself did not disappear: Google says it remains available on Tenor.com, the Tenor
            GIF Keyboard apps, Gboard, Google Chat, and Google Messages (
            <Cite href="https://support.google.com/tenor/answer/10455265">Google Tenor Help</Cite>).
            What ended was third-party API access — the route Discord used. We also found no
            published region-by-region rollout schedule in sources checked December 13, 2026; early
            differences were reported as test groups, not regions (
            <Cite href="https://piunikaweb.com/2026/01/14/discord-gif-search-change-tenor-api-shutdown/">
              PiunikaWeb
            </Cite>
            ).
          </P>
          <H2 id="can-you-change-discord-s-gif-provider-back-to-tenor">
            Can you change Discord's GIF provider back to Tenor?
          </H2>
          <P>
            No. There is no setting in Discord — on desktop, browser, or mobile — that lets you
            choose Tenor as the GIF search provider, and even Discord could not simply turn Tenor
            back on: Google terminated Tenor API agreements and fully decommissioned current
            integrations on June 30, 2026, and API requests after that date fail with an error (
            <Cite href="https://support.google.com/tenor/answer/10455265">Google Tenor Help</Cite>).
          </P>
          <P>
            Guides promising a hidden toggle, region change, or server setting are therefore
            misleading. Discord's help article describes searching, categories, and favouriting,
            with no provider choice (
            <Cite href="https://support.discord.com/hc/en-us/articles/360021235192-Sending-GIFs-on-Discord">
              Discord Support
            </Cite>
            ). We found no official Discord announcement explaining the Klipy choice; the clearest
            confirmations are PCGamesN's "Search Klipy" report (
            <Cite href="https://www.pcgamesn.com/discord/not-losing-gifs">PCGamesN</Cite>) and
            Discord's September 8, 2026 Klipy patch note (
            <Cite href="https://discord.com/blog/discord-patch-notes-september-8-2026">
              Discord Patch Notes
            </Cite>
            ).
          </P>
          <P>
            Unofficial client modifications that claim to restore Tenor are not a Discord setting,
            and this guide does not recommend them. The supported options are the workarounds below.
          </P>
          <H2 id="did-your-favourite-gifs-survive-the-switch">
            Did your favourite GIFs survive the switch?
          </H2>
          <P>
            Mostly, yes. Favourited GIFs were reported to be stored on Discord's servers rather than
            pulled live from Tenor's API, so they were expected to keep working through the change (
            <Cite href="https://piunikaweb.com/2026/01/14/discord-gif-search-change-tenor-api-shutdown/">
              PiunikaWeb, January 14, 2026
            </Cite>
            ), and PCGamesN reported on June 30, 2026 that favourite GIFs were still appearing after
            the changeover (
            <Cite href="https://www.pcgamesn.com/discord/not-losing-gifs">PCGamesN</Cite>).
          </P>
          <P>
            Your <strong className="text-foreground">Favorites</strong> folder is the first category
            in the GIF picker, and you favourite a GIF with the gold star shown on hover on desktop
            or browser; a filled star means favourited (
            <Cite href="https://support.discord.com/hc/en-us/articles/360021235192-Sending-GIFs-on-Discord">
              Discord Support
            </Cite>
            ). That article calls favouriting a desktop/browser feature "at this point in time," so
            build your collection on a computer if mobile will not let you star GIFs. If one
            favourite shows blank, its hosted file is likely gone — star a replacement and
            unfavourite the dead entry inside the Favorites folder (
            <Cite href="https://support.discord.com/hc/en-us/articles/360021235192-Sending-GIFs-on-Discord">
              Discord Support
            </Cite>
            ).
          </P>
          <H2 id="how-do-you-send-a-tenor-gif-on-discord-now">
            How do you send a Tenor GIF on Discord now?
          </H2>
          <P>
            Send it as a link or a file, not through the picker. Tenor.com still works (
            <Cite href="https://support.google.com/tenor/answer/10455265">Google Tenor Help</Cite>)
            — it just lives outside Discord now.
          </P>
          <P>
            <strong className="text-foreground">Option 1: Paste a Tenor link</strong>
          </P>
          <ol className="mt-4 list-decimal space-y-3 pl-6 leading-7 text-muted-foreground">
            <li>Search for the GIF on Tenor.com.</li>
            <li>Copy the GIF's link using the share or copy option on its page.</li>
            <li>
              Paste the link into your Discord message and send it. Discord embeds links it can
              preview, so the GIF displays in chat even though the picker never touched it.
            </li>
            <li>
              If the embed does not appear, use Option 2 instead — a link that will not embed is a
              dead end, not a settings problem.
            </li>
          </ol>
          <P>
            <strong className="text-foreground">Option 2: Upload your own GIF file</strong>
          </P>
          <ol className="mt-4 list-decimal space-y-3 pl-6 leading-7 text-muted-foreground">
            <li>
              Save the GIF file to your device, or make one from a clip with a{" "}
              <In to="/video-to-gif">video-to-GIF converter</In>.
            </li>
            <li>
              In Discord, attach the file to your message (the upload button beside the message box
              on desktop, or the attachment option on mobile) and send it.
            </li>
            <li>
              Star it on desktop or browser afterwards if you want it in your Favorites folder for
              next time (
              <Cite href="https://support.discord.com/hc/en-us/articles/360021235192-Sending-GIFs-on-Discord">
                Discord Support
              </Cite>
              ).
            </li>
          </ol>
          <P>
            Uploading is the most reliable workaround because the file travels with your message.
            For more, see{" "}
            <In to="/blog/how-to-make-a-gif-on-discord">how to make a GIF on Discord</In>.
          </P>
          <H2 id="what-if-your-gif-file-is-too-large-to-upload">
            What if your GIF file is too large to upload?
          </H2>
          <P>
            Compress it first. Discord's September 8, 2026 patch notes say the free upload limit
            rose from 10 MB to 20 MB across all platforms (
            <Cite href="https://discord.com/blog/discord-patch-notes-september-8-2026">
              Discord Patch Notes
            </Cite>
            ), so stay comfortably under 20 MB on a free account.
          </P>
          <ol className="mt-4 list-decimal space-y-3 pl-6 leading-7 text-muted-foreground">
            <li>
              Open the <In to="/compress-gif-for-discord">compress GIF for Discord</In> tool and add
              your GIF.
            </li>
            <li>
              Reduce the file size, keeping the dimensions and frame rate as high as the limit
              allows; trimming a second or two of loop usually saves more than shrinking the
              picture.
            </li>
            <li>Download the compressed GIF and upload it to Discord as in Option 2 above.</li>
            <li>
              If the source is a video clip rather than a GIF, convert only the few seconds you need
              with the <In to="/video-to-gif">video-to-GIF tool</In> — shorter clips make much
              smaller GIFs.
            </li>
          </ol>
          <P>
            Do not confuse chat uploads with custom emoji: emoji have their own, much stricter size
            rules, which we cover in{" "}
            <In to="/blog/discord-emoji-size-limit">Discord emoji size limits</In>.
          </P>
          <H2 id="common-mistakes-to-avoid">Common mistakes to avoid</H2>
          <ul className="mt-4 list-disc space-y-3 pl-6 leading-7 text-muted-foreground">
            <li>
              <strong className="text-foreground">Hunting for a provider toggle.</strong> No Discord
              setting switches the picker between Tenor, Klipy, and Giphy, and Google's API shutdown
              means Tenor search inside Discord cannot come back through a setting (
              <Cite href="https://support.google.com/tenor/answer/10455265">Google Tenor Help</Cite>
              ).
            </li>
            <li>
              <strong className="text-foreground">
                Uploading to Tenor to enter Discord search.
              </strong>{" "}
              That trick depended on the API; Discord's picker now reads Klipy (
              <Cite href="https://www.pcgamesn.com/discord/not-losing-gifs">PCGamesN</Cite>), so a
              Tenor upload will not appear.
            </li>
            <li>
              <strong className="text-foreground">Assuming favourites were deleted.</strong>{" "}
              Favourites were stored on Discord's side and reported still working after the switch (
              <Cite href="https://piunikaweb.com/2026/01/14/discord-gif-search-change-tenor-api-shutdown/">
                PiunikaWeb
              </Cite>
              ); check the Favorites folder before rebuilding from scratch.
            </li>
            <li>
              <strong className="text-foreground">Searching Klipy with Tenor-era terms.</strong>{" "}
              Describe what happens in the GIF ("facepalm," "slow clap"), then star the best match.
            </li>
            <li>
              <strong className="text-foreground">Sending a huge file when a link would do.</strong>{" "}
              If the GIF is already online and embeds cleanly, paste the link; save uploads for GIFs
              you made or cannot find.
            </li>
          </ul>
          <H2 id="frequently-asked-questions">Frequently asked questions</H2>
          <H3>Why does Discord's GIF search say "Search Klipy" now?</H3>
          <P>
            Because Google shut down the Tenor API on June 30, 2026 (
            <Cite href="https://support.google.com/tenor/answer/10455265">Google Tenor Help</Cite>),
            and Discord — after testing Klipy and Giphy in early 2026 — settled on Klipy, whose name
            appeared in the search box by June 30, 2026 (
            <Cite href="https://www.pcgamesn.com/discord/not-losing-gifs">PCGamesN</Cite>).
          </P>
          <H3>Is there any Discord setting to change the GIF provider?</H3>
          <P>
            No. Discord's help article on sending GIFs covers search, categories, and favourites
            with no provider option (
            <Cite href="https://support.discord.com/hc/en-us/articles/360021235192-Sending-GIFs-on-Discord">
              Discord Support
            </Cite>
            ), and we found no such setting in Discord's support pages or patch notes checked on
            December 13, 2026.
          </P>
          <H3>Can I still use Tenor GIFs in Discord at all?</H3>
          <P>
            Yes, just not through the picker. Tenor.com remains available (
            <Cite href="https://support.google.com/tenor/answer/10455265">Google Tenor Help</Cite>),
            so you can paste a Tenor link into a message or download the GIF and upload it as a
            file.
          </P>
          <H3>Did Discord delete my favourite GIFs when it switched to Klipy?</H3>
          <P>
            No. Favourites are stored on Discord's servers rather than fetched live from Tenor, so
            they were expected to survive (
            <Cite href="https://piunikaweb.com/2026/01/14/discord-gif-search-change-tenor-api-shutdown/">
              PiunikaWeb
            </Cite>
            ) and were reported still appearing after the changeover (
            <Cite href="https://www.pcgamesn.com/discord/not-losing-gifs">PCGamesN</Cite>). Your
            Favorites folder is the first category in the GIF picker (
            <Cite href="https://support.discord.com/hc/en-us/articles/360021235192-Sending-GIFs-on-Discord">
              Discord Support
            </Cite>
            ).
          </P>
          <H3>Will Tenor come back to Discord later?</H3>
          <P>
            Nothing in Google's announcement suggests that. Google terminated Tenor API agreements
            and fully decommissioned integrations on June 30, 2026, keeping Tenor for its own
            products such as Gboard and Google Messages (
            <Cite href="https://support.google.com/tenor/answer/10455265">Google Tenor Help</Cite>).
            Plan around Klipy, links, and uploads rather than waiting.
          </P>
          <H3>What is the fastest way to keep my go-to reactions?</H3>
          <P>
            Star them. Favourite your most-used GIFs on desktop or browser so they sit in the
            Favorites folder at the front of the picker (
            <Cite href="https://support.discord.com/hc/en-us/articles/360021235192-Sending-GIFs-on-Discord">
              Discord Support
            </Cite>
            ), and upload any GIF Klipy does not have as your own file.
          </P>
          <H2 id="the-bottom-line">The bottom line</H2>
          <P>
            You cannot change Discord's GIF picker back to Tenor — Google closed that door on June
            30, 2026, and Discord uses Klipy now. What you can do is paste Tenor links, protect your
            favourites, and upload your own GIFs. Got a reaction GIF that is too big to send?{" "}
            <In to="/compress-gif-for-discord">Compress it for Discord</In> in seconds, or turn a
            clip into a GIF with our <In to="/video-to-gif">video-to-GIF converter</In>. Then read{" "}
            <In to="/blog/how-to-make-a-gif-on-discord">how to make a GIF on Discord</In> and check
            the <In to="/blog/discord-emoji-size-limit">Discord emoji size limit</In> before your
            next upload.
          </P>
          <H2 id="sources">Sources</H2>
          <P>Checked December 13, 2026:</P>
          <ul className="mt-4 list-disc space-y-3 pl-6 leading-7 text-muted-foreground">
            <li>
              Google, Tenor Help — discontinuation of the Tenor API service for app developers:
              https://support.google.com/tenor/answer/10455265
            </li>
            <li>
              Discord Support — Sending GIFs on Discord:
              https://support.discord.com/hc/en-us/articles/360021235192-Sending-GIFs-on-Discord
            </li>
            <li>
              Discord — Patch Notes, September 8, 2026:
              https://discord.com/blog/discord-patch-notes-september-8-2026
            </li>
            <li>
              PCGamesN — "Don't panic, Discord isn't losing GIFs as Google shuts down Tenor API,"
              June 30, 2026: https://www.pcgamesn.com/discord/not-losing-gifs
            </li>
            <li>
              PiunikaWeb — "Discord could change GIF search results as Tenor API end date
              approaches," January 14, 2026:
              https://piunikaweb.com/2026/01/14/discord-gif-search-change-tenor-api-shutdown/
            </li>
          </ul>
          <RelatedArticles current="/blog/how-to-change-discord-gif-to-tenor" />
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}

export default HowToChangeDiscordGifToTenor;
