"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { WHATSAPP_DEFAULT } from "@/lib/nav";

// Phones and tablets: Book a demo and WhatsApp stay in reach on every page.
// The spacer keeps the footer's last line from hiding under the bar.
// The 1,000-doctor drive page has its own bar (Join and WhatsApp JOIN), so only the spacer stays there.
export default function MobileCtaBar() {
  const own = usePathname()?.startsWith("/1000-doctors") ?? false;
  return (
    <>
      <div aria-hidden className="h-[5.25rem] lg:hidden" />
      {!own && (
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#D9D4CA] bg-white/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-xl lg:hidden">
        <div className="mx-auto grid max-w-xl grid-cols-2 gap-2.5">
          <Link
            href="/contact"
            data-track="bar_demo"
            className="flex h-12 items-center justify-center rounded-[4px] bg-[#12203A] font-medium text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E7A70]"
          >
            Book a demo
          </Link>
          <a
            href={WHATSAPP_DEFAULT}
            target="_blank"
            rel="noopener noreferrer"
            data-track="bar_whatsapp"
            className="flex h-12 items-center justify-center rounded-[4px] border border-[#C9C2B4] bg-white font-medium text-[#12203A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E7A70]"
          >
            WhatsApp
          </a>
        </div>
      </div>
      )}
    </>
  );
}
