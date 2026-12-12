import { lazyRouteComponent } from "@tanstack/react-router";
import { makeRouteOptions } from "@/i18n/route-options";

export const Page = lazyRouteComponent(() => import("./about.view"));

export const options = makeRouteOptions("/about", {
  head: () => ({
    meta: [
      { title: "About ZipGIF — Browser-Based GIF Tools, Zero Uploads" },
      {
        name: "description",
        content:
          "ZipGIF compresses, crops, resizes and converts GIFs entirely in your browser with WebAssembly. Meet the maker and learn how the no-upload architecture works.",
      },
      { property: "og:title", content: "About ZipGIF — Browser-Based GIF Tools" },
      {
        property: "og:description",
        content: "How ZipGIF processes GIFs locally with WebAssembly — no servers, no uploads.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://zipgif.com/og-image.jpg" },
      { property: "og:url", content: "https://zipgif.com/about" },
      { property: "og:image", content: "https://zipgif.com/og-image.jpg" },
      { property: "og:image:alt", content: "ZipGIF — free online GIF tools" },
    ],
    links: [{ rel: "canonical", href: "https://zipgif.com/about" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "AboutPage",
          name: "About ZipGIF",
          url: "https://zipgif.com/about",
          mainEntity: {
            "@type": "Organization",
            name: "ZipGIF",
            url: "https://zipgif.com/",
            logo: { "@type": "ImageObject", url: "https://zipgif.com/icon-512.png" },
            foundingDate: "2026",
            sameAs: ["https://github.com/datalevo1080/cloud-model-friend"],
            contactPoint: {
              "@type": "ContactPoint",
              contactType: "customer support",
              email: "contact@zipgif.com",
              url: "https://zipgif.com/contact",
            },
            founder: {
              "@type": "Person",
              name: "Shafiullah Tareen",
              url: "https://zipgif.com/about",
              image: "https://zipgif.com/author/shafiullah-tareen.jpg",
              jobTitle: "Creator & Maintainer",
              sameAs: [
                "https://www.linkedin.com/in/shafiullah-tareen-507857268",
                "https://www.facebook.com/shafi.sami.336",
              ],
            },
          },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Shafiullah Tareen",
          url: "https://zipgif.com/about",
          image: "https://zipgif.com/author/shafiullah-tareen.jpg",
          jobTitle: "Creator & Maintainer",
          worksFor: { "@type": "Organization", name: "ZipGIF", url: "https://zipgif.com/" },
          sameAs: [
            "https://www.linkedin.com/in/shafiullah-tareen-507857268",
            "https://www.facebook.com/shafi.sami.336",
          ],
        }),
      },
    ],
  }),
  component: Page,
});
