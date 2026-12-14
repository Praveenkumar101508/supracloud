import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import MascotVoiceHub from "./components/MascotVoiceHub";
import { Providers } from "./providers";
import { AIStateProvider } from "./context/AIState";
import { BootOverlay } from "./components/BootOverlay";
import ClientShell from "./components/ClientShell";
import { ScrollProgressBar } from "./components/ui/ScrollProgressBar";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://supracloud.co.uk";

const DESCRIPTION =
  "SupraCloud is a small UK team building AI products. Matchr, our AI career assistant, is live. We are building IRA, a private AI assistant, and IRA CARE, a companion watch for older people who live alone.";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default:  "SupraCloud | Matchr, IRA and IRA CARE",
    template: "%s | SupraCloud",
  },
  description: DESCRIPTION,
  keywords: ["SupraCloud", "Matchr", "AI career assistant", "IRA", "private AI assistant", "IRA CARE", "companion for older people"],
  authors:   [{ name: "SupraCloud", url: BASE_URL }],
  creator:   "SupraCloud",
  publisher: "SupraCloud",
  icons: {
    icon:    [{ url: "/favicon.ico", sizes: "any" }],
    shortcut: "/favicon.ico",
  },
  openGraph: {
    type:      "website",
    locale:    "en_GB",
    url:       BASE_URL,
    siteName:  "SupraCloud",
    title:     "SupraCloud | Matchr, IRA and IRA CARE",
    description: DESCRIPTION,
    images: [
      {
        url: `/api/og?title=${encodeURIComponent("AI that people can trust")}&subtitle=${encodeURIComponent("Matchr is live. IRA and IRA CARE are in development.")}`,
        width: 1200, height: 630,
        alt: "SupraCloud",
      },
    ],
  },
  twitter: {
    card:        "summary_large_image",
    title:       "SupraCloud | Matchr, IRA and IRA CARE",
    description: DESCRIPTION,
    images:      [`/api/og?title=${encodeURIComponent("AI that people can trust")}&subtitle=${encodeURIComponent("Matchr is live. IRA and IRA CARE are in development.")}`],
  },
  robots: {
    index: true, follow: true,
    googleBot: { index: true, follow: true, "max-video-preview": -1,
      "max-image-preview": "large", "max-snippet": -1 },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id":   `${BASE_URL}/#organization`,
      name:    "SupraCloud",
      legalName: "SupraCloud Limited",
      foundingDate: "2026-12-02",
      url:     BASE_URL,
      logo:    { "@type": "ImageObject", url: `${BASE_URL}/api/og?tag=Logo` },
      address: { "@type": "PostalAddress", addressCountry: "GB" },
      description: DESCRIPTION,
    },
    {
      "@type":    "WebSite",
      "@id":      `${BASE_URL}/#website`,
      url:        BASE_URL,
      name:       "SupraCloud",
      publisher:  { "@id": `${BASE_URL}/#organization` },
    },
    {
      "@type":   "SoftwareApplication",
      name:      "Matchr",
      url:       "https://www.matchr.info",
      applicationCategory: "BusinessApplication",
      description: "An AI career assistant: CV scoring against job descriptions, CV tailoring, cover letters and an application tracker.",
      creator:   { "@id": `${BASE_URL}/#organization` },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className="min-h-full flex flex-col"
        style={{ background: "#050505", color: "#E2E8F0" }}
      >
        <AIStateProvider>
          <BootOverlay />
          <ScrollProgressBar />
          <Providers>
            <ClientShell>{children}</ClientShell>
            <MascotVoiceHub />
          </Providers>
        </AIStateProvider>
      </body>
    </html>
  );
}
