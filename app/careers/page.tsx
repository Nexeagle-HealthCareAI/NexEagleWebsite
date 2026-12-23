import type { Metadata } from "next";
import { shareMeta } from "@/lib/seo";
import CareersClient from "./careers-client";
import PageHero from "@/components/site/PageHero";
import AnalyticsTracker from "@/components/AnalyticsTracker";
import { pageMetadata } from "@/lib/cmsPageText";
import { getOpenJobs } from "@/lib/careers";
import { SITE_URL } from "@/lib/site";

const DESCRIPTION = "Jobs and internships at NexEagle, in Kolkata or remote. Build the software hospitals in Bihar use every day, and apply online with your résumé.";

const baseMetadata: Metadata = {
  title: { absolute: "Careers at NexEagle: Jobs and Internships | NexEagle" },
  description: DESCRIPTION,
  keywords: [
    "careers at nexeagle",
    "healthcare software jobs",
    "AI engineer openings",
    "digital marketing internship",
    "work at nexeagle",
    "medical software developer jobs"
  ],
  alternates: { canonical: "/careers" },
  ...shareMeta("/careers", "Careers at NexEagle: Jobs and Internships | NexEagle", DESCRIPTION),
};

// The title and description applied for this address in the CMS (Manage Website → Page text) replace the ones above.
export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/careers", baseMetadata);
}

// Roles come from the CMS (Manage Website → Careers); the page is rebuilt at most every two minutes.
export const revalidate = 120;

export default async function CareersPage() {
  const jobs = await getOpenJobs();
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      // JobPosting goes on each role's own page only, as Google asks; this page lists them.
      ...(jobs && jobs.length > 0 ? [{
        "@type": "ItemList",
        "@id": `${SITE_URL}/careers#roles`,
        itemListElement: jobs.map((j, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE_URL}/careers/${j.slug}`, name: j.title })),
      }] : []),
      {
        "@type": "CollectionPage",
        "@id": `${SITE_URL}/careers#webpage`,
        url: `${SITE_URL}/careers`,
        name: "Careers at NexEagle",
        description: DESCRIPTION,
        isPartOf: { "@id": `${SITE_URL}/#website` },
      },
    ],
  };
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <AnalyticsTracker title="NexEagle Careers - Join the Team" />
      <PageHero
        crumb="Careers"
        eyebrow="Careers"
        title="Build the software hospitals run on"
        intro="Small team, real hospitals, real impact. What you build is used every day by doctors, radiologists and reception staff in Bihar and beyond. Based in Kolkata, with remote roles."
        pose={{ src: "/assets/vita/vita-coffee.webp", w: 538, h: 640, alt: "Vita with a cup of coffee" }}
      />
      <CareersClient jobs={jobs} />
    </main>
  );
}
