import { ArrowUpRight } from "lucide-react";
import { INSIGHTS_URL, getInsights } from "@/lib/insights";

// The newest Insights articles, as cards that open the full article on Doctor Dekho. Shows nothing until there is one.

const wrap = "mx-auto max-w-[1240px] px-5 sm:px-8";
const eyebrow = "text-[0.95rem] font-semibold text-[#0B6FCC]";
const h2 = "font-display text-[2.2rem] font-semibold leading-[1.08] tracking-[-0.02em] text-[#0A1A2F] sm:text-[2.9rem]";
const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B6FCC]";

export default async function InsightsB() {
  const cards = await getInsights();
  if (cards.length === 0) return null;
  return (
    <section className="bg-[#F4F7FA] py-20 sm:py-24" aria-labelledby="insights-title">
      <div className={wrap}>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className={eyebrow}>Insights</p>
            <h2 id="insights-title" className={`${h2} mt-3 max-w-[44rem]`}>From the people who build and run healthcare</h2>
          </div>
          <a href={INSIGHTS_URL} className={`inline-flex h-12 items-center gap-2 rounded-full border border-[#0A1A2F] px-5 font-semibold text-[#0A1A2F] hover:bg-[#0A1A2F] hover:!text-white ${focus}`}>
            All articles <ArrowUpRight aria-hidden className="h-4 w-4" />
          </a>
        </div>
        <ul className="mt-9 grid gap-3.5 md:grid-cols-3">
          {cards.map((c) => (
            <li key={c.href}>
              <a href={c.href} className={`flex h-full flex-col gap-3 rounded-[24px] bg-white p-6 transition-shadow hover:shadow-[0_20px_40px_-24px_rgba(10,26,47,0.35)] ${focus}`}>
                <span className="font-display text-[1.2rem] font-semibold leading-snug text-[#0A1A2F]">{c.title}</span>
                {c.summary && <span className="text-[0.95rem] leading-snug text-[#3D4A5F]">{c.summary}</span>}
                <span className="mt-auto pt-2 text-[0.875rem] leading-snug text-[#3D4A5F]">
                  {c.by && <span className="block font-semibold text-[#0A1A2F]">{c.by}</span>}
                  {c.date}
                </span>
                <span className="inline-flex items-center gap-1.5 text-[0.95rem] font-semibold text-[#0B6FCC]">Read on Doctor Dekho <ArrowUpRight aria-hidden className="h-4 w-4" /></span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
