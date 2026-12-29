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
        <h1 className="mt-6 font-display text-4xl font-medium tracking-[-0.015em] text-[#0A1A2F]">This page doesn&apos;t exist</h1>
        <p className="mt-3 text-lg text-[#3D4A5F]">The link may be old or mistyped. Vita is taking a nap here, but everything else is wide awake.</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className="inline-flex h-12 items-center justify-center rounded-[4px] bg-[#0A1A2F] px-6 font-medium text-white hover:bg-[#0E1F3D]">Go to the homepage</Link>
          <Link href="/contact" className="inline-flex h-12 items-center justify-center rounded-[4px] border border-[#B9C3CC] px-6 font-medium text-[#0A1A2F] hover:border-[#0A1A2F]">Contact us</Link>
        </div>
      </div>
    </main>
  );
}
