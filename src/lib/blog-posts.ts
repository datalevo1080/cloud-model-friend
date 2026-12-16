/** Single source of truth for blog posts: blog index cards, sitemaps and Article schema. */
export const SITE = "https://zipgif.com";
export const AUTHOR = { name: "Shafiullah Tareen", url: `${SITE}/about` };

export type BlogPost = {
  path: string;
  title: string;
  description: string;
  excerpt: string;
  published: string; // ISO date
  updated?: string; // ISO date, when the article was last revised
  date: string; // display date
  read: string;
  tag: string;
  image: string; // public path, 1200×630-ish cover
  alt: string;
};

export const BLOG_POSTS: BlogPost[] = [
  {
    path: "/blog/how-to-make-a-gif-a-live-photo",
    title: "How to Make a GIF a Live Photo on iPhone",
    description:
      "Turn a GIF into a Live Photo on iPhone with a free converter app such as GIPHY, then set it as an animated Lock Screen wallpaper. ZIPGIF has no Live Photo tool yet.",
    excerpt:
      "iOS cannot use a plain GIF as an animated wallpaper, but it can animate a Live Photo. Convert the GIF first, check for the LIVE badge, then set it in Wallpaper settings.",
    published: "2026-12-16",
    date: "December 16, 2026",
    read: "7 min read",
    tag: "iPhone GIF",
    image: "/og-how-to-make-a-gif-a-live-photo.jpg",
    alt: "How to make a GIF a Live Photo on iPhone: convert the GIF in an app, check the LIVE badge in Photos, then set it as Lock Screen wallpaper, explained by ZipGIF",
  },
  {
    path: "/blog/how-to-make-gifs-on-discord-mobile",
    title: "How to Make GIFs on Discord Mobile (iPhone & Android)",
    description:
      "Discord mobile has no built-in GIF maker: make the GIF in your phone browser or from a screen recording, keep it under 20 MB free, then upload it in the app.",
    excerpt:
      "The Discord app sends and uploads GIFs but does not create them. Make one from a clip in your mobile browser, sized for Discord, then attach it in two taps.",
    published: "2026-12-16",
    date: "December 16, 2026",
    read: "7 min read",
    tag: "Discord GIF",
    image: "/og-how-to-make-gifs-on-discord-mobile.jpg",
    alt: "How to make GIFs on Discord mobile: turn a phone clip into a GIF in the browser, keep it under 20 MB, then upload it in the Discord app, explained by ZipGIF",
  },
  {
    path: "/blog/how-to-send-gifs-on-discord-mobile",
    title: "How to Send GIFs on Discord Mobile: Picker & Uploads",
    description:
      "Send GIFs on Discord mobile three ways: tap the GIF button for the picker, upload your own file up to 20 MB free with the plus button, or paste a GIF link.",
    excerpt:
      "On the Discord app the picker sends in one tap, your own GIF uploads under the 20 MB free cap, and a pasted link embeds as a preview. Every mobile route, plus fixes.",
    published: "2026-12-16",
    date: "December 16, 2026",
    read: "7 min read",
    tag: "Discord GIF",
    image: "/og-how-to-send-gifs-on-discord-mobile.jpg",
    alt: "How to send GIFs on Discord mobile: the GIF picker button, uploading your own file up to 20 MB free, and pasting a GIF link in the app, explained by ZipGIF",
  },
  {
    path: "/blog/how-to-make-a-gif-for-whatsapp",
    title: "How to Make a GIF for WhatsApp: The Under-6-Second Rule",
    description:
      "Make a GIF for WhatsApp inside the app from a video under six seconds or an iPhone Live Photo, or convert a longer clip first and send the GIF file.",
    excerpt:
      "WhatsApp turns videos under six seconds into looping GIFs in the chat itself. Longer clips and real GIF files need one conversion step first — here is both routes.",
    published: "2026-12-16",
    date: "December 16, 2026",
    read: "7 min read",
    tag: "WhatsApp GIF",
    image: "/og-how-to-make-a-gif-for-whatsapp.jpg",
    alt: "How to make a GIF for WhatsApp: trim a video to under six seconds in the chat, tap GIF, or convert a longer clip to a GIF file first, explained by ZipGIF",
  },
  {
    path: "/blog/how-to-post-a-gif-on-instagram",
    title: "How to Post a GIF on Instagram: Stories, Feed, DMs & Comments",
    description:
      "Post a GIF on Instagram the way each surface allows: GIF stickers in Stories, the GIF button in DMs and comments, and a short MP4 video for feed posts and Reels.",
    excerpt:
      "Instagram plays GIFs from its built-in library in Stories, DMs and comments, but your own GIF reaches the feed only as a video. Here is the working route for every surface.",
    published: "2026-12-15",
    date: "December 15, 2026",
    read: "8 min read",
    tag: "Instagram GIF",
    image: "/og-how-to-post-a-gif-on-instagram.jpg",
    alt: "How to post a GIF on Instagram: GIF stickers in Stories, the GIF button in DMs and comments, and an MP4 video for feed posts, explained by ZipGIF",
  },
  {
    path: "/blog/what-does-gif-stand-for",
    title: "What Does GIF Stand For? Meaning, History & Pronunciation",
    description:
      "GIF stands for Graphics Interchange Format, released by CompuServe on 15 June 1987. What the name means, who invented it, and how its creator pronounced it.",
    excerpt:
      "Graphics Interchange Format: a 1987 CompuServe image format whose 1989 revision added frame delays and transparency, which is why GIFs still loop in every chat app today.",
    published: "2026-12-15",
    date: "December 15, 2026",
    read: "7 min read",
    tag: "GIF basics",
    image: "/og-what-does-gif-stand-for.jpg",
    alt: "What does GIF stand for: Graphics Interchange Format, released by CompuServe in 1987, explained by ZipGIF",
  },
  {
    path: "/blog/how-to-send-gifs-on-discord",
    title: "How to Send GIFs on Discord: Picker, Upload & Favourites",
    description:
      "Send GIFs on Discord three ways: search the built-in GIF picker, upload your own file up to 20 MB free, or paste a GIF link — plus favourites for fast resending.",
    excerpt:
      "The picker sends a link with no file limit, an upload sends your own file under the 20 MB free cap, and a pasted link embeds as a preview. Pick the route that fits.",
    published: "2026-12-15",
    date: "December 15, 2026",
    read: "8 min read",
    tag: "Discord GIF",
    image: "/og-how-to-send-gifs-on-discord.jpg",
    alt: "How to send GIFs on Discord: the built-in GIF picker, uploading your own file up to 20 MB free, or pasting a GIF link, explained by ZipGIF",
  },
  {
    path: "/blog/how-long-can-a-gif-be-on-discord",
    title: "How Long Can a GIF Be on Discord? Chat, Emoji & Sticker",
    description:
      "Discord sets no GIF duration limit in chat or for emoji — file size is the limit. Only animated stickers are capped, at 5 seconds, 320×320 and 512 KB maximum.",
    excerpt:
      "In chat the limit is megabytes, not seconds: 20 MB free. Emoji are bound by 256 KB, and stickers alone have a clock, at 5 seconds. How much length each budget buys.",
    published: "2026-12-15",
    date: "December 15, 2026",
    read: "8 min read",
    tag: "Discord GIF",
    image: "/og-how-long-can-a-gif-be-on-discord.jpg",
    alt: "How long can a GIF be on Discord: no duration limit in chat under 20 MB, emoji under 256 KB, and stickers capped at 5 seconds, explained by ZipGIF",
  },
  {
    path: "/blog/how-to-download-a-gif-from-discord",
    title: "How to Download a GIF From Discord (Desktop & Mobile)",
    description:
      "Download a GIF from Discord by opening the original uploaded file and saving it. Picker GIFs are links, so they save differently — here is every route.",
    excerpt:
      "An uploaded GIF is a file you can save; a picker GIF is a link that lives inside Discord. How to tell them apart and save the animated original on desktop and mobile.",
    published: "2026-12-15",
    date: "December 15, 2026",
    read: "8 min read",
    tag: "Discord GIF",
    image: "/og-how-to-download-a-gif-from-discord.jpg",
    alt: "How to download a GIF from Discord: save the original uploaded file on desktop or mobile, while picker GIFs are links, explained by ZipGIF",
  },
  {
    path: "/blog/how-many-gifs-can-you-have-on-discord",
    title: "How Many GIFs Can You Have on Discord? Limits Explained",
    description:
      "Discord has no limit on GIFs you send, but favourite GIFs reportedly cap at 250 and servers get 50 emoji and 5 sticker slots before boosts. Every cap, checked.",
    excerpt:
      "Sending GIFs is unlimited apart from file size, favourite GIFs reportedly stop at 250, and a server starts with 50 emoji slots and 5 sticker slots. Here is every Discord GIF cap and what happens when you hit it.",
    published: "2026-12-14",
    date: "December 14, 2026",
    read: "8 min read",
    tag: "Discord GIF",
    image: "/og-how-many-gifs-can-you-have-on-discord.jpg",
    alt: "How many GIFs can you have on Discord: 250 reported favourite GIFs, unlimited sending up to 20 MB per file, and server emoji and sticker slots by boost level, explained by ZipGIF",
  },
  {
    path: "/blog/how-to-add-gifs-to-discord",
    title: "How to Add GIFs to Discord: Favourites, Emoji & Stickers",
    description:
      "Add a GIF to Discord three ways: star it into your Favorites, upload it as a server animated emoji under 256 KB, or add it as a 320×320 sticker under 512 KB.",
    excerpt:
      "Adding a GIF to Discord means making it permanently available: star it into Favorites for yourself, or upload it as a server emoji or sticker for everyone, each with its own limit.",
    published: "2026-12-14",
    date: "December 14, 2026",
    read: "8 min read",
    tag: "Discord GIF",
    image: "/og-how-to-add-gifs-to-discord.jpg",
    alt: "How to add GIFs to Discord: star a GIF into Favorites, add a 128 by 128 animated emoji under 256 KB, or a 320 by 320 sticker under 512 KB, explained by ZipGIF",
  },
  {
    path: "/blog/how-to-spoiler-gifs-on-discord",
    title: "How to Spoiler GIFs on Discord: Uploads, Links & Picker",
    description:
      "Spoiler a GIF on Discord by marking the attachment with the eye icon before sending, wrapping a GIF link in || bars, or uploading picker GIFs as attachments.",
    excerpt:
      "Uploaded GIFs need the Mark as Spoiler eye icon before you send, GIF links need || bars around the URL, and picker GIFs need a workaround because they post as links.",
    published: "2026-12-14",
    date: "December 14, 2026",
    read: "7 min read",
    tag: "Discord GIF",
    image: "/og-how-to-spoiler-gifs-on-discord.jpg",
    alt: "How to spoiler GIFs on Discord: mark an uploaded GIF attachment as spoiler, wrap a GIF link in spoiler bars, or re-upload a picker GIF, explained by ZipGIF",
  },
  {
    path: "/blog/gif-format-for-whatsapp",
    title: "GIF Format for WhatsApp: Sizes, Limits & What Works",
    description:
      "WhatsApp sends videos under six seconds as looping GIFs and accepts GIF files in chat, but publishes no maximum GIF size. The format, sizes and settings that work.",
    excerpt:
      "WhatsApp's one published GIF rule is length: videos under six seconds send as looping GIFs. It publishes no maximum GIF file size, so here are the practical sizes that stay sharp and small.",
    published: "2026-12-14",
    date: "December 14, 2026",
    read: "8 min read",
    tag: "WhatsApp GIF",
    image: "/og-gif-format-for-whatsapp.jpg",
    alt: "GIF format for WhatsApp: videos under six seconds sent as looping GIFs, the built-in GIF library, and recommended 480 pixel settings, explained by ZipGIF",
  },
  {
    path: "/blog/how-to-upload-gifs-to-discord",
    title: "How to Upload GIFs to Discord: Chat, Emoji & Stickers",
    description:
      "Upload GIFs to Discord chat (20 MB free), as a custom animated emoji (128×128, under 256 KB), or as a sticker (320×320, under 512 KB), with fixes for failed uploads.",
    excerpt:
      "Every Discord upload route has its own limit: 20 MB in chat on a free account, under 256 KB for an animated emoji, and exactly 320×320 at most 512 KB for a sticker.",
    published: "2026-12-14",
    date: "December 14, 2026",
    read: "9 min read",
    tag: "Discord GIF",
    image: "/og-how-to-upload-gifs-to-discord.jpg",
    alt: "How to upload GIFs to Discord: chat uploads up to 20 MB, animated emoji 128 by 128 under 256 KB, and stickers 320 by 320 under 512 KB, explained by ZipGIF",
  },
  {
    path: "/blog/how-to-make-a-gif-for-instagram",
    title: "How to Make a GIF for Instagram (Stories, Feed & DMs)",
    description:
      "Make a GIF for Instagram from a short video, then post it the right way: GIPHY stickers for Stories and DMs, or a looping MP4 for feed posts and Reels.",
    excerpt:
      "Instagram plays GIFs in Stories, DMs and comments, but feed posts and Reels need video. Here is how to make the GIF, pick settings that stay small, and choose the right posting route.",
    published: "2026-12-13",
    date: "December 13, 2026",
    read: "9 min read",
    tag: "Instagram GIF",
    image: "/og-how-to-make-a-gif-for-instagram.jpg",
    alt: "How to make a GIF for Instagram: a short phone video trimmed into a looping GIF for a Story, DM, feed post or Reel",
  },
  {
    path: "/blog/gif-format-for-instagram",
    title: "GIF Format for Instagram: What to Upload Instead (2026)",
    description:
      "There is no GIF format for Instagram feed posts. See what Instagram accepts in feed, Reels, Stories and DMs, plus the exact sizes to upload instead.",
    excerpt:
      "Instagram does not animate a .gif file in feed posts or Reels. Upload an MP4 video there, and use the built-in GIF library in Stories, DMs and comments.",
    published: "2026-12-13",
    date: "December 13, 2026",
    read: "10 min read",
    tag: "Instagram GIF",
    image: "/og-gif-format-for-instagram.jpg",
    alt: "Table showing which Instagram surfaces accept a GIF file and which need an MP4 video instead",
  },
  {
    path: "/blog/how-to-make-a-gif-on-discord",
    title: "How to Make a GIF on Discord: Chat, Emoji & Sticker (2026)",
    description:
      "Make a GIF for Discord chat, a custom animated emoji, or a sticker — with the current 20 MB, 256 KB and 512 KB limits and exact ZIPGIF settings.",
    excerpt:
      "Discord has no GIF maker, and chat, animated emoji and stickers each have different limits: 20 MB in chat, 128×128 under 256 KB for emoji, exactly 320×320 at most 512 KB for stickers.",
    published: "2026-12-13",
    date: "December 13, 2026",
    read: "10 min read",
    tag: "Discord GIF",
    image: "/og-how-to-make-a-gif-on-discord.jpg",
    alt: "How to make a GIF on Discord: chat GIF, 128 by 128 animated emoji under 256 KB, and 320 by 320 sticker under 512 KB, explained by ZipGIF",
  },
  {
    path: "/blog/how-to-send-gifs-on-iphone",
    title: "How to Send GIFs on iPhone: Messages, Photos & Fixes",
    description:
      "Send GIFs on iPhone with #images in Messages, attach your own GIF from Photos, save GIFs you receive, and fix GIFs that arrive as still photos.",
    excerpt:
      "The built-in GIF button is #images inside the + menu in Messages. Here is that method, how to send your own GIF file, and why a GIF sometimes arrives frozen.",
    published: "2026-12-13",
    date: "December 13, 2026",
    read: "9 min read",
    tag: "GIFs on iPhone",
    image: "/og-how-to-send-gifs-on-iphone.jpg",
    alt: "How to send GIFs on iPhone: the Messages plus menu opening #images GIF search, explained by ZipGIF",
  },
  {
    path: "/blog/how-to-change-discord-gif-to-tenor",
    title: "Change Discord GIF to Tenor? You Can't — Here's What Works",
    description:
      "You cannot change Discord's GIF picker back to Tenor — Google shut its API on June 30, 2026. Here's how to send Tenor GIFs, keep favourites, and upload your own.",
    excerpt:
      "Google shut down the Tenor API on June 30, 2026 and Discord's picker now uses Klipy, with no setting to switch back. Paste Tenor links, keep favourites, or upload your own GIF instead.",
    published: "2026-12-13",
    date: "December 13, 2026",
    read: "8 min read",
    tag: "Discord GIF",
    image: "/og-how-to-change-discord-gif-to-tenor.jpg",
    alt: "Change Discord GIF to Tenor: Discord's GIF picker now searches Klipy after the Tenor API shutdown, with link and upload workarounds explained by ZipGIF",
  },
  {
    path: "/blog/discord-emoji-size-limit",
    title: "Discord Emoji Size Limit 2026: 128×128 and Under 256 KB",
    description:
      "Discord custom emoji must be under 256 KB (256 KiB in the developer docs) and up to 128×128 pixels. The exact limits, formats, slots, and how to shrink an animated GIF emoji that is too big.",
    excerpt:
      "128×128 pixels, under 256 KB, shown at 32×32: Discord's custom emoji limits from its own support and developer docs, how they differ from sticker limits, and the fixes when an upload is rejected.",
    published: "2026-12-12",
    date: "December 12, 2026",
    read: "8 min read",
    tag: "Discord emoji",
    image: "/og-discord-emoji-size-limit.jpg",
    alt: "Discord emoji size limit 2026: a 128 by 128 custom emoji under 256 KB, shown at 32 by 32 in chat, explained by ZipGIF",
  },
  {
    path: "/blog/how-to-compress-a-gif-to-256kb",
    title: "How to Compress a GIF to 256KB (Without Wrecking It)",
    description:
      "Compress a GIF to under 256KB for a Discord emoji or any strict upload limit: resize first, then trim and drop frames, then reduce colours — and check the exact byte count before you upload.",
    excerpt:
      "256KB is Discord's emoji ceiling and a safe target for several other uploads. The order of operations that gets a GIF under it with the least visible damage, and where 256KB is not small enough.",
    published: "2026-12-12",
    date: "December 12, 2026",
    read: "8 min read",
    tag: "GIF size",
    image: "/og-how-to-compress-a-gif-to-256kb.jpg",
    alt: "How to compress a GIF to 256KB: a large animated GIF shrinking under a 256KB limit by resizing, dropping frames and reducing colours, explained by ZipGIF",
  },
  {
    path: "/blog/how-many-fps-are-gifs",
    title: "How Many FPS Are GIFs? Frame Delays Explained",
    description:
      "Learn how GIF frame delays relate to FPS, calculate approximate animation speed, and understand why playback can vary between viewers.",
    excerpt:
      "A GIF has no single frame rate: each frame carries its own delay. How to convert delays to nominal FPS, why variable timing breaks the average, and why viewers can disagree.",
    published: "2026-10-24",
    date: "October 24, 2026",
    read: "9 min read",
    tag: "GIF frame rate",
    image: "/og-how-many-fps-are-gifs.jpg",
    alt: "How many FPS are GIFs: GIF frame delays and nominal frame rate explained by ZipGIF",
  },
  {
    path: "/blog/how-to-resize-a-gif",
    title: "How to Resize a GIF",
    description:
      "Learn how to resize a GIF by exact pixels, percentage, or platform preset, keep the aspect ratio, and understand how dimensions relate to file size.",
    excerpt:
      "Halving both sides quarters the pixel area, the aspect lock is what keeps a GIF from stretching, and a pixel number means resize while a KB number means compress.",
    published: "2026-10-26",
    updated: "2026-10-26",
    date: "October 26, 2026",
    read: "9 min read",
    tag: "GIF size",
    image: "/og-how-to-resize-a-gif.jpg",
    alt: "How to resize a GIF without stretching it: an 800 by 600 GIF becoming 400 by 300, a quarter of the pixel area",
  },
  {
    path: "/blog/why-is-my-gif-so-big",
    title: "Why Is My GIF So Big? 7 Causes and How to Fix Each",
    description:
      "Find out why your GIF file is so big, from dimensions and frame count to noise and colours, and which fix shrinks it fastest without guesswork.",
    excerpt:
      "Dimensions, frame count, colours, noise and missing optimization: what actually makes a GIF heavy, and the fix that matches each cause.",
    published: "2026-10-07",
    date: "October 7, 2026",
    read: "8 min read",
    tag: "GIF size",
    image: "/og-why-is-my-gif-so-big.jpg",
    alt: "Why is my GIF so big: a large GIF file shrinking into a smaller optimized GIF with fewer colours and pixels",
  },
  {
    path: "/blog/how-to-crop-a-gif",
    title: "How to Crop a GIF",
    description:
      "Learn how to crop a GIF without losing the animation: crop vs resize vs trim, aspect ratios, what happens to frames and file size, and the mistakes to avoid.",
    excerpt:
      "Cropping cuts the same rectangle out of every frame, so the picture shrinks and the animation stays. Which job it is, which preset fits, and why bytes fall more slowly than pixels.",
    published: "2026-10-26",
    date: "October 26, 2026",
    read: "10 min read",
    tag: "GIF cropping",
    image: "/og-how-to-crop-a-gif.jpg",
    alt: "How to crop a GIF without losing the motion: crop vs resize vs trim, framing, and file size explained by ZipGIF",
  },
  {
    path: "/blog/how-to-make-a-gif-into-a-sticker",
    title: "How to Turn a GIF Into a Sticker: Static vs. Animated",
    description:
      "Learn how to turn GIF artwork into a sticker, understand static versus animated formats, and check your destination platform's requirements.",
    excerpt:
      "A GIF is not automatically a sticker: Telegram needs PNG, WebP, WebM or vector .TGS, while Discord accepts GIFs up to 512 KiB. Pick the platform, then the format.",
    published: "2026-10-24",
    updated: "2026-10-26",
    date: "October 24, 2026",
    read: "12 min read",
    tag: "Stickers",
    image: "/og-how-to-make-a-gif-into-a-sticker.jpg",
    alt: "How to turn a GIF into a sticker: static, animated, and video sticker paths explained by ZipGIF",
  },
  {
    path: "/blog/how-to-make-a-gif-from-video",
    title: "How to Make a GIF From a Video",
    description:
      "Learn how to make a GIF from a video with ZipGIF's in-browser MP4, MOV and WebM converter — trim, fps and width controls, never uploaded — or by extracting frames for frame-by-frame control.",
    excerpt:
      "ZipGIF now converts MP4, MOV and WebM video to GIF in your browser, with trim, fps and width controls and no upload. The frames route remains for frame-perfect control.",
    published: "2026-10-26",
    updated: "2026-12-13",
    date: "October 26, 2026",
    read: "11 min read",
    tag: "Video to GIF",
    image: "/og-how-to-make-a-gif-from-video.jpg",
    alt: "How to make a GIF from a video: a video clip becoming a looping GIF, explained by ZipGIF",
  },
  {
    path: "/blog/how-long-can-a-gif-be",
    title: "How Long Can a GIF Be? Duration, Loops and Upload Limits",
    description:
      "Learn how long a GIF can be, how frame delays and loops affect duration, and when trimming, compression or video is the better choice.",
    excerpt:
      "How frame delays add up, why a short GIF can loop forever, and what to do when a GIF is too long or too large to upload.",
    published: "2026-10-03",
    date: "October 3, 2026",
    read: "9 min read",
    tag: "GIF length",
    image: "/og-how-long-can-a-gif-be.jpg",
    alt: "How long can a GIF be: GIF duration, frame delay and loop count explained by ZipGIF",
  },
  {
    path: "/blog/best-free-gif-maker",
    title: "What Is the Best Free GIF Maker?",
    description:
      "Compare free GIF makers on price, watermarks, signups, privacy, video import and editing — and find which one fits what you actually want to make.",
    excerpt:
      "No single maker wins everything: ZipGIF converts video and edits GIFs privately in your browser, GIPHY handles social sharing, Canva and Imgflip handle text and design. Pick by your starting point.",
    published: "2026-10-26",
    updated: "2026-12-13",
    date: "October 26, 2026",
    read: "10 min read",
    tag: "GIF makers",
    image: "/og-best-free-gif-maker.jpg",
    alt: "What is the best free GIF maker: comparing GIPHY, EZGIF, Canva, Imgflip and ZipGIF by price, watermark, privacy and features",
  },
  {
    path: "/blog/how-to-slow-down-a-gif",
    title: "How to Slow Down a GIF Without Making It Choppy",
    description:
      "Learn how to slow down a GIF, adjust frame timing, avoid choppy playback, and choose the right method for your animation.",
    excerpt:
      "Scaling frame delays, duplicating frames, and deleting frames do very different things — and only the first two actually slow an animation down.",
    published: "2026-10-24",
    date: "October 24, 2026",
    read: "10 min read",
    tag: "GIF speed",
    image: "/og-how-to-slow-down-a-gif.jpg",
    alt: "How to slow down a GIF without making it choppy: frame timing, methods, and trade-offs explained by ZipGIF",
  },
  {
    path: "/blog/how-to-animate-a-png",
    title: "How to Animate a PNG Image: APNG, GIF, and Frame Sequences",
    description:
      "Learn how to animate a PNG image, understand APNG versus GIF, and choose the right workflow for creating an animated image.",
    excerpt:
      "A still PNG holds one image, so motion must be created or converted: build frames, order a sequence, or translate an APNG into GIF.",
    published: "2026-10-24",
    updated: "2026-10-26",
    date: "October 24, 2026",
    read: "13 min read",
    tag: "PNG animation",
    image: "/og-how-to-animate-a-png.jpg",
    alt: "How to animate a PNG image: one still PNG frame becoming a row of animation frames, explained by ZipGIF",
  },
  {
    path: "/blog/how-to-make-a-gif-size-smaller",
    title: "How to Make a GIF Smaller Without Ruining Quality",
    description:
      "Learn how to reduce GIF file size by adjusting dimensions, frames, duration, and image detail while choosing the best quality trade-offs.",
    excerpt:
      "Five ways to shrink a GIF — trimming, resizing, fewer frames, palette and compression — how to pick the right one for your file, and what a controlled same-file test actually showed.",
    published: "2026-10-24",
    updated: "2026-10-26",
    date: "October 24, 2026",
    read: "10 min read",
    tag: "GIF size",
    image: "/og-how-to-make-a-gif-size-smaller.jpg",
    alt: "How to make a GIF smaller without ruining quality: a large GIF file shrinking into a smaller one by trimming, resizing, dropping frames and compressing",
  },
  {
    path: "/blog/how-to-make-a-gif-from-images",
    title: "How to Make a GIF From Images",
    description:
      "Learn how to make a GIF from images: pick and order PNG, JPG, or WebP frames, set the delay, choose looping, and export — all in your browser.",
    excerpt:
      "A GIF from images is a stack of stills played in order: pick the frames, drag them into order, set one delay for all of them, and export.",
    published: "2026-10-26",
    updated: "2026-10-26",
    date: "October 26, 2026",
    read: "10 min read",
    tag: "GIF from images",
    image: "/og-how-to-make-a-gif-from-images.jpg",
    alt: "How to make a GIF from images: three still images becoming one animated GIF, explained by ZipGIF",
  },
];

export function getPost(path: string): BlogPost {
  const p = BLOG_POSTS.find((x) => x.path === path);
  if (!p) throw new Error(`Unknown blog post ${path}`);
  return p;
}

/** Head config for a blog post: meta, canonical, Article + BreadcrumbList JSON-LD. */
export function blogPostHead(post: BlogPost, extraImages: string[] = []) {
  const url = `${SITE}${post.path}`;
  const image = `${SITE}${post.image}`;
  return {
    meta: [
      { title: post.title },
      { name: "description", content: post.description },
      { name: "author", content: AUTHOR.name },
      { property: "og:title", content: post.title },
      { property: "og:description", content: post.description },
      { property: "og:type", content: "article" },
      { property: "og:url", content: url },
      { property: "og:site_name", content: "ZipGIF" },
      { property: "og:image", content: image },
      { property: "og:image:alt", content: post.alt },
      { property: "article:published_time", content: post.published },
      { property: "article:author", content: AUTHOR.url },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: post.title },
      { name: "twitter:description", content: post.description },
      { name: "twitter:image", content: image },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Article",
          headline: post.title,
          description: post.description,
          datePublished: post.published,
          dateModified: post.updated ?? post.published,
          mainEntityOfPage: { "@type": "WebPage", "@id": url },
          image: [image, ...extraImages.map((i) => `${SITE}${i}`)],
          author: { "@type": "Person", name: AUTHOR.name, url: AUTHOR.url },
          publisher: {
            "@type": "Organization",
            name: "ZipGIF",
            url: SITE,
            logo: { "@type": "ImageObject", url: `${SITE}/icon-512.png` },
          },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
            { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE}/blog` },
            { "@type": "ListItem", position: 3, name: post.title, item: url },
          ],
        }),
      },
    ],
  };
}
