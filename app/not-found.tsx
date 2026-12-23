"use client";

import Image from "next/image";
import Link from "next/link";
import AnalyticsTracker from "@/components/AnalyticsTracker";

export default function NotFound() {
  return (
    <main className="grid min-h-[80vh] place-items-center px-5 py-16">
      <AnalyticsTracker title="Page Not Found - NexEagle" />
      <div className="max-w-md text-center">
        <Image src="/assets/vita/vita-sleep.webp" alt="Vita asleep" width={641} height={640} priority className="mx-auto h-auto w-[220px]" />
        <h1 className="mt-6 font-display text-4xl font-medium tracking-[-0.015em] text-[#12203A]">This page doesn&apos;t exist</h1>
        <p className="mt-3 text-lg text-[#3D4A5F]">The link may be old or mistyped. Vita is taking a nap here, but everything else is wide awake.</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className="inline-flex h-12 items-center justify-center rounded-[4px] bg-[#12203A] px-6 font-medium text-white hover:bg-[#1D3050]">Go to the homepage</Link>
          <Link href="/contact" className="inline-flex h-12 items-center justify-center rounded-[4px] border border-[#C9C2B4] px-6 font-medium text-[#12203A] hover:border-[#12203A]">Contact us</Link>
        </div>
      </div>
    </main>
  );
}
