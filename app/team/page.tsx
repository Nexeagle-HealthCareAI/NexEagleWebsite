import type { Metadata } from "next";
import { shareMeta } from "@/lib/seo";
import TeamPage from "@/components/site/TeamPage";
import { TEAM } from "@/lib/team";
import { SITE_URL } from "@/lib/site";
import { pageMetadata } from "@/lib/cmsPageText";

const baseMetadata: Metadata = {
  title: { absolute: "NexEagle Team and Why Hospitals Choose Us | NexEagle" },
  description: "A urologist (MCh, SSKM) checking every clinical workflow, engineers from NIT Warangal and IIT Bombay, one patient record, Hindi support, on-site setup and data hosted in India.",
  alternates: { canonical: "/team" },
  ...shareMeta("/team", "NexEagle Team and Why Hospitals Choose Us | NexEagle", "A urologist (MCh, SSKM) checking every clinical workflow, engineers from NIT Warangal and IIT Bombay, one patient record, Hindi support, on-site setup and data hosted in India."),
};

// The title and description applied for this address in the CMS (Manage Website → Page text) replace the ones above.
export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/team", baseMetadata);
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  url: `${SITE_URL}/team`,
  mainEntity: {
    "@id": `${SITE_URL}/#organization`,
    "@type": "Organization",
    name: "NexEagle",
    member: TEAM.map((m) => ({ "@type": "Person", name: m.name, jobTitle: m.role, ...(m.linkedin ? { sameAs: [m.linkedin] } : {}) })),
  },
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <TeamPage />
    </>
  );
}
