import type { Metadata, Viewport } from "next";
import { Figtree } from "next/font/google";
import "./globals.css";
import { COMPANY, DESCRIPTION, TITLE } from "@/lib/site";
import { SiteHeader, SiteFooter } from "./site-chrome";

const figtree = Figtree({ variable: "--font-figtree", subsets: ["latin"], display: "swap" });

const BASE_URL = "https://supracloud.co.uk";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: { default: TITLE, template: "%s | SupraCloud" },
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: BASE_URL,
    siteName: "SupraCloud",
    title: TITLE,
    description: DESCRIPTION,
  },
  twitter: { card: "summary", title: TITLE, description: DESCRIPTION },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#084C4B" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${BASE_URL}/#organization`,
  name: COMPANY.name,
  legalName: COMPANY.legalName,
  url: BASE_URL,
  email: COMPANY.email,
  foundingDate: COMPANY.incorporated,
  identifier: { "@type": "PropertyValue", propertyID: "Companies House company number", value: COMPANY.number },
  address: {
    "@type": "PostalAddress",
    streetAddress: COMPANY.address.street,
    addressLocality: `${COMPANY.address.locality}, ${COMPANY.address.city}`,
    postalCode: COMPANY.address.postcode,
    addressCountry: COMPANY.address.country,
  },
  sameAs: [COMPANY.linkedin],
  description: DESCRIPTION,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB" className={figtree.variable}>
      <body className="min-h-screen flex flex-col font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a href="#main" className="skip-link">Skip to main content</a>
        <SiteHeader />
        <main id="main" className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
