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

  const mono = "font-mono text-[0.8rem] tracking-[0.02em]";
  const ring = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E7A70]";
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <AnalyticsTracker title={c.analyticsTitle} />

      {/* Product bar: the other products and this page's sections */}
      <div className="border-b border-[#D9D4CA] bg-[#ECE8DF]">
        <nav aria-label="Products" className={`mx-auto flex max-w-[1280px] items-center gap-6 overflow-x-auto px-5 py-3 sm:px-8 lg:px-10 ${mono}`}>
          <Link href="/products" className="shrink-0 text-[#5A6578] hover:text-[#12203A]">Products /</Link>
          {PRODUCTS.map((p) => p.slug === c.slug
            ? <span key={p.slug} aria-current="page" className="shrink-0 font-medium text-[#12203A]">{p.name}</span>
            : <Link key={p.slug} href={`/solutions/${p.slug}`} className="shrink-0 text-[#3D4A5F] hover:text-[#12203A]">{p.name}</Link>)}
          <span className="ml-auto hidden shrink-0 gap-6 md:flex">
            <a href="#mods-title" className="text-[#3D4A5F] hover:text-[#12203A]">Modules</a>
            <a href="#steps-title" className="text-[#3D4A5F] hover:text-[#12203A]">A patient&apos;s day</a>
            <a href="#faq" className="text-[#3D4A5F] hover:text-[#12203A]">Questions</a>
          </span>
        </nav>
      </div>

      {/* Hero */}
      <section aria-labelledby="p-title">
        <div className="mx-auto grid max-w-[1280px] gap-x-6 gap-y-8 px-5 pb-12 pt-12 sm:px-8 lg:grid-cols-12 lg:px-10 lg:pt-16">
          <div className="lg:col-span-7">
            <p className={`${mono} uppercase text-[#0E7A70]`}>{c.name} · {c.category}</p>
            <h1 id="p-title" className="mt-6 font-display text-[2.5rem] font-medium leading-[1.04] tracking-[-0.015em] text-[#12203A] sm:text-[3.3rem] xl:text-[3.9rem]">
              {c.h1}
            </h1>
          </div>
          <div className="flex flex-col justify-end gap-6 lg:col-span-4 lg:col-start-9">
            <p className="text-[1.05rem] leading-relaxed text-[#3D4A5F] sm:text-lg">{c.sub}</p>
            <div className="flex flex-wrap gap-3">
              <Link href="/contact" className={btnPrimary}>Book a {c.name} demo</Link>
              <a href={WHATSAPP + encodeURIComponent(`Hi NexEagle, I'd like to know more about ${c.name}.`)} target="_blank" rel="noopener noreferrer" className={btnSecondary}>
                Ask on WhatsApp
              </a>
            </div>
            <ul className={`border-t border-[#D9D4CA] ${mono} text-[#3D4A5F]`}>
              {c.points.map((p) => <li key={p} className="border-b border-[#D9D4CA] py-2.5">{p}</li>)}
            </ul>
            {c.app && (
              <p className="text-sm text-[#5A6578]">
                Already using {c.name}?{" "}
                <a href={c.app} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-0.5 py-1 font-medium text-[#0E7A70] hover:text-[#12203A] ${ring}`}>
                  Open {c.name}<ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </p>
            )}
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

      {c.price && (
        <section className="border-t border-[#D9D4CA] bg-[#ECE8DF]" aria-labelledby="price-title">
          <div className="mx-auto grid max-w-[1280px] gap-8 px-5 py-12 sm:px-8 lg:grid-cols-12 lg:gap-6 lg:px-10">
            <div className="lg:col-span-4">
              <p className={`${mono} uppercase text-[#0E7A70]`}>Price</p>
              <h2 id="price-title" className="mt-3 font-display text-[2.6rem] font-medium leading-none text-[#12203A] sm:text-[3.2rem]">
                {c.price.label} <span className="text-[1.3rem] text-[#3D4A5F] sm:text-[1.5rem]">{c.price.gst === false ? c.price.per : `${c.price.per}, plus GST`}</span>
              </h2>
              <p className="mt-4 text-[#3D4A5F]">{c.price.note}</p>
            </div>
            <ul className="border-t border-[#12203A] lg:col-span-7 lg:col-start-6">
              {c.price.includes.map((i) => <li key={i} className="border-b border-[#C9C2B4] py-3 text-[#12203A]">{i}</li>)}
            </ul>
          </div>
        </section>
      )}

      {/* Modules */}
      <section className="border-t border-[#D9D4CA] py-20 sm:py-24" aria-labelledby="mods-title">
        <div className="mx-auto grid max-w-[1280px] gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-6 lg:px-10">
          <div className="lg:col-span-4">
            <p className={`${mono} uppercase text-[#0E7A70]`}>01 · Modules</p>
            <h2 id="mods-title" className="mt-3 font-display text-[2.1rem] font-medium leading-[1.08] tracking-[-0.015em] text-[#12203A] sm:text-[2.75rem]">{c.modulesTitle}</h2>
            <p className="mt-4 text-[1.05rem] leading-relaxed text-[#3D4A5F]">{c.modulesIntro}</p>
          </div>
          <ul className="grid border-t border-[#12203A] sm:grid-cols-2 sm:gap-x-10 lg:col-span-7 lg:col-start-6">
            {c.modules.map(({ title, body }) => (
              <li key={title} className="border-b border-[#D9D4CA] py-5">
                <h3 className="font-display text-[1.35rem] font-medium leading-snug text-[#12203A]">{title}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-[#3D4A5F]">{body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* A patient's day */}
      <section className="border-y border-[#D9D4CA] bg-[#ECE8DF] py-20 sm:py-24" aria-labelledby="steps-title">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <p className={`${mono} uppercase text-[#0E7A70]`}>02 · A patient&apos;s day</p>
          <h2 id="steps-title" className="mt-3 font-display text-[2.1rem] font-medium leading-[1.08] tracking-[-0.015em] text-[#12203A] sm:text-[2.75rem]">{c.stepsTitle}</h2>
          <p className="mt-4 max-w-[40rem] text-[1.05rem] leading-relaxed text-[#3D4A5F]">{c.stepsIntro}</p>
          <ol className="mt-12">
            {c.steps.map((st) => (
              <li key={st.title} className="grid gap-6 border-t border-[#12203A] py-8 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <p className={`${mono} uppercase text-[#5A6578]`}>{st.agent}</p>
                  <h3 className="mt-2 font-display text-[1.7rem] font-medium leading-tight text-[#12203A]">{st.title}</h3>
                  <p className="mt-3 leading-relaxed text-[#3D4A5F]">{st.body}</p>
                </div>
                <dl className="grid content-start gap-x-6 gap-y-4 text-[15px] sm:grid-cols-[9rem_1fr] lg:col-span-6 lg:col-start-7">
                  {[st.inn, st.vita, st.out].map((col) => (
                    <div key={col.title} className="contents">
                      <dt className={`${mono} uppercase text-[#5A6578]`}>{col.title}</dt>
                      <dd className="m-0 text-[#12203A]">{col.items.join(" · ")}</dd>
                    </div>
                  ))}
                </dl>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Works with */}
      <section className="py-20 sm:py-24" aria-labelledby="ww-title">
        <div className="mx-auto grid max-w-[1280px] gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-6 lg:px-10">
          <div className="lg:col-span-4">
            <p className={`${mono} uppercase text-[#0E7A70]`}>03 · Works with</p>
            <h2 id="ww-title" className="mt-3 font-display text-[2rem] font-medium leading-[1.1] text-[#12203A] sm:text-[2.4rem]">Shares one patient record with</h2>
          </div>
          <ul className="border-t border-[#12203A] lg:col-span-7 lg:col-start-6">
            {c.worksWith.map((w) => (
              <li key={w.name} className="border-b border-[#D9D4CA]">
                <Link href={w.href} className={`group grid gap-1 px-1 py-5 hover:bg-[#ECE8DF] sm:grid-cols-[11rem_1fr_2rem] sm:items-baseline sm:gap-4 sm:px-2 ${ring}`}>
                  <span className="font-display text-[1.5rem] text-[#12203A]">{w.name}</span>
                  <span className="text-[#3D4A5F]">{w.line}</span>
                  <span aria-hidden="true" className="hidden text-right text-[#12203A] group-hover:text-[#0E7A70] sm:block">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CmsPageExtras s={cms} />
      <div id="faq">
        <HomeFAQ items={faq} n="04 · QUESTIONS" title={`${c.name} questions`} intro={`What teams usually ask before choosing ${c.name}.`} />
      </div>
      <ClosingCTA />
    </main>
  );
}
