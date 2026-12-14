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
  ["which-spoiler-method-should-you-use", "Which spoiler method should you use?"],
  [
    "how-do-you-spoiler-an-uploaded-gif-on-desktop",
    "How do you spoiler an uploaded GIF on desktop?",
  ],
  ["how-do-you-spoiler-a-gif-on-mobile", "How do you spoiler a GIF on mobile?"],
  [
    "how-do-you-spoiler-a-gif-from-the-picker-or-a-link",
    "How do you spoiler a GIF from the picker or a link?",
  ],
  ["can-you-spoiler-a-gif-after-sending-it", "Can you spoiler a GIF after sending it?"],
  ["why-is-my-spoiler-not-hiding-the-gif", "Why is my spoiler not hiding the GIF?"],
  ["frequently-asked-questions", "Frequently asked questions"],
  ["hide-the-gif-keep-the-surprise", "Hide the GIF, keep the surprise"],
  ["sources-checked-december-14-2026", "Sources checked December 14, 2026"],
] as const;

function HowToSpoilerGifsOnDiscord() {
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
                How to spoiler GIFs on Discord
              </li>
            </ol>
          </nav>
          <h1 className="mt-6 text-4xl font-bold tracking-tight text-balance sm:text-5xl">
            How to Spoiler GIFs on Discord: Uploads, Links &amp; Picker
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
              src="/og-how-to-spoiler-gifs-on-discord.jpg"
              alt="How to spoiler GIFs on Discord: a blurred GIF attachment with the Mark as Spoiler eye icon, a GIF link wrapped in double vertical bars, and the GIF picker workaround, explained by ZipGIF"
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
            To spoiler a GIF on Discord, mark it before you send it. Uploaded GIF: attach the file,
            click the Mark as Spoiler eye icon on the preview, then send. GIF link: wrap the URL in
            double vertical bars, ||like this||. The GIF picker has no spoiler button, so use one
            of those two workarounds instead.
          </P>
          <P>
            A spoiler blurs the GIF until clicked — ideal for a plot twist or punchline, but not
            privacy or age-gating: anyone who can see the message can reveal it. The method
            depends on whether the GIF is an upload or a link.
          </P>
          <H2 id="which-spoiler-method-should-you-use">Which spoiler method should you use?</H2>
          <P>
Eye icon for uploads, double vertical bars for links, workaround for the picker.
          </P>
          <div className="mt-6 overflow-x-auto rounded-xl border border-border">
            <table className="w-full min-w-[640px] text-sm">
              <thead>
                <tr>
                  <th scope="col" className={th}>
                    GIF type
                  </th>
                  <th scope="col" className={th}>
                    Method
                  </th>
                  <th scope="col" className={th}>
                    Works on
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={td}>Uploaded GIF (attachment)</td>
                  <td className={td}>
Attach, click the Mark as Spoiler “eye” icon, then send
                  </td>
                  <td className={td}>Desktop, browser and mobile attachment previews</td>
                </tr>
                <tr>
                  <td className={td}>GIF link pasted into a message</td>
                  <td className={td}>Wrap the whole URL in double vertical bars: ||URL||</td>
                  <td className={td}>Desktop, browser and mobile</td>
                </tr>
                <tr>
                  <td className={td}>GIF from Discord’s GIF picker</td>
                  <td className={td}>
No picker button: wrap its link in || ||, or upload it as a spoiler attachment
                  </td>
                  <td className={td}>Workaround on desktop, browser and mobile</td>
                </tr>
                <tr>
                  <td className={td}>Caption or text with the GIF</td>
                  <td className={td}>
Highlight + eye icon, ||text||, or start with /spoiler
                  </td>
                  <td className={td}>Desktop and browser; manual ||text|| also on mobile</td>
                </tr>
              </tbody>
            </table>
          </div>
          <P>
            <em>
              Checked against Discord’s official Spoiler Tags help article on December 14, 2026.
              Sources are at the end.
            </em>
          </P>
          <figure className="mt-8 overflow-hidden rounded-2xl border border-border bg-muted">
            <img
              src="/blog/how-to-spoiler-gifs-on-discord-methods.svg"
              alt="Diagram of three ways to spoiler a GIF on Discord: click the eye icon on an uploaded attachment, wrap a GIF link in double vertical bars, or use a workaround for picker GIFs because the picker has no spoiler button"
              width={960}
              height={560}
              loading="lazy"
              decoding="async"
              className="w-full"
            />
            <figcaption className="px-4 py-3 text-sm text-muted-foreground">
Eye icon, bars around a link, or the picker workaround.
            </figcaption>
          </figure>
          <H2 id="how-do-you-spoiler-an-uploaded-gif-on-desktop">
            How do you spoiler an uploaded GIF on desktop?
          </H2>
          <P>
            Attach the GIF first, click the eye icon on its preview, and only then press send.
          </P>
          <ol className="mt-4 list-decimal space-y-3 pl-6 leading-7 text-muted-foreground">
            <li>
              Click the <strong className="text-foreground">plus sign</strong>, choose{" "}
              <strong className="text-foreground">Upload a File</strong> (or drag the GIF in). Do
              not send yet. New to this? See{" "}
              <In to="/blog/how-to-upload-gifs-to-discord">how to upload GIFs to Discord</In>.
            </li>
            <li>
              Hover over the attachment preview and click the{" "}
              <strong className="text-foreground">Mark as Spoiler</strong> “eye” icon — Discord’s
              documented order is attach first, mark, then send.
            </li>
            <li>
              To hide a caption too, highlight it and click the eye icon, or wrap it in
              ||bars||.
            </li>
            <li>
              Press <strong className="text-foreground">Enter</strong>. The GIF shows blurred;
              clicking reveals it.
            </li>
          </ol>
          <figure className="mt-8 overflow-hidden rounded-2xl border border-border bg-muted">
            <img
              src="/blog/how-to-spoiler-gifs-on-discord-steps.svg"
              alt="Step diagram for spoilering an uploaded GIF on Discord desktop: attach the GIF, hover over the preview, click the Mark as Spoiler eye icon, send the message, then click the blurred GIF to reveal it"
              width={960}
              height={380}
              loading="lazy"
              decoding="async"
              className="w-full"
            />
            <figcaption className="px-4 py-3 text-sm text-muted-foreground">
Click the eye icon on the preview, before sending.
            </figcaption>
          </figure>
          <P>
            Too large to upload? Shrink it first with our{" "}
            <In to="/compress-gif-for-discord">Discord GIF compressor</In>, then attach and mark
            the smaller file as above.
          </P>
          <H2 id="how-do-you-spoiler-a-gif-on-mobile">How do you spoiler a GIF on mobile?</H2>
          <P>
            On mobile, attach the GIF and tap the eye icon on the preview before sending, or use
            the same ||bars|| markdown for links and text.
          </P>
          <P>
            The markdown matches desktop: ||your text|| or ||the GIF link||. On iOS, select text
            and choose <strong className="text-foreground">Mark as Spoiler</strong>. For a file,
            tap the eye option on the attachment preview before sending.
          </P>
          <P>
            Tap the blurred GIF to reveal it; leave and return to the channel to re-hide it.
            Display settings live under{" "}
            <strong className="text-foreground">User Settings → Text &amp; Images</strong>, which
            Discord says can only be changed on desktop or browser.
          </P>
          <H2 id="how-do-you-spoiler-a-gif-from-the-picker-or-a-link">
            How do you spoiler a GIF from the picker or a link?
          </H2>
          <P>
Wrap the link in double vertical bars — ||https://example.com/funny.gif|| — to hide the
            embed.
          </P>
          <P>
            This is Discord’s official link method, and the answer for picker GIFs too. In our
            checking, picker GIFs post as links with no spoiler button in the picker. Two
            workarounds:
          </P>
          <ol className="mt-4 list-decimal space-y-3 pl-6 leading-7 text-muted-foreground">
            <li>
              <strong className="text-foreground">Spoiler the link.</strong> Copy the GIF’s link,
              paste it wrapped in ||bars||, and send.
            </li>
            <li>
              <strong className="text-foreground">Upload it instead.</strong> Download the GIF,
              attach it, and click the eye icon before sending.
            </li>
          </ol>
          <P>
            Favourite reaction vanished from the picker? See{" "}
            <In to="/blog/how-to-change-discord-gif-to-tenor">
              changing Discord’s GIF source back towards Tenor-style results
            </In>
            . Making your own? Start with{" "}
            <In to="/blog/how-to-make-a-gif-on-discord">how to make a GIF on Discord</In>.
          </P>
          <H2 id="can-you-spoiler-a-gif-after-sending-it">Can you spoiler a GIF after sending it?</H2>
          <P>
            Not for an uploaded attachment: delete the message and resend the GIF with the eye icon
            clicked first. A text or link message is different — you can edit it to add the
            ||bars|| around the link or caption.
          </P>
          <P>
            Posted an unhidden file? Delete it quickly and re-upload correctly. Posted a bare
            link? Edit the message, add the bars, and save.
          </P>
          <H2 id="why-is-my-spoiler-not-hiding-the-gif">Why is my spoiler not hiding the GIF?</H2>
          <P>
Usually the bars are wrong, or it came from the picker. Common mistakes:
          </P>
          <ul className="mt-4 list-disc space-y-3 pl-6 leading-7 text-muted-foreground">
            <li>
              <strong className="text-foreground">Single bars or spaces.</strong> Use ||link||,
              not |link|.
            </li>
            <li>
              <strong className="text-foreground">Sent from the picker.</strong> Copy its link
              into bars, or upload the file with the eye icon.
            </li>
            <li>
              <strong className="text-foreground">Marked after sending.</strong> The eye icon is
              preview-only; delete and resend.
            </li>
            <li>
              <strong className="text-foreground">Server invite embeds.</strong> Discord says
              these cannot be hidden with spoiler tags.
            </li>
            <li>
              <strong className="text-foreground">Code blocks.</strong> Bars inside one show as
              literal text.
            </li>
            <li>
              <strong className="text-foreground">Your display setting.</strong> Check{" "}
              <strong className="text-foreground">User Settings → Text &amp; Images</strong> on
              desktop/browser; others may still see it hidden.
            </li>
          </ul>
          <P>
            A community-known fallback is renaming the file SPOILER_reaction.gif before uploading.
            It is unofficial — test in a private channel first; the eye icon is the documented
            method.
          </P>
          <H2 id="frequently-asked-questions">Frequently asked questions</H2>
          <H3>Is there a spoiler button in Discord’s GIF picker?</H3>
          <P>
            No — in our checking, it sends the GIF as a link. Copy the link into ||bars||, or
            upload the file with the eye icon.
          </P>
          <H3>How do I spoiler text as well as the GIF?</H3>
          <P>
            Highlight it and click the eye icon, type ||text||, or start with /spoiler (iOS:
            select text → Mark as Spoiler). The attachment still needs its own eye-icon click.
          </P>
          <H3>Can people still see a spoiler GIF without clicking?</H3>
          <P>
            They see a blurred preview, not the animation — but anyone who can view the channel
            can click and see the full GIF. A spoiler is not privacy or age-gating.
          </P>
          <H3>How do I re-hide a spoiler I clicked?</H3>
          <P>
            Leave the channel and return; Discord re-hides revealed spoilers.
          </P>
          <H3>Why can I not change my spoiler display setting on my phone?</H3>
          <P>
            It lives under User Settings → Text &amp; Images, which Discord says can only be
            changed on desktop or browser.
          </P>
          <H2 id="hide-the-gif-keep-the-surprise">Hide the GIF, keep the surprise</H2>
          <P>
            Eye icon for uploads, ||bars|| for links, workaround for the picker — always marked
            before sending.
          </P>
          <P>
            Too big to upload? Use the{" "}
            <In to="/compress-gif-for-discord">ZIPGIF Discord compressor</In> first. Upload steps:{" "}
            <In to="/blog/how-to-upload-gifs-to-discord">how to upload GIFs to Discord</In>.
          </P>
          <H2 id="sources-checked-december-14-2026">Sources checked December 14, 2026</H2>
          <ul className="mt-4 list-disc space-y-3 pl-6 leading-7 text-muted-foreground">
            <li>
              Discord Support,{" "}
              <Cite href="https://support.discord.com/hc/en-us/articles/360022320632-Spoiler-Tags">
                Spoiler Tags
              </Cite>{" "}
— eye icon, ||syntax||, attachments, links, mobile, settings.
            </li>
            <li>
              Discord Support,{" "}
              <Cite href="https://support.discord.com/hc/en-us/articles/360021235192-Sending-GIFs-on-Discord">
                Sending GIFs on Discord
              </Cite>{" "}
— picker GIFs.
            </li>
          </ul>
          <RelatedArticles current="/blog/how-to-spoiler-gifs-on-discord" />
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}

export default HowToSpoilerGifsOnDiscord;
