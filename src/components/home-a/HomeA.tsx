import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, Building2, Milestone, ScanLine, ShieldCheck, Stethoscope, User, Users } from "lucide-react";
import { DOCTORDEKHO_URL } from "@/lib/site";
import { getSiteContent, homeNumbers, liveSites } from "@/lib/siteContent";
import { WHATSAPP_DEFAULT, WHATSAPP_URL } from "@/lib/nav";

// Homepage, redesign A ("Clinical calm", Dec 2026). Server components: every word is in the
// first HTML for search engines and AI crawlers. Figures here are the ones the team has stated;
// the OPD card is an example screen and says so.

const wrap = "mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10";
const ring = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1ea99b]";
const btnDark = `inline-flex min-h-12 items-center justify-center rounded-xl bg-[#0e2343] px-6 font-semibold text-white transition-colors hover:bg-[#13305c] ${ring}`;
const btnLight = `inline-flex min-h-12 items-center justify-center rounded-xl border border-slate-300 bg-white px-6 font-semibold text-[#0e2343] transition-colors hover:border-slate-400 ${ring}`;
const card = "rounded-[20px] border border-slate-200 bg-white";


export async function HeroA() {
  const { customers } = await getSiteContent();
  const live = liveSites(customers);
  const towns = Array.from(new Set(customers.filter((c) => !c.type.toLowerCase().includes("diagnos")).map((c) => c.place).filter(Boolean)));
  const NUM = ["no", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];
  const count = (n: number, one: string, many: string) => (n === 1 ? `one ${one}` : `${NUM[n] ?? n} ${many}`);
  const hospitalsLine = `${count(live.hospitals, "hospital", "hospitals")}${towns.length ? ` in ${towns.length === 1 ? towns[0] : `${towns.slice(0, -1).join(", ")} and ${towns[towns.length - 1]}`}` : ""}`;
  const centresLine = live.centres === 0 ? "" : live.centres === 1 ? ", and a diagnostic centre" : `, and ${count(live.centres, "diagnostic centre", "diagnostic centres")}`;
  return (
    <section className="relative -mt-[4.5rem] bg-[#f6f8fb] pt-[4.5rem]" aria-labelledby="hero-title">
      <div className={`${wrap} grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1.05fr_1fr] lg:gap-14`}>
        <div className="flex flex-col gap-6">
          <span className="inline-flex w-fit items-center gap-2 rounded-full bg-[#e3f4f1] px-3 py-1.5 text-[13px] font-semibold text-[#0b5e56]">
            Vita, the AI agent inside NexEagle
          </span>
          <h1 id="hero-title" className="font-display text-[2.6rem] font-bold leading-[1.03] tracking-[-0.03em] text-[#0e2343] sm:text-6xl lg:text-[4rem]">
            Hospital software that does the paperwork itself.
          </h1>
          <p className="max-w-[34rem] text-lg leading-relaxed text-slate-600 sm:text-[1.2rem]">
            Vita finds patients the right doctor, runs your front desk, wards and billing in 1HMS, and drafts radiology reports
            in 1Rad. Your doctors check and sign. Your staff stop typing.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/contact" data-track="hero_demo" className={btnDark}>Book a 30-minute demo</Link>
            <a href={WHATSAPP_DEFAULT} target="_blank" rel="noopener noreferrer" data-track="hero_whatsapp" className={btnLight}>Ask on WhatsApp</a>
          </div>
          <p className="text-sm text-slate-600">
            Running every day in {hospitalsLine}{centresLine}. Data hosted in India.
          </p>
        </div>

        <div className={`${card} flex flex-col gap-3.5 p-5 shadow-[0_24px_60px_-30px_rgba(14,35,67,0.35)] sm:p-6`} aria-label="Example: a 1HMS OPD screen" data-md="skip">
          <div className="flex items-center justify-between">
            <strong className="text-[15px] text-[#0e2343]">1HMS · OPD today</strong>
            <span className="text-xs text-slate-500">example</span>
          </div>
          <dl className="grid grid-cols-3 gap-2.5">
            {[["Booked by Vita", "38"], ["Waiting", "6"], ["Bills ready", "21"]].map(([k, v]) => (
              <div key={k} className="rounded-xl bg-[#f1f5fa] p-3">
                <dt className="text-xs text-slate-500">{k}</dt>
                <dd className="font-display text-2xl font-bold text-[#0e2343]">{v}</dd>
              </div>
            ))}
          </dl>
          {[
            ["bg-[#1ea99b]", "Token A-14 checked in from the booking", "Vitals recorded. Notes drafted while the doctor talks."],
            ["bg-[#1599db]", "Prescription draft waiting for the doctor", "The doctor reads, edits and signs. Nothing goes out unsigned."],
            ["bg-[#8a6fe0]", "Chest X-ray report drafted in 1Rad", "Waiting for the radiologist to review and sign."],
          ].map(([dot, t, s]) => (
            <div key={t} className="flex items-start gap-3 rounded-2xl border border-slate-200 p-3.5">
              <span aria-hidden className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${dot}`} />
              <div>
                <p className="text-[15px] font-semibold text-[#0e2343]">{t}</p>
                <p className="text-sm text-slate-500">{s}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// The figures come from the CMS (Manage Website → Site content → Numbers); live sites are counted from the customers.
export async function StatsBand() {
  const stats = homeNumbers(await getSiteContent()).map((n) => [n.value, n.label] as const);
  if (stats.length === 0) return null;
  return (
    <section aria-label="NexEagle in numbers" className="border-y border-slate-200 bg-white">
      <dl className={`${wrap} grid gap-6 py-9 ${stats.length >= 4 ? "sm:grid-cols-2 lg:grid-cols-4" : stats.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
        {stats.map(([n, l]) => (
          <div key={l} className="flex flex-col-reverse">
            <dt className="text-slate-600">{l}</dt>
            <dd className="font-display text-4xl font-bold tracking-[-0.02em] text-[#0e2343]">{n}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

const AUDIENCE = [
  { icon: Building2, title: "Hospitals", body: "1HMS with Vita runs OPD, wards, pharmacy and billing from one record.", cta: "See 1HMS", href: "/for/hospitals" },
  { icon: Stethoscope, title: "Doctors and clinics", body: "Your clinic on Doctor Dekho, with appointments and prescriptions in 1HMS.", cta: "For clinics", href: "/for/doctors" },
  { icon: ScanLine, title: "Diagnostic centres", body: "1Rad: cloud PACS, AI report drafts, appointments and billing.", cta: "See 1Rad", href: "/for/diagnostic-centres" },
  { icon: User, title: "Patients", body: "Describe how you feel and book the right doctor near you on Doctor Dekho.", cta: "Find a doctor", href: DOCTORDEKHO_URL, external: true },
];

export function StartWhereYouWork() {
  return (
    <section className="bg-[#f6f8fb] pb-6 pt-20 sm:pt-24" aria-labelledby="start-title">
      <div className={wrap}>
        <h2 id="start-title" className="font-display text-[2rem] font-bold tracking-[-0.02em] text-[#0e2343] sm:text-[2.5rem]">Start where you work</h2>
        <p className="mb-8 mt-2 text-lg text-slate-600">Pick your place in healthcare and see the part of NexEagle built for it.</p>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {AUDIENCE.map((a) => {
            const inner = (
              <>
                <a.icon aria-hidden className="h-6 w-6 text-[#12857a]" />
                <span className="font-display text-[1.3rem] font-bold text-[#0e2343]">{a.title}</span>
                <span className="text-[15px] leading-relaxed text-slate-600">{a.body}</span>
                <span className="mt-auto inline-flex items-center gap-1 pt-2 font-semibold text-[#1278b5]">
                  {a.cta} <ArrowRight aria-hidden className="h-4 w-4" />
                </span>
              </>
            );
            const cls = `${card} flex h-full flex-col gap-2.5 p-6 transition-colors hover:border-slate-300 ${ring}`;
            return (
              <li key={a.title}>
                {a.external ? <a href={a.href} className={cls}>{inner}</a> : <Link href={a.href} className={cls}>{inner}</Link>}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

const STEPS = [
  { n: "1", tint: "bg-[#f1f7fd]", ink: "text-[#1278b5]", title: "Patient meets Vita on Doctor Dekho", body: "Symptoms in their own words, the right specialist, a booked slot and directions on WhatsApp." },
  { n: "2", tint: "bg-[#eef8f6]", ink: "text-[#0b5e56]", title: "1HMS Vita inside the hospital", body: "Checks the patient in, records vitals, drafts the prescription and routes every order." },
  { n: "3", tint: "bg-[#f3f0fc]", ink: "text-[#5b47b8]", title: "1Rad Vita in radiology", body: "The study reaches cloud PACS and a draft report waits for the radiologist to sign." },
];

export function VitaAgentsA() {
  return (
    <section className="bg-[#f6f8fb] py-16 sm:py-20" aria-labelledby="agents-title">
      <div className={wrap}>
        <div className={`${card} grid items-center gap-10 p-7 sm:p-12 lg:grid-cols-[0.8fr_1.2fr]`}>
          <div className="flex flex-col gap-4">
            <Image src="/assets/vita/vita-present.webp" alt="Vita, NexEagle's AI agent" width={180} height={182} className="h-auto w-[150px] sm:w-[180px]" />
            <h2 id="agents-title" className="font-display text-[2rem] font-bold leading-[1.1] tracking-[-0.02em] text-[#0e2343] sm:text-[2.25rem]">
              Three Vita agents, one patient record
            </h2>
            <p className="text-[17px] leading-relaxed text-slate-600">
              One agent for patients, one inside the hospital, one in radiology. Each hands the patient on to the next, so
              nothing is typed twice.
            </p>
            <Link href="/ai" className={`inline-flex w-fit items-center gap-1 font-semibold text-[#1278b5] ${ring}`}>
              How Vita works <ArrowRight aria-hidden className="h-4 w-4" />
            </Link>
          </div>
          <ol className="flex flex-col gap-3.5">
            {STEPS.map((s) => (
              <li key={s.n} className={`flex gap-4 rounded-2xl p-5 ${s.tint}`}>
                <span aria-hidden className={`w-7 font-display text-[1.4rem] font-bold ${s.ink}`}>{s.n}</span>
                <div>
                  <p className="text-[17px] font-semibold text-[#0e2343]">{s.title}</p>
                  <p className="text-[15px] leading-relaxed text-slate-600">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

const GO_LIVE = [
  "We visit and map how your OPD, wards and counters run.",
  "We set it up and bring your doctors, rates and records in.",
  "We train every role on site, in English or Hindi.",
  "You go live; a named contact stays with your staff.",
];
const DATA = [
  ["Hosted in India", "Clinical and billing data on servers in India."],
  ["DPDP Act aligned", "Built around the DPDP Act, 2023."],
  ["A login for every role", "Each role sees only what it needs."],
  ["Full audit trail", "Every view and change is logged."],
];

export function GoLiveAndData() {
  return (
    <section className="bg-[#f6f8fb] pb-20 sm:pb-24" aria-label="Going live and data protection">
      <div className={`${wrap} grid gap-6 lg:grid-cols-2`}>
        <div className={`${card} p-7 sm:p-9`}>
          <h2 className="mb-5 font-display text-[1.75rem] font-bold tracking-[-0.02em] text-[#0e2343] sm:text-3xl">Going live is our job</h2>
          <ol className="flex list-decimal flex-col gap-3 pl-5 text-base leading-relaxed text-[#0e2343] marker:font-semibold marker:text-[#12857a]">
            {GO_LIVE.map((s) => <li key={s}>{s}</li>)}
          </ol>
          <Link href="/how-it-works" className={`mt-6 inline-flex items-center gap-1 font-semibold text-[#1278b5] ${ring}`}>
            See how going live works <ArrowRight aria-hidden className="h-4 w-4" />
          </Link>
        </div>
        <div className={`${card} p-7 sm:p-9`}>
          <h2 className="mb-5 flex items-center gap-2 font-display text-[1.75rem] font-bold tracking-[-0.02em] text-[#0e2343] sm:text-3xl">
            <ShieldCheck aria-hidden className="h-7 w-7 text-[#12857a]" />
            Your patients&apos; data stays in India
          </h2>
          <dl className="grid gap-4 sm:grid-cols-2">
            {DATA.map(([t, d]) => (
              <div key={t}>
                <dt className="font-semibold text-[#0e2343]">{t}</dt>
                <dd className="text-[15px] text-slate-600">{d}</dd>
              </div>
            ))}
          </dl>
          <Link href="/security" className={`mt-6 inline-flex items-center gap-1 font-semibold text-[#1278b5] ${ring}`}>
            How we protect data <ArrowRight aria-hidden className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export async function ClosingA() {
  const { contact } = await getSiteContent();
  return (
    <section className="bg-[#0e2343] text-white" aria-labelledby="closing-title">
      <div className={`${wrap} grid items-center gap-8 py-16 sm:py-20 lg:grid-cols-[1.3fr_1fr]`}>
        <div>
          <h2 id="closing-title" className="text-white font-display text-[2.2rem] font-bold leading-[1.08] tracking-[-0.02em] sm:text-[2.75rem]">
            See NexEagle running in a hospital like yours
          </h2>
          <p className="mt-3 text-lg text-[#c9d4e3]">A 30-minute demo around your own workflow, or ask us anything on WhatsApp first.</p>
        </div>
        <div className="flex flex-wrap gap-3 lg:justify-end">
          <Link href="/contact" data-track="cta_demo" className={`inline-flex min-h-12 items-center justify-center rounded-xl bg-white px-6 font-semibold text-[#0e2343] ${ring}`}>
            Book a demo
          </Link>
          <a
            href={WHATSAPP_URL("Hi NexEagle, I have a question about your hospital software.")}
            target="_blank"
            rel="noopener noreferrer"
            data-track="cta_whatsapp"
            className={`inline-flex min-h-12 items-center justify-center rounded-xl border border-[#5c7395] px-6 font-semibold text-white ${ring}`}
          >
            WhatsApp {contact.whatsapp}
          </a>
        </div>
        <div className="border-t border-white/15 pt-6 lg:col-span-2">
          <p className="text-sm font-medium text-[#c9d4e3]">Not ready for a demo yet?</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {[
              { key: "guide", label: "Read a 5-minute guide", href: "/guides", Icon: BookOpen },
              { key: "golive", label: "See how going live works", href: "/how-it-works", Icon: Milestone },
              { key: "reference", label: "Talk to a hospital that uses it", href: "/customers", Icon: Users },
            ].map((st) => (
              <li key={st.key}>
                <Link href={st.href} data-track={`cta_step_${st.key}`} className={`inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/20 px-4 text-sm font-medium text-white transition-colors hover:border-white/50 ${ring}`}>
                  <st.Icon aria-hidden className="h-4 w-4 text-[#5fd6c9]" />
                  <span className="text-white">{st.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
