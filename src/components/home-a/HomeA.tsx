import Image from "next/image";
import Link from "next/link";
import { DOCTORDEKHO_URL } from "@/lib/site";
import { getSiteContent, homeNumbers, liveSites } from "@/lib/siteContent";
import { WHATSAPP_DEFAULT, WHATSAPP_URL } from "@/lib/nav";
import RealScreen, { SCREENS } from "@/components/site/RealScreen";
import { ClosingB } from "@/components/home-b/HomeB";

// Homepage, Direction B ("editorial", Dec 2026): serif headings, numbered sections, ruled lists and tables instead of
// rows of icon cards, Vita beside the words. Server components: every word is in the first HTML for search engines and
// AI crawlers. Figures, customers and contact details come from the CMS (Manage Website → Site content). The OPD screen
// in the hero is a real 1HMS screenshot with demo patients.

export const wrap = "mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10";
const ring = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E7A70]";
const btnDark = `inline-flex min-h-12 items-center justify-center rounded-[4px] bg-[#0A1A2F] px-6 font-medium !text-[#F3F7F6] transition-colors hover:bg-[#14294A] ${ring}`;
const btnLine = `inline-flex min-h-12 items-center justify-center rounded-[4px] border border-[#0A1A2F] px-6 font-medium text-[#0A1A2F] transition-colors hover:bg-[#0A1A2F] hover:!text-[#F3F7F6] ${ring}`;
const more = `inline-flex w-fit items-center gap-1.5 font-medium text-[#0A1A2F] hover:text-[#0E7A70] ${ring}`;
export const mono = "font-mono text-[0.8rem] tracking-[0.02em]";

/** A section's number and heading, the way every section on the site opens. */
export function SectionHead({ n, id, title, intro, className = "" }: { n: string; id?: string; title: string; intro?: string; className?: string }) {
  return (
    <div className={className}>
      <p className={`${mono} text-[#0E7A70]`}>{n}</p>
      <h2 id={id} className="mt-3 font-display text-[2.1rem] font-medium leading-[1.08] tracking-[-0.015em] text-[#0A1A2F] sm:text-[2.75rem]">{title}</h2>
      {intro && <p className="mt-4 max-w-[34rem] text-[1.05rem] leading-relaxed text-[#3D4A5F]">{intro}</p>}
    </div>
  );
}

export async function HeroA() {
  const { customers } = await getSiteContent();
  const live = liveSites(customers);
  const towns = Array.from(new Set(customers.filter((c) => !c.type.toLowerCase().includes("diagnos")).map((c) => c.place).filter(Boolean)));
  const NUM = ["no", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];
  const count = (n: number, one: string, many: string) => (n === 1 ? `one ${one}` : `${NUM[n] ?? n} ${many}`);
  const hospitalsLine = `${count(live.hospitals, "hospital", "hospitals")}${towns.length ? ` in ${towns.length === 1 ? towns[0] : `${towns.slice(0, -1).join(", ")} and ${towns[towns.length - 1]}`}` : ""}`;
  const centresLine = live.centres === 0 ? "" : live.centres === 1 ? ", and a diagnostic centre" : `, and ${count(live.centres, "diagnostic centre", "diagnostic centres")}`;
  return (
    <section aria-labelledby="hero-title">
      <div className={`${wrap} grid items-end gap-x-6 gap-y-14 pb-14 pt-12 sm:pt-16 lg:grid-cols-12 lg:pb-16 lg:pt-20`}>
        <div className="lg:col-span-6">
          <p className={`${mono} uppercase text-[#0E7A70]`}>Healthcare AI<span className="hidden font-mono uppercase text-[#0E7A70] sm:inline"> · Built in India</span> · Live in Bihar</p>
          <h1 id="hero-title" className="mt-6 font-display text-[2.7rem] font-medium leading-[1.04] tracking-[-0.025em] text-[#0A1A2F] sm:text-[3.6rem] lg:text-[4.1rem]">
            Healthcare technology for India&apos;s hospitals, clinics and patients
          </h1>
          <p className="mt-7 max-w-[34rem] text-lg leading-relaxed text-[#3D4A5F] sm:text-[1.2rem]">
            Vita finds patients the right doctor, runs your front desk, wards and billing in 1HMS, and drafts radiology reports
            in 1Rad. Your doctors check and sign. Your staff stop typing.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/contact" data-track="hero_demo" className={btnDark}>Book a 30-minute demo</Link>
            <a href={WHATSAPP_DEFAULT} target="_blank" rel="noopener noreferrer" data-track="hero_whatsapp" className={btnLine}>Ask on WhatsApp</a>
          </div>
          <p className="mt-7 text-[0.95rem] text-[#3D4A5F]">
            <span lang="hi">English और हिंदी दोनों में</span> · Running every day in {hospitalsLine}{centresLine}. Data hosted in India.
          </p>
        </div>

        <figure className="relative m-0 lg:col-span-5 lg:col-start-8" data-md="skip">
          <div className="border border-[#DCE4EA] bg-white">
            <p className={`${mono} flex items-baseline justify-between border-b border-[#E2EAEE] px-4 py-2.5 text-[#5A6578]`}><span className="text-[#0A1A2F]">1HMS · OPD today</span><span>REAL SCREEN · DEMO PATIENTS</span></p>
            <RealScreen s={SCREENS.opd} priority sizes="(min-width: 1024px) 560px, 100vw" />
          </div>
          <Image src="/assets/vita/vita-present.webp" alt="" width={753} height={760} sizes="110px" priority className="pointer-events-none absolute -left-[122px] bottom-10 hidden h-auto w-[106px] lg:block" />
          <figcaption className={`${mono} mt-3 text-[#5A6578]`}>Fig. 1 · The OPD queue in 1HMS, as reception sees it. Patient names are demo data.</figcaption>
        </figure>
      </div>
    </section>
  );
}

// The figures come from the CMS (Manage Website → Site content → Numbers); live sites are counted from the customers.
export async function StatsBand() {
  const stats = homeNumbers(await getSiteContent()).map((n) => [n.value, n.label] as const);
  if (stats.length === 0) return null;
  return (
    <section aria-label="NexEagle in numbers" className="border-y border-[#DCE4EA]">
      <dl className={`${wrap} grid ${stats.length >= 4 ? "sm:grid-cols-2 lg:grid-cols-4" : stats.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
        {stats.map(([n, l], i) => (
          <div key={l} className={`flex flex-col-reverse py-7 sm:py-8 ${i > 0 ? "border-t border-[#DCE4EA] sm:border-l sm:border-t-0 sm:pl-8" : ""}`}>
            <dt className={`${mono} mt-2.5 text-[#3D4A5F]`}>{l}</dt>
            <dd className="font-display text-[2.6rem] leading-none text-[#0A1A2F] sm:text-[3.2rem]">{n}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

const AUDIENCE = [
  { title: "Hospitals", body: "1HMS with Vita runs OPD, wards, pharmacy and billing from one record.", cta: "See 1HMS", href: "/for/hospitals" },
  { title: "Doctors and clinics", body: "Your clinic on Doctor Dekho, with appointments and prescriptions in 1HMS.", cta: "For clinics", href: "/for/doctors" },
  { title: "Diagnostic centres", body: "1Rad: cloud PACS, AI report drafts, appointments and billing.", cta: "See 1Rad", href: "/for/diagnostic-centres" },
  { title: "Patients", body: "Describe how you feel and book the right doctor near you on Doctor Dekho.", cta: "Find a doctor", href: DOCTORDEKHO_URL, external: true },
];

/** A ruled list of links: the site's replacement for rows of icon cards. */
export function IndexList({ items, label }: { items: { title: string; body: string; cta: string; href: string; external?: boolean }[]; label: string }) {
  return (
    <ul className="border-t border-[#0A1A2F]" aria-label={label}>
      {items.map((a) => {
        const inner = (
          <>
            <span className="font-display text-[1.5rem] leading-tight text-[#0A1A2F] sm:text-[1.65rem]">{a.title}</span>
            <span className="text-[15px] leading-relaxed text-[#3D4A5F] sm:text-base">{a.body}</span>
            <span className="font-medium text-[#0A1A2F] group-hover:text-[#0E7A70] sm:text-right">{a.cta} →</span>
          </>
        );
        const cls = `group grid gap-2 px-1 py-5 transition-colors hover:bg-[#E6EEF0] sm:grid-cols-[13rem_1fr_9rem] sm:items-baseline sm:gap-6 sm:px-2 ${ring}`;
        return (
          <li key={a.title} className="border-b border-[#DCE4EA]">
            {a.external ? <a href={a.href} className={cls}>{inner}</a> : <Link href={a.href} className={cls}>{inner}</Link>}
          </li>
        );
      })}
    </ul>
  );
}

export function StartWhereYouWork() {
  return (
    <section className="py-20 sm:py-24" aria-labelledby="start-title">
      <div className={`${wrap} grid gap-10 lg:grid-cols-12 lg:gap-6`}>
        <SectionHead n="01" id="start-title" title="Start where you work" intro="Pick your place in healthcare and see the part of NexEagle built for it." className="lg:col-span-4" />
        <div className="lg:col-span-7 lg:col-start-6">
          <IndexList items={AUDIENCE} label="Who NexEagle is for" />
        </div>
      </div>
    </section>
  );
}

const STEPS = [
  { tag: "Step 1 · Doctor Dekho", title: "Patient meets Vita on Doctor Dekho", body: "Symptoms in their own words, the right specialist, a booked slot and directions on WhatsApp." },
  { tag: "Step 2 · 1HMS", title: "1HMS Vita inside the hospital", body: "Checks the patient in, records vitals, drafts the prescription and routes every order." },
  { tag: "Step 3 · 1Rad", title: "1Rad Vita in radiology", body: "The study reaches cloud PACS and a draft report waits for the radiologist to sign." },
];

export function VitaAgentsA() {
  return (
    <section className="pb-20 sm:pb-24" aria-labelledby="agents-title">
      <div className={wrap}>
        <div className="flex flex-wrap items-end gap-5 border-b border-[#0A1A2F] pb-5">
          <Image src="/assets/vita/vita-think.webp" alt="Vita, NexEagle's AI agent" width={466} height={640} sizes="84px" className="h-auto w-[68px] sm:w-[84px]" />
          <SectionHead n="02" id="agents-title" title="Three Vita agents, one patient record" className="flex-1" />
          <Link href="/ai" className={`${more} mb-1`}>How Vita works →</Link>
        </div>
        <p className="mt-6 max-w-[40rem] text-[1.05rem] leading-relaxed text-[#3D4A5F]">
          One agent for patients, one inside the hospital, one in radiology. Each hands the patient on to the next, so nothing is typed twice.
        </p>
        <ol className="mt-10 grid gap-10 md:grid-cols-3 md:gap-6">
          {STEPS.map((s) => (
            <li key={s.tag} className="border-t border-[#DCE4EA] pt-5">
              <p className={`${mono} uppercase text-[#5A6578]`}>{s.tag}</p>
              <h3 className="mt-3 font-display text-[1.6rem] font-medium leading-tight text-[#0A1A2F]">{s.title}</h3>
              <p className="mt-3 leading-relaxed text-[#3D4A5F]">{s.body}</p>
            </li>
          ))}
        </ol>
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
    <section className="border-y border-[#DCE4EA] bg-[#E6EEF0]" aria-label="Going live and data protection">
      <div className={`${wrap} grid gap-14 py-20 sm:py-24 lg:grid-cols-2 lg:gap-0`}>
        <div className="lg:pr-12">
          <SectionHead n="03" title="Going live is our job" />
          <ol className="mt-8 border-t border-[#C6D2DB]">
            {GO_LIVE.map((s, i) => (
              <li key={s} className="flex gap-5 border-b border-[#C6D2DB] py-4 text-[#0A1A2F]">
                <span className={`${mono} w-6 pt-1 text-[#5A6578]`}>{i + 1}</span>{s}
              </li>
            ))}
          </ol>
          <Link href="/how-it-works" className={`${more} mt-6`}>See how going live works →</Link>
        </div>
        <div className="lg:border-l lg:border-[#C6D2DB] lg:pl-12">
          <SectionHead n="04" title="Your patients' data stays in India" />
          <dl className="mt-8 grid grid-cols-[minmax(0,12rem)_1fr] border-t border-[#C6D2DB]">
            {DATA.map(([t, d]) => (
              <div key={t} className="contents">
                <dt className="border-b border-[#C6D2DB] py-4 pr-4 font-medium text-[#0A1A2F]">{t}</dt>
                <dd className="border-b border-[#C6D2DB] py-4 text-[#3D4A5F]">{d}</dd>
              </div>
            ))}
          </dl>
          <Link href="/security" className={`${more} mt-6`}>How we protect data →</Link>
        </div>
      </div>
    </section>
  );
}

/** The live sites as a ledger, from the CMS's customer list. */
export async function LiveSites({ n = "05" }: { n?: string }) {
  const { customers } = await getSiteContent();
  if (customers.length === 0) return null;
  const towns = Array.from(new Set(customers.map((c) => c.place).filter(Boolean)));
  const title = towns.length ? `Running every day in ${towns.length === 1 ? towns[0] : `${towns.slice(0, -1).join(", ")} and ${towns[towns.length - 1]}`}` : "Running every day";
  return (
    <section className="py-20 sm:py-24" aria-labelledby="live-title">
      <div className={`${wrap} grid gap-10 lg:grid-cols-12 lg:gap-6`}>
        <div className="lg:col-span-5">
          <SectionHead n={n} id="live-title" title={title} intro="Ask us to put you in touch with a team that uses NexEagle every day, and judge it from them." />
          <Link href="/customers" className={`${more} mt-6`}>All customers →</Link>
        </div>
        <div className="overflow-x-auto lg:col-span-6 lg:col-start-7">
          <table className="w-full border-collapse text-left">
            <caption className={`${mono} pb-2.5 text-left uppercase text-[#5A6578]`}>Live sites</caption>
            <thead>
              <tr className={`${mono} border-y border-[#0A1A2F] text-[#3D4A5F]`}>
                <th scope="col" className="px-2 py-2.5 font-normal">Site</th>
                <th scope="col" className="px-2 py-2.5 font-normal">Town</th>
                <th scope="col" className="hidden px-2 py-2.5 font-normal sm:table-cell">Kind</th>
              </tr>
            </thead>
            <tbody>
              {customers.map((c) => (
                <tr key={c.id} className="border-b border-[#DCE4EA]">
                  <th scope="row" className="px-2 py-4 font-display text-[1.2rem] font-normal text-[#0A1A2F]">
                    {c.url ? <a href={c.url} target="_blank" rel="noopener noreferrer" className="hover:text-[#0E7A70]">{c.name}</a> : c.name}
                  </th>
                  <td className="px-2 py-4 text-[#0A1A2F]">{c.place ?? <span className="text-[#5A6578]">–</span>}</td>
                  <td className="hidden px-2 py-4 text-[#3D4A5F] sm:table-cell">{c.type}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

// Every page's closing banner now uses the Direction B design.
export async function ClosingA() {
  return <ClosingB />;
}

const CHAIN = [
  { step: "Search", tag: "Doctor Dekho", line: "Symptoms in the patient's own words" },
  { step: "Book", tag: "Doctor Dekho", line: "Slot, fee and directions on WhatsApp" },
  { step: "Front desk", tag: "1HMS", line: "Already registered on arrival" },
  { step: "Ward", tag: "1HMS", line: "Notes, orders and vitals" },
  { step: "Pharmacy", tag: "1Pharma", line: "Prescription seen before the patient arrives" },
  { step: "Bill", tag: "1HMS", line: "Every service already on it" },
  { step: "Scan", tag: "1Rad", line: "Study in the cloud PACS" },
  { step: "Report", tag: "1Rad", line: "Drafted by Vita, signed by the radiologist" },
];

/** The whole patient journey on one record, drawn as one left-to-right line. */
export function OneRecord({ title = "One patient record, from the first search to the signed report" }: { title?: string }) {
  return (
    <section className="py-20 sm:py-24" aria-labelledby="record-title">
      <div className={wrap}>
        <SectionHead n="ONE RECORD" id="record-title" title={title}
          intro="Doctor Dekho, 1HMS, 1Pharma and 1Rad are one system. The patient's details are typed once, at the very start, and follow them to the last report." />
        <div className="mt-12 overflow-x-auto pb-2" data-md="skip" aria-hidden="true">
          <ol className="grid min-w-[1040px] grid-cols-8">
            {CHAIN.map((c, i) => (
              <li key={c.step} className="relative pr-4">
                <div className="flex items-center gap-2">
                  <span className={`${mono} grid h-7 w-7 shrink-0 place-items-center rounded-full border border-[#0A1A2F] text-[#0A1A2F]`}>{i + 1}</span>
                  {i < CHAIN.length - 1 && <span aria-hidden="true" className="h-px flex-1 bg-[#0A1A2F]" />}
                  {i < CHAIN.length - 1 && <span aria-hidden="true" className="-ml-2 text-[#0A1A2F]">›</span>}
                </div>
                <p className="mt-4 font-display text-[1.35rem] leading-tight text-[#0A1A2F]">{c.step}</p>
                <p className={`${mono} mt-1 uppercase text-[#0E7A70]`}>{c.tag}</p>
                <p className="mt-2 text-[14px] leading-snug text-[#3D4A5F]">{c.line}</p>
              </li>
            ))}
          </ol>
        </div>
        <p className={`${mono} mt-3 text-[#5A6578] lg:hidden`} aria-hidden="true">Swipe to see all eight steps →</p>
        <div className="mt-4 border-t-2 border-[#0E7A70] pt-2" aria-hidden="true">
          <p className={`${mono} uppercase text-[#0E7A70]`}>One record · typed once · every step sees it</p>
        </div>
        <ol className="sr-only">
          {CHAIN.map((c) => <li key={c.step}>{c.step} ({c.tag}): {c.line}</li>)}
        </ol>
      </div>
    </section>
  );
}
