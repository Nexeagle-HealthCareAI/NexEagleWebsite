import Link from "next/link";
import { WHATSAPP_DEFAULT } from "@/lib/nav";

// Phones and tablets: Book a demo and WhatsApp stay in reach on every page.
// The spacer keeps the footer's last line from hiding under the bar.
export default function MobileCtaBar() {
  return (
    <>
      <div aria-hidden className="h-[5.25rem] lg:hidden" />
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-xl lg:hidden">
        <div className="mx-auto grid max-w-xl grid-cols-2 gap-2.5">
          <Link
            href="/contact"
            data-track="bar_demo"
            className="flex h-12 items-center justify-center rounded-xl bg-[#0e2343] font-semibold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1ea99b]"
          >
            Book a demo
          </Link>
          <a
            href={WHATSAPP_DEFAULT}
            target="_blank"
            rel="noopener noreferrer"
            data-track="bar_whatsapp"
            className="flex h-12 items-center justify-center rounded-xl border border-slate-300 bg-white font-semibold text-[#0e2343] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1ea99b]"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </>
  );
}
