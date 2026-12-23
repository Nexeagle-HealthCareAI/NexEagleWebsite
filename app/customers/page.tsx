import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ExternalLink, MapPin, MessagesSquare, MonitorPlay, Users } from "lucide-react";
import PageHero, { btnPrimary, btnSecondary, WHATSAPP } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Motion";
import { ClosingA as ClosingCTA } from "@/components/home-a/HomeA";
import AnalyticsTracker from "@/components/AnalyticsTracker";
import { getSiteContent } from "@/lib/siteContent";
import { SITE_URL } from "@/lib/site";
import { pageMetadata } from "@/lib/cmsPageText";

const TITLE = "Customers: Hospitals and Diagnostic Centres | NexEagle";
const DESCRIPTION =
  "Running daily at four hospitals in Kishanganj and Purnea, Bihar, and AG Smart Scan Diagnostic Centre. Ask to speak with a customer team first.";

const baseMetadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/customers" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/customers", images: [{ url: "/og/home.png", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/og/home.png"] },
};

// The title and description applied for this address in the CMS (Manage Website → Page text) replace the ones above.
export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/customers", baseMetadata);
}

const CHECKS = [
  { Icon: Users, title: "Talk to a customer team", body: "With their agreement, we put you in touch with the people who use NexEagle every day: owners, doctors and front-desk staff." },
  { Icon: MonitorPlay, title: "See it set up for you", body: "We run the demo with your own departments, doctors and rates, so you see your hospital, not a sample." },
  { Icon: MessagesSquare, title: "Ask us anything", body: "Questions about setup, data, training or price get a straight answer, on a call or on WhatsApp." },
];

// The list comes from the CMS (Manage Website → Site content → Customers); the page is rebuilt at most every five minutes.
export const revalidate = 300;

export default async function Page() {
  const CUSTOMERS = (await getSiteContent()).customers;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${SITE_URL}/customers#page`,
    url: `${SITE_URL}/customers`,
    name: "NexEagle customers",
    description: DESCRIPTION,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: CUSTOMERS.map((c, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: { "@type": !c.place ? "Organization" : c.type.toLowerCase().includes("diagnos") ? "MedicalBusiness" : "Hospital", name: c.name, ...(c.url ? { url: c.url } : {}), ...(c.place ? { address: { "@type": "PostalAddress", addressLocality: c.place, addressRegion: c.state, addressCountry: "IN" } } : {}) },
      })),
    },
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <AnalyticsTracker title="NexEagle Customers" />
      <PageHero
        crumb="Customers"
        eyebrow="Customers"
        title="Running every day in hospitals and diagnostic centres"
        intro="NexEagle runs the front desk, wards, billing and radiology for the teams below. The best way to judge us is to hear from them."
        actions={<><Link href="/contact" className={btnPrimary}>Book a demo</Link><a href={WHATSAPP("Hi NexEagle, I'd like to speak with a hospital that uses NexEagle.")} target="_blank" rel="noopener noreferrer" className={btnSecondary}>Ask for a reference</a></>}
        pose={{ src: "/assets/vita/vita-happy.webp", w: 1006, h: 760, alt: "Vita with wings open" }}
      />

      <section className="pb-20 pt-4 sm:pb-28" aria-label="Customer list">
        <div className="mx-auto grid max-w-[1280px] gap-5 px-5 sm:px-8 md:grid-cols-3 lg:px-10">
          {CUSTOMERS.map((c, i) => (
            <Reveal key={c.id} delay={i * 0.06}>
              <article data-spot className="flex h-full flex-col border-t border-[#12203A] pt-6">
                <span className="grid h-20 w-20 place-items-center overflow-hidden rounded-lg border border-[#E4DFD5] bg-white">
                  {c.logo ? <Image src={c.logo} alt={`${c.name} logo`} width={80} height={80} className="h-16 w-16 object-contain" /> : <span className="font-display text-2xl font-medium text-[#12203A]">{c.initials}</span>}
                </span>
                <h2 className="mt-6 font-display text-2xl font-medium leading-tight tracking-[-0.02em] text-[#12203A]">{c.name}</h2>
                <p className="mt-2 flex items-center gap-1.5 text-[#5A6578]">
                  <MapPin className="h-4 w-4" />
                  <span className="text-[#5A6578]">{[c.place, c.state].filter(Boolean).join(", ") || c.type}</span>
                </p>
                <p className="mt-1 text-sm text-[#5A6578]">{c.place ? c.type : ""}</p>

                {c.story?.profile && <p className="mt-5 text-[#2B3850]">{c.story.profile}</p>}
                {c.story?.uses && (
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {c.story.uses.map((u) => <li key={u} className="border-b border-[#C9C2B4] py-1 font-mono text-[0.8rem] text-[#12203A]">{u}</li>)}
                  </ul>
                )}
                {c.story?.metrics && (
                  <dl className="mt-6 grid grid-cols-2 gap-4">
                    {c.story.metrics.map((m) => (
                      <div key={m.label} className="rounded-md bg-[#ECE8DF] p-3">
                        <dt className="text-xs text-[#5A6578]">{m.label}</dt>
                        <dd className="mt-1 font-display text-lg font-medium text-[#12203A]">{m.before} → {m.after}</dd>
                      </div>
                    ))}
                  </dl>
                )}
                {c.story?.quote && (
                  <blockquote className="mt-6 border-l-2 border-[#0E7A70] pl-4">
                    <p className="text-[#12203A]">“{c.story.quote.text}”</p>
                    <footer className="mt-2 text-sm text-[#5A6578]">{c.story.quote.name}, {c.story.quote.role}</footer>
                  </blockquote>
                )}

                {c.url && (
                  <a href={c.url} target="_blank" rel="noopener noreferrer" className="mt-auto inline-flex items-center gap-1.5 pt-8 text-sm font-semibold text-[#0E7A70] hover:text-[#12203A]">
                    {c.url.includes("facebook.com") ? "Facebook page" : "Visit website"}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-[#ECE8DF] py-20 sm:py-28" aria-labelledby="check-title">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <h2 id="check-title" className="max-w-2xl font-display text-[2.2rem] font-medium leading-[1.04] tracking-[-0.015em] text-[#12203A] sm:text-5xl">Check us before you commit</h2>
          <ul className="mt-12 grid gap-5 md:grid-cols-3">
            {CHECKS.map(({ Icon, title, body }, i) => (
              <Reveal as="li" key={title} delay={i * 0.06} className="border-t border-[#C9C2B4] pt-6">
                <span className="grid h-11 w-11 place-items-center rounded-md border border-[#D9D4CA] text-[#0E7A70]"><Icon className="h-5 w-5" /></span>
                <h3 className="mt-5 font-display text-xl font-medium text-[#12203A]">{title}</h3>
                <p className="mt-2 leading-relaxed text-[#3D4A5F]">{body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <ClosingCTA />
    </main>
  );
}
