import Link from "next/link";
import Image from "next/image";
import RealScreen, { screenNote, screenTag, type Screen } from "./RealScreen";
import HomeFAQ from "@/components/home-v2/HomeFAQ";
import CmsPageExtras from "./CmsPageExtras";
import { aboutSchema, getPageText, mergeFaq, pageSlots } from "@/lib/cmsPageText";
import { ClosingA as ClosingCTA } from "@/components/home-a/HomeA";
import AnalyticsTracker from "@/components/AnalyticsTracker";
import { SITE_URL } from "@/lib/site";
import { type CustomerId } from "@/lib/customers";
import { getSiteContent } from "@/lib/siteContent";
import { btnPrimary, btnSecondary, WHATSAPP } from "./PageHero";

// One page per type of buyer (doctors, hospitals, diagnostic centres, labs and pharmacies).
// Lead with their problem, show what changes in their day, then the products and the live sites.

export type AudienceConfig = {
  slug: string;
  crumb: string;
  eyebrow: string;
  h1: string;
  sub: string;
  points: string[];
  agentTitle: string;
  demo: React.ReactNode;
  /** A real product screenshot (demo patients); replaces the drawn example when set. */
  screen?: Screen;
  pose: { src: string; w: number; h: number; alt: string };
  changesTitle: string;
  changes: { before: string; after: string }[];
  products: { name: string; href: string; line: string; when: "Start with" | "Add when ready" }[];
  proofTitle: string;
  proof: CustomerId[];
  /** Town pages for this audience, linked under the live sites. */
  towns?: { name: string; href: string }[];
  faq: { q: string; a: string }[];
  schema: { name: string; description: string; audience: string };
  analyticsTitle: string;
};

export default async function AudiencePage({ c }: { c: AudienceConfig }) {
  const CUSTOMERS = (await getSiteContent()).customers;
  const url = `${SITE_URL}/for/${c.slug}`;
  // Set in the NexEagle CMS (Manage Website → Pages); nothing changes when the CMS has nothing or cannot be reached.
  const cms = pageSlots(await getPageText(`/for/${c.slug}`));
  const faq = mergeFaq(c.faq, cms.faq);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: c.crumb, item: url },
        ],
      },
      {
        "@type": "WebPage",
        "@id": `${url}#page`,
        url,
        name: c.schema.name,
        description: c.schema.description,
        audience: { "@type": "BusinessAudience", audienceType: c.schema.audience, geographicArea: { "@type": "Country", name: "India" } },
        ...aboutSchema(cms),
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
      { "@type": "FAQPage", "@id": `${url}#faq`, mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    ],
  };
  const sites = c.proof.map((id) => CUSTOMERS.find((x) => x.id === id)).filter((x): x is (typeof CUSTOMERS)[number] => Boolean(x));

  const mono = "font-mono text-[0.8rem] tracking-[0.02em]";
  const ring = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E7A70]";
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <AnalyticsTracker title={c.analyticsTitle} />

      {/* Hero */}
      <section aria-labelledby="a-title">
        <div className="mx-auto grid max-w-[1280px] gap-x-6 gap-y-8 px-5 pb-12 pt-10 sm:px-8 lg:grid-cols-12 lg:px-10 lg:pt-16">
          <div className="lg:col-span-7">
            <nav aria-label="Breadcrumb" className={`flex flex-wrap items-center gap-2 uppercase text-[#5A6578] ${mono}`}>
              <Link href="/" className="-my-2 inline-block py-2 hover:text-[#12203A]">Home</Link><span aria-hidden="true">/</span>
              <span className="text-[#12203A]">{c.crumb}</span><span aria-hidden="true">·</span><span className="text-[#0E7A70]">{c.eyebrow}</span>
            </nav>
            <h1 id="a-title" className="mt-6 font-display text-[2.5rem] font-medium leading-[1.04] tracking-[-0.015em] text-[#12203A] sm:text-[3.3rem] xl:text-[3.8rem]">{c.h1}</h1>
          </div>
          <div className="flex flex-col justify-end gap-6 lg:col-span-4 lg:col-start-9">
            <p className="text-[1.05rem] leading-relaxed text-[#3D4A5F] sm:text-lg">{c.sub}</p>
            <div className="flex flex-wrap gap-3">
              <Link href="/contact" className={btnPrimary}>Book a demo</Link>
              <a href={WHATSAPP(`Hi NexEagle, I'm interested in NexEagle for ${c.schema.audience.toLowerCase()}.`)} target="_blank" rel="noopener noreferrer" className={btnSecondary}>Ask on WhatsApp</a>
            </div>
            <ul className={`border-t border-[#D9D4CA] ${mono} text-[#3D4A5F]`}>
              {c.points.map((p) => <li key={p} className="border-b border-[#D9D4CA] py-2.5">{p}</li>)}
            </ul>
          </div>
        </div>
        <figure className="mx-auto m-0 grid max-w-[1280px] gap-6 px-5 pb-20 sm:px-8 lg:grid-cols-12 lg:px-10" data-md="skip">
          <figcaption className="order-2 flex flex-col justify-between gap-6 lg:order-1 lg:col-span-4">
            <span className="font-mono text-[0.8rem] tracking-[0.02em] text-[#5A6578]">{c.screen ? `Fig. 1 · ${c.screen.caption} ${screenNote(c.screen)}` : `Fig. 1 · ${c.agentTitle} at work. An example screen, not a real patient.`}</span>
            <Image src={c.pose.src} alt={c.pose.alt} width={c.pose.w} height={c.pose.h} sizes="120px" className="hidden h-auto w-[112px] lg:block" />
          </figcaption>
          {c.screen ? (
            <div className="order-1 border border-[#D9D4CA] bg-white lg:order-2 lg:col-span-7 lg:col-start-6">
              <p className="flex items-baseline justify-between border-b border-[#E4DFD5] px-4 py-2.5 font-mono text-[0.8rem] tracking-[0.02em] text-[#5A6578]"><span className="text-[#12203A]">{c.agentTitle}</span><span>{screenTag(c.screen)}</span></p>
              <RealScreen s={c.screen} priority />
            </div>
          ) : (
            <div className="order-1 border border-[#D9D4CA] bg-white p-4 sm:p-6 lg:order-2 lg:col-span-7 lg:col-start-6">
              <p className="mb-4 flex items-baseline justify-between font-mono text-[0.8rem] tracking-[0.02em] text-[#5A6578]"><span className="text-[#12203A]">{c.agentTitle}</span><span>EXAMPLE</span></p>
              {c.demo}
            </div>
          )}
        </figure>
      </section>

      {/* Before and after, as a two-column ledger */}
      <section className="border-t border-[#D9D4CA] py-20 sm:py-24" aria-labelledby="chg-title">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <p className={`${mono} uppercase text-[#0E7A70]`}>01 · What changes</p>
          <h2 id="chg-title" className="mt-3 max-w-3xl font-display text-[2.1rem] font-medium leading-[1.08] tracking-[-0.015em] text-[#12203A] sm:text-[2.75rem]">{c.changesTitle}</h2>
          <table className="mt-10 w-full border-collapse text-left">
            <thead className="hidden sm:table-header-group">
              <tr className={`${mono} border-y border-[#12203A] uppercase`}>
                <th scope="col" className="w-1/2 px-2 py-2.5 font-normal text-[#5A6578]">Today</th>
                <th scope="col" className="px-2 py-2.5 font-normal text-[#0E7A70]">With NexEagle</th>
              </tr>
            </thead>
            <tbody>
              {c.changes.map((x) => (
                <tr key={x.before} className="grid border-b border-[#D9D4CA] sm:table-row">
                  <td className="px-2 pb-1 pt-4 text-[#5A6578] sm:py-5">{x.before}</td>
                  <td className="px-2 pb-4 pt-1 font-medium text-[#12203A] sm:py-5">{x.after}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Products */}
      <section className="border-y border-[#D9D4CA] bg-[#ECE8DF] py-20 sm:py-24" aria-labelledby="prod-title">
        <div className="mx-auto grid max-w-[1280px] gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-6 lg:px-10">
          <div className="lg:col-span-4">
            <p className={`${mono} uppercase text-[#0E7A70]`}>02 · Products</p>
            <h2 id="prod-title" className="mt-3 font-display text-[2.1rem] font-medium leading-[1.08] text-[#12203A] sm:text-[2.75rem]">What you would use</h2>
            <p className="mt-4 text-[1.05rem] leading-relaxed text-[#3D4A5F]">Start with one product and add the rest later. They all share the same patient record.</p>
          </div>
          <ul className="border-t border-[#12203A] lg:col-span-7 lg:col-start-6">
            {c.products.map((p) => (
              <li key={p.name} className="border-b border-[#C9C2B4]">
                <Link href={p.href} className={`group grid gap-1 px-1 py-5 hover:bg-[#E4DFD5] sm:grid-cols-[8.5rem_10rem_1fr_2rem] sm:items-baseline sm:gap-4 sm:px-2 ${ring}`}>
                  <span className={`${mono} uppercase ${p.when === "Start with" ? "text-[#0E7A70]" : "text-[#5A6578]"}`}>{p.when}</span>
                  <span className="font-display text-[1.5rem] text-[#12203A]">{p.name}</span>
                  <span className="text-[#3D4A5F]">{p.line}</span>
                  <span aria-hidden="true" className="hidden text-right text-[#12203A] group-hover:text-[#0E7A70] sm:block">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Proof */}
      <section className="py-20 sm:py-24" aria-labelledby="proof-title">
        <div className="mx-auto grid max-w-[1280px] gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-6 lg:px-10">
          <div className="lg:col-span-5">
            <p className={`${mono} uppercase text-[#0E7A70]`}>03 · In use today</p>
            <h2 id="proof-title" className="mt-3 font-display text-[2.1rem] font-medium leading-[1.08] text-[#12203A] sm:text-[2.75rem]">{c.proofTitle}</h2>
            <p className="mt-4 max-w-md text-[1.05rem] leading-relaxed text-[#3D4A5F]">Ask us to put you in touch with a team that uses NexEagle every day, and judge it from them.</p>
            <Link href="/customers" className={`mt-6 inline-flex font-medium text-[#12203A] hover:text-[#0E7A70] ${ring}`}>All customers →</Link>
            {c.towns && (
              <p className="mt-4 text-[#3D4A5F]">
                By town:{" "}
                {c.towns.map((t, i) => (
                  <span key={t.href}>{i > 0 && " · "}<Link href={t.href} className={`font-medium text-[#12203A] hover:text-[#0E7A70] ${ring}`}>{t.name}</Link></span>
                ))}
              </p>
            )}
          </div>
          <ul className="border-t border-[#12203A] lg:col-span-6 lg:col-start-7">
            {sites.map((s) => (
              <li key={s.id} className="flex items-center gap-5 border-b border-[#D9D4CA] py-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center overflow-hidden border border-[#D9D4CA] bg-white">
                  {s.logo ? <Image src={s.logo} alt="" width={48} height={48} className="h-10 w-10 object-contain" /> : <span className="font-mono text-sm text-[#12203A]">{s.initials}</span>}
                </span>
                <span className="min-w-0">
                  <span className="block font-display text-[1.3rem] text-[#12203A]">{s.name}</span>
                  <span className={`${mono} text-[#3D4A5F]`}>{s.place ? `${s.place} · ` : ""}{s.type}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CmsPageExtras s={cms} />
      <HomeFAQ items={faq} n="04 · QUESTIONS" title="Questions we hear" intro={`What ${c.schema.audience.toLowerCase()} usually ask before choosing NexEagle.`} />
      <ClosingCTA />
    </main>
  );
}
