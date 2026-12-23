import Image from "next/image";
import Link from "next/link";

// Standard header for inner pages: breadcrumb, eyebrow, H1, intro, optional actions and Vita pose.
export default function PageHero({
  crumb,
  eyebrow,
  title,
  intro,
  actions,
  pose,
}: {
  crumb: string;
  eyebrow?: string;
  title: string;
  intro: string;
  actions?: React.ReactNode;
  pose?: { src: string; w: number; h: number; alt: string };
}) {
  // Direction B: a mono label line (where you are, then what this is), a serif headline, the intro beside it on wide
  // screens, and Vita standing at the right edge on the rule, not as a centrepiece.
  return (
    <section className="relative border-b border-[#D9D4CA]" aria-labelledby="page-title">
      <div className="mx-auto grid max-w-[1280px] gap-x-6 gap-y-8 px-5 pb-12 pt-10 sm:px-8 lg:grid-cols-12 lg:px-10 lg:pb-16 lg:pt-16">
        <div className="lg:col-span-7">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 font-mono text-[0.8rem] uppercase tracking-[0.04em] text-[#5A6578]">
            <Link href="/" className="-my-2 inline-block py-2 hover:text-[#12203A]">Home</Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#12203A]">{crumb}</span>
            {eyebrow && eyebrow !== crumb && <><span aria-hidden="true">·</span><span className="text-[#0E7A70]">{eyebrow}</span></>}
          </nav>
          <h1 id="page-title" className="mt-6 max-w-[46rem] font-display text-[2.5rem] font-medium leading-[1.04] tracking-[-0.022em] text-[#12203A] sm:text-[3.3rem] xl:text-[3.9rem]">
            {title}
          </h1>
        </div>
        <div className={`relative flex flex-col justify-end gap-7 lg:col-span-5 lg:pl-6 ${pose ? "lg:pr-[132px] xl:pr-[144px]" : ""}`}>
          <p className="max-w-[34rem] text-[1.05rem] leading-relaxed text-[#3D4A5F] sm:text-lg">{intro}</p>
          {actions && <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">{actions}</div>}
          {pose && (
            <Image src={pose.src} alt={pose.alt} width={pose.w} height={pose.h} priority sizes="120px"
              className="pointer-events-none absolute bottom-0 right-0 hidden h-auto w-[104px] lg:block xl:w-[120px]" />
          )}
        </div>
      </div>
    </section>
  );
}

export const btnPrimary = "inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-[4px] bg-[#12203A] px-6 font-medium !text-[#F5F3EE] transition-colors hover:bg-[#1D3050] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E7A70]";
export const btnSecondary = "inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-[4px] border border-[#12203A] bg-transparent px-6 font-medium text-[#12203A] transition-colors hover:bg-[#12203A] hover:!text-[#F5F3EE] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E7A70]";
export { WHATSAPP_URL as WHATSAPP } from "@/lib/nav";
