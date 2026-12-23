import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, ExternalLink, HelpCircle } from "lucide-react";
import { ClosingA as ClosingCTA } from "@/components/home-a/HomeA";
import AnalyticsTracker from "@/components/AnalyticsTracker";
import { GUIDES } from "@/lib/guides";
import { SITE_URL } from "@/lib/site";
import { pageMetadata } from "@/lib/cmsPageText";

export const dynamicParams = false;
export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

// Read the CMS page text again every five minutes, like the other pages.
export const revalidate = 300;

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const g = GUIDES.find((x) => x.slug === params.slug);
  if (!g) return {};
  return pageMetadata(`/guides/${g.slug}`, {
    title: { absolute: `${g.seoTitle} | NexEagle` },
    description: g.description,
    alternates: { canonical: `/guides/${g.slug}` },
    openGraph: { type: "article", title: g.seoTitle, description: g.description, url: `/guides/${g.slug}`, images: [{ url: "/og/home.png", width: 1200, height: 630 }] },
    twitter: { card: "summary_large_image", title: g.seoTitle, description: g.description, images: ["/og/home.png"] },
  });
}

const fmt = (d: string) => new Date(d + "T00:00:00Z").toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export default function Page({ params }: { params: { slug: string } }) {
  const g = GUIDES.find((x) => x.slug === params.slug);
  if (!g) notFound();
  const url = `${SITE_URL}/guides/${g.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Guides", item: `${SITE_URL}/guides` },
          { "@type": "ListItem", position: 3, name: g.short, item: url },
        ],
      },
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: g.title,
        description: g.description,
        dateModified: g.checked,
        datePublished: g.checked,
        author: { "@id": `${SITE_URL}/#organization` },
        publisher: { "@id": `${SITE_URL}/#organization` },
        mainEntityOfPage: url,
        citation: g.sources.map((s) => s.url),
      },
    ],
  };
  const others = GUIDES.filter((x) => x.slug !== g.slug);

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <AnalyticsTracker title={`Guide: ${g.short}`} />
      <article className="mx-auto max-w-[760px] px-5 pb-20 pt-10 sm:px-8 sm:pt-14">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm text-[#5A6578]">
          <Link href="/" className="-my-2 inline-block py-2 hover:text-[#12203A]">Home</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link href="/guides" className="-my-2 inline-block py-2 hover:text-[#12203A]">Guides</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-[#12203A]">{g.short}</span>
        </nav>
        <h1 className="mt-6 font-display text-[2.2rem] font-medium leading-[1.06] tracking-[-0.015em] text-[#12203A] sm:text-[2.9rem]">{g.title}</h1>
        <p className="mt-4 text-sm text-[#5A6578]">Facts checked on {fmt(g.checked)}. General information, not legal or financial advice.</p>

        <div className="mt-8 rounded-lg border-l-4 border-[#0E7A70] bg-[#ECE8DF] p-6">
          <p className="text-sm font-semibold uppercase tracking-[0.12em] text-[#0E7A70]">In short</p>
          <p className="mt-2 text-lg leading-relaxed text-[#12203A]">{g.answer}</p>
        </div>

        {g.sections.map((s) => (
          <section key={s.h} className="mt-12">
            <h2 className="font-display text-2xl font-medium tracking-[-0.02em] text-[#12203A]">{s.h}</h2>
            {s.p?.map((t) => <p key={t} className="mt-4 leading-[1.75] text-[#2B3850]">{t}</p>)}
            {s.list && (
              <ul className="mt-4 space-y-2.5">
                {s.list.map((t) => (
                  <li key={t} className="flex gap-3 leading-relaxed text-[#2B3850]">
                    <span className="mt-[0.6rem] h-1.5 w-1.5 shrink-0 rounded-full bg-[#0E7A70]" />
                    <span className="text-[#2B3850]">{t}</span>
                  </li>
                ))}
              </ul>
            )}
            {s.table && (
              <div className="mt-5 overflow-x-auto rounded-lg border border-[#D9D4CA]">
                <table className="w-full min-w-[520px] text-left text-[0.95rem]">
                  <thead className="bg-[#ECE8DF]">
                    <tr>{s.table.head.map((h) => <th key={h} className="px-4 py-3 font-semibold text-[#12203A]">{h}</th>)}</tr>
                  </thead>
                  <tbody>
                    {s.table.rows.map((r) => (
                      <tr key={r[0]} className="border-t border-[#D9D4CA] align-top">
                        {r.map((c, i) => <td key={i} className={`px-4 py-3 ${i === 0 ? "font-semibold text-[#12203A]" : "text-[#2B3850]"}`}>{c}</td>)}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        ))}

        <section className="mt-12 rounded-lg bg-[#12203A] p-6 text-white sm:p-8">
          <h2 className="flex items-center gap-2 font-display text-xl font-medium text-white"><HelpCircle className="h-5 w-5 text-[#7FD1C7]" />Questions to ask any software vendor</h2>
          <ol className="mt-4 space-y-3">
            {g.ask.map((q, i) => (
              <li key={q} className="flex gap-3 text-white/90">
                <span className="font-display font-medium text-[#7FD1C7]">{i + 1}.</span>
                <span className="text-white/90">{q}</span>
              </li>
            ))}
          </ol>
          <p className="mt-5 text-sm text-white/70">Ask us too. <Link href="/contact" className="font-semibold text-white underline underline-offset-2">Book a call</Link> and we&apos;ll answer each one for NexEagle.</p>
        </section>

        <section className="mt-12">
          <h2 className="font-display text-lg font-medium text-[#12203A]">Sources</h2>
          <ul className="mt-3 space-y-2">
            {g.sources.map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 py-1.5 text-[#0E7A70] hover:text-[#12203A]">
                  {s.title}<ExternalLink className="h-3.5 w-3.5" />
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-12 border-t border-[#D9D4CA] pt-8">
          <h2 className="font-display text-lg font-medium text-[#12203A]">More guides</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/guides/${o.slug}`} data-spot className="group block rounded-lg border border-[#D9D4CA] p-5 hover:border-[#0E7A70]">
                  <span className="text-sm text-[#0E7A70]">{o.short}</span>
                  <span className="mt-1 block font-display font-medium text-[#12203A]">{o.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </article>
      <ClosingCTA />
    </main>
  );
}
