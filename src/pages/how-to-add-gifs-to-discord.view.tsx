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
  ["which-way-should-you-add-a-gif", "Which way should you add a GIF?"],
  [
    "how-do-you-add-a-gif-to-your-discord-favorites",
    "How do you add a GIF to your Discord Favorites?",
  ],
  ["how-do-you-add-a-gif-as-a-server-emoji", "How do you add a GIF as a server emoji?"],
  ["how-do-you-add-a-gif-as-a-server-sticker", "How do you add a GIF as a server sticker?"],
  [
    "favourite-emoji-or-sticker-which-should-you-add",
    "Favourite, emoji or sticker: which should you add?",
  ],
  ["why-cant-i-add-this-gif", "Why can't I add this GIF?"],
  ["frequently-asked-questions", "Frequently asked questions"],
  ["add-it-once-use-it-again", "Add it once, use it again"],
  ["sources-checked-december-14-2026", "Sources checked December 14, 2026"],
] as const;

function HowToAddGifsToDiscord() {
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
                How to add GIFs to Discord
              </li>
            </ol>
          </nav>
          <h1 className="mt-6 text-4xl font-bold tracking-tight text-balance sm:text-5xl">
            How to Add GIFs to Discord: Favourites, Emoji & Stickers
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
              src="/og-how-to-add-gifs-to-discord.jpg"
              alt="How to add GIFs to Discord: star a GIF for Favorites, add a 128 by 128 animated emoji under 256 KB, or a 320 by 320 sticker under 512 KB, explained by ZipGIF"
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
            To add a GIF to Discord permanently, star it in the GIF picker to save it to your
            Favorites, upload it as a custom animated emoji in Server Settings → Emoji (under 256
            KB, up to 128×128), or add it as a server sticker (exactly 320×320, at most 512 KB).
          </P>
          <P>
            “Add” here means make the GIF available again later, not send it once. If you only want
            to post a GIF in chat now, see our guide on{" "}
            <In to="/blog/how-to-upload-gifs-to-discord">how to upload GIFs to Discord</In>. Once it
            is posted, you can often star it so it is there next time. For an emoji or sticker that
            is too large, start with our{" "}
            <In to="/compress-gif-for-discord">Discord GIF compressor</In>.
          </P>
          <H2 id="which-way-should-you-add-a-gif">Which way should you add a GIF?</H2>
          <P>
            The three routes serve different people. Favorites is personal. Emoji and stickers
            belong to a server, so other members can use them there too.
          </P>
          <div className="mt-6 overflow-x-auto rounded-xl border border-border">
            <table className="w-full min-w-[640px] text-sm">
              <thead>
                <tr>
                  <th scope="col" className={th}>
                    Your goal
                  </th>
                  <th scope="col" className={th}>
                    Method
                  </th>
                  <th scope="col" className={th}>
                    Limit
                  </th>
                  <th scope="col" className={th}>
                    Who can add / use it
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={td}>Reuse a favourite reaction yourself, in any chat</td>
                  <td className={td}>Star it in the GIF picker; it is saved under Favorites</td>
                  <td className={td}>No file to upload or resize</td>
                  <td className={td}>You; no server permission needed</td>
                </tr>
                <tr>
                  <td className={td}>A small animated reaction inside a sentence</td>
                  <td className={td}>Server Settings → Emoji → Upload Emoji</td>
                  <td className={td}>GIF under 256 KB, up to 128×128 px</td>
                  <td className={td}>
                    Server owner or Create Expressions; members use it in that server
                  </td>
                </tr>
                <tr>
                  <td className={td}>A large standalone reaction for the server</td>
                  <td className={td}>Server Settings → Stickers (desktop/web)</td>
                  <td className={td}>Exactly 320×320 px, at most 512 KB</td>
                  <td className={td}>
                    Server owner or Create Expressions; members use it in that server
                  </td>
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
          <figure className="mt-8 overflow-hidden rounded-2xl border border-border bg-muted">
            <img
              src="/blog/how-to-add-gifs-to-discord-decision.svg"
              alt="Decision diagram: star a GIF for your own Favorites, add it as a server emoji for a small inline reaction, or as a server sticker for a large standalone reaction"
              width={960}
              height={620}
              loading="lazy"
              decoding="async"
              className="w-full"
            />
            <figcaption className="px-4 py-3 text-sm text-muted-foreground">
              Favorites is for you. Emoji and stickers are for a server — inline versus standalone.
            </figcaption>
          </figure>
          <H2 id="how-do-you-add-a-gif-to-your-discord-favorites">
            How do you add a GIF to your Discord Favorites?
          </H2>
          <P>
            Open the GIF picker from the <strong className="text-foreground">GIF</strong> button in
            the message bar, hover over the GIF on desktop or web, and click the gold star. Discord
            saves it under <strong className="text-foreground">Favorites</strong> in the picker, so
            you do not have to search for it again. On mobile, open the GIF tab from the message
            area and use the star there. Note the spelling: Discord's own label is “Favorites”, even
            though this guide otherwise uses “favourite”.
          </P>
          <P>
            Your own GIF works too, with one condition: it needs to be posted in chat first. Upload
            or send it, then star the posted GIF to save it to Favorites. That is the simplest way
            to keep a personal reaction handy without asking a server admin for an emoji slot. It
            does not add the GIF to the server for everyone else, and it does not turn it into an
            emoji or sticker.
          </P>
          <H2 id="how-do-you-add-a-gif-as-a-server-emoji">
            How do you add a GIF as a server emoji?
          </H2>
          <P>
            Go to <strong className="text-foreground">Server Settings → Emoji → Upload Emoji</strong>{" "}
            and choose a GIF that is under 256 KB and up to 128×128 pixels. You must own the server
            or have the <strong className="text-foreground">Create Expressions</strong> permission.
            Give it a name of at least two characters, using only letters, numbers and underscores —
            that name is what members type between colons.
          </P>
          <ol className="mt-4 list-decimal space-y-3 pl-6 leading-7 text-muted-foreground">
            <li>
              Crop the GIF square and keep it short. Emoji display small, so one clear movement
              reads better than a busy scene.
            </li>
            <li>
              Resize to at most <strong className="text-foreground">128×128 pixels</strong>. Larger
              pixels only inflate the file before Discord resizes it for display.
            </li>
            <li>
              Compress to the emoji target and verify the result is genuinely under{" "}
              <strong className="text-foreground">256 KB</strong>. Our{" "}
              <In to="/compress-gif-to-256kb">256 KB GIF compressor</In> is built for that exact
              ceiling; the <In to="/compress-gif-for-discord">Discord compressor</In> covers emoji
              and sticker destinations together.
            </li>
            <li>Upload it, name it, then test it alone and inside a sentence.</li>
          </ol>
          <P>
            On desktop or in the browser there is an alternative: Emoji Studio, via the emoji picker
            → <strong className="text-foreground">Add Emoji</strong>. It is not available on mobile,
            and it does not waive the 256 KB limit. For the full sizing detail, see our{" "}
            <In to="/blog/discord-emoji-size-limit">Discord emoji size limit guide</In>.
          </P>
          <H2 id="how-do-you-add-a-gif-as-a-server-sticker">
            How do you add a GIF as a server sticker?
          </H2>
          <P>
            On desktop or web, go to <strong className="text-foreground">Server Settings → Stickers</strong>{" "}
            — sticker management is not available in the mobile apps. The artwork must be exactly{" "}
            <strong className="text-foreground">320×320 pixels</strong> and at most{" "}
            <strong className="text-foreground">512 KB</strong>. You need to be the server owner or
            have Create Expressions, enter a name, and choose a related Unicode emoji, which Discord
            uses for suggestions.
          </P>
          <P>
            Format needs care, because Discord's own pages differ. Its help pages list APNG for
            animated stickers and PNG for static ones. Its developer documentation also lists GIF as
            an accepted sticker format, at most 512 KiB, with animated stickers limited to five
            seconds. So a GIF may be accepted, but if an upload fails, APNG is the format Discord
            tells creators to use. Our guide on{" "}
            <In to="/blog/how-to-make-a-gif-into-a-sticker">how to make a GIF into a sticker</In>{" "}
            covers preparing the artwork.
          </P>
          <H2 id="favourite-emoji-or-sticker-which-should-you-add">
            Favourite, emoji or sticker: which should you add?
          </H2>
          <P>
            Choose a favourite when only you need the GIF again. It is instant, needs no permission,
            and travels with your account. Choose an emoji when the server should be able to drop the
            reaction inside a message by typing its name. Choose a sticker when the reaction should
            stand alone at a larger size.
          </P>
          <P>
            Slots matter for the server routes. Every server starts with five sticker slots, and
            emoji slots start at 50 and rise with boosts. Discord's pages describe animated emoji
            slots inconsistently, so check your own Server Settings for the number that applies, and
            see our guide on{" "}
            <In to="/blog/how-many-gifs-can-you-have-on-discord">
              how many GIFs you can have on Discord
            </In>{" "}
            for the detail. Using a server's custom emoji outside its home server, and using animated
            emoji more generally, generally needs Nitro — inside the home server, members can use
            them without it.
          </P>
          <figure className="mt-8 overflow-hidden rounded-2xl border border-border bg-muted">
            <img
              src="/blog/how-to-add-gifs-to-discord-limits.svg"
              alt="Limits diagram: Favorites is a star with no file to upload, an animated emoji is up to 128 by 128 pixels and under 256 KB, and a sticker is exactly 320 by 320 pixels and at most 512 KB"
              width={960}
              height={560}
              loading="lazy"
              decoding="async"
              className="w-full"
            />
            <figcaption className="px-4 py-3 text-sm text-muted-foreground">
              A favourite has no file limit. Emoji and sticker limits are far smaller than a normal
              chat GIF.
            </figcaption>
          </figure>
          <H2 id="why-cant-i-add-this-gif">Why can't I add this GIF?</H2>
          <ul className="mt-4 list-disc space-y-3 pl-6 leading-7 text-muted-foreground">
            <li>
              <strong className="text-foreground">No upload option.</strong> You probably lack Create
              Expressions permission in that server, or you are trying to manage stickers on mobile,
              where sticker management is unavailable. Use desktop or web, or ask an admin.
            </li>
            <li>
              <strong className="text-foreground">No free slots.</strong> The server may have used
              its sticker or emoji slots. Compression cannot create a slot; something must be removed
              or the server boosted.
            </li>
            <li>
              <strong className="text-foreground">File too large.</strong> A chat GIF reused as an
              emoji is the usual culprit. Shorten it, resize to the destination, then compress with
              the <In to="/compress-gif-for-discord">Discord GIF compressor</In> and check the final
              size before uploading again.
            </li>
            <li>
              <strong className="text-foreground">Wrong shape or name.</strong> Emoji: up to 128×128.
              Stickers: exactly 320×320. Emoji names need at least two characters, letters, numbers
              and underscores only.
            </li>
            <li>
              <strong className="text-foreground">Sticker GIF rejected.</strong> Discord's help lists
              APNG/PNG while its developer docs also list GIF. If a GIF sticker fails at the right
              size, convert it to APNG and retry.
            </li>
          </ul>
          <H2 id="frequently-asked-questions">Frequently asked questions</H2>
          <H3>Can I add my own GIF to Discord Favorites?</H3>
          <P>
            Yes, once it is posted in chat. Star the posted GIF and it is saved under Favorites in the
            picker for your account. That keeps it handy for you; it does not add it to a server.
          </P>
          <H3>Do I need Nitro to add GIFs to Discord?</H3>
          <P>
            No. Anyone can star favourites, and members can use a server's custom emoji and stickers
            inside that server. Nitro generally matters for using custom or animated emoji outside
            the home server.
          </P>
          <H3>What size must an animated emoji GIF be?</H3>
          <P>
            Under 256 KB and up to 128×128 pixels, with a name of at least two characters using
            letters, numbers and underscores. If yours is larger, compress it to a 256 KB target
            first.
          </P>
          <H3>Can I add a sticker from my phone?</H3>
          <P>
            No — sticker management is desktop/web only, in Server Settings → Stickers. You can use
            stickers on mobile, but adding one needs a computer or browser.
          </P>
          <H3>Why is there no star on the GIF?</H3>
          <P>
            On desktop or web, hover over the GIF in the picker to reveal the gold star. On mobile,
            look in the GIF tab. If the GIF is your own upload, post it in chat first, then star it.
          </P>
          <H2 id="add-it-once-use-it-again">Add it once, use it again</H2>
          <P>
            Star it for yourself, add it as an emoji for inline server reactions, or as a sticker for
            a large standalone one. If the file is too big for the emoji or sticker limit, run it
            through the <In to="/compress-gif-for-discord">ZIPGIF Discord compressor</In>, check the
            final size, and upload again.
          </P>
          <H2 id="sources-checked-december-14-2026">Sources checked December 14, 2026</H2>
          <ul className="mt-4 list-disc space-y-3 pl-6 leading-7 text-muted-foreground">
            <li>
              Discord Support,{" "}
              <Cite href="https://support.discord.com/hc/en-us/articles/360021235192-Sending-GIFs-on-Discord">
                Sending GIFs on Discord
              </Cite>{" "}
              — GIF picker and Favorites star.
            </li>
            <li>
              Discord Support,{" "}
              <Cite href="https://support.discord.com/hc/en-us/articles/360041139231-How-to-Add-Emojis-on-Discord">
                How to Add Emojis on Discord
              </Cite>{" "}
              — under 256 KB, up to 128×128, naming and permissions.
            </li>
            <li>
              Discord Support,{" "}
              <Cite href="https://support.discord.com/hc/en-us/articles/4403089981975-Custom-Stickers-FAQ">
                Custom Stickers FAQ
              </Cite>{" "}
              — 320×320, 512 KB, desktop/web management.
            </li>
            <li>
              Discord Developer Docs,{" "}
              <Cite href="https://docs.discord.com/developers/resources/sticker#sticker-object">
                Sticker Resource
              </Cite>{" "}
              — GIF listed, 512 KiB, animated within five seconds.
            </li>
          </ul>
          <RelatedArticles current="/blog/how-to-add-gifs-to-discord" />
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}

export default HowToAddGifsToDiscord;
