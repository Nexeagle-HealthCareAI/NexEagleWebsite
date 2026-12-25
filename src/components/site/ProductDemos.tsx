"use client";

// Small, honest product demos for the product pages. Sample data only; each plays once when it
// scrolls into view and ends on an action a person takes (sign, approve, dispense).

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, animate, motion, useInView, useMotionValue, useReducedMotion, useTransform } from "framer-motion";
import { AlertTriangle, Check } from "lucide-react";

const ease = [0.22, 1, 0.36, 1] as const;

function useTyped(text: string, start: boolean, delay = 0, step = 3, ms = 24) {
  const reduce = useReducedMotion();
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!start) return;
    if (reduce) { setN(text.length); return; }
    let id: ReturnType<typeof setInterval>;
    const t = setTimeout(() => {
      let i = 0;
      id = setInterval(() => { i += step; setN(Math.min(i, text.length)); if (i >= text.length) clearInterval(id); }, ms);
    }, delay);
    return () => { clearTimeout(t); clearInterval(id); };
  }, [start, reduce, text, delay, step, ms]);
  return n;
}

/* 1HMS: the AI scribe listens, drafts the prescription, the doctor signs */
const RX = "Diagnosis: Lower respiratory tract infection.\nRx: Amoxicillin 500 mg, 1-0-1 for 5 days. Paracetamol 650 mg if fever. Steam inhalation twice daily.\nOrders: Chest X-ray PA, CBC.\nReview after 5 days.";

export function ScribeDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, margin: "-15% 0px" });
  const n = useTyped(RX, seen, 2200, 3, 22);
  const done = n >= RX.length;
  const [signed, setSigned] = useState(false);
  return (
    <MotionConfig reducedMotion="user">
      <div ref={ref} className="space-y-4 p-5">
        <div className="flex items-center gap-3 rounded-lg bg-[#0E7A70]/8 px-4 py-3">
          <div className="flex h-8 flex-1 items-center gap-[3px]">
            {Array.from({ length: 34 }).map((_, k) => (
              <motion.span key={k} className="w-[3px] rounded-full bg-[#0E7A70]" animate={done ? { height: 4 } : { height: [4, 6 + ((k * 7) % 24), 4] }} transition={done ? { duration: 0.3 } : { duration: 0.7 + (k % 5) * 0.12, repeat: Infinity, ease: "easeInOut", delay: (k % 7) * 0.05 }} />
            ))}
          </div>
          <span className="shrink-0 text-xs font-medium text-[#0E7A70]">{done ? "Consultation captured" : "Listening to the consultation…"}</span>
        </div>
        <div className="rounded-lg border border-[#D9D4CA] bg-white p-4">
          <div className="flex items-center justify-between">
            <p className="font-display font-medium text-[#12203A]">Prescription draft</p>
            <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${signed ? "bg-[#ECE8DF] text-emerald-700" : "bg-[#ECE8DF] text-[#0E7A70]"}`}>{signed ? "Signed and sent" : done ? "Ready for review" : "Drafting…"}</span>
          </div>
          <p className="mt-3 min-h-[8.5rem] whitespace-pre-line text-[0.9rem] leading-relaxed text-[#2B3850]" aria-live="polite">
            {RX.slice(0, n)}
            {n > 0 && !done && <span className="ml-0.5 inline-block h-4 w-[2px] translate-y-0.5 animate-pulse bg-[#0E7A70]" />}
          </p>
        </div>
        <button type="button" disabled={!done} onClick={() => setSigned((v) => !v)} className="h-11 w-full rounded-[4px] bg-[#12203A] text-sm font-medium text-white transition-[opacity,background-color] hover:bg-[#1D3050] disabled:opacity-40">
          {signed ? "Undo" : "Sign as Dr. Kumar and send on WhatsApp"}
        </button>
        <p className="text-center text-xs text-[#5A6578]">Sample consultation. The doctor always reviews before signing.</p>
      </div>
    </MotionConfig>
  );
}

/* 1Lab: values arrive from the analyser, abnormal ones are flagged, the pathologist approves */
const RESULTS = [
  { t: "Haemoglobin", v: 10.2, u: "g/dL", ref: "12–15", low: 12, high: 15 },
  { t: "WBC count", v: 13800, u: "/µL", ref: "4,000–11,000", low: 4000, high: 11000 },
  { t: "Platelets", v: 240000, u: "/µL", ref: "1.5–4.5 lakh", low: 150000, high: 450000 },
  { t: "Fasting glucose", v: 128, u: "mg/dL", ref: "70–100", low: 70, high: 100 },
];

function Value({ to, play, delay, className }: { to: number; play: boolean; delay: number; className?: string }) {
  const mv = useMotionValue(0);
  const txt = useTransform(mv, (v) => (to > 1000 ? Math.round(v).toLocaleString("en-IN") : v.toFixed(to % 1 ? 1 : 0)));
  useEffect(() => {
    if (!play) return;
    const c = animate(mv, to, { duration: 0.9, delay, ease: "easeOut" });
    return () => c.stop();
  }, [play, to, delay, mv]);
  return <motion.span className={className}>{txt}</motion.span>;
}

export function LabDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, margin: "-15% 0px" });
  const [approved, setApproved] = useState(false);
  return (
    <MotionConfig reducedMotion="user">
      <div ref={ref} className="space-y-4 p-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-[#5A6578]">Sample LB-2291, from the analyser</p>
            <p className="font-display text-lg font-medium text-[#12203A]">CBC + fasting glucose</p>
          </div>
          <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${approved ? "bg-[#ECE8DF] text-emerald-700" : "bg-[#ECE8DF] text-amber-700"}`}>{approved ? "Approved, sent to doctor" : "Awaiting pathologist"}</span>
        </div>
        <div className="overflow-hidden rounded-lg border border-[#D9D4CA] bg-white">
          {RESULTS.map((r, i) => {
            const bad = r.v < r.low || r.v > r.high;
            return (
              <motion.div key={r.t} initial={{ opacity: 0, x: 10 }} animate={seen ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.3 + i * 0.35 }} className={`grid grid-cols-[1.3fr_1fr_1fr] items-center gap-2 px-4 py-3 text-sm ${i ? "border-t border-[#E4DFD5]" : ""}`}>
                <span className="font-medium text-[#12203A]">{r.t}</span>
                <span className={`flex items-center gap-1.5 ${bad ? "font-semibold text-rose-600" : "text-[#2B3850]"}`}>
                  <Value to={r.v} play={seen} delay={0.3 + i * 0.35} className={bad ? "font-semibold text-rose-600" : "text-[#2B3850]"} /> <span className="text-xs text-[#8A93A3]">{r.u}</span>
                  {bad && (
                    <motion.span initial={{ scale: 0 }} animate={seen ? { scale: [0, 1.3, 1] } : {}} transition={{ delay: 1.3 + i * 0.35 }}>
                      <AlertTriangle className="h-3.5 w-3.5" />
                    </motion.span>
                  )}
                </span>
                <span className="text-xs text-[#8A93A3]">{r.ref}</span>
              </motion.div>
            );
          })}
        </div>
        <motion.p initial={{ opacity: 0 }} animate={seen ? { opacity: 1 } : {}} transition={{ delay: 2.4 }} className="rounded-md bg-[#ECE8DF] px-3 py-2 text-xs text-rose-700">
          Vita flagged 3 values outside the reference range and will notify Dr. Kumar on approval.
        </motion.p>
        <button type="button" onClick={() => setApproved((v) => !v)} className="h-11 w-full rounded-[4px] bg-[#12203A] text-sm font-medium text-white hover:bg-[#1D3050]">
          {approved ? "Undo approval" : "Approve as pathologist"}
        </button>
      </div>
    </MotionConfig>
  );
}

/* 1Pharma: the prescription is waiting, stock is checked, expiring batches are flagged */
export function StockDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, margin: "-15% 0px" });
  const [dispensed, setDispensed] = useState(false);
  const items = [
    { n: "Amoxicillin 500 mg", q: "10 caps", b: "Batch AMX-2241, exp. Mar 2027", ok: true },
    { n: "Paracetamol 650 mg", q: "10 tabs", b: "Batch PCM-0912, exp. Jan 2027", ok: true },
    { n: "Cough syrup 100 ml", q: "1 bottle", b: "Batch CS-117 expires in 20 days: dispense this one first", ok: false },
  ];
  return (
    <MotionConfig reducedMotion="user">
      <div ref={ref} className="space-y-4 p-5">
        <motion.div initial={{ opacity: 0, y: -10 }} animate={seen ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.4 }} className="flex items-center justify-between rounded-lg bg-[#12203A] px-4 py-3 text-white">
          <span className="text-sm text-white">New prescription from Dr. Kumar, token A-14</span>
          <span className="rounded-full bg-white/15 px-2 py-0.5 text-[11px] text-white">just now</span>
        </motion.div>
        <ul className="space-y-2">
          {items.map((it, i) => (
            <motion.li key={it.n} initial={{ opacity: 0, x: -10 }} animate={seen ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.6 + i * 0.45, ease }} className="flex items-start justify-between gap-3 rounded-md border border-[#12203A] bg-transparent px-4 py-3">
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[#12203A]">{it.n} <span className="font-normal text-[#5A6578]">· {it.q}</span></p>
                <p className={`mt-0.5 text-xs ${it.ok ? "text-[#5A6578]" : "text-amber-700"}`}>{it.b}</p>
              </div>
              <motion.span initial={{ scale: 0 }} animate={seen ? { scale: 1 } : {}} transition={{ delay: 0.9 + i * 0.45, type: "spring", stiffness: 500, damping: 20 }} className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full text-white ${it.ok ? "bg-[#0E7A70]" : "bg-amber-500"}`}>
                {it.ok ? <Check className="h-3 w-3" strokeWidth={3.5} /> : <AlertTriangle className="h-3 w-3" />}
              </motion.span>
            </motion.li>
          ))}
        </ul>
        <motion.div initial={{ opacity: 0 }} animate={seen ? { opacity: 1 } : {}} transition={{ delay: 2.4 }} className="flex items-center justify-between rounded-md bg-[#ECE8DF] px-4 py-2.5 text-sm">
          <span className="text-[#3D4A5F]">Added to the patient&apos;s bill</span>
          <span className="font-display font-medium text-[#0E7A70]">₹486</span>
        </motion.div>
        <p className="text-center text-xs text-[#5A6578]">Sample prescription. The pharmacist checks every item before dispensing.</p>
        <button type="button" onClick={() => setDispensed((v) => !v)} className="h-11 w-full rounded-[4px] bg-[#12203A] text-sm font-medium text-white hover:bg-[#1D3050]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span key={String(dispensed)} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} className="inline-block text-white">
              {dispensed ? "Dispensed, stock updated" : "Dispense"}
            </motion.span>
          </AnimatePresence>
        </button>
      </div>
    </MotionConfig>
  );
}

/* Doctor Dekho: the patient describes symptoms, Vita suggests the specialty, the patient books a slot */
const SYMPTOMS = "Fever and cough for 3 days, chest hurts when I breathe";
const DOCS = [
  { name: "Dr. A. Kumar", spec: "General physician", fee: "₹400", slots: ["11:30", "12:00", "4:30"] },
  { name: "Dr. S. Rahman", spec: "General physician", fee: "₹350", slots: ["5:00", "5:30"] },
];

export function BookingDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, margin: "-15% 0px" });
  const n = useTyped(SYMPTOMS, seen, 600, 2, 30);
  const typed = n >= SYMPTOMS.length;
  const [booked, setBooked] = useState(false);
  return (
    <MotionConfig reducedMotion="user">
      <div ref={ref} className="space-y-4 p-5">
        <div className="rounded-lg border border-[#12203A] bg-transparent px-4 py-3">
          <p className="text-xs text-[#5A6578]">Patient, on Doctor Dekho</p>
          <p className="mt-1 min-h-[2.75rem] text-[0.95rem] leading-snug text-[#12203A]" aria-live="polite">
            {SYMPTOMS.slice(0, n)}
            {n > 0 && !typed && <span className="ml-0.5 inline-block h-4 w-[2px] translate-y-0.5 animate-pulse bg-[#1278b5]" />}
          </p>
        </div>
        <motion.p initial={{ opacity: 0, y: 6 }} animate={typed ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.3, ease }} className="rounded-md bg-[#1278b5]/8 px-3 py-2 text-sm text-[#0e4f7a]">
          Vita suggests a <span className="font-semibold">general physician</span>, to be seen today.
        </motion.p>
        <div className="space-y-2">
          {DOCS.map((d, i) => (
            <motion.div key={d.name} initial={{ opacity: 0, x: 10 }} animate={typed ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.8 + i * 0.3, ease }} className="rounded-lg border border-[#D9D4CA] bg-white p-3.5">
              <div className="flex items-baseline justify-between gap-2">
                <p className="font-display font-medium text-[#12203A]">{d.name}</p>
                <span className="text-sm text-[#3D4A5F]">{d.fee}</span>
              </div>
              <p className="text-xs text-[#5A6578]">{d.spec}, open today</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {d.slots.map((s, k) => {
                  const chosen = booked && i === 0 && k === 0;
                  return (
                    <span key={s} className={`rounded-lg border px-2.5 py-1 text-xs font-medium ${chosen ? "border-[#0E7A70] bg-[#0E7A70] text-white" : "border-[#D9D4CA] text-[#3D4A5F]"}`}>{s}</span>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
        <AnimatePresence>
          {booked && (
            <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="flex items-center gap-2 overflow-hidden rounded-md bg-[#ECE8DF] px-3 py-2 text-sm text-emerald-800">
              <Check className="h-4 w-4 shrink-0" strokeWidth={3} />
              Booked at 11:30. Confirmation and directions sent on WhatsApp, and the clinic sees it in its OPD list.
            </motion.p>
          )}
        </AnimatePresence>
        <button type="button" disabled={!typed} onClick={() => setBooked((v) => !v)} className="h-11 w-full rounded-[4px] bg-[#12203A] text-sm font-medium text-white transition-[opacity,background-color] hover:bg-[#1D3050] disabled:opacity-40">
          {booked ? "Undo" : "Book Dr. Kumar at 11:30"}
        </button>
        <p className="text-center text-xs text-[#5A6578]">Sample booking. Doctors, fees and timings are examples.</p>
      </div>
    </MotionConfig>
  );
}

/* NexMarket: enquiries from every channel land on one board; the reply is drafted in the patient's
   language and a person approves it. Demo data only, no names. */
const LEADS = [
  { src: "WhatsApp", from: "Google ad", ask: "Pathri ka dard, doctor kab milenge?", place: "Katihar", stage: "New" },
  { src: "Instagram", from: "Lead form", ask: "Prostate check-up ka kharcha?", place: "Purnea", stage: "Contacted" },
  { src: "Google Maps", from: "Call", ask: "Asked for OPD timings", place: "Kishanganj", stage: "Booked" },
  { src: "Field agent", from: "Village visit", ask: "Elderly patient, urine problem", place: "Araria", stage: "Arrived" },
];
const STAGE: Record<string, string> = {
  New: "bg-[#ECE8DF] text-[#12203A]",
  Contacted: "bg-[#ECE8DF] text-amber-700",
  Booked: "bg-[#ECE8DF] text-[#0E7A70]",
  Arrived: "bg-[#0E7A70] text-white",
};

export function LeadsDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, margin: "-15% 0px" });
  const [sent, setSent] = useState(false);
  return (
    <MotionConfig reducedMotion="user">
      <div ref={ref} className="space-y-4 p-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-[#5A6578]">Today&apos;s enquiries, every channel</p>
            <p className="font-display text-lg font-medium text-[#12203A]">Leads board</p>
          </div>
          <span className="rounded-full bg-[#ECE8DF] px-2.5 py-0.5 text-xs font-semibold text-[#5A6578]">Demo data</span>
        </div>
        <div className="overflow-hidden rounded-lg border border-[#D9D4CA] bg-white">
          {LEADS.map((l, i) => (
            <motion.div key={l.ask} initial={{ opacity: 0, x: 10 }} animate={seen ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.3 + i * 0.35 }}
              className={`grid grid-cols-[1fr_auto] items-center gap-2 px-4 py-3 text-sm ${i ? "border-t border-[#E4DFD5]" : ""}`}>
              <span className="min-w-0">
                <span className="block truncate font-medium text-[#12203A]">{l.ask}</span>
                <span className="block text-xs text-[#8A93A3]">{l.src} · {l.from} · {l.place}</span>
              </span>
              <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${i === 0 && sent ? STAGE.Contacted : STAGE[l.stage]}`}>{i === 0 && sent ? "Contacted" : l.stage}</span>
            </motion.div>
          ))}
        </div>
        <motion.div initial={{ opacity: 0 }} animate={seen ? { opacity: 1 } : {}} transition={{ delay: 2 }} className="rounded-md bg-[#ECE8DF] px-3 py-2 text-xs text-[#2B3850]">
          <span className="font-semibold text-[#12203A]">Drafted reply, in Hindi: </span>
          Namaste, doctor Mangal aur Shukravar ko OPD mein milte hain. Kaunsa din theek rahega?
        </motion.div>
        <button type="button" onClick={() => setSent((v) => !v)} className="h-11 w-full rounded-[4px] bg-[#12203A] text-sm font-medium text-white hover:bg-[#1D3050]">
          {sent ? "Undo" : "Approve and send on WhatsApp"}
        </button>
      </div>
    </MotionConfig>
  );
}
