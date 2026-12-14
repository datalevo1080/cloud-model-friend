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
  ["does-whatsapp-support-gif-files", "Does WhatsApp support GIF files?"],
  ["what-size-gif-is-best-for-whatsapp", "What size GIF is best for WhatsApp?"],
  [
    "how-do-you-send-a-video-as-a-gif-on-whatsapp",
    "How do you send a video as a GIF on WhatsApp?",
  ],
  [
    "why-does-my-gif-look-blurry-or-arrive-as-a-photo-or-video",
    "Why does my GIF look blurry or arrive as a photo/video?",
  ],
  [
    "can-a-gif-be-a-whatsapp-sticker-or-status",
    "Can a GIF be a WhatsApp sticker or status?",
  ],
  ["frequently-asked-questions", "Frequently asked questions"],
  ["make-a-gif-that-sends-well-on-whatsapp", "Make a GIF that sends well on WhatsApp"],
  ["sources-checked-december-14-2026", "Sources checked December 14, 2026"],
] as const;

function GifFormatForWhatsapp() {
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
                GIF format for WhatsApp
              </li>
            </ol>
          </nav>
          <h1 className="mt-6 text-4xl font-bold tracking-tight text-balance sm:text-5xl">
            GIF Format for WhatsApp: Sizes, Limits & What Works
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
              src="/og-gif-format-for-whatsapp.jpg"
              alt="GIF format for WhatsApp explained by ZipGIF: the built-in GIF library, a video under six seconds sent as a looping GIF, and attaching your own .gif file, with recommended settings of 480 pixels wide and 12 to 15 frames per second"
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
            WhatsApp supports GIFs in chats through its built-in GIF library, videos trimmed to
            under six seconds sent as looping GIFs, and .gif files attached from your gallery.
            WhatsApp publishes no maximum GIF width, height or file size for chat, so a practical
            target is 480 pixels wide, 12–15 fps and under six seconds.
          </P>
          <P>
            Many guides quote an exact “WhatsApp GIF limit”, but we found none in WhatsApp's help
            centre on December 14, 2026 — so this guide separates what WhatsApp states from what
            we recommend. Heavy GIF? Start with our{" "}
            <In to="/gif-compressor">GIF compressor</In>.
          </P>
          <div className="mt-6 overflow-x-auto rounded-xl border border-border">
            <table className="w-full min-w-[640px] text-sm">
              <thead>
                <tr>
                  <th scope="col" className={th}>
                    Route
                  </th>
                  <th scope="col" className={th}>
                    What WhatsApp accepts
                  </th>
                  <th scope="col" className={th}>
                    Limit
                  </th>
                  <th scope="col" className={th}>
                    Notes
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={td}>Built-in GIF library</td>
                  <td className={td}>GIFs from the GIF tab in the emoji/sticker panel</td>
                  <td className={td}>Not published</td>
                  <td className={td}>Search, tap to send, star to favourite</td>
                </tr>
                <tr>
                  <td className={td}>Video sent as GIF</td>
                  <td className={td}>A video trimmed with the slider</td>
                  <td className={td}>Less than 6 seconds</td>
                  <td className={td}>Tap GIF in the top corner; it loops in chat</td>
                </tr>
                <tr>
                  <td className={td}>iPhone Live Photo</td>
                  <td className={td}>Live Photo sent as a GIF</td>
                  <td className={td}>Not published</td>
                  <td className={td}>Tap and hold the photo, then Select as GIF</td>
                </tr>
                <tr>
                  <td className={td}>Attach a .gif file</td>
                  <td className={td}>.gif file from your gallery</td>
                  <td className={td}>Max width, height and file size not published</td>
                  <td className={td}>
                    Generally sends as an animated GIF; keep the file small
                  </td>
                </tr>
                <tr>
                  <td className={td}>Send as Document</td>
                  <td className={td}>The original file, uncompressed</td>
                  <td className={td}>Not published for GIFs</td>
                  <td className={td}>Behaviour, not a guarantee: no inline autoplay</td>
                </tr>
                <tr>
                  <td className={td}>Status</td>
                  <td className={td}>Photo or video status media</td>
                  <td className={td}>Not published for GIFs</td>
                  <td className={td}>Quality may be lower than the original (official)</td>
                </tr>
                <tr>
                  <td className={td}>Animated sticker pack</td>
                  <td className={td}>A sticker pack, not a loose GIF file</td>
                  <td className={td}>Up to 30 stickers; total animation ≤10 seconds</td>
                  <td className={td}>A .gif file is not itself a sticker pack</td>
                </tr>
              </tbody>
            </table>
          </div>
          <P>
            <em>
              Checked against the WhatsApp Help Centre on December 14, 2026. “Not published” means
              WhatsApp's help centre does not state that limit; sources are at the end.
            </em>
          </P>
          <figure className="mt-8 overflow-hidden rounded-2xl border border-border bg-muted">
            <img
              src="/blog/gif-format-for-whatsapp-routes.svg"
              alt="Diagram of three ways to send a GIF on WhatsApp: the built-in GIF library in the emoji and sticker panel, a video trimmed to under six seconds and sent as a looping GIF, and attaching a .gif file from your gallery, noting that WhatsApp publishes no maximum GIF size for chat"
              width={960}
              height={560}
              loading="lazy"
              decoding="async"
              className="w-full"
            />
            <figcaption className="px-4 py-3 text-sm text-muted-foreground">
              The three chat routes. Only the video route has a firm published number: under six
              seconds.
            </figcaption>
          </figure>
          <H2 id="does-whatsapp-support-gif-files">Does WhatsApp support GIF files?</H2>
          <P>
            Yes — WhatsApp has a built-in GIF library, and a .gif file attached from your gallery
            generally sends as an animated GIF in the chat. For the library, open the
            emoji/sticker panel, go to the <strong className="text-foreground">GIF</strong> tab,
            search, and tap a GIF to send it. Star a GIF to save it as a favourite for quick reuse.
          </P>
          <P>
            Attaching the .gif as media makes it play inline. Sending it as a{" "}
            <strong className="text-foreground">Document</strong> keeps the original file
            uncompressed, but it will not autoplay inline — the other person gets a file to open.
            That is observed behaviour, not an official WhatsApp guarantee. Choose media for a
            reaction; Document only when the exact original matters more than playback.
          </P>
          <H2 id="what-size-gif-is-best-for-whatsapp">What size GIF is best for WhatsApp?</H2>
          <P>
            No official best size exists: WhatsApp publishes no maximum GIF width, height or file
            size for chat. Our recommendation — not a WhatsApp specification — is{" "}
            <strong className="text-foreground">
              480 pixels wide, 12–15 fps, under six seconds, and as small a file as you can manage
            </strong>{" "}
            for slow connections.
          </P>
          <figure className="mt-8 overflow-hidden rounded-2xl border border-border bg-muted">
            <img
              src="/blog/gif-format-for-whatsapp-settings.svg"
              alt="Diagram comparing recommended GIF settings for WhatsApp — 480 pixels wide, 12 to 15 frames per second, under six seconds, small file for slow connections — with what WhatsApp publishes: no maximum width, height or file size for chat GIFs, videos under six seconds can be sent as looping GIFs, and status quality may be lower than the original"
              width={960}
              height={560}
              loading="lazy"
              decoding="async"
              className="w-full"
            />
            <figcaption className="px-4 py-3 text-sm text-muted-foreground">
              Left: our practical recommendation. Right: only what WhatsApp itself states.
            </figcaption>
          </figure>
          <P>
            Why? Beyond roughly 480 pixels across, extra pixels mostly add weight, not visible
            detail at chat size. Frame count matters too — the arithmetic: a 480×480 GIF lasting
            five seconds at 15 fps has 75 frames; at 12 fps, 60 frames, 20% fewer to store and
            send. That is arithmetic, not a file-size promise; colours and movement also count.
          </P>
          <P>
            Resize first with our <In to="/gif-resizer">GIF resizer</In> if needed, then use the{" "}
            <In to="/gif-compressor">GIF compressor</In> and check the result. On a slow
            connection, a smaller file arrives instead of sitting pending — that, not an invented
            limit, is the real reason to keep WhatsApp GIFs light.
          </P>
          <H2 id="how-do-you-send-a-video-as-a-gif-on-whatsapp">
            How do you send a video as a GIF on WhatsApp?
          </H2>
          <P>
            Trim the video to less than six seconds and tap GIF before sending; it then loops as
            a GIF. This is the one route with a firm published number:
          </P>
          <ol className="mt-4 list-decimal space-y-3 pl-6 leading-7 text-muted-foreground">
            <li>
              Tap attach and choose <strong className="text-foreground">Gallery</strong> (or{" "}
              <strong className="text-foreground">Photos</strong>), then pick your video.
            </li>
            <li>
              Drag the slider to trim the clip to{" "}
              <strong className="text-foreground">under six seconds</strong>. The GIF option
              appears for short clips.
            </li>
            <li>
              Tap <strong className="text-foreground">GIF</strong> in the top corner of the
              preview.
            </li>
            <li>Send. The clip arrives as a looping GIF rather than a video with a play button.</li>
          </ol>
          <P>
            On iPhone, tap and hold a Live Photo and choose{" "}
            <strong className="text-foreground">Select as GIF</strong>. For a longer clip, or
            control over width and frame rate, convert it first with our{" "}
            <In to="/video-to-gif">video-to-GIF converter</In> and attach the .gif. See also our{" "}
            <In to="/blog/how-to-send-gifs-on-iphone">guide to sending GIFs on iPhone</In>.
          </P>
          <H2 id="why-does-my-gif-look-blurry-or-arrive-as-a-photo-or-video">
            Why does my GIF look blurry or arrive as a photo/video?
          </H2>
          <P>
            Usually the route you chose, not a broken GIF. Sent as a Document, it stays original
            but does not autoplay. Sent from a video not trimmed under six seconds — or without
            tapping GIF — it arrives as a video. A wide, heavy GIF also travels and renders
            slowly on the other person's connection.
          </P>
          <ul className="mt-4 list-disc space-y-3 pl-6 leading-7 text-muted-foreground">
            <li>
              <strong className="text-foreground">It arrived as a file:</strong> you probably sent
              it as a Document. Re-send it as gallery media if you want inline animation.
            </li>
            <li>
              <strong className="text-foreground">It arrived as a video:</strong> trim under six
              seconds and tap GIF in the top corner before sending.
            </li>
            <li>
              <strong className="text-foreground">It looks blurry:</strong> use the sharpest
              source, avoid upscaling, and keep text large.
            </li>
            <li>
              <strong className="text-foreground">It is slow to send:</strong> shorten, resize
              toward 480 pixels wide, then compress.
            </li>
          </ul>
          <P>
            For status, WhatsApp states quality may be lower than the original — if sharpness
            matters, send the GIF in chat instead.
          </P>
          <H2 id="can-a-gif-be-a-whatsapp-sticker-or-status">
            Can a GIF be a WhatsApp sticker or status?
          </H2>
          <P>
            Not directly — a .gif file is not a sticker pack, and status is built for photo and
            video. WhatsApp's sticker rules describe packs: up to 30 stickers, total animation no
            more than 10 seconds, made through their own creation route.
          </P>
          <P>
            Chat is where GIFs belong: library, video and attached .gif files all play there.
            Status may reduce quality; stickers need a proper pack. Preparing the same animation
            elsewhere? Compare our{" "}
            <In to="/blog/gif-format-for-instagram">GIF format for Instagram guide</In> — its rules
            are published and different, which is why copying specs between apps goes wrong.
          </P>
          <H2 id="frequently-asked-questions">Frequently asked questions</H2>
          <H3>What is the maximum GIF file size for WhatsApp?</H3>
          <P>
            WhatsApp publishes none for chat GIFs. Keep the file small for slow connections
            instead of aiming at an invented number.
          </P>
          <H3>How long can a WhatsApp GIF be?</H3>
          <P>
            A video sent as a GIF must be under six seconds. For attached .gif files no duration
            limit is stated, but under six seconds is our recommendation.
          </P>
          <H3>What dimensions should a WhatsApp GIF be?</H3>
          <P>
            No official dimensions are published. We recommend about 480 pixels wide at 12–15 fps:
            clear at chat size without carrying pixels nobody sees.
          </P>
          <H3>Why did my GIF send as a document instead of animating?</H3>
          <P>
            Sending as a Document keeps the original file uncompressed but does not autoplay
            inline. Attach the .gif from your gallery as media when you want it to play in the
            chat.
          </P>
          <H3>Can I turn a GIF into a WhatsApp sticker?</H3>
          <P>
            A loose .gif file is not a sticker pack. Animated sticker packs hold up to 30 stickers
            with total animation of 10 seconds or less, and are made through the sticker route,
            not by attaching a GIF.
          </P>
          <H2 id="make-a-gif-that-sends-well-on-whatsapp">
            Make a GIF that sends well on WhatsApp
          </H2>
          <P>
            Use the library, trim a video under six seconds and tap GIF, or attach a .gif at
            about 480 pixels wide and 12–15 fps. With no published size limit, optimise for the
            receiver: small enough to arrive quickly, clear enough at chat size.
          </P>
          <P>
            Start with the <In to="/gif-compressor">ZIPGIF GIF compressor</In>, the{" "}
            <In to="/gif-resizer">GIF resizer</In>, or <In to="/video-to-gif">video to GIF</In>.
            Then send it as media, and it will loop where it should.
          </P>
          <H2 id="sources-checked-december-14-2026">Sources checked December 14, 2026</H2>
          <ul className="mt-4 list-disc space-y-3 pl-6 leading-7 text-muted-foreground">
            <li>
              WhatsApp Help Centre,{" "}
              <Cite href="https://faq.whatsapp.com/674208810641277/?cms_platform=web&cms=1">
                How to send GIFs
              </Cite>{" "}
              — library, under-six-second video GIFs, Live Photos.
            </li>
            <li>
              WhatsApp Help Centre, How to create GIFs — named here without a link, as we only cite
              URLs we verified directly.
            </li>
            <li>
              WhatsApp Help Centre,{" "}
              <Cite href="https://faq.whatsapp.com/1056840314992666/?cms_platform=android">
                How to create custom stickers
              </Cite>{" "}
              — up to 30 stickers per pack, total animation no more than 10 seconds.
            </li>
            <li>
              WhatsApp Help Centre status guidance — quality may be lower than the original. No
              chat GIF size maximum was found on the checked date.
            </li>
          </ul>
          <RelatedArticles current="/blog/gif-format-for-whatsapp" />
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}

export default GifFormatForWhatsapp;
