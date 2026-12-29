"use client";

// A clickable tour over one real product screen (demo patients only): numbered dots on the screen, the same
// steps listed beside it, and Back / Next. Every step is also in the page text for readers and crawlers.

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

export type TourSpot = { x: number; y: number; label: string; who: string; title: string; body: string };
export type Tour = { img: string; w: number; h: number; alt: string; caption: string; spots: TourSpot[] };

const ring = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B6FCC]";

export default function HotspotTour({ tour, name }: { tour: Tour; name: string }) {
  const [i, setI] = useState(0);
  const n = tour.spots.length;
  const go = (k: number) => setI((k + n) % n);
  const cur = tour.spots[i];
  return (
    <div className="grid gap-6 lg:grid-cols-[1.7fr_1fr] lg:gap-8">
      <figure className="m-0 overflow-hidden rounded-[24px] border border-[#DFE4E8] bg-white shadow-[0_30px_60px_-34px_rgba(10,26,47,0.35)]">
        <div className="relative">
          <Image src={tour.img} alt={tour.alt} width={tour.w} height={tour.h} sizes="(min-width:1024px) 760px, 100vw" className="h-auto w-full" />
          {tour.spots.map((s, k) => (
            <button
              key={s.label}
              type="button"
              aria-label={`Step ${k + 1}: ${s.label}`}
              aria-pressed={k === i}
              onClick={() => go(k)}
              style={{ left: `${s.x}%`, top: `${s.y}%` }}
              className={cn(
                "absolute grid h-9 w-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-white text-sm font-semibold text-white shadow-lg transition-transform sm:h-11 sm:w-11",
                ring,
                k === i ? "scale-110 bg-[#0B6FCC] ring-8 ring-[#0B6FCC]/25" : "bg-[#0A1A2F] hover:scale-105"
              )}
            >
              {k + 1}
            </button>
          ))}
        </div>
        <figcaption className="border-t border-[#DFE4E8] px-4 py-2.5 text-xs text-[#55626E]">{tour.caption}</figcaption>
      </figure>

      <div className="flex flex-col gap-5">
        <div className="rounded-[24px] bg-white p-6" aria-live="polite">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#0B6FCC]">Step {i + 1} of {n} · {cur.who}</p>
          <h3 className="mt-2 font-display text-[1.5rem] font-semibold leading-tight text-[#0A1A2F]">{cur.title}</h3>
          <p className="mt-3 leading-relaxed text-[#2B3850]">{cur.body}</p>
          <div className="mt-5 flex gap-2">
            <button type="button" onClick={() => go(i - 1)} className={cn("h-12 flex-1 rounded-full border border-[#0A1A2F] font-medium text-[#0A1A2F] hover:bg-[#DFE4E8]", ring)}>← Back</button>
            <button type="button" onClick={() => go(i + 1)} className={cn("h-12 flex-1 rounded-full bg-[#0A1A2F] font-semibold text-white hover:bg-[#0E1F3D]", ring)}>Next step →</button>
          </div>
        </div>
        <ol className="rounded-[24px] bg-white px-3 py-2" aria-label={`${name} tour steps`}>
          {tour.spots.map((s, k) => (
            <li key={s.label}>
              <button
                type="button"
                onClick={() => go(k)}
                className={cn("flex min-h-11 w-full items-center gap-3 rounded-2xl px-3 text-left text-[0.95rem]", ring, k === i ? "bg-[#EAF3FC] font-semibold text-[#0A1A2F]" : "text-[#3D4A5F] hover:bg-[#F4F7FA]")}
              >
                <span className={cn("grid h-6 w-6 shrink-0 place-items-center rounded-full text-xs font-semibold", k === i ? "bg-[#0B6FCC] text-white" : "bg-[#DFE4E8] text-[#0A1A2F]")}>{k + 1}</span>
                {s.label}
              </button>
            </li>
          ))}
        </ol>
      </div>

      <div className="sr-only">
        {tour.spots.map((s, k) => <p key={s.label}>Step {k + 1}, {s.who}: {s.title}. {s.body}</p>)}
      </div>
    </div>
  );
}
