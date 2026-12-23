import type { Metadata } from "next";
import Link from "next/link";
import { shareMeta } from "@/lib/seo";
import PageHero, { btnPrimary, btnSecondary, WHATSAPP } from "@/components/site/PageHero";
import HomeFAQ from "@/components/home-v2/HomeFAQ";
import { ClosingA as ClosingCTA, LiveSites, OneRecord } from "@/components/home-a/HomeA";
import AnalyticsTracker from "@/components/AnalyticsTracker";
import { SITE_URL } from "@/lib/site";
import { pageMetadata } from "@/lib/cmsPageText";
import { EXPORT_ANSWER, PRICES, PRICING_ANSWER } from "@/lib/pricing";

const TITLE = "Why NexEagle: One Patient Record for Small Hospitals | NexEagle";
const DESCRIPTION =
  "Why hospitals choose NexEagle: one patient record from Doctor Dekho booking to 1HMS and 1Rad reports, Vita AI drafting, on-site setup in Hindi, live in Bihar.";

const baseMetadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/why-nexeagle" },
  ...shareMeta("/why-nexeagle", TITLE, DESCRIPTION),
};

// The title and description applied for this address in the CMS (Manage Website → Page text) replace the ones above.
export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/why-nexeagle", baseMetadata);
}

// Five facts, each with the page that proves it. No comparisons with named companies and no "best" claims:
// every line here can be checked by the reader.
const FACTS = [
  {
    title: "The record is joined",
    body: "A patient who books on Doctor Dekho arrives at the 1HMS front desk already registered. Prescriptions reach 1Pharma, and a scan done in the hospital comes back as a 1Rad report on the same record. Nobody types a patient's details twice.",
    proof: { text: "See a patient's day in 1HMS", href: "/solutions/1hms#steps-title" },
  },
  {
    title: "Vita does the typing, the doctor signs",
    body: "Vita checks patients in and drafts notes, prescriptions and radiology reports. A doctor or radiologist reads, edits and signs every one before it reaches the patient.",
    proof: { text: "How Vita works", href: "/ai" },
  },
  {
    title: "Built for the small hospital",
    body: `1HMS is made for hospitals and nursing homes of up to 100 beds, at ${PRICES.hms.label} ${PRICES.hms.per} plus GST. Larger hospitals get an enterprise plan.`,
    proof: { text: "1HMS for hospitals", href: "/for/hospitals" },
  },
  {
    title: "Set up in person, in Hindi",
    body: "The team visits, maps every counter, brings your data in and trains each role on site in English or Hindi. After go-live you have a named contact.",
    proof: { text: "How going live works", href: "/how-it-works" },
  },
  {
    title: "Already running in Bihar",
    body: "NexEagle runs every day in hospitals in Kishanganj and Purnea and in a diagnostic centre, named below. Ask us to put you in touch with one of them.",
    proof: { text: "All customers", href: "/customers" },
  },
];

const FAQ = [
  { q: "What makes NexEagle different from other hospital software?", a: "NexEagle keeps one patient record from the patient's search and booking on Doctor Dekho, through OPD, wards, pharmacy and billing in 1HMS, to the radiology report in 1Rad. Vita AI agents draft the paperwork and clinicians sign it. It is built for hospitals of up to 100 beds and set up on site in English or Hindi." },
  { q: "How much does NexEagle cost?", a: PRICING_ANSWER },
  { q: "Can we take our data with us if we leave?", a: EXPORT_ANSWER },
  { q: "Does a doctor pay to appear on Doctor Dekho?", a: "No. No doctor or clinic pays to appear on Doctor Dekho, so a place in the list cannot be bought." },
];

export default function Page() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Why NexEagle", item: `${SITE_URL}/why-nexeagle` },
        ],
      },
      { "@type": "FAQPage", "@id": `${SITE_URL}/why-nexeagle#faq`, mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    ],
  };
  const mono = "font-mono text-[0.8rem] tracking-[0.02em]";
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <AnalyticsTracker title="Why NexEagle" />
      <PageHero
        crumb="Why NexEagle"
        eyebrow="Five facts you can check"
        title="One patient record, from the first search to the signed report"
        intro="Most hospital software stops at the hospital door. NexEagle starts where the patient starts, on Doctor Dekho, and keeps the same record through the front desk, the ward, the pharmacy, the bill and the radiology report."
        actions={<><Link href="/contact" className={btnPrimary}>Book a demo</Link><a href={WHATSAPP("Hi NexEagle, I'd like to know how NexEagle would work in my hospital.")} target="_blank" rel="noopener noreferrer" className={btnSecondary}>Ask on WhatsApp</a></>}
        pose={{ src: "/assets/vita/vita-present.webp", w: 753, h: 760, alt: "Vita presenting" }}
      />

      <section className="py-20 sm:py-24" aria-labelledby="facts-title">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <h2 id="facts-title" className="sr-only">Five facts</h2>
          <ol className="border-t border-[#12203A]">
            {FACTS.map((f, i) => (
              <li key={f.title} className="grid gap-3 border-b border-[#D9D4CA] py-8 lg:grid-cols-12 lg:gap-6">
                <p className={`${mono} text-[#0E7A70] lg:col-span-1`}>{String(i + 1).padStart(2, "0")}</p>
                <h3 className="font-display text-[1.7rem] font-medium leading-tight text-[#12203A] lg:col-span-4">{f.title}</h3>
                <div className="lg:col-span-6 lg:col-start-7">
                  <p className="leading-relaxed text-[#3D4A5F]">{f.body}</p>
                  <Link href={f.proof.href} className="mt-3 inline-flex font-medium text-[#12203A] hover:text-[#0E7A70]">{f.proof.text} →</Link>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <div className="border-t border-[#D9D4CA]"><OneRecord title="How the record moves through a patient's day" /></div>
      <div className="border-t border-[#D9D4CA]"><LiveSites n="Live sites" /></div>
      <HomeFAQ items={FAQ} title="Questions about NexEagle" intro="Short answers to what hospital owners ask first." />
      <ClosingCTA />
    </main>
  );
}
