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
  ["which-way-should-you-send-a-gif-on-iphone", "Which way should you send a GIF on iPhone?"],
  ["how-do-you-send-a-built-in-gif-in-messages", "How do you send a built-in GIF in Messages?"],
  [
    "how-do-you-send-your-own-gif-file-from-an-iphone",
    "How do you send your own GIF file from an iPhone?",
  ],
  ["how-do-you-save-a-gif-someone-sent-you", "How do you save a GIF someone sent you?"],
  ["why-is-images-missing-on-your-iphone", "Why is #images missing on your iPhone?"],
  ["why-did-your-gif-arrive-as-a-still-photo", "Why did your GIF arrive as a still photo?"],
  [
    "how-do-you-make-a-gif-smaller-before-sending-it",
    "How do you make a GIF smaller before sending it?",
  ],
  ["common-mistakes-when-sending-gifs-on-iphone", "Common mistakes when sending GIFs on iPhone"],
  ["frequently-asked-questions", "Frequently asked questions"],
  ["send-the-gif-keep-it-moving", "Send the GIF, keep it moving"],
  ["sources-checked-december-13-2026", "Sources checked December 13, 2026"],
] as const;

function HowToSendGifsOnIphone() {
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
                How to send GIFs on iPhone
              </li>
            </ol>
          </nav>
          <h1 className="mt-6 text-4xl font-bold tracking-tight text-balance sm:text-5xl">
            How to Send GIFs on iPhone: Messages, Photos & Fixes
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
              src="/og-how-to-send-gifs-on-iphone.jpg"
              alt="How to send GIFs on iPhone: the Messages plus menu opening #images GIF search, explained by ZipGIF"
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
            To send a GIF on iPhone, open a conversation in Messages, tap the{" "}
            <strong className="text-foreground">+</strong> button beside the text field, then tap{" "}
            <strong className="text-foreground">#images</strong>. Tap{" "}
            <strong className="text-foreground">Find images</strong>, search a word like "birthday,"
            tap the GIF you want, and tap <strong className="text-foreground">Send</strong>. For a
            GIF you already saved, attach it from Photos instead.
          </P>
          <P>
            No extra app is needed. Below: sending your own GIF file, saving one you receive, fixing
            a missing #images, why GIFs arrive frozen, and shrinking a heavy GIF first with the{" "}
            <In to="/gif-compressor">ZipGIF GIF compressor</In>.
          </P>
          <H2 id="which-way-should-you-send-a-gif-on-iphone">
            Which way should you send a GIF on iPhone?
          </H2>
          <P>
            Use #images for a quick reaction, Photos for a GIF that is already yours, and
            compression first when the file is large. The routes differ: #images searches Apple's
            library inside Messages; attaching from Photos sends your actual file.
          </P>
          <div className="mt-6 overflow-x-auto rounded-xl border border-border">
            <table className="w-full min-w-[520px] text-sm">
              <thead>
                <tr>
                  <th scope="col" className={th}>
                    Your situation
                  </th>
                  <th scope="col" className={th}>
                    Best route
                  </th>
                  <th scope="col" className={th}>
                    Watch out for
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={td}>You want a reaction GIF fast</td>
                  <td className={td}>
                    Messages → <strong className="text-foreground">+</strong> →{" "}
                    <strong className="text-foreground">#images</strong>
                  </td>
                  <td className={td}>Only available in 13 countries and regions (list below)</td>
                </tr>
                <tr>
                  <td className={td}>The GIF is already on your iPhone</td>
                  <td className={td}>
                    Messages → <strong className="text-foreground">+</strong> →{" "}
                    <strong className="text-foreground">Photos</strong>, or share from the Photos
                    app
                  </td>
                  <td className={td}>Check it actually animates before you send it</td>
                </tr>
                <tr>
                  <td className={td}>Someone sent you a GIF you want to reuse</td>
                  <td className={td}>
                    Touch and hold it → <strong className="text-foreground">Save</strong>, then send
                    it from Photos
                  </td>
                  <td className={td}>It saves to the Photos app, not to Messages</td>
                </tr>
                <tr>
                  <td className={td}>Your GIF file is several megabytes</td>
                  <td className={td}>
                    <In to="/gif-compressor">Compress the GIF</In> first, then attach it
                  </td>
                  <td className={td}>Carrier attachment limits can shrink or block large files</td>
                </tr>
                <tr>
                  <td className={td}>You only have a video or Live Photo</td>
                  <td className={td}>
                    Convert it first, e.g. with the <In to="/video-to-gif">video-to-GIF tool</In>
                  </td>
                  <td className={td}>A Live Photo is not a GIF and can arrive as a still</td>
                </tr>
              </tbody>
            </table>
          </div>
          <P>
            Steps were checked against Apple's support pages on December 13, 2026 (sources at the
            end). Standard iOS behaviour that Apple does not document word for word is labelled as
            such; labels can differ on older iOS versions.
          </P>
          <H2 id="how-do-you-send-a-built-in-gif-in-messages">
            How do you send a built-in GIF in Messages?
          </H2>
          <P>
            Apple's built-in GIF search is <strong className="text-foreground">#images</strong>,
            inside the <strong className="text-foreground">+</strong> menu in Messages — not on the
            emoji keyboard. Apple describes it as hundreds of trending GIFs without leaving the
            conversation.
          </P>
          <ol className="mt-4 list-decimal space-y-3 pl-6 leading-7 text-muted-foreground">
            <li>
              Open <strong className="text-foreground">Messages</strong> and tap an existing
              conversation, or tap the <strong className="text-foreground">Compose</strong> button
              and enter a contact.
            </li>
            <li>
              Tap the <strong className="text-foreground">+</strong> (add) button beside the text
              field.
            </li>
            <li>
              Tap <strong className="text-foreground">#images</strong>. If you do not see it, swipe
              up in the app list to see more apps. On some older iOS versions, Apple instead said to
              tap <strong className="text-foreground">More</strong> first.
            </li>
            <li>
              Browse the trending GIFs, or tap{" "}
              <strong className="text-foreground">Find images</strong>, enter a keyword like
              "birthday" or "thank you," then tap{" "}
              <strong className="text-foreground">Search</strong>.
            </li>
            <li>Tap a GIF to add it to your message. Add text if you want.</li>
            <li>
              Tap the <strong className="text-foreground">Send</strong> button (the up arrow).
            </li>
          </ol>
          <P>
            The GIF then plays in the conversation. One limit: Apple notes #images GIFs animate only
            in Messages on Apple devices, so for someone elsewhere, send a saved GIF file instead
            (next section).
          </P>
          <P>
            <strong className="text-foreground">Tip:</strong> move #images up the list for two-tap
            access. Apple documents this for iMessage apps: tap{" "}
            <strong className="text-foreground">+</strong>, touch and hold the icon until it shrinks
            a little, then drag it.
          </P>
          <H2 id="how-do-you-send-your-own-gif-file-from-an-iphone">
            How do you send your own GIF file from an iPhone?
          </H2>
          <P>
            Attach it like a photo, from inside Messages or via the Photos share sheet — Apple
            documents both paths for photos and videos, and a saved GIF follows the same route
            (standard iOS behaviour).
          </P>
          <P>
            <strong className="text-foreground">From inside Messages:</strong>
          </P>
          <ol className="mt-4 list-decimal space-y-3 pl-6 leading-7 text-muted-foreground">
            <li>
              Open the conversation in <strong className="text-foreground">Messages</strong>.
            </li>
            <li>
              Tap <strong className="text-foreground">+</strong>, then tap{" "}
              <strong className="text-foreground">Photos</strong> to browse recent photos and
              videos.
            </li>
            <li>Tap the GIF to add it to your message.</li>
            <li>
              Add a message if you want, then tap <strong className="text-foreground">Send</strong>.
            </li>
          </ol>
          <P>
            <strong className="text-foreground">From the Photos app:</strong>
          </P>
          <ol className="mt-4 list-decimal space-y-3 pl-6 leading-7 text-muted-foreground">
            <li>
              Open <strong className="text-foreground">Photos</strong> and open the GIF. Give it a
              second and confirm it actually animates — this catches still images saved by mistake.
            </li>
            <li>
              Tap the <strong className="text-foreground">Share</strong> button.
            </li>
            <li>
              Choose <strong className="text-foreground">Messages</strong> (or another installed
              app), pick the recipient, and send.
            </li>
          </ol>
          <P>
            <strong className="text-foreground">If the GIF is in Files</strong> (e.g. a fresh
            download): touch and hold it, tap <strong className="text-foreground">Share</strong>,
            choose <strong className="text-foreground">Messages</strong> — standard iOS share-sheet
            behaviour, and the reliable route for files outside your photo library.
          </P>
          <P>
            Making the GIF yourself? See{" "}
            <In to="/blog/how-to-make-a-gif-from-images">how to make a GIF from images</In> for
            frames, or start from a clip with the <In to="/video-to-gif">video-to-GIF converter</In>
            .
          </P>
          <H2 id="how-do-you-save-a-gif-someone-sent-you">
            How do you save a GIF someone sent you?
          </H2>
          <P>
            Touch and hold the GIF in the conversation, then tap{" "}
            <strong className="text-foreground">Save</strong>. Apple documents exactly this: the GIF
            is saved to the Photos app, where you can send it again later from the Photos picker or
            the share sheet.
          </P>
          <ol className="mt-4 list-decimal space-y-3 pl-6 leading-7 text-muted-foreground">
            <li>
              Open <strong className="text-foreground">Messages</strong> and open the conversation
              that includes the GIF.
            </li>
            <li>Touch and hold the GIF.</li>
            <li>
              Tap <strong className="text-foreground">Save</strong>.
            </li>
            <li>To reuse it, send it from Photos using the steps in the previous section.</li>
          </ol>
          <H2 id="why-is-images-missing-on-your-iphone">Why is #images missing on your iPhone?</H2>
          <P>
            Usually it is region, not a broken phone. Apple lists #images in 13 countries and
            regions: United States, United Kingdom, Canada, Australia, New Zealand, Ireland, France,
            Germany, Italy, India, Singapore, Philippines, and Japan. Elsewhere it may not appear.
            Check in order:
          </P>
          <ol className="mt-4 list-decimal space-y-3 pl-6 leading-7 text-muted-foreground">
            <li>
              <strong className="text-foreground">Look through the full list first.</strong> In a
              conversation, tap <strong className="text-foreground">+</strong> and swipe up —
              #images may be below the apps shown first.
            </li>
            <li>
              <strong className="text-foreground">Check language and region.</strong> Apple says to
              make sure your keyboard is set to a supported language and region: go to{" "}
              <strong className="text-foreground">Settings → General → Language & Region</strong>{" "}
              and review what is selected.
            </li>
            <li>
              <strong className="text-foreground">Check the app is turned on.</strong> Apple
              documents managing iMessage apps at{" "}
              <strong className="text-foreground">
                Settings → Apps → Messages → iMessage Apps
              </strong>
              , where you can tap an app to turn it on or off. Confirm #images is on if it appears
              there.
            </li>
            <li>
              <strong className="text-foreground">
                If your region is unsupported, use another route:
              </strong>{" "}
              a saved GIF from Photos, or a GIF app added via{" "}
              <strong className="text-foreground">+ → Store</strong> in a conversation (Apple
              documents adding iMessage apps this way).
            </li>
          </ol>
          <P>
            Do not switch your region just for this feature — it can affect other services. Step 2
            is a check, not an instruction.
          </P>
          <H2 id="why-did-your-gif-arrive-as-a-still-photo">
            Why did your GIF arrive as a still photo?
          </H2>
          <P>No single cause — check these in order:</P>
          <ul className="mt-4 list-disc space-y-3 pl-6 leading-7 text-muted-foreground">
            <li>
              <strong className="text-foreground">#images GIF, non-Apple destination.</strong> Apple
              states #images GIFs animate only in Messages on Apple devices. For Android or another
              app, send a saved GIF file.
            </li>
            <li>
              <strong className="text-foreground">Auto-play is off on the receiving iPhone.</strong>{" "}
              Apple documents <strong className="text-foreground">Auto-Play Animated Images</strong>{" "}
              at <strong className="text-foreground">Settings → Accessibility → Motion</strong>; off
              means GIFs in Messages and Safari look frozen. That is the receiver's setting.
            </li>
            <li>
              <strong className="text-foreground">You sent a Live Photo, not a GIF.</strong> Apple
              notes Live Photos shared to unsupported devices/services — and by Mail — arrive as
              stills. Fix: Apple documents{" "}
              <strong className="text-foreground">Save as Video</strong> on iPhone (open it, tap{" "}
              <strong className="text-foreground">•••</strong>), then convert with the{" "}
              <In to="/video-to-gif">video-to-GIF tool</In>. On Mac, a Bounce-effect Live Photo can
              export directly as a GIF.
            </li>
            <li>
              <strong className="text-foreground">The saved file was never animated.</strong> A
              screenshot or search thumbnail is a still. Watch it move in Photos before sending.
            </li>
            <li>
              <strong className="text-foreground">Too large for its route.</strong> Apple notes
              carriers may set attachment size limits and iPhone may compress attachments when
              necessary. Shrinking it yourself first (next section) beats leaving quality to the
              network.
            </li>
          </ul>
          <H2 id="how-do-you-make-a-gif-smaller-before-sending-it">
            How do you make a GIF smaller before sending it?
          </H2>
          <P>
            Compress before attaching, especially at several megabytes or outside iMessage: faster
            sending, less risk of a carrier limit, kinder to their data plan.
          </P>
          <ol className="mt-4 list-decimal space-y-3 pl-6 leading-7 text-muted-foreground">
            <li>
              Open the <In to="/gif-compressor">ZipGIF GIF compressor</In> in Safari on your iPhone.
            </li>
            <li>
              Add your GIF file and compress it, then download the smaller copy. It will typically
              land in Files or your downloads, depending on your Safari settings (standard iOS
              behaviour).
            </li>
            <li>Open the downloaded GIF and confirm it still animates and looks acceptable.</li>
            <li>
              Send it from Files via <strong className="text-foreground">Share → Messages</strong>,
              or save it to Photos and attach it with{" "}
              <strong className="text-foreground">+ → Photos</strong>.
            </li>
          </ol>
          <P>
            Still too heavy? Dimensions are probably the problem — a desktop-width GIF is wasted in
            a chat bubble. Resize with the <In to="/gif-resizer">GIF resizer</In>, then compress;
            together they shrink far more than either alone. Keep the original; send the copy.
          </P>
          <H2 id="common-mistakes-when-sending-gifs-on-iphone">
            Common mistakes when sending GIFs on iPhone
          </H2>
          <ul className="mt-4 list-disc space-y-3 pl-6 leading-7 text-muted-foreground">
            <li>
              <strong className="text-foreground">
                Looking for a GIF button on the emoji keyboard.
              </strong>{" "}
              Apple's GIF search is #images inside the{" "}
              <strong className="text-foreground">+</strong> menu in Messages.
            </li>
            <li>
              <strong className="text-foreground">
                Sending a #images GIF to someone outside Messages on Apple devices
              </strong>{" "}
              and expecting it to animate everywhere. Send a saved GIF file instead.
            </li>
            <li>
              <strong className="text-foreground">Forwarding a screenshot or thumbnail</strong> and
              wondering why it does not move. Check the file animates in Photos before sending.
            </li>
            <li>
              <strong className="text-foreground">Treating a Live Photo as a GIF.</strong> It can
              arrive as a still photo; convert it to a video first, then to a GIF.
            </li>
            <li>
              <strong className="text-foreground">
                Attaching a multi-megabyte GIF uncompressed
              </strong>
              , then blaming the phone when the carrier shrinks or rejects it.
            </li>
            <li>
              <strong className="text-foreground">Deleting the original after compressing.</strong>{" "}
              Keep the full-quality file; send the small copy.
            </li>
          </ul>
          <H2 id="frequently-asked-questions">Frequently asked questions</H2>
          <H3>Does iPhone have built-in GIFs?</H3>
          <P>
            Yes — #images in Messages, nothing to install, in 13 countries and regions including the
            US and UK. Elsewhere, send a saved GIF or use an App Store GIF app.
          </P>
          <H3>Where is the GIF button on iPhone?</H3>
          <P>
            There is no button labelled "GIF." In a Messages conversation, tap the{" "}
            <strong className="text-foreground">+</strong> button beside the text field, then tap{" "}
            <strong className="text-foreground">#images</strong> (swipe up if you do not see it).
            Tap <strong className="text-foreground">Find images</strong> to search by keyword.
          </P>
          <H3>Can I send a GIF to an Android phone from my iPhone?</H3>
          <P>
            Yes — send a saved GIF file, not a #images pick (those animate only in Messages on Apple
            devices), and keep it small for carrier attachment limits.
          </P>
          <H3>How do I save a GIF from Messages to my iPhone?</H3>
          <P>
            Touch and hold the GIF, tap <strong className="text-foreground">Save</strong>; Apple
            says it lands in Photos, ready to resend.
          </P>
          <H3>Why does a GIF look frozen on my iPhone?</H3>
          <P>
            Check{" "}
            <strong className="text-foreground">
              Settings → Accessibility → Motion → Auto-Play Animated Images
            </strong>{" "}
            is on. If it is, the file itself is probably a still image.
          </P>
          <H3>How do I turn my own video or Live Photo into a GIF to send?</H3>
          <P>
            Video: convert with the <In to="/video-to-gif">video-to-GIF converter</In> and attach
            the result. Live Photo: <strong className="text-foreground">Save as Video</strong> first
            (Apple's documented path), then convert.
          </P>
          <H2 id="send-the-gif-keep-it-moving">Send the GIF, keep it moving</H2>
          <P>
            Quick reaction: Messages → <strong className="text-foreground">+</strong> →{" "}
            <strong className="text-foreground">#images</strong>. Your own or a large GIF: attach
            the file from Photos or Files, via the <In to="/gif-compressor">GIF compressor</In>{" "}
            first if heavy. That prevents nearly every "it did not move" case.
          </P>
          <P>
            Related guides:{" "}
            <In to="/blog/how-to-make-a-gif-from-images">how to make a GIF from images</In> ·{" "}
            <In to="/video-to-gif">video to GIF</In> · <In to="/gif-resizer">resize a GIF</In>
          </P>
          <H2 id="sources-checked-december-13-2026">Sources checked December 13, 2026</H2>
          <ul className="mt-4 list-disc space-y-3 pl-6 leading-7 text-muted-foreground">
            <li>
              Apple Support, "Send and save GIFs on your iPhone or iPad" (#images steps, saving,
              13-region list): https://support.apple.com/118278
            </li>
            <li>
              Apple iPhone User Guide, "Format text and animate messages" (#images animates only in
              Messages on Apple devices):
              https://support.apple.com/en-au/guide/iphone/iphe5c5af4d4/ios
            </li>
            <li>
              Apple Support, "Use iMessage apps" (reordering, on/off in Settings):
              https://support.apple.com/en-us/104969
            </li>
            <li>
              Apple iPhone User Guide, "Share content in Messages" (+ → Photos):
              https://support.apple.com/guide/iphone/share-content-iphb66cfeaad/ios
            </li>
            <li>
              Apple iPhone User Guide, "Share photos and videos" (Live Photo as still):
              https://support.apple.com/en-ca/guide/iphone/iphf28f17237/ios
            </li>
            <li>
              Apple iPhone User Guide, "Customize onscreen motion" (Auto-Play Animated Images):
              https://support.apple.com/en-sg/guide/iphone/iph0b691d3ed/ios
            </li>
            <li>
              Apple iPhone User Guide, "Edit Live Photos" (Save as Video):
              https://support.apple.com/guide/iphone/edit-live-photos-iphd8dbb3291/18.0/ios/18.0
            </li>
            <li>
              Apple Photos User Guide, "Export a Live Photo as an animated GIF" (Mac):
              https://support.apple.com/en-ca/guide/photos/phtfd7a526c7/mac
            </li>
          </ul>
          <RelatedArticles current="/blog/how-to-send-gifs-on-iphone" />
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}

export default HowToSendGifsOnIphone;
