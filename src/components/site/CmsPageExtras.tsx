import Link from "next/link";
import type { PageSlots } from "@/lib/cmsPageText";

/**
 * The block the NexEagle CMS fills on a product or "For…" page (Marketing → Manage Website → Pages, site nexeagle.com):
 * an intro, up to four sections, a Hindi intro and links to related pages. Plain text only, and links only to pages of
 * this site. Questions from the CMS are not shown here: they join the page's own questions further down. Renders nothing
 * when the CMS has nothing for the page, so the page looks exactly as coded.
 */
export default function CmsPageExtras({ s }: { s: PageSlots }) {
  if (!s.intro && s.sections.length === 0 && !s.introHi && s.links.length === 0) return null;
  const paras = (t: string) => t.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean);
  return (
    <section className="border-t border-[#D9D4CA] py-16 sm:py-20" aria-label="More about this" data-testid="cms-page-extras">
      <div className="mx-auto max-w-[880px] px-5 text-[1.05rem] leading-relaxed text-[#3D4A5F] sm:px-8">
        {s.intro && paras(s.intro).map((p, i) => <p key={i} className="mt-4 first:mt-0">{p}</p>)}
        {s.sections.map((x) => (
          <div key={x.heading} className="mt-10 first:mt-0">
            <h2 className="font-display text-[1.6rem] font-medium leading-tight tracking-[-0.01em] text-[#12203A]">{x.heading}</h2>
            {paras(x.body).map((p, i) => <p key={i} className="mt-3">{p}</p>)}
          </div>
        ))}
        {s.introHi && (
          <div lang="hi" className="mt-10 rounded-xl bg-[#ECE8DF] p-5">
            {paras(s.introHi).map((p, i) => <p key={i} className="mt-3 first:mt-0">{p}</p>)}
          </div>
        )}
        {s.links.length > 0 && (
          <nav aria-label="Related pages" className="mt-10">
            <h2 className="font-mono text-[0.8rem] tracking-[0.02em] text-[#0E7A70]">RELATED</h2>
            <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
              {s.links.map((l) => <li key={l.path}><Link href={l.path} className="text-[#12203A] underline decoration-[#0E7A70] underline-offset-4 hover:text-[#0E7A70]">{l.text}</Link></li>)}
            </ul>
          </nav>
        )}
      </div>
    </section>
  );
}
