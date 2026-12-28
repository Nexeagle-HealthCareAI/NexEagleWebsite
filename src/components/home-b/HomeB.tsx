// Direction B home page (Dec 2026): a photo hero with a floating menu, one highlighted phrase, tall colour tabs,
// a deep navy panel and rounded cards. Server components; the interactive parts live in HomeBClient.

import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, Download, PenLine, Users } from "lucide-react";
import { getSiteContent, homeNumbers } from "@/lib/siteContent";
import { WHATSAPP_DEFAULT, WHATSAPP_URL } from "@/lib/nav";
import { PRICES } from "@/lib/pricing";
import { AudienceTabs, RecordStepper, type Audience, type RecordStep } from "./HomeBClient";
import { HeroVideo, type JourneyStep } from "./HeroVideo";

const wrap = "mx-auto max-w-[1240px] px-5 sm:px-8";
const ring = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3CE0A0]";
const eyebrow = "text-[0.95rem] font-semibold text-[#0B6FCC]";
const h2 = "font-display text-[2.2rem] font-semibold leading-[1.08] tracking-[-0.02em] text-[#0A1A2F] sm:text-[2.9rem]";

const AUDIENCES: Audience[] = [
  { t: "Hospitals", p: `1HMS · ${PRICES.hms.label} a year`, color: "#0B6FCC", tag: "1HMS · Hospital software and EMR",
    line: "Front desk, wards, pharmacy and billing on one patient record",
    facts: ["Patients booked online arrive already registered", "The AI scribe drafts notes for the doctor to sign", "Every service lands on the bill"],
    cta: { text: "Tour 1HMS", href: "/solutions/1hms#tour" }, price: `${PRICES.hms.label} a year + GST, up to 100 beds`,
    img: "/assets/screens/1hms-opd-queue.webp", alt: "1HMS OPD queue with five demo patients", w: 1288, h: 827 },
  { t: "Clinics", p: "1HMS · Doctor Dekho", color: "#0A1A2F", tag: "For doctors and clinics",
    line: "Spend the consultation with your patient, not the keyboard",
    facts: ["E-prescriptions in Hindi or English", "Patients find and book you on Doctor Dekho", "No fee to appear on Doctor Dekho"],
    cta: { text: "See it for clinics", href: "/for/doctors" }, price: `1HMS up to ${PRICES.hms.label} a year + GST`,
    img: "/assets/screens/1hms-consultation.webp", alt: "1HMS consultation screen with a demo patient", w: 916, h: 467 },
  { t: "Diagnostic centres", p: `1Rad · ${PRICES.rad.label} a year`, color: "#085AA8", tag: "1Rad · Cloud PACS and AI reporting",
    line: "AI drafts the report, your radiologist signs",
    facts: ["Every study opens in the browser", "Report from the centre or from home", "Images hosted in India"],
    cta: { text: "Tour 1Rad", href: "/solutions/1rad" }, price: `${PRICES.rad.label} a year + GST per centre`,
    img: "/assets/screens/1rad-viewer.webp", alt: "1Rad viewer with a public sample chest X-ray", w: 1316, h: 914 },
  { t: "Labs & pharmacies", p: "1Lab · 1Pharma", color: "#2F6656", tag: "1Lab · 1Pharma",
    line: "Barcoded samples and prescriptions that arrive first",
    facts: ["Analyser results with abnormal values flagged", "Expiry alerts at the pharmacy counter", "One bill with the hospital"],
    cta: { text: "See 1Lab and 1Pharma", href: "/for/labs-pharmacies" }, price: "Ask for pricing",
    img: "/assets/screens/1rad-dashboard.webp", alt: "1Rad dashboard with the day's totals", w: 1316, h: 890 },
  { t: "Marketing", p: "NexMarket", color: "#9A4321", tag: "NexMarket · Hospital marketing CRM",
    line: "Every enquiry followed until the patient walks in",
    facts: ["WhatsApp, Google, Facebook and Instagram on one board", "Replies in the patient's own language", "NMC checks before anything goes public"],
    cta: { text: "See NexMarket", href: "/solutions/nexmarket" }, price: "Ask for pricing",
    img: "/assets/screens/doctor-dekho-search.webp", alt: "Doctor Dekho doctor search", w: 1140, h: 690 },
];

const STEPS: RecordStep[] = [
  { name: "Search", app: "Doctor Dekho", line: "The patient searches in their own words and finds the right doctor." },
  { name: "Book", app: "Doctor Dekho", line: "Slot, fee and directions arrive on WhatsApp." },
  { name: "Front desk", app: "1HMS", line: "Already registered on arrival; one click prints the token." },
  { name: "Ward", app: "1HMS", line: "Notes, orders and vitals on the same record." },
  { name: "Pharmacy", app: "1Pharma", line: "The prescription is waiting before the patient arrives." },
  { name: "Bill", app: "1HMS", line: "Every service is already on it." },
  { name: "Scan", app: "1Rad", line: "The study goes straight to the cloud PACS." },
  { name: "Report", app: "1Rad", line: "Drafted by Vita, signed by the radiologist, sent to the doctor." },
];

const JOURNEY: JourneyStep[] = [
  { name: "WhatsApp", line: "The patient writes in Hindi on WhatsApp; Vita, the AI assistant, offers the doctor's free slots." },
  { name: "Booked", line: "The patient picks 11:30 and the booking appears on the 1HMS OPD list with token A-14." },
  { name: "Arrived", line: "Reception confirms arrival in one click and the token is printed." },
  { name: "Prescription", line: "Vita drafts the note and plan; the doctor checks and signs, and orders go to the scan room, ward and pharmacy." },
  { name: "Admitted", line: "A ward bed is assigned and every service joins one bill for the stay." },
  { name: "Discharged", line: "Vita drafts the discharge summary, the doctor signs it, and the summary and paid bill reach the patient on WhatsApp." },
];

export async function HeroB() {
  const content = await getSiteContent();
  const stats = homeNumbers(content);
  return (
    <section className="relative isolate -mt-20 overflow-hidden bg-[#061224] pt-24 text-white" aria-labelledby="hero-title">
      <Image src="/assets/modern_hospital_bg.webp" alt="" fill priority sizes="100vw" className="-z-20 object-cover" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(6,18,36,0.94)_0%,rgba(6,18,36,0.82)_50%,rgba(6,18,36,0.45)_100%)]" />
      <div className={`${wrap} py-12 lg:py-16`}>
        <div className="max-w-[58rem]">
          <p className="text-[0.95rem] font-semibold !text-[#C5DDF5]">Healthcare AI for India</p>
          <h1 id="hero-title" className="mt-4 font-display text-[2.4rem] font-semibold leading-[1.04] tracking-[-0.025em] !text-white sm:text-[3.4rem] lg:text-[3.9rem]">
            Run your hospital with <span className="text-[#3CE0A0]">AI agents</span> that book, bill and draft, while your doctors sign
          </h1>
          <p className="mt-5 max-w-[36rem] text-[1.1rem] leading-relaxed !text-[#D9E4EE]">
            One patient record from the first search on Doctor Dekho to the signed 1Rad report. Hindi or English, set up on site, data hosted in India.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/contact" data-track="hero_demo" className={`inline-flex h-14 items-center rounded-full bg-[#3CE0A0] px-7 font-semibold !text-[#0A1A2F] hover:bg-white ${ring}`}>
              Book a 30-minute demo
            </Link>
            <a href={WHATSAPP_DEFAULT} target="_blank" rel="noopener noreferrer" data-track="hero_whatsapp"
              className={`inline-flex h-14 items-center rounded-full border border-white/40 bg-white/10 px-6 font-medium !text-white backdrop-blur hover:bg-white/20 ${ring}`}>
              Ask on WhatsApp
            </a>
          </div>
          <p className="mt-5 text-sm !text-[#B9C7D6]">English और हिंदी दोनों में</p>
        </div>
        <div className="mt-10 lg:mt-12">
          <HeroVideo steps={JOURNEY} />
        </div>
      </div>
      <div className={`${wrap} border-t border-white/15 py-6`}>
        <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
          {stats.length > 0 && (
            <dl className="flex flex-wrap gap-x-8 gap-y-2">
              {stats.map((s) => (
                <div key={s.label} className="flex items-baseline gap-2">
                  <dd className="whitespace-nowrap font-display text-[1.35rem] font-semibold !text-white">{s.value}</dd>
                  <dt className="order-last text-[0.9rem] !text-[#C5DDF5]">{s.label}</dt>
                </div>
              ))}
            </dl>
          )}
          {content.customers.length > 0 && (
            <p className="w-full text-[0.9rem] !text-[#C5DDF5] lg:pr-56">
              <span className="sr-only">Running every day at </span>
              {content.customers.map((c) => c.name).join(" · ")}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

export function AudienceB() {
  return (
    <section className="bg-[linear-gradient(180deg,#EAF3FC_0%,#F4F7FA_100%)] py-20 sm:py-24" aria-labelledby="aud-title">
      <div className={wrap}>
        <p className={`${eyebrow} text-center`}>Built for what you run</p>
        <h2 id="aud-title" className={`${h2} mx-auto mt-3 max-w-[52rem] text-center`}>Pick your place in healthcare and see exactly what changes</h2>
        <div className="mt-10">
          <AudienceTabs items={AUDIENCES} />
        </div>
      </div>
    </section>
  );
}

export function RecordB() {
  return (
    <section className="bg-[#F4F7FA] pb-20 sm:pb-24" aria-labelledby="record-title">
      <div className={wrap}>
        <p className={eyebrow}>One patient record</p>
        <h2 id="record-title" className={`${h2} mt-3`}>Typed once at the start, seen at every step</h2>
        <p className="mt-4 max-w-[44rem] text-[1.05rem] leading-relaxed text-[#2B3850]">Doctor Dekho, 1HMS, 1Pharma and 1Rad are one system. Tap a step to see what happens there.</p>
        <div className="mt-8">
          <RecordStepper steps={STEPS} />
        </div>
      </div>
    </section>
  );
}

const AGENTS = [
  { who: "Doctor Dekho Vita", what: "Finds the right doctor and books the slot", check: "Patients ask in their own words, on the web or WhatsApp.", href: "/solutions/doctor-dekho" },
  { who: "1HMS Vita", what: "Checks patients in, drafts notes, keeps the bill complete", check: "The doctor reads and signs every prescription.", href: "/solutions/1hms" },
  { who: "1Rad Vita", what: "Reads the scan first and drafts the report", check: "Nothing leaves without the radiologist's signature.", href: "/solutions/1rad" },
  { who: "NexMarket AI", what: "Answers every enquiry and follows it to the visit", check: "Public posts and review replies wait for approval.", href: "/solutions/nexmarket" },
];

export function VitaB() {
  return (
    <section className="bg-[#F4F7FA] pb-20 sm:pb-24" aria-labelledby="vita-title">
      <div className="mx-auto max-w-[1240px] px-3 sm:px-8">
        <div className="rounded-[36px] bg-[#0E1F3D] px-6 py-10 sm:p-14">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 id="vita-title" className="max-w-[40rem] font-display text-[2.1rem] font-semibold leading-[1.08] tracking-[-0.02em] !text-white sm:text-[2.8rem]">
              Vita at every desk. <span className="text-[#3CE0A0]">A person signs off.</span>
            </h2>
            <Image src="/assets/vita/vita-happy.webp" alt="Vita, the NexEagle mascot" width={1006} height={760} sizes="150px" className="h-auto w-[128px] sm:w-[150px]" />
          </div>
          <ul className="mt-9 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {AGENTS.map((a) => (
              <li key={a.who}>
                <Link href={a.href} className={`flex h-full flex-col rounded-[24px] border border-white/12 bg-white/[0.06] p-5 transition-colors hover:bg-white/[0.1] ${ring}`}>
                  <span className="text-[0.8rem] font-semibold !text-[#3CE0A0]">{a.who}</span>
                  <span className="mt-2 font-display text-[1.2rem] font-semibold leading-snug !text-white">{a.what}</span>
                  <span className="mt-3 text-[0.9rem] leading-snug !text-[#B9C7D6]">{a.check}</span>
                  <span className="mt-auto pt-4 text-sm font-medium !text-[#3CE0A0]">Learn more →</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

const PROMISES = [
  { Icon: ShieldCheck, t: "Data hosted in India", s: "In line with the DPDP Act 2023", href: "/security" },
  { Icon: Download, t: "Export all your data", s: "Whenever you ask, including if you leave", href: "/security" },
  { Icon: PenLine, t: "A doctor signs every report", s: "Vita drafts, people decide", href: "/ai" },
  { Icon: Users, t: "Setup and training on site", s: "Every role, in English or Hindi", href: "/how-it-works" },
];

export function TrustB() {
  return (
    <section className="bg-[#EAF3FC] py-20 sm:py-24" aria-labelledby="trust-title">
      <div className={wrap}>
        <p className={eyebrow}>Built to be trusted</p>
        <h2 id="trust-title" className={`${h2} mt-3 max-w-[44rem]`}>Four promises you can hold us to</h2>
        <ul className="mt-9 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {PROMISES.map(({ Icon, t, s, href }) => (
            <li key={t}>
              <Link href={href} className={`flex h-full flex-col gap-3 rounded-[24px] bg-white p-6 transition-shadow hover:shadow-[0_20px_40px_-24px_rgba(10,26,47,0.35)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B6FCC]`}>
                <span className="grid h-11 w-11 place-items-center rounded-full bg-[#EAF3FC]"><Icon aria-hidden className="h-5 w-5 text-[#0B6FCC]" /></span>
                <span className="font-display text-[1.15rem] font-semibold text-[#0A1A2F]">{t}</span>
                <span className="text-[0.95rem] leading-snug text-[#3D4A5F]">{s}</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-[24px] bg-white px-6 py-5">
          <p className="text-[1.05rem] text-[#0A1A2F]">The best way to judge NexEagle is to ask a hospital that runs on it.</p>
          <Link href="/customers" className="inline-flex h-12 items-center rounded-full border border-[#0A1A2F] px-5 font-semibold text-[#0A1A2F] hover:bg-[#0A1A2F] hover:!text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B6FCC]">
            Talk to a customer
          </Link>
        </div>
      </div>
    </section>
  );
}

export async function ClosingB() {
  const { contact } = await getSiteContent();
  return (
    <section className="py-16 sm:py-20" aria-labelledby="closing-title">
      <div className="mx-auto max-w-[1240px] px-3 sm:px-8">
        <div className="flex flex-wrap items-center gap-6 rounded-[36px] bg-[linear-gradient(120deg,#085AA8_0%,#0B6FCC_70%,#0B6FCC_100%)] px-6 py-10 sm:p-14">
          <div className="min-w-0 flex-[999_1_30rem]">
            <h2 id="closing-title" className="font-display text-[2.1rem] font-semibold leading-[1.08] tracking-[-0.02em] !text-white sm:text-[2.8rem]">
              See NexEagle running in a hospital like yours
            </h2>
            <p className="mt-4 text-[1.05rem] !text-white/90">A 30-minute demo around your own workflow, or ask us anything on WhatsApp first.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/contact" data-track="cta_demo" className={`inline-flex h-14 items-center rounded-full bg-white px-7 font-semibold !text-[#0A1A2F] hover:bg-[#EAF3FC] ${ring}`}>
              Book a demo
            </Link>
            <a href={WHATSAPP_URL("Hi NexEagle, I have a question about your hospital software.")} target="_blank" rel="noopener noreferrer" data-track="cta_whatsapp"
              className={`inline-flex h-14 items-center rounded-full border border-white/60 px-6 font-medium !text-white hover:bg-white/10 ${ring}`}>
              WhatsApp {contact.whatsapp}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
