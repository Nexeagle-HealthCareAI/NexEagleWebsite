import Image from "next/image";
import RealScreen, { screenNote, screenTag, type Screen } from "./RealScreen";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { ArrowUpRight } from "lucide-react";
import type { Step } from "@/lib/journeySteps";
import HomeFAQ from "@/components/home-v2/HomeFAQ";
import CmsPageExtras from "./CmsPageExtras";
import { aboutSchema, getPageText, mergeFaq, pageSlots } from "@/lib/cmsPageText";
import { ClosingA as ClosingCTA } from "@/components/home-a/HomeA";
import AnalyticsTracker from "@/components/AnalyticsTracker";
import { SITE_URL } from "@/lib/site";
import { btnPrimary, btnSecondary } from "./PageHero";
import HotspotTour, { type Tour } from "./HotspotTour";

export type ProductConfig = {
  slug: string;
  name: string;
  category: string;
  dot: string;
  pose: { src: string; w: number; h: number; alt: string };
  h1: string;
  sub: string;
  points: string[];
  agentTitle: string;
  demo: React.ReactNode;
  /** A real product screenshot (demo patients); replaces the drawn example when set. */
  screen?: Screen;
  modulesTitle: string;
  modulesIntro: string;
  modules: { Icon: LucideIcon; title: string; body: string }[];
  stepsTitle: string;
  stepsIntro: string;
  steps: Step[];
  worksWith: { name: string; href: string; line: string }[];
  faq: { q: string; a: string }[];
  schema: { name: string; category: string; description: string };
  analyticsTitle: string;
  /** A published price, shown as a ruled band under the hero and as a schema offer. */
  price?: { label: string; per: string; note: string; amount?: number; gst?: boolean; includes: string[] };
  /** The live app customers sign in to, if this product has its own. */
  app?: string;
  /** A clickable tour over a real screen, shown under the hero. */
  tour?: Tour;
};

const WHATSAPP = "/whatsapp?text=";

const PRODUCTS = [
  { slug: "1hms", name: "1HMS" },
  { slug: "1rad", name: "1Rad" },
  { slug: "1lab", name: "1Lab" },
  { slug: "1pharma", name: "1Pharma" },
  { slug: "doctor-dekho", name: "Doctor Dekho" },
  { slug: "nexmarket", name: "NexMarket" },
];

export default async function ProductPage({ c }: { c: ProductConfig }) {
  const url = `${SITE_URL}/solutions/${c.slug}`;
  // Set in the NexEagle CMS (Manage Website → Pages); nothing changes when the CMS has nothing or cannot be reached.
  const cms = pageSlots(await getPageText(`/solutions/${c.slug}`));
  const faq = mergeFaq(c.faq, cms.faq);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Products", item: `${SITE_URL}/products` },
          { "@type": "ListItem", position: 3, name: c.name, item: url },
        ],
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${url}#software`,
        name: c.schema.name,
        applicationCategory: "HealthApplication",
        applicationSubCategory: c.schema.category,
        operatingSystem: "Web",
        url,
        description: c.schema.description,
        ...(c.price?.amount ? { offers: { "@type": "Offer", price: c.price.amount, priceCurrency: "INR", description: `${c.price.per}, plus GST. ${c.price.note}` } } : {}),
        areaServed: { "@type": "Country", name: "India" },
        ...aboutSchema(cms),
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };

  const ring = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E7A70]";
  const eyebrow = "text-[0.95rem] font-semibold text-[#0E7A70]";
  const h2 = "font-display text-[2.1rem] font-semibold leading-[1.08] tracking-[-0.02em] text-[#0A1A2F] sm:text-[2.7rem]";
  const wrap = "mx-auto max-w-[1240px] px-5 sm:px-8";
  return (
    <main className="bg-[#F3F7F6]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <AnalyticsTracker title={c.analyticsTitle} />

      {/* Hero */}
      <section className="bg-[linear-gradient(180deg,#EAF2F1_0%,#E7EDF8_100%)] pb-16 sm:pb-20" aria-labelledby="p-title">
        <div className={wrap}>
          <nav aria-label="Products" className="-mx-5 flex gap-2 overflow-x-auto px-5 pt-6 sm:mx-0 sm:px-0">
            <Link href="/products" className={`inline-flex h-10 shrink-0 items-center rounded-full px-4 text-sm font-medium text-[#3D4A5F] hover:text-[#0A1A2F] ${ring}`}>All products</Link>
            {PRODUCTS.map((p) => p.slug === c.slug
              ? <span key={p.slug} aria-current="page" className="inline-flex h-10 shrink-0 items-center rounded-full bg-[#0A1A2F] px-4 text-sm font-semibold text-white">{p.name}</span>
              : <Link key={p.slug} href={`/solutions/${p.slug}`} className={`inline-flex h-10 shrink-0 items-center rounded-full bg-white px-4 text-sm font-medium text-[#0A1A2F] hover:bg-[#E6EEF0] ${ring}`}>{p.name}</Link>)}
          </nav>
          <div className="grid gap-10 pt-10 lg:grid-cols-[1.1fr_1fr] lg:items-end lg:gap-12 lg:pt-14 [&>*]:min-w-0">
            <div>
              <span className="inline-block rounded-full bg-white px-3.5 py-1.5 text-[0.85rem] font-semibold text-[#0E7A70]">{c.name} · {c.category}</span>
              <h1 id="p-title" className="mt-5 font-display text-[2.4rem] font-semibold leading-[1.04] tracking-[-0.025em] text-[#0A1A2F] sm:text-[3.2rem] xl:text-[3.7rem]">
                {c.h1}
              </h1>
            </div>
            <div className="flex flex-col gap-6">
              <p className="text-[1.05rem] leading-relaxed text-[#2B3850] sm:text-lg">{c.sub}</p>
              <div className="flex flex-wrap gap-3">
                <Link href="/contact" className={btnPrimary}>Book a {c.name} demo</Link>
                <a href={WHATSAPP + encodeURIComponent(`Hi NexEagle, I'd like to know more about ${c.name}.`)} target="_blank" rel="noopener noreferrer" className={btnSecondary}>
                  Ask on WhatsApp
                </a>
              </div>
              <ul className="flex flex-wrap gap-2">
                {c.points.map((p) => <li key={p} className="rounded-full bg-white px-3.5 py-2 text-sm font-medium text-[#0A1A2F]">{p}</li>)}
              </ul>
              {c.app && (
                <p className="text-sm text-[#5A6578]">
                  Already using {c.name}?{" "}
                  <a href={c.app} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-0.5 py-1 font-semibold text-[#0E7A70] hover:text-[#0A1A2F] ${ring}`}>
                    Open {c.name}<ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </p>
              )}
            </div>
          </div>
          {!c.tour && (
            <figure className="m-0 mt-12 grid gap-5 lg:grid-cols-[1fr_3.2fr] lg:items-end" data-md="skip">
              <figcaption className="order-2 flex flex-col gap-4 lg:order-1">
                <Image src={c.pose.src} alt={c.pose.alt} width={c.pose.w} height={c.pose.h} sizes="120px" className="hidden h-auto w-[112px] lg:block" />
                <span className="text-sm leading-relaxed text-[#5A6578]">{c.screen ? `${c.screen.caption} ${screenNote(c.screen)}` : `${c.agentTitle} at work. An example screen, not a real patient.`}</span>
              </figcaption>
              <div className="order-1 overflow-hidden rounded-[24px] border border-[#DCE4EA] bg-white shadow-[0_30px_60px_-34px_rgba(10,26,47,0.35)] lg:order-2">
                <p className="flex items-center justify-between border-b border-[#E2EAEE] px-5 py-3 text-xs font-semibold text-[#5A6578]">
                  <span className="text-[#0A1A2F]">{c.agentTitle}</span>
                  <span className="rounded-full bg-[#EAF2F1] px-2.5 py-1 text-[#0E7A70]">{c.screen ? screenTag(c.screen) : "Example"}</span>
                </p>
                {c.screen ? <RealScreen s={c.screen} priority /> : <div className="p-4 sm:p-6">{c.demo}</div>}
              </div>
            </figure>
          )}
        </div>
      </section>

      {c.tour && (
        <section id="tour" className="scroll-mt-28 bg-[#E7EDF8] pb-16 sm:pb-20" aria-labelledby="tour-title">
          <div className={wrap}>
            <p className={eyebrow}>Click through the real screen</p>
            <h2 id="tour-title" className={`${h2} mt-3`}>Tour {c.name} in six steps</h2>
            <p className="mt-3 max-w-[40rem] text-[1.05rem] text-[#2B3850]">Tap a numbered dot, or step through with Next. The patients on this screen are demo data.</p>
            <div className="mt-8"><HotspotTour tour={c.tour} name={c.name} /></div>
          </div>
        </section>
      )}

      {c.price && (
        <section className="py-16 sm:py-20" aria-labelledby="price-title">
          <div className={wrap}>
            <div className="grid gap-8 rounded-[32px] bg-[#0E1F3D] p-7 sm:p-12 lg:grid-cols-[1fr_1.2fr] lg:items-center">
              <div>
                <p className="text-[0.95rem] font-semibold !text-[#7CE3D0]">Price</p>
                <h2 id="price-title" className="mt-3 font-display text-[2.8rem] font-semibold leading-none !text-white sm:text-[3.4rem]">
                  {c.price.label} <span className="text-[1.2rem] font-medium !text-[#B9C7D6] sm:text-[1.4rem]">{c.price.gst === false ? c.price.per : `${c.price.per}, plus GST`}</span>
                </h2>
                <p className="mt-4 !text-[#D9E4EE]">{c.price.note}</p>
              </div>
              <ul className="grid gap-2.5 sm:grid-cols-2">
                {c.price.includes.map((i) => <li key={i} className="rounded-2xl border border-white/12 bg-white/[0.06] px-4 py-3.5 text-[0.95rem] !text-white">{i}</li>)}
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* Modules */}
      <section className="py-16 sm:py-20" aria-labelledby="mods-title">
        <div className={wrap}>
          <p className={eyebrow}>What&apos;s inside</p>
          <h2 id="mods-title" className={`${h2} mt-3 max-w-[48rem]`}>{c.modulesTitle}</h2>
          <p className="mt-4 max-w-[44rem] text-[1.05rem] leading-relaxed text-[#2B3850]">{c.modulesIntro}</p>
          <ul className="mt-10 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {c.modules.map(({ Icon, title, body }) => (
              <li key={title} className="flex flex-col gap-3 rounded-[24px] bg-white p-6">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-[#EAF2F1]"><Icon aria-hidden className="h-5 w-5 text-[#0E7A70]" /></span>
                <h3 className="font-display text-[1.2rem] font-semibold leading-snug text-[#0A1A2F]">{title}</h3>
                <p className="text-[0.95rem] leading-relaxed text-[#3D4A5F]">{body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* A patient's day */}
      <section className="bg-[#E7EDF8] py-16 sm:py-20" aria-labelledby="steps-title">
        <div className={wrap}>
          <p className={eyebrow}>A patient&apos;s day</p>
          <h2 id="steps-title" className={`${h2} mt-3`}>{c.stepsTitle}</h2>
          <p className="mt-4 max-w-[40rem] text-[1.05rem] leading-relaxed text-[#2B3850]">{c.stepsIntro}</p>
          <ol className="mt-10 flex flex-col gap-4">
            {c.steps.map((st, k) => (
              <li key={st.title} className="grid gap-6 rounded-[28px] bg-white p-6 sm:p-8 lg:grid-cols-[1fr_1.1fr]">
                <div>
                  <p className="flex items-center gap-2 text-sm font-semibold text-[#0E7A70]">
                    <span className="grid h-7 w-7 place-items-center rounded-full bg-[#0A1A2F] text-xs text-white">{k + 1}</span>{st.agent}
                  </p>
                  <h3 className="mt-3 font-display text-[1.6rem] font-semibold leading-tight text-[#0A1A2F]">{st.title}</h3>
                  <p className="mt-3 leading-relaxed text-[#3D4A5F]">{st.body}</p>
                </div>
                <dl className="grid content-start gap-3 sm:grid-cols-3">
                  {[st.inn, st.vita, st.out].map((col, ci) => (
                    <div key={col.title} className={`rounded-2xl p-4 ${ci === 1 ? "bg-[#0E1F3D]" : "bg-[#F3F7F6]"}`}>
                      <dt className={`text-xs font-semibold uppercase tracking-[0.06em] ${ci === 1 ? "!text-[#7CE3D0]" : "text-[#5A6578]"}`}>{col.title}</dt>
                      <dd className="m-0 mt-2">
                        <ul className="flex flex-col gap-1.5">
                          {col.items.map((it) => <li key={it} className={`text-[0.9rem] leading-snug ${ci === 1 ? "!text-white" : "text-[#0A1A2F]"}`}>{it}</li>)}
                        </ul>
                      </dd>
                    </div>
                  ))}
                </dl>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Works with */}
      <section className="py-16 sm:py-20" aria-labelledby="ww-title">
        <div className={wrap}>
          <p className={eyebrow}>Works with</p>
          <h2 id="ww-title" className={`${h2} mt-3`}>Shares one patient record with</h2>
          <ul className="mt-8 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {c.worksWith.map((w) => (
              <li key={w.name}>
                <Link href={w.href} className={`group flex h-full flex-col gap-2 rounded-[24px] bg-white p-6 transition-shadow hover:shadow-[0_20px_40px_-24px_rgba(10,26,47,0.35)] ${ring}`}>
                  <span className="font-display text-[1.4rem] font-semibold text-[#0A1A2F]">{w.name}</span>
                  <span className="text-[0.95rem] text-[#3D4A5F]">{w.line}</span>
                  <span aria-hidden="true" className="mt-auto pt-2 text-[#0E7A70]">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CmsPageExtras s={cms} />
      <div id="faq" className="bg-[#EAF2F1]">
        <HomeFAQ items={faq} title={`${c.name} questions`} intro={`What teams usually ask before choosing ${c.name}.`} />
      </div>
      <ClosingCTA />
    </main>
  );
}
