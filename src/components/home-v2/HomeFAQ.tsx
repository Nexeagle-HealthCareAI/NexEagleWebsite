import Image from "next/image";
import { FAQ } from "@/lib/homeContent";

// Plain HTML <details> so every answer is in the page source for search engines and AI answer
// engines, and works without JavaScript. Mirrors the FAQPage JSON-LD on the homepage.
// Direction B: a ruled list of serif questions, a plus that turns into a minus, no circles or cards.
export default function HomeFAQ({ items = FAQ, title = "Questions hospitals ask us", intro = "About Vita AI agents, 1HMS hospital management software and 1Rad AI radiology reporting.", vita = false, n }: { items?: { q: string; a: string }[]; title?: string; intro?: string; vita?: boolean; n?: string }) {
  return (
    <section className="border-t border-[#D9D4CA] py-20 sm:py-24" aria-label={title}>
      <div className="mx-auto grid max-w-[1280px] gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-6 lg:px-10">
        <div className="lg:col-span-4">
          {n && <p className="font-mono text-[0.8rem] tracking-[0.02em] text-[#0E7A70]">{n}</p>}
          <h2 className="mt-3 font-display text-[2.1rem] font-medium leading-[1.08] tracking-[-0.015em] text-[#12203A] sm:text-[2.75rem]">{title}</h2>
          <p className="mt-4 text-[1.05rem] leading-relaxed text-[#3D4A5F]">{intro}</p>
          {vita && <Image src="/assets/vita/vita-think.webp" alt="Vita thinking about a question" width={466} height={640} sizes="110px" className="mt-8 hidden h-auto w-[96px] lg:block" />}
        </div>
        <div className="border-t border-[#12203A] lg:col-span-7 lg:col-start-6">
          {items.map((f) => (
            <details key={f.q} className="group border-b border-[#D9D4CA] [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex cursor-pointer list-none items-baseline justify-between gap-6 py-5 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0E7A70]">
                <h3 className="font-display text-[1.25rem] font-normal leading-snug text-[#12203A] sm:text-[1.4rem]">{f.q}</h3>
                <span aria-hidden="true" className="font-mono text-lg text-[#0E7A70] group-open:hidden">+</span>
                <span aria-hidden="true" className="hidden font-mono text-lg text-[#0E7A70] group-open:inline">−</span>
              </summary>
              <p className="max-w-[44rem] pb-6 pr-10 leading-relaxed text-[#3D4A5F]">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
