import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import PageHero from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Motion";
import { ClosingA as ClosingCTA } from "@/components/home-a/HomeA";
import AnalyticsTracker from "@/components/AnalyticsTracker";
import { GUIDES } from "@/lib/guides";
import { SITE_URL } from "@/lib/site";
import { pageMetadata } from "@/lib/cmsPageText";

const TITLE = "ABDM, NABH and DHIS Guides for Hospitals | NexEagle";
const DESCRIPTION =
  "Dated, plain-language guides for hospital owners in India: ABDM milestones M1 to M3, NABH Digital Health Standards and the DHIS incentive scheme.";

const baseMetadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/guides" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/guides", images: [{ url: "/og/home.png", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/og/home.png"] },
};

// The title and description applied for this address in the CMS (Manage Website → Page text) replace the ones above.
export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/guides", baseMetadata);
}

const fmt = (d: string) => new Date(d + "T00:00:00Z").toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export default function Page() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    url: `${SITE_URL}/guides`,
    name: "NexEagle guides",
    description: DESCRIPTION,
    hasPart: GUIDES.map((g) => ({ "@type": "Article", headline: g.title, url: `${SITE_URL}/guides/${g.slug}` })),
  };
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <AnalyticsTracker title="NexEagle Guides" />
      <PageHero
        crumb="Guides"
        eyebrow="Guides"
        title="The rules and schemes that shape hospital software, explained"
        intro="Short, dated guides for hospital and diagnostic centre owners. Each one links to its sources and ends with the questions to ask any software vendor, including us."
        pose={{ src: "/assets/vita/vita-think.webp", w: 466, h: 640, alt: "Vita thinking" }}
      />
      <section className="pb-24 pt-4" aria-label="Guides">
        <ul className="mx-auto grid max-w-[1280px] gap-5 px-5 sm:px-8 md:grid-cols-3 lg:px-10">
          {GUIDES.map((g, i) => (
            <Reveal as="li" key={g.slug} delay={i * 0.06}>
              <Link href={`/guides/${g.slug}`} data-spot className="group flex h-full flex-col rounded-lg border border-[#D9D4CA] p-7 transition-[border-color,box-shadow] hover:border-[#0E7A70]/60">
                <span className="text-sm font-medium text-[#0E7A70]">{g.short}</span>
                <span className="mt-3 font-display text-xl font-medium leading-snug text-[#12203A]">{g.title}</span>
                <span className="mt-3 line-clamp-4 text-[#3D4A5F]">{g.answer}</span>
                <span className="mt-auto flex items-center justify-between pt-6 text-sm">
                  <span className="text-[#5A6578]">Checked {fmt(g.checked)}</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-[#0E7A70]">Read<ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" /></span>
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </section>
      <ClosingCTA />
    </main>
  );
}
