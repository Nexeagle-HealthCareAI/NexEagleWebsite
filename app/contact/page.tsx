import type { Metadata } from "next";
import { shareMeta } from "@/lib/seo";
import ContactClient from "./contact-client";
import PageHero from "@/components/site/PageHero";
import AnalyticsTracker from "@/components/AnalyticsTracker";
import { pageMetadata } from "@/lib/cmsPageText";
import { digits, getSiteContent } from "@/lib/siteContent";

const baseMetadata: Metadata = {
  title: { absolute: "Book a Demo of NexEagle Hospital Software | NexEagle" },
  description: "Book a demo of 1HMS hospital software, 1Rad cloud PACS, 1Lab or 1Pharma. Call or WhatsApp +91 80749 06808, or email info@nexeagle.com.",
  alternates: { canonical: "/contact" },
  keywords: [
    "contact healthcare software company",
    "schedule demo",
    "product consultation",
    "NexEagle contact",
    "healthcare technology support"
  ],
  ...shareMeta("/contact", "Book a Demo of NexEagle Hospital Software | NexEagle", "Book a demo of 1HMS hospital software, 1Rad cloud PACS, 1Lab or 1Pharma. Call or WhatsApp +91 80749 06808, or email info@nexeagle.com."),
};

// The title and description applied for this address in the CMS (Manage Website → Page text) replace the ones above.
// The phone and email in the description follow the CMS (Manage Website → Site content → Contact details).
export async function generateMetadata(): Promise<Metadata> {
  const { contact } = await getSiteContent();
  const description = `Book a demo of 1HMS hospital software, 1Rad cloud PACS, 1Lab or 1Pharma. Call or WhatsApp ${contact.phone}, or email ${contact.email}.`;
  return pageMetadata("/contact", {
    ...baseMetadata, description,
    ...shareMeta("/contact", "Book a Demo of NexEagle Hospital Software | NexEagle", description),
  });
}

const structuredData = (phone: string, email: string) => ({
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "mainEntity": {
    "@type": "Organization",
    "name": "NexEagle",
    "url": "https://nexeagle.com",
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": `+${digits(phone)}`,
      "email": email,
      "contactType": "customer service",
      "availableLanguage": ["English", "Hindi"],
      "areaServed": "IN"
    }
  }
});

export default async function ContactPage() {
  const { contact } = await getSiteContent();
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData(contact.phone, contact.email)) }} />
      <AnalyticsTracker title="NexEagle Contact - Consult Our Team" />
      <PageHero
        crumb="Contact"
        eyebrow="Talk to us"
        title="See NexEagle running in a hospital like yours"
        intro="Tell us a little about your hospital or centre and we'll set up a demo around how you work today. Prefer to talk now? WhatsApp or call us."
        pose={{ src: "/assets/vita/vita-present.webp", w: 753, h: 760, alt: "Vita waving hello" }}
      />
      <ContactClient />
    </main>
  );
}
