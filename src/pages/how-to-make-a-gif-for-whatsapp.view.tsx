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
  ["what-is-whatsapps-gif-rule", "What is WhatsApp's GIF rule?"],
  ["how-do-you-make-a-gif-inside-whatsapp", "How do you make a GIF inside WhatsApp?"],
  ["how-do-you-make-a-gif-from-a-longer-clip", "How do you make a GIF from a longer clip?"],
  ["why-wont-whatsapp-turn-my-video-into-a-gif", "Why won't WhatsApp turn my video into a GIF?"],
  ["frequently-asked-questions", "Frequently asked questions"],
  ["six-seconds-or-convert-it-first", "Six seconds, or convert it first"],
  ["sources-checked-december-16-2026", "Sources checked December 16, 2026"],
] as const;

function HowToMakeAGifForWhatsapp() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main className="flex-1 px-4 py-12 sm:px-6 md:py-16">
        <article className="mx-auto max-w-3xl">
          <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
            <ol className="flex flex-wrap gap-2">
              <li><L to="/" className="hover:text-foreground">Home</L> /</li>
              <li><L to="/blog" className="hover:text-foreground">Blog</L> /</li>
              <li aria-current="page" className="text-foreground">How to make a GIF for WhatsApp</li>
            </ol>
          </nav>
          <h1 className="mt-6 text-4xl font-bold tracking-tight text-balance sm:text-5xl">
            How to Make a GIF for WhatsApp: The Under-6-Second Rule
          </h1>
          <p className="mt-5 text-sm text-foreground">
            By{" "}
            <L to="/about" className="font-medium text-primary underline underline-offset-2">Shafiullah Tareen</L>
            , creator of ZipGIF · Published <time dateTime="2026-12-16">December 16, 2026</time>
          </p>
          <figure className="mt-8 overflow-hidden rounded-2xl border border-border bg-muted">
            <img src="/og-how-to-make-a-gif-for-whatsapp.jpg" alt="How to make a GIF for WhatsApp: trim a video to under six seconds in the chat, tap GIF, or convert a longer clip to a GIF file first, explained by ZipGIF" width={1200} height={630} loading="eager" fetchPriority="high" decoding="async" className="aspect-[1200/630] w-full object-cover" />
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
          <P>WhatsApp makes GIFs for you: attach a video that is less than six seconds long, tap GIF in the editor, and it sends as a silent looping GIF. A longer video just needs trimming under six seconds with the slider first, and on iPhone a Live Photo can be sent as a GIF too. For a longer loop or a real GIF file, convert the clip before sending.</P>
          <P>This guide covers making the GIF; the format and size detail lives in <In to="/blog/gif-format-for-whatsapp">GIF format for WhatsApp</In>.</P>
          <figure className="mt-8 overflow-hidden rounded-2xl border border-border bg-muted">
            <img src="/blog/how-to-make-a-gif-for-whatsapp-routes.svg" alt="Diagram of the three ways to make a GIF for WhatsApp: a video under six seconds inside the app, an iPhone Live Photo sent as a GIF, or converting a longer clip to a GIF file first" width={960} height={540} loading="lazy" decoding="async" className="w-full" />
            <figcaption className="px-4 py-3 text-sm text-muted-foreground">Under six seconds, WhatsApp does it for you.</figcaption>
          </figure>
          <H2 id="what-is-whatsapps-gif-rule">What is WhatsApp's GIF rule?</H2>
          <P>WhatsApp's help centre states the rule plainly: videos less than six seconds long can be sent as looping GIFs. Six seconds is a hard edge — a clip at exactly 6.0 seconds may not offer the GIF option, so trim to about five and a half seconds to be safe.</P>
          <div className="mt-6 overflow-x-auto rounded-xl border border-border"><table className="w-full min-w-[640px] text-sm"><thead><tr>
            <th scope="col" className={th}>Route</th>
            <th scope="col" className={th}>Length rule</th>
            <th scope="col" className={th}>Sound</th>
            <th scope="col" className={th}>Result</th>
          </tr></thead><tbody>
            <tr><td className={td}>Video in WhatsApp editor</td><td className={td}>Less than 6 seconds</td><td className={td}>Silent loop</td><td className={td}>Looping GIF in the chat</td></tr>
            <tr><td className={td}>iPhone Live Photo</td><td className={td}>Live Photo length</td><td className={td}>Silent loop</td><td className={td}>Looping GIF in the chat</td></tr>
            <tr><td className={td}>GIF from WhatsApp library</td><td className={td}>Library GIF</td><td className={td}>Silent</td><td className={td}>Ready-made reaction GIF</td></tr>
            <tr><td className={td}>Your own GIF file</td><td className={td}>No published WhatsApp cap</td><td className={td}>Silent</td><td className={td}>GIF file you attach and send</td></tr>
          </tbody></table></div>
          <P>WhatsApp publishes no maximum width or file size for GIFs in its help pages, checked December 16, 2026. Practically, a GIF around 480 pixels wide and a megabyte or two sends fast and looks clean on phones.</P>
          <H2 id="how-do-you-make-a-gif-inside-whatsapp">How do you make a GIF inside WhatsApp?</H2>
          <ol className="mt-4 list-decimal space-y-2 pl-6 leading-7 text-muted-foreground">
            <li>Open the chat and tap the attach button, then Gallery on Android or Photos on iPhone.</li>
            <li>Pick a video. If it is longer than six seconds, drag the slider to trim it under six seconds — the GIF option appears once it fits.</li>
            <li>Tap GIF in the top corner of the editor. The preview should start looping.</li>
            <li>Add a caption if you like, then tap send.</li>
          </ol>
          <P>On iPhone there is a shortcut for Live Photos: in the picker, press and hold a Live Photo and choose “Select as GIF”. The reverse journey — turning a GIF into a Live Photo — is covered in <In to="/blog/how-to-make-a-gif-a-live-photo">how to make a GIF a Live Photo</In>.</P>
          <figure className="mt-8 overflow-hidden rounded-2xl border border-border bg-muted">
            <img src="/blog/how-to-make-a-gif-for-whatsapp-steps.svg" alt="Diagram of making a GIF inside WhatsApp in three steps: attach a video from the gallery, trim it to under six seconds with the slider, then tap GIF and send" width={960} height={540} loading="lazy" decoding="async" className="w-full" />
            <figcaption className="px-4 py-3 text-sm text-muted-foreground">Attach, trim under six seconds, tap GIF.</figcaption>
          </figure>
          <H2 id="how-do-you-make-a-gif-from-a-longer-clip">How do you make a GIF from a longer clip?</H2>
          <P>If the moment needs more than six seconds, or you want an actual GIF file you can reuse elsewhere, convert outside WhatsApp. Open the <In to="/video-to-gif">ZIPGIF video to GIF tool</In> in your phone browser, trim the clip, set a width around 480 pixels and 12–15 fps, and download the GIF — it converts in the browser with no upload. Then attach the GIF file in WhatsApp like any other media.</P>
          <P>Keep the file modest: if it is several megabytes, the <In to="/gif-compressor">GIF compressor</In> shrinks it before sending, which matters on slow connections. A shorter loop usually helps more than heavier compression.</P>
          <H2 id="why-wont-whatsapp-turn-my-video-into-a-gif">Why won't WhatsApp turn my video into a GIF?</H2>
          <div className="mt-6 overflow-x-auto rounded-xl border border-border"><table className="w-full min-w-[640px] text-sm"><thead><tr>
            <th scope="col" className={th}>Symptom</th>
            <th scope="col" className={th}>Likely cause</th>
            <th scope="col" className={th}>Fix</th>
          </tr></thead><tbody>
            <tr><td className={td}>No GIF option in the editor</td><td className={td}>Clip is six seconds or longer</td><td className={td}>Trim to about 5.5 seconds with the slider</td></tr>
            <tr><td className={td}>Arrives as a normal video</td><td className={td}>GIF option not selected before sending</td><td className={td}>Re-attach and tap GIF so the preview loops</td></tr>
            <tr><td className={td}>GIF looks blurry</td><td className={td}>WhatsApp compressed a large video</td><td className={td}>Send a smaller, narrower GIF file instead</td></tr>
            <tr><td className={td}>Live Photo option missing</td><td className={td}>Not a Live Photo, or Android</td><td className={td}>Use a short video instead; Live Photos are iPhone-only</td></tr>
          </tbody></table></div>
          <H2 id="frequently-asked-questions">Frequently asked questions</H2>
          <H3>How long can a WhatsApp GIF be?</H3>
          <P>A video sent as a GIF inside WhatsApp must be less than six seconds long, per WhatsApp's help centre. A GIF file you convert yourself has no published WhatsApp length cap, but short loops send faster and read better.</P>
          <H3>Can I make a GIF from photos for WhatsApp?</H3>
          <P>Yes — combine stills into an animated GIF first with the <In to="/blog/how-to-make-a-gif-from-images">make a GIF from images guide</In>, then attach the GIF file in the chat.</P>
          <H3>Does a WhatsApp GIF have sound?</H3>
          <P>No. GIFs loop silently, including videos WhatsApp converts: the sound is dropped when you choose the GIF option.</P>
          <H3>What size GIF works best on WhatsApp?</H3>
          <P>Around 480 pixels wide, 12–15 fps and a megabyte or two is a reliable target. WhatsApp publishes no official GIF size cap; smaller simply sends faster and compresses less.</P>
          <H2 id="six-seconds-or-convert-it-first">Six seconds, or convert it first</H2>
          <P>Short clip: attach, trim under six seconds, tap GIF, send. Longer moment: convert it to a GIF file in your browser, shrink if needed, and attach that. Either way the chat gets a clean silent loop.</P>
          <H2 id="sources-checked-december-16-2026">Sources checked December 16, 2026</H2>
          <ul className="mt-4 list-disc space-y-3 pl-6 leading-7 text-muted-foreground">
            <li>WhatsApp Help Centre, <Cite href="https://faq.whatsapp.com/674208810641277/?cms_platform=web&cms=1">How to send GIFs</Cite> — library GIFs, under-six-second video GIFs and Live Photos.</li>
          </ul>
          <RelatedArticles current="/blog/how-to-make-a-gif-for-whatsapp" />
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}

export default HowToMakeAGifForWhatsapp;
