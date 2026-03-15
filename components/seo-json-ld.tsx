/**
 * JSON-LD structured data for SEO (Organization + WebSite).
 * Rendered on the home page for rich results and knowledge panel eligibility.
 */
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://zoro-dev.com";

export function HomePageJsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        name: "Zoro Dev",
        url: siteUrl,
        logo: {
          "@type": "ImageObject",
          url: `${siteUrl}/icons/apple-touch-icon.png`,
        },
        description:
          "We build high-performance websites, apps, and WordPress solutions with modern stacks.",
        sameAs: [
          "https://twitter.com/zorodev",
          "https://github.com/zorodev",
          "https://www.linkedin.com/company/zorodev",
        ].filter(Boolean),
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: "Zoro Dev",
        description:
          "Web, Apps, WordPress & AI — high-performance development for speed, SEO, and scale.",
        publisher: { "@id": `${siteUrl}/#organization` },
        inLanguage: "en-IN",
      },
      {
        "@type": "WebPage",
        "@id": `${siteUrl}/#webpage`,
        url: siteUrl,
        name: "Zoro Dev — Web, Apps, WordPress, AI",
        description:
          "We build high-performance websites, apps, and WordPress solutions with modern stacks.",
        isPartOf: { "@id": `${siteUrl}/#website` },
        about: { "@id": `${siteUrl}/#organization` },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
