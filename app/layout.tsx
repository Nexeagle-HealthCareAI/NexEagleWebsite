import type { Metadata, Viewport } from "next";
import { Providers } from "./providers";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import "@fontsource-variable/inter";
import "@fontsource-variable/instrument-sans";
import "@fontsource-variable/newsreader";
import "@fontsource/ibm-plex-sans/400.css";
import "@fontsource/ibm-plex-sans/500.css";
import "@fontsource/ibm-plex-sans/600.css";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "@fontsource/ibm-plex-sans-devanagari/400.css";
import "@fontsource/ibm-plex-sans-devanagari/500.css";
import LayoutWrapper from "./layout-wrapper";
import { SiteContentProvider } from "@/components/SiteContentProvider";
import { digits, getSiteContent, type SiteContact } from "@/lib/siteContent";
import { SITE_URL, DOCTORDEKHO_URL, IS_PRODUCTION_SITE } from "@/lib/site";
import { TEAM } from "@/lib/team";
import "./globals.css";


const DESCRIPTION =
  "Hospital software for India with Vita AI agents: 1HMS hospital management and EMR, 1Rad cloud PACS, 1Lab, 1Pharma and Doctor Dekho patient booking.";
const DEFAULT_TITLE = "NexEagle: AI Hospital Software for India";

export const metadata: Metadata = {
  title: {
    default: DEFAULT_TITLE,
    template: "%s | NexEagle"
  },
  description: DESCRIPTION,
  keywords: ["NexEagle", "1HMS", "1Rad", "1Lab", "1Pharma", "Doctor Dekho", "hospital management software", "EMR", "cloud PACS", "LIS"],
  metadataBase: new URL(SITE_URL),
  openGraph: {
    title: DEFAULT_TITLE,
    description: DESCRIPTION,
    url: SITE_URL,
    siteName: "NexEagle",
    images: [
      {
        url: "/og/home.png",
        width: 1200,
        height: 630,
        alt: "NexEagle - Healthcare AI Solutions",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: DESCRIPTION,
    images: ["/og/home.png"],
    creator: "@nexeagle",
  },
  icons: {
    icon: [
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  // Belt-and-braces with robots.ts: a non-production host must never be indexed.
  ...(IS_PRODUCTION_SITE ? {} : { robots: { index: false, follow: false } }),
  verification: {
    // Google Search Console site-ownership check.
    google: "24K8hQuZVcT5jq6MC0ga0cNvIlVRxN1psoti8ASiuNk",
    // Bing Webmaster Tools site-ownership check.
    other: {
      "msvalidate.01": "EC6A77DDD7DD7DA18EF0724DEAABA6F3",
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0E7A70",
};

// Sitewide entity schema (NEX-9) — every page shares one @id so Google/AI crawlers resolve
// "NexEagle" to a single, consistent, verifiable entity rather than re-deriving it per page.
// Doctor Dekho (the patient portal) is its own entity on its own origin and points back here as
// its parent; subOrganization is the reverse link.
// Contact details come from the CMS (Manage Website → Site content → Contact details).
const organizationSchema = (contact: SiteContact) => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: "NexEagle",
  url: SITE_URL,
  logo: `${SITE_URL}/assets/logo.webp`,
  description:
    "NexEagle is an Indian healthcare AI company. Its Vita AI agents power 1HMS hospital management software and EMR, 1Rad cloud PACS with AI radiology reporting, 1Lab LIS, 1Pharma and Doctor Dekho for patients.",
  slogan: "AI agents for every step of the patient journey",
  knowsAbout: [
    "Hospital management software",
    "Electronic medical records",
    "AI agents in healthcare",
    "AI radiology reporting",
    "Picture archiving and communication system (PACS)",
    "Teleradiology",
    "Laboratory information system",
    "Pharmacy management software",
  ],
  areaServed: { "@type": "Country", name: "India" },
  address: { "@type": "PostalAddress", addressLocality: contact.office.split(",")[0].trim(), ...(contact.office.split(",")[1] ? { addressRegion: contact.office.split(",")[1].trim() } : {}), addressCountry: "IN" },
  founder: TEAM.filter((m) => m.group === "Founding team").map((m) => ({ "@type": "Person", name: m.name, jobTitle: m.role, ...(m.linkedin ? { sameAs: [m.linkedin] } : {}) })),
  subOrganization: {
    "@type": "Organization",
    "@id": `${DOCTORDEKHO_URL}/#organization`,
    name: "Doctor Dekho",
    url: DOCTORDEKHO_URL,
  },
  sameAs: contact.linkedin ? [contact.linkedin] : [],
  contactPoint: {
    "@type": "ContactPoint",
    telephone: `+${digits(contact.phone)}`,
    email: contact.email,
    contactType: "customer service",
    areaServed: "IN",
  },
});

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const content = await getSiteContent();
  return (
    <html lang="en-IN">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema(content.contact)) }}
        />

      </head>
      <body className="min-h-screen bg-white">
        <Providers>
          <Toaster />
          <Sonner />
          <SiteContentProvider value={content}>
            <LayoutWrapper>{children}</LayoutWrapper>
          </SiteContentProvider>
        </Providers>
      </body>
    </html>
  );
}
