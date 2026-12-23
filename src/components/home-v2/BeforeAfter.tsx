"use client";

// A patient's day on paper versus with Vita: the plainest way to show a hospital owner what
// actually changes. Side by side on large screens; a toggle on phones.

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, X } from "lucide-react";

const ROWS = [
  { when: "Booking", before: "Patient calls around or just turns up and waits.", after: "Vita matches symptoms to the right doctor and books a slot." },
  { when: "Arrival", before: "Forms filled by hand at the counter, then a paper slip.", after: "Details are already in. Reception hands over the token." },
  { when: "Consultation", before: "Doctor writes the prescription by hand while patients wait.", after: "Notes and prescription drafted as the doctor talks; doctor signs." },
  { when: "Scan", before: "Patient carries a slip to radiology; the report comes the next day.", after: "Order reaches radiology at once; AI drafts the report for signing." },
  { when: "Lab", before: "Staff phone the lab to ask if results are ready.", after: "Results land in the record the moment they're approved." },
  { when: "Bill", before: "A separate bill at every counter, totalled by hand.", after: "One bill with every service, ready before the patient asks." },
];

const ease = [0.22, 1, 0.36, 1] as const;

export default function BeforeAfter() {
  const [view, setView] = useState<"before" | "after">("after");
  const reduce = useReducedMotion();

  return (
    <section className="bg-white py-20 sm:py-28" aria-labelledby="ba-title">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="max-w-2xl">
          <h2 id="ba-title" className="font-display text-[2.2rem] font-semibold leading-[1.04] tracking-[-0.03em] text-[#12203A] sm:text-5xl">
            A patient&apos;s day, before and after
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-[#3D4A5F]">
            The same visit for fever and cough, run on paper and run with Vita.
          </p>
        </div>

        {/* phones: switch between the two days */}
        <div role="tablist" aria-label="Compare" className="mt-8 inline-flex rounded-full bg-[#ECE8DF] p-1 lg:hidden">
          {(["before", "after"] as const).map((v) => (
            <button
              key={v}
              role="tab"
              aria-selected={view === v}
              onClick={() => setView(v)}
              className="relative rounded-full px-5 py-2 text-sm font-semibold"
            >
              {view === v && <motion.span layoutId="ba-pill" className={`absolute inset-0 rounded-full ${v === "after" ? "bg-[#0E7A70]" : "bg-[#12203A]"}`} transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
              <span className={`relative ${view === v ? "text-white" : "text-[#3D4A5F]"}`}>{v === "before" ? "On paper" : "With Vita"}</span>
            </button>
          ))}
        </div>

        <div className="mt-6 overflow-hidden rounded-lg border border-[#D9D4CA] lg:mt-12">
          {/* column heads (large screens) */}
          <div className="hidden grid-cols-[10rem_1fr_1fr] bg-[#ECE8DF] text-sm font-semibold lg:grid">
            <span className="px-6 py-4 text-[#5A6578]">Moment</span>
            <span className="border-l border-[#D9D4CA] px-6 py-4 text-[#5A6578]">On paper</span>
            <span className="flex items-center gap-2 border-l border-[#D9D4CA] border border-[#D9D4CA] px-6 py-4 text-[#0E7A70]">With Vita</span>
          </div>
          <ul>
            {ROWS.map((r, i) => (
              <motion.li
                key={r.when}
                initial={reduce ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-8% 0px" }}
                transition={{ duration: 0.45, ease, delay: i * 0.06 }}
                className="grid grid-cols-1 border-t border-[#D9D4CA] first:border-t-0 lg:grid-cols-[10rem_1fr_1fr] lg:first:border-t"
              >
                <span className="px-5 pt-4 font-display text-lg font-semibold text-[#12203A] lg:px-6 lg:py-5">{r.when}</span>

                {/* large screens: both columns */}
                <span className="hidden items-start gap-3 border-l border-[#D9D4CA] px-6 py-5 text-[#5A6578] lg:flex">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#ECE8DF] text-rose-500"><X className="h-3 w-3" strokeWidth={3} /></span>
                  <span className="text-[#5A6578]">{r.before}</span>
                </span>
                <motion.span
                  className="hidden items-start gap-3 border-l border-[#D9D4CA] bg-[#0E7A70]/[0.04] px-6 py-5 lg:flex"
                  initial={reduce ? false : { backgroundColor: "rgba(30,169,155,0)" }}
                  whileInView={{ backgroundColor: "rgba(30,169,155,0.06)" }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.08, duration: 0.6 }}
                >
                  <motion.span
                    initial={reduce ? false : { scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.35 + i * 0.08, type: "spring", stiffness: 500, damping: 20 }}
                    className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#0E7A70] text-white"
                  >
                    <Check className="h-3 w-3" strokeWidth={3.5} />
                  </motion.span>
                  <span className="font-medium text-[#12203A]">{r.after}</span>
                </motion.span>

                {/* phones: the chosen day */}
                <span className="px-5 pb-4 pt-1 lg:hidden">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={view}
                      initial={{ opacity: 0, x: view === "after" ? 16 : -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: view === "after" ? -16 : 16 }}
                      transition={{ duration: 0.25 }}
                      className="flex items-start gap-3"
                    >
                      {view === "after" ? (
                        <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#0E7A70] text-white"><Check className="h-3 w-3" strokeWidth={3.5} /></span>
                      ) : (
                        <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#ECE8DF] text-rose-500"><X className="h-3 w-3" strokeWidth={3} /></span>
                      )}
                      <span className={view === "after" ? "font-medium text-[#12203A]" : "text-[#5A6578]"}>{view === "after" ? r.after : r.before}</span>
                    </motion.span>
                  </AnimatePresence>
                </span>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
