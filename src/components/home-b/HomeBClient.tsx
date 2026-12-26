"use client";

// Direction B (Dec 2026): the interactive parts of the home page. Each one renders every option in the
// server HTML as well (hidden visually until chosen), so search engines and AI crawlers read all of it.

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

const ring = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7CE3D0]";

/* ---------- Hero: one patient's day, seen by each person who touches it ---------- */

export type Role = { name: string; steps: { t: string; x: string }[] };

export function RoleStory({ roles }: { roles: Role[] }) {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();
  const r = roles[i];
  return (
    <div className="min-w-0 rounded-[28px] border border-white/25 bg-white/10 p-5 text-white backdrop-blur-xl sm:p-6">
      <div className="flex items-center gap-3">
        <Image src="/assets/vita/vita-present.webp" alt="" width={753} height={760} className="h-10 w-10 object-contain" />
        <p className="font-display text-lg font-semibold !text-white">Watch one patient&apos;s day as</p>
      </div>
      <div role="tablist" aria-label="Whose view" className="mt-4 flex gap-2 overflow-x-auto pb-1">
        {roles.map((x, k) => (
          <button
            key={x.name}
            type="button"
            role="tab"
            id={`role-tab-${k}`}
            aria-selected={k === i}
            aria-controls="role-panel"
            onClick={() => setI(k)}
            className={cn(
              "h-11 shrink-0 rounded-full border px-4 text-sm font-medium transition-colors",
              ring,
              k === i ? "border-[#7CE3D0] bg-[#7CE3D0] text-[#0A1A2F]" : "border-white/35 text-white hover:bg-white/10"
            )}
          >
            {x.name}
          </button>
        ))}
      </div>
      <div id="role-panel" role="tabpanel" aria-labelledby={`role-tab-${i}`} className="mt-4 min-h-[16.5rem]">
        <AnimatePresence mode="wait">
          <motion.ol
            key={r.name}
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: 0.25 }}
            className="flex flex-col gap-2.5"
          >
            {r.steps.map((s, k) => (
              <motion.li
                key={s.x}
                initial={reduce ? false : { opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: reduce ? 0 : 0.08 * k }}
                className="flex gap-3 rounded-2xl bg-[#061224]/60 px-4 py-3"
              >
                <span className="w-12 shrink-0 pt-0.5 text-xs font-semibold text-[#7CE3D0]">{s.t}</span>
                <span className="text-[0.95rem] leading-snug text-white">{s.x}</span>
              </motion.li>
            ))}
          </motion.ol>
        </AnimatePresence>
      </div>
      <p className="mt-3 text-xs !text-[#B9C7D6]">A demo patient. Vita is an AI assistant; doctors check and sign.</p>
      {/* Every view in the page's text, for readers and crawlers. */}
      <div className="sr-only">
        {roles.map((x) => (
          <div key={x.name}>
            <p>As {x.name.toLowerCase()}:</p>
            <ol>{x.steps.map((s) => <li key={s.x}>{s.t} {s.x}</li>)}</ol>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- "Pick your place in healthcare": tall colour tabs ---------- */

export type Audience = {
  t: string; p: string; color: string; tag: string; line: string; facts: string[];
  cta: { text: string; href: string }; price: string; img: string; alt: string; w: number; h: number;
};

export function AudienceTabs({ items }: { items: Audience[] }) {
  const [i, setI] = useState(0);
  const a = items[i];
  return (
    <div>
      <div role="tablist" aria-label="What you run" className="-mx-5 flex items-end gap-2 overflow-x-auto px-5 pb-0 sm:mx-0 sm:px-0">
        {items.map((x, k) => (
          <button
            key={x.t}
            type="button"
            role="tab"
            id={`aud-tab-${k}`}
            aria-selected={k === i}
            aria-controls="aud-panel"
            onClick={() => setI(k)}
            style={{ backgroundColor: x.color }}
            className={cn(
              "flex min-w-[10.5rem] flex-1 flex-col justify-end rounded-t-[24px] px-5 py-4 text-left text-white transition-[height] duration-300",
              ring,
              k === i ? "h-[7.5rem]" : "h-24"
            )}
          >
            <span className="font-display text-[1.15rem] font-semibold leading-tight !text-white">{x.t}</span>
            <span className="mt-0.5 text-[0.8rem] !text-white/90">{x.p}</span>
          </button>
        ))}
      </div>
      <div
        id="aud-panel"
        role="tabpanel"
        aria-labelledby={`aud-tab-${i}`}
        className="grid gap-8 rounded-b-[28px] rounded-tr-[28px] bg-white p-6 shadow-[0_30px_60px_-30px_rgba(10,26,47,0.25)] sm:p-9 lg:grid-cols-[1fr_1.35fr]"
      >
        <div>
          <span className="inline-block rounded-full bg-[#EAF2F1] px-3 py-1.5 text-[0.8rem] font-semibold text-[#0E7A70]">{a.tag}</span>
          <h3 className="mt-4 font-display text-[1.7rem] font-semibold leading-tight text-[#0A1A2F] sm:text-[2rem]">{a.line}</h3>
          <ul className="mt-5 flex flex-col gap-3">
            {a.facts.map((f) => (
              <li key={f} className="flex gap-2.5 text-[1rem] leading-snug text-[#2B3850]">
                <Check aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-[#0E7A70]" />
                {f}
              </li>
            ))}
          </ul>
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <Link href={a.cta.href} className={cn("inline-flex h-12 items-center rounded-full bg-[#0A1A2F] px-6 font-semibold !text-white hover:bg-[#14294A]", ring)}>
              {a.cta.text}
            </Link>
            <span className="text-[0.95rem] font-semibold text-[#0A1A2F]">{a.price}</span>
          </div>
        </div>
        <figure className="m-0 overflow-hidden rounded-[20px] border border-[#DCE4EA] bg-[#F4F7F9]">
          <Image key={a.img} src={a.img} alt={a.alt} width={a.w} height={a.h} sizes="(min-width:1024px) 680px, 100vw" className="h-auto w-full" />
          <figcaption className="px-4 py-2.5 text-xs text-[#5A6578]">Real screen, demo patients</figcaption>
        </figure>
      </div>
      <div className="sr-only">
        {items.map((x) => (
          <div key={x.t}>
            <p>{x.t}: {x.line}. {x.facts.join(". ")}. {x.price}.</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- One patient record, left to right ---------- */

export type RecordStep = { name: string; app: string; line: string };

export function RecordStepper({ steps }: { steps: RecordStep[] }) {
  const [i, setI] = useState(0);
  return (
    <div>
      <ol className="-mx-5 flex snap-x gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:px-0">
        {steps.map((s, k) => (
          <li key={s.name} className="min-w-[8.5rem] flex-1 snap-start">
            <button
              type="button"
              aria-pressed={k === i}
              onClick={() => setI(k)}
              className={cn(
                "w-full rounded-[18px] border px-4 py-3 text-left transition-colors",
                "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E7A70]",
                k === i ? "border-[#0A1A2F] bg-[#0A1A2F] text-white" : "border-[#D3DCE6] bg-white text-[#0A1A2F] hover:border-[#0A1A2F]"
              )}
            >
              <span className={cn("block text-xs", k === i ? "!text-white/80" : "text-[#5A6578]")}>{k + 1} · {s.app}</span>
              <span className={cn("mt-1 block font-display text-[1.1rem] font-semibold", k === i ? "!text-white" : "text-[#0A1A2F]")}>{s.name} →</span>
            </button>
          </li>
        ))}
      </ol>
      <p className="mt-2 text-sm text-[#5A6578] lg:hidden" aria-hidden>Swipe to see all eight steps →</p>
      <div className="mt-3 flex flex-wrap items-baseline gap-x-5 gap-y-1 rounded-[22px] bg-white px-6 py-5" aria-live="polite">
        <span className="font-display text-[1.35rem] font-semibold text-[#0A1A2F]">{steps[i].name}</span>
        <span className="flex-1 text-[1rem] text-[#2B3850]">{steps[i].line}</span>
      </div>
      <ol className="sr-only">
        {steps.map((s) => <li key={s.name}>{s.name} ({s.app}): {s.line}</li>)}
      </ol>
    </div>
  );
}
