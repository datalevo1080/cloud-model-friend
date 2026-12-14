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
  ["discord-gif-limits-at-a-glance", "Discord GIF limits at a glance"],
  ["how-many-favourite-gifs-can-you-save", "How many favourite GIFs can you save?"],
  ["how-many-gifs-can-you-send-or-upload", "How many GIFs can you send or upload?"],
  ["how-many-animated-emoji-can-a-server-have", "How many animated emoji can a server have?"],
  ["how-many-stickers-can-a-server-have", "How many stickers can a server have?"],
  ["what-happens-when-you-hit-a-limit", "What happens when you hit a limit?"],
  ["frequently-asked-questions", "Frequently asked questions"],
  ["hit-a-limit-fix-the-file-not-the-count", "Hit a limit? Fix the file, not the count"],
  ["sources-checked-december-14-2026", "Sources checked December 14, 2026"],
] as const;

function HowManyGifsCanYouHaveOnDiscord() {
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
                How many GIFs can you have on Discord?
              </li>
            </ol>
          </nav>
          <h1 className="mt-6 text-4xl font-bold tracking-tight text-balance sm:text-5xl">
            How Many GIFs Can You Have on Discord? Limits Explained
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
              src="/og-how-many-gifs-can-you-have-on-discord.jpg"
              alt="How many GIFs can you have on Discord: a reported cap of 250 favourite GIFs, no published limit on GIFs sent in chat, and server emoji and sticker slots by Boost level, explained by ZipGIF"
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
            Discord publishes no limit on how many GIFs you can send in chat — each file just has
            to fit (20 MB free). Your favourite GIFs, though, reportedly cap at 250. Servers get
            fixed expression slots: 50 emoji and 5 stickers free, rising to 250 emoji and 60
            stickers at Boost Level 3.
          </P>
          <P>
            “How many GIFs” is really four different questions — favourites you save, GIFs you
            send, and the emoji and sticker slots a server owns — and Discord documents some of
            them far better than others. This guide separates what is official from what is only
            user-reported, so you do not build plans on a number Discord never promised.
          </P>

          <H2 id="discord-gif-limits-at-a-glance">Discord GIF limits at a glance</H2>
          <P>
            Start here. The “confidence” column matters: server slot counts come from Discord's
            own caps article, while the favourites cap does not appear in Discord's help centre
            at all.
          </P>
          <div className="mt-6 overflow-x-auto rounded-xl border border-border">
            <table className="w-full min-w-[640px] text-sm">
              <thead>
                <tr>
                  <th scope="col" className={th}>
                    Where the GIFs live
                  </th>
                  <th scope="col" className={th}>
                    Maximum count
                  </th>
                  <th scope="col" className={th}>
                    Source confidence
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={td}>Favourite GIFs in your picker (the “Favorites” tab)</td>
                  <td className={td}>250</td>
                  <td className={td}>
                    User-reported since 2021; not published by Discord's help centre
                  </td>
                </tr>
                <tr>
                  <td className={td}>GIFs sent or uploaded in chat</td>
                  <td className={td}>No published count limit; per-file size limits instead</td>
                  <td className={td}>Official: Discord File Attachments FAQ</td>
                </tr>
                <tr>
                  <td className={td}>Custom emoji slots per server</td>
                  <td className={td}>50 base · 100 Level 1 · 150 Level 2 · 250 Level 3</td>
                  <td className={td}>Official: Discord Account/Server Caps article</td>
                </tr>
                <tr>
                  <td className={td}>Custom sticker slots per server</td>
                  <td className={td}>5 base · 15 Level 1 · 30 Level 2 · 60 Level 3</td>
                  <td className={td}>Official: Discord caps and Custom Stickers FAQ</td>
                </tr>
              </tbody>
            </table>
          </div>
          <P>
            <em>
              Checked December 14, 2026 against the Discord sources listed at the end, plus the
              secondary reporting labelled as such.
            </em>
          </P>
          <figure className="mt-8 overflow-hidden rounded-2xl border border-border bg-muted">
            <img
              src="/blog/how-many-gifs-discord-slots.svg"
              alt="Bar diagram of Discord server slots by Boost level: emoji slots rise from 50 at base to 100, 150 and 250 at Levels 1 to 3, while sticker slots rise from 5 to 15, 30 and 60"
              width={960}
              height={560}
              loading="lazy"
              decoding="async"
              className="w-full"
            />
            <figcaption className="px-4 py-3 text-sm text-muted-foreground">
              Server expression slots by Boost level. Emoji and sticker slots are separate pools
              — a full emoji list does not use up sticker slots.
            </figcaption>
          </figure>

          <H2 id="how-many-favourite-gifs-can-you-save">How many favourite GIFs can you save?</H2>
          <P>
            Reportedly 250 — but treat that number with care. Discord's help centre does not
            publish a favourites cap anywhere we could find, yet users have hit a “maximum
            favorites is 250” message for years: it was reported in November 2021 and users were
            still reporting it in August 2026. So 250 is a user-reported cap, not a
            Discord-documented one, and Discord could change it without updating any article.
          </P>
          <P>
            In practice, that means your starred GIFs in the picker's{" "}
            <strong className="text-foreground">Favorites</strong> tab are a fixed-size shelf, not
            an archive. Once you reach the cap, adding a new favourite means removing an older
            one first — unstar something you no longer send, then star the new GIF. The
            arithmetic is unforgiving: at 250 favourites, saving 10 new reactions means deleting
            10 old ones. If a GIF matters long-term, keep the actual file somewhere you control
            rather than relying on the picker.
          </P>
          <figure className="mt-8 overflow-hidden rounded-2xl border border-border bg-muted">
            <img
              src="/blog/how-many-gifs-discord-favourites.svg"
              alt="Diagram contrasting a reported cap of 250 favourite GIFs in Discord's Favorites tab with no published limit on GIFs sent in chat, where each file must fit the 20 MB free upload limit"
              width={960}
              height={480}
              loading="lazy"
              decoding="async"
              className="w-full"
            />
            <figcaption className="px-4 py-3 text-sm text-muted-foreground">
              Saving and sending are limited differently: favourites reportedly stop at 250,
              while sending has no published count limit — only a per-file size limit.
            </figcaption>
          </figure>

          <H2 id="how-many-gifs-can-you-send-or-upload">How many GIFs can you send or upload?</H2>
          <P>
            Discord publishes no limit on the number of GIFs you can send or upload in chat. What
            it limits is the size of each file:{" "}
            <strong className="text-foreground">20 MB per file</strong> on a free account,{" "}
            <strong className="text-foreground">50 MB</strong> with Nitro Basic, and up to{" "}
            <strong className="text-foreground">1 GB</strong> with Nitro, per Discord's File
            Attachments FAQ. Send a hundred small GIFs and nothing in the published rules stops
            you; send one 25 MB GIF on a free account and it is rejected for size, not count.
          </P>
          <P>
            That distinction is good news: an oversized GIF is fixable. Shorten it, reduce its
            width, or lower the frame rate until it fits under your account's limit — our{" "}
            <In to="/compress-gif-for-discord">Discord GIF compressor</In> targets Discord's chat,
            emoji and sticker limits directly. For the sending steps themselves, see{" "}
            <In to="/blog/how-to-add-gifs-to-discord">how to add GIFs to Discord</In> and{" "}
            <In to="/blog/how-to-make-a-gif-on-discord">how to make a GIF on Discord</In>.
          </P>

          <H2 id="how-many-animated-emoji-can-a-server-have">
            How many animated emoji can a server have?
          </H2>
          <P>
            A server's total custom emoji slots are official and clear:{" "}
            <strong className="text-foreground">50</strong> at base level,{" "}
            <strong className="text-foreground">100</strong> at Boost Level 1 (2 boosts),{" "}
            <strong className="text-foreground">150</strong> at Level 2 (7 boosts), and{" "}
            <strong className="text-foreground">250</strong> at Level 3 (14 boosts), from
            Discord's Account/Server Caps article. Each animated emoji GIF must also fit its own
            file rules: under 256 KB and up to 128×128 pixels — our{" "}
            <In to="/blog/discord-emoji-size-limit">Discord emoji size limit guide</In> covers
            those in detail.
          </P>
          <P>
            How those slots split between static and animated emoji is where Discord's own pages
            get inconsistent. Its emoji guide mentions extra animated slots for servers with
            Nitro or Nitro Basic members, while many guides read the base allowance as 50 static
            plus 50 animated. We will not assert one split as certain, because the sources do not
            agree. The reliable check is your own server: open{" "}
            <strong className="text-foreground">Server Settings → Emoji</strong> and read the
            actual static and animated counts shown there before planning a big emoji pack.
          </P>

          <H2 id="how-many-stickers-can-a-server-have">How many stickers can a server have?</H2>
          <P>
            Sticker slots follow the same Boost ladder, starting much smaller:{" "}
            <strong className="text-foreground">5</strong> free slots for every server, then{" "}
            <strong className="text-foreground">15</strong> at Level 1,{" "}
            <strong className="text-foreground">30</strong> at Level 2, and{" "}
            <strong className="text-foreground">60</strong> at Level 3. Each sticker file must be
            exactly 320×320 pixels and at most 512 KB, per Discord's Custom Stickers FAQ.
          </P>
          <P>
            Worked example: a Level 3 server holds 250 emoji slots plus 60 sticker slots, which
            is <strong className="text-foreground">310 server expressions</strong> in total. A
            brand-new, unboosted server holds 50 + 5 = 55. So reaching Level 3 (14 boosts) adds
            310 − 55 = 255 extra expression slots — most of that growth is emoji, since stickers
            only gain 55 slots across the whole ladder. If your community lives on stickers,
            that maths is worth knowing before anyone spends money boosting.
          </P>

          <H2 id="what-happens-when-you-hit-a-limit">What happens when you hit a limit?</H2>
          <P>It depends which limit you hit, and each has a different fix:</P>
          <ul className="mt-4 list-disc space-y-3 pl-6 leading-7 text-muted-foreground">
            <li>
              <strong className="text-foreground">Favourites full (reportedly 250):</strong>{" "}
              remove older favourites to make room. There is no paid tier that raises this cap in
              anything Discord publishes — Nitro raises upload size, not the favourites shelf.
            </li>
            <li>
              <strong className="text-foreground">GIF too large to send:</strong> compress it
              under 20 MB (free), 50 MB (Nitro Basic) or 1 GB (Nitro), or shorten it. Count is
              not the problem; file size is.
            </li>
            <li>
              <strong className="text-foreground">Emoji or sticker slots full:</strong> delete
              expressions nobody uses, or boost the server to the next level — 2, 7 or 14 boosts
              for Levels 1, 2 and 3. Check Server Settings first to see which pool is actually
              full.
            </li>
            <li>
              <strong className="text-foreground">Emoji or sticker file rejected:</strong> that
              is a per-file rule, not a slot problem — under 256 KB at 128×128 for emoji, exactly
              320×320 and at most 512 KB for stickers.
            </li>
          </ul>

          <H2 id="frequently-asked-questions">Frequently asked questions</H2>
          <H3>Is the 250 favourite GIF limit official?</H3>
          <P>
            No. Discord's help centre does not publish it. Users have reported a “maximum
            favorites is 250” message since November 2021, and again in August 2026, so 250 is
            the best user-reported figure — but Discord has never documented it and could change
            it silently.
          </P>
          <H3>Does Nitro let me save more favourite GIFs?</H3>
          <P>
            Nothing Discord publishes says so. Nitro Basic and Nitro raise per-file upload limits
            to 50 MB and up to 1 GB; no published source ties them to a larger favourites cap.
          </P>
          <H3>How many GIFs can I send in one day?</H3>
          <P>
            Discord publishes no daily or total count limit for sending GIFs. Each file simply
            has to fit your account's size limit — 20 MB free, 50 MB Nitro Basic, up to 1 GB
            Nitro.
          </P>
          <H3>How many animated emoji does a free server get?</H3>
          <P>
            A base server has 50 custom emoji slots in total, officially. How they split between
            static and animated is described inconsistently across Discord's pages and guides, so
            check Server Settings → Emoji for your server's actual animated count.
          </P>
          <H3>What is the maximum expressions a server can have?</H3>
          <P>
            At Boost Level 3 (14 boosts): 250 emoji slots plus 60 sticker slots equals 310 server
            expressions. An unboosted server starts with 50 + 5 = 55.
          </P>

          <H2 id="hit-a-limit-fix-the-file-not-the-count">Hit a limit? Fix the file, not the count</H2>
          <P>
            Most “too many GIFs” problems are really “this GIF is too big” problems. Favourites
            reportedly stop at 250 and server slots stop at the Boost ladder, but sending is
            limited only by file size — and file size you can fix. Run the GIF through the{" "}
            <In to="/compress-gif-for-discord">ZIPGIF Discord compressor</In>, pick your
            destination (chat, emoji or sticker), and check the result fits before uploading.
          </P>
          <P>
            Go deeper: <In to="/blog/how-to-add-gifs-to-discord">how to add GIFs to Discord</In>,{" "}
            <In to="/blog/discord-emoji-size-limit">the Discord emoji size limit</In>, or{" "}
            <In to="/blog/how-to-make-a-gif-on-discord">how to make a GIF on Discord</In>.
          </P>

          <H2 id="sources-checked-december-14-2026">Sources checked December 14, 2026</H2>
          <ul className="mt-4 list-disc space-y-3 pl-6 leading-7 text-muted-foreground">
            <li>
              Discord Support,{" "}
              <Cite href="https://support.discord.com/hc/en-us/articles/33694251638295-Discord-Account-Caps-Server-Caps-and-More">
                Discord Account Caps, Server Caps, and More
              </Cite>{" "}
              — official emoji and sticker slot counts by Boost level.
            </li>
            <li>
              Discord Support,{" "}
              <Cite href="https://support.discord.com/hc/en-us/articles/25444343291031-File-Attachments-FAQ">
                File Attachments FAQ
              </Cite>{" "}
              — official per-file limits: 20 MB free, 50 MB Nitro Basic, up to 1 GB Nitro; no
              published count limit for sending.
            </li>
            <li>
              Discord Support,{" "}
              <Cite href="https://support.discord.com/hc/en-us/articles/4403089981975-Custom-Stickers-FAQ">
                Custom Stickers FAQ
              </Cite>{" "}
              — official sticker slots and the 320×320, 512 KB file rules.
            </li>
            <li>
              Discord Support,{" "}
              <Cite href="https://support.discord.com/hc/en-us/articles/360021235192-Sending-GIFs-on-Discord">
                Sending GIFs on Discord
              </Cite>{" "}
              — official guide to the GIF picker and Favorites; it publishes no favourites cap.
            </li>
            <li>
              PiunikaWeb,{" "}
              <Cite href="https://piunikaweb.com/2021/11/15/many-discord-users-angry-after-developers-cap-favorite-gif-to-250/">
                Many Discord users angry after developers cap favorite GIF to 250
              </Cite>{" "}
              — secondary reporting (November 2021) of the user-reported 250 favourites cap; not
              a Discord source.
            </li>
          </ul>
          <RelatedArticles current="/blog/how-many-gifs-can-you-have-on-discord" />
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}

export default HowManyGifsCanYouHaveOnDiscord;
