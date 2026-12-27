import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { SITE_CONFIG } from "@/lib/config";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
});

const OG_IMAGE_URL = `${SITE_CONFIG.url}/og-image.png`;
const OG_IMAGE_ALT = "Mende — Interactive Periodic Table of Elements";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: SITE_CONFIG.title,
  description: SITE_CONFIG.description,
  alternates: {
    canonical: SITE_CONFIG.url,
  },
  keywords: [
    "periodic table",
    "chemical elements",
    "interactive periodic table",
    "chemistry",
    "mende",
    "mendeleev",
    "elements",
    "atomic mass",
    "electron configuration",
  ],
  openGraph: {
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
    url: SITE_CONFIG.url,
    type: "website",
    siteName: SITE_CONFIG.name,
    images: [
      {
        url: OG_IMAGE_URL,
        width: 1200,
        height: 630,
        type: "image/png",
        alt: OG_IMAGE_ALT,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
    images: [
      {
        url: OG_IMAGE_URL,
        width: 1200,
        height: 630,
        alt: OG_IMAGE_ALT,
      },
    ],
  },
};

const INIT_SCHEME_SCRIPT = `
try {
  var saved = localStorage.getItem("color-scheme");
  if (saved === "light" || saved === "dark") {
    document.querySelector('meta[name="color-scheme"]').setAttribute("content", saved);
  }
} catch (e) {}
`.trim();

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={plusJakartaSans.variable}
      suppressHydrationWarning
    >
      <head>
        <meta name="color-scheme" content="light dark" />
        <script dangerouslySetInnerHTML={{ __html: INIT_SCHEME_SCRIPT }} />
      </head>
      <body className="flex min-h-dvh flex-col selection:bg-[var(--accent-subtle)] selection:text-[var(--accent)]">
        {children}
      </body>
    </html>
  );
}
