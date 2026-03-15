import type { Metadata, Viewport } from "next";
import "./globals.css";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SiteHeader } from "@/components/site-header";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://zoro-dev.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Zoro Dev — Web, Apps, WordPress, AI",
    template: "%s | Zoro Dev",
  },
  description:
    "We build high-performance websites, apps, and WordPress solutions with modern stacks (Next.js, React, Node, MongoDB). Fast, SEO-first, and built to scale.",
  keywords: [
    "Next.js",
    "React",
    "WordPress",
    "Node.js",
    "MERN",
    "SEO",
    "Web Development",
    "App Development",
    "Zoro Dev",
  ],
  authors: [{ name: "Zoro Dev", url: siteUrl }],
  creator: "Zoro Dev",
  publisher: "Zoro Dev",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  icons: {
    icon: [
      { url: "/favicon.ico", type: "image/x-icon", sizes: "32x32" },
      { url: "/icons/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/icons/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "Zoro Dev",
    title: "Zoro Dev — Web, Apps, WordPress, AI",
    description:
      "High-performance websites, apps, and WordPress solutions built for speed, SEO, and scale.",
    images: [
      {
        url: `${siteUrl}/og/og-default.png`,
        width: 1200,
        height: 630,
        alt: "Zoro Dev",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@zorodev",
    creator: "@zorodev",
    title: "Zoro Dev — Web, Apps, WordPress, AI",
    description: "We build fast, SEO-first web & app experiences.",
    images: [`${siteUrl}/og/og-default.png`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: siteUrl,
    languages: { "en": siteUrl, "en-IN": siteUrl },
  },
  category: "technology",
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0b0c" },
  ],
  colorScheme: "light dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <TooltipProvider>
          <SiteHeader />
          <main id="main-content" className="pt-14 sm:pt-16">{children}</main>
        </TooltipProvider>
      </body>
    </html>
  );
}
