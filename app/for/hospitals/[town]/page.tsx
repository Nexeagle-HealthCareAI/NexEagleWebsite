import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { shareMeta } from "@/lib/seo";
import PageHero, { btnPrimary, btnSecondary, WHATSAPP } from "@/components/site/PageHero";
import HomeFAQ from "@/components/home-v2/HomeFAQ";
import { ClosingA as ClosingCTA } from "@/components/home-a/HomeA";
import AnalyticsTracker from "@/components/AnalyticsTracker";
import { DOCTORDEKHO_URL, SITE_URL } from "@/lib/site";
import { getSiteContent } from "@/lib/siteContent";
import { EXPORT_ANSWER, PRICE_INCLUDES, PRICES } from "@/lib/pricing";

// One page per town where NexEagle already runs, so "hospital software in Purnea" finds a page with real local facts.
// A town gets a page only when it has a live site: a page with just the town name swapped in would be thin.
// Katihar and others are added here once a hospital there goes live.
const TOWNS: Record<string, { name: string; district: string; nearby: string[] }> = {
  purnea: { name: "Purnea", district: "Purnia", nearby: ["Kishanganj", "Katihar", "Araria"] },
  kishanganj: { name: "Kishanganj", district: "Kishanganj", nearby: ["Purnea", "Araria", "Katihar"] },
};

export const dynamicParams = false;
export function generateStaticParams() {
  return Object.keys(TOWNS).map((town) => ({ town }));
}

export async function generateMetadata({ params }: { params: { town: string } }): Promise<Metadata> {
  const t = TOWNS[params.town];
  if (!t) return {};
  const title = `Hospital Management Software in ${t.name}, Bihar | 1HMS by NexEagle`;
  const description = `1HMS hospital software and EMR, live in ${t.name}: OPD, IPD, pharmacy and billing on one record, set up on site in Hindi, ${PRICES.hms.label} ${PRICES.hms.per} plus GST.`;
  return { title: { absolute: title }, description, alternates: { canonical: `/for/hospitals/${params.town}` }, ...shareMeta(`/for/hospitals/${params.town}`, title, description) };
}

export default async function Page({ params }: { params: { town: string } }) {
  const t = TOWNS[params.town];
  if (!t) notFound();
  const { customers } = await getSiteContent();
  const here = customers.filter((c) => (c.place ?? "").toLowerCase() === t.name.toLowerCase());
  const others = customers.filter((c) => c.place && c.place.toLowerCase() !== t.name.toLowerCase());
  const url = `${SITE_URL}/for/hospitals/${params.town}`;
  const WORDS = ["No", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"];
  const liveLine = here.length
    ? `${here.length === 1 ? "One site" : `${WORDS[here.length] ?? here.length} sites`} in ${t.name} already run on NexEagle: ${here.map((c) => c.name).join(", ")}.`
    : `NexEagle runs in nearby towns in Bihar.`;

  const faq = [
    { q: `Is NexEagle used in ${t.name}?`, a: liveLine },
    { q: `How much does hospital software cost in ${t.name}?`, a: `1HMS costs ${PRICES.hms.label} ${PRICES.hms.per}, plus GST, for hospitals and nursing homes of up to 100 beds, the same in ${t.name} as anywhere else. Setup, data move and training are included.` },
    { q: `Does the team come to ${t.name} to set it up?`, a: `Yes. The NexEagle team visits your hospital in ${t.name}, maps how your counters work, sets up doctors, services and rates, brings your data in and trains every role on site in English or Hindi.` },
    { q: "Can our staff use it in Hindi?", a: "Yes. Reception, nurses, pharmacy and billing staff can work in English or Hindi, and training is given in either language." },
    { q: "Can we take our data with us if we leave?", a: EXPORT_ANSWER },
  ];
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Hospitals", item: `${SITE_URL}/for/hospitals` },
          { "@type": "ListItem", position: 3, name: t.name, item: url },
        ],
      },
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: `1HMS hospital management software in ${t.name}`,
        serviceType: "Hospital management software and EMR",
        provider: { "@id": `${SITE_URL}/#organization` },
        areaServed: { "@type": "City", name: t.name, containedInPlace: { "@type": "State", name: "Bihar" } },
        offers: { "@type": "Offer", price: PRICES.hms.amount, priceCurrency: "INR", description: `${PRICES.hms.per}, plus GST` },
      },
      { "@type": "FAQPage", "@id": `${url}#faq`, mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    ],
  };
  const mono = "font-mono text-[0.8rem] tracking-[0.02em]";

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <AnalyticsTracker title={`Hospitals in ${t.name}`} />
      <PageHero
        crumb="Hospitals"
        eyebrow={`${t.name}, Bihar`}
        title={`Hospital management software in ${t.name}`}
        intro={`${liveLine} 1HMS runs OPD, wards, pharmacy and billing on one patient record, and the team sets it up in person.`}
        actions={<><Link href="/contact" className={btnPrimary}>Book a demo</Link><a href={WHATSAPP(`Hi NexEagle, I run a hospital in ${t.name} and would like to know about 1HMS.`)} target="_blank" rel="noopener noreferrer" className={btnSecondary}>Ask on WhatsApp</a></>}
      />

      {here.length > 0 && (
        <section className="py-20 sm:py-24" aria-labelledby="here-title">
          <div className="mx-auto grid max-w-[1280px] gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-6 lg:px-10">
            <div className="lg:col-span-4">
              <p className={`${mono} uppercase text-[#0E7A70]`}>01 · Live in {t.name}</p>
              <h2 id="here-title" className="mt-3 font-display text-[2.1rem] font-medium leading-[1.08] text-[#12203A] sm:text-[2.6rem]">Running every day in {t.name}</h2>
              <p className="mt-4 text-[1.05rem] leading-relaxed text-[#3D4A5F]">Ask us to put you in touch with a team that uses it, and judge it from them.</p>
            </div>
            <ul className="border-t border-[#12203A] lg:col-span-7 lg:col-start-6">
              {here.map((c) => (
                <li key={c.id} className="flex items-baseline justify-between gap-4 border-b border-[#D9D4CA] py-4">
                  <span className="font-display text-[1.35rem] text-[#12203A]">{c.url ? <a href={c.url} target="_blank" rel="noopener noreferrer" className="hover:text-[#0E7A70]">{c.name}</a> : c.name}</span>
                  <span className={`${mono} text-[#3D4A5F]`}>{c.type}</span>
                </li>
              ))}
              {others.length > 0 && (
                <li className="py-4 text-[#3D4A5F]">Also live nearby: {others.map((c) => `${c.name} (${c.place})`).join(", ")}.</li>
              )}
            </ul>
          </div>
        </section>
      )}

      <section className="border-y border-[#D9D4CA] bg-[#ECE8DF] py-20 sm:py-24" aria-labelledby="price-title">
        <div className="mx-auto grid max-w-[1280px] gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-6 lg:px-10">
          <div className="lg:col-span-4">
            <p className={`${mono} uppercase text-[#0E7A70]`}>02 · Price</p>
            <h2 id="price-title" className="mt-3 font-display text-[2.6rem] font-medium leading-none text-[#12203A]">{PRICES.hms.label} <span className="text-[1.3rem] text-[#3D4A5F]">{PRICES.hms.per}, plus GST</span></h2>
            <p className="mt-4 text-[#3D4A5F]">{PRICES.hms.note}</p>
          </div>
          <ul className="border-t border-[#12203A] lg:col-span-7 lg:col-start-6">
            {PRICE_INCLUDES.map((i) => <li key={i} className="border-b border-[#C9C2B4] py-3 text-[#12203A]">{i}</li>)}
          </ul>
        </div>
      </section>

      <section className="py-20 sm:py-24" aria-labelledby="patients-title">
        <div className="mx-auto grid max-w-[1280px] gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-6 lg:px-10">
          <div className="lg:col-span-5">
            <p className={`${mono} uppercase text-[#0E7A70]`}>03 · Patients in {t.name}</p>
            <h2 id="patients-title" className="mt-3 font-display text-[2.1rem] font-medium leading-[1.08] text-[#12203A] sm:text-[2.6rem]">Patients find your doctors on Doctor Dekho</h2>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="leading-relaxed text-[#3D4A5F]">
              Patients in {t.name} and nearby {t.nearby.join(", ")} describe how they feel on Doctor Dekho, pick a doctor and book a slot. The booking lands in your 1HMS front desk, so the patient is already registered when they walk in. No doctor pays to appear on Doctor Dekho.
            </p>
            <div className="mt-6 flex flex-wrap gap-5">
              <a href={DOCTORDEKHO_URL} className="font-medium text-[#12203A] hover:text-[#0E7A70]">Open Doctor Dekho →</a>
              <Link href="/solutions/doctor-dekho" className="font-medium text-[#12203A] hover:text-[#0E7A70]">Doctor Dekho for clinics →</Link>
              <Link href="/how-it-works" className="font-medium text-[#12203A] hover:text-[#0E7A70]">How going live works →</Link>
            </div>
          </div>
        </div>
      </section>

      <HomeFAQ items={faq} n="04 · QUESTIONS" title={`Questions from hospitals in ${t.name}`} intro={`What hospital owners in ${t.name} usually ask before choosing 1HMS.`} />
      <ClosingCTA />
    </main>
  );
}
