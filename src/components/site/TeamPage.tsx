import Image from "next/image";
import Link from "next/link";
import { Bot, Building2, HeartHandshake, Languages, Layers, Linkedin, MapPin, ShieldCheck, Stethoscope } from "lucide-react";
import PageHero, { btnPrimary, btnSecondary } from "./PageHero";
import { Reveal } from "./Motion";
import { TEAM, type Member } from "@/lib/team";
import { ClientsStrip, ClosingCTA } from "@/components/home-v2/Sections";
import BeforeAfter from "@/components/home-v2/BeforeAfter";
import AnalyticsTracker from "@/components/AnalyticsTracker";

// The reasons below came from the old /why page, folded into this one (redesign A, Dec 2026);
// /why redirects to /team#why.
const REASONS = [
  { Icon: Layers, title: "One patient record, everywhere", body: "OPD, wards, radiology, lab and pharmacy work on the same record. Nobody types a patient's details twice, and nothing gets lost between counters." },
  { Icon: Bot, title: "AI that does the paperwork", body: "Vita drafts notes, prescriptions and radiology reports, keeps queues and bills up to date, and leaves every clinical decision to your doctors." },
  { Icon: Building2, title: "Made for hospitals like yours", body: "Built for small and mid-sized hospitals, nursing homes and diagnostic centres in India, not adapted from software made for big chains abroad." },
  { Icon: Languages, title: "English and Hindi", body: "Your reception, nurses and billing staff can work in the language they're comfortable with, and we train them in it." },
  { Icon: HeartHandshake, title: "We set it up with you", body: "The team visits, configures, brings in your data and trains every role on site. After go-live you have a named contact." },
  { Icon: Stethoscope, title: "Doctors on the team", body: "A surgeon on the founding team checks every clinical workflow, so the software fits how doctors and wards really work." },
  { Icon: ShieldCheck, title: "Patient data protected", body: "Role-based logins, encryption and a full audit trail, handled in line with India's DPDP Act 2023." },
  { Icon: MapPin, title: "Hosted in India, proven in Bihar", body: "Your data stays on servers in India. NexEagle runs every day in hospitals in Kishanganj and Purnea." },
];

const GROUPS: { key: Member["group"]; title: string }[] = [
  { key: "Founding team", title: "Founding team" },
  { key: "Medical & research", title: "Medical & research" },
  { key: "Product & engineering", title: "Product & engineering" },
];

function Person({ m }: { m: Member }) {
  return (
    <li className="group">
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-[linear-gradient(160deg,#e8f5f3,#eef2f8)]">
        {m.image ? (
          <Image src={m.image} alt={m.name} fill sizes="(min-width: 1024px) 280px, 45vw" className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]" />
        ) : (
          <span className="absolute inset-0 grid place-items-center font-display text-5xl font-semibold text-[#12857a]/70">
            {m.name.split(" ").slice(-2).map((w) => w[0]).join("")}
          </span>
        )}
      </div>
      <div className="mt-4 flex items-start justify-between gap-3">
        <div>
          <p className="font-display text-lg font-semibold leading-tight text-[#0e2343]">{m.name}</p>
          <p className="mt-0.5 text-sm font-medium text-[#12857a]">{m.role}</p>
        </div>
        {m.linkedin && (
          <a href={m.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${m.name} on LinkedIn`} className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-slate-200 text-slate-500 transition-colors hover:border-[#0a66c2] hover:text-[#0a66c2]">
            <Linkedin className="h-4 w-4" />
          </a>
        )}
      </div>
      {m.credential !== m.role && <p className="mt-1 text-sm text-slate-500">{m.credential}</p>}
      <p className="mt-2 text-[0.95rem] leading-relaxed text-slate-600">{m.focus}</p>
    </li>
  );
}

export default function TeamPage({ only, title, intro }: { only?: Member["group"]; title?: string; intro?: string }) {
  const groups = only ? GROUPS.filter((g) => g.key === only) : GROUPS;
  return (
    <main>
      <AnalyticsTracker title={only ? `${only} - NexEagle` : "Team - NexEagle"} />
      <PageHero
        crumb="Team"
        eyebrow="Team and why NexEagle"
        title={title ?? "Doctors and engineers, building hospital software together"}
        intro={intro ?? "A surgeon on the founding team checks every clinical workflow. Engineers from NIT Warangal and IIT Bombay build it. Our deployment team sets it up in your hospital and stays close after go-live."}
        actions={<><Link href="/contact" className={btnPrimary}>Book a demo</Link><Link href="/careers" className={btnSecondary}>Join the team</Link></>}
        pose={{ src: "/assets/vita/vita-happy.webp", w: 1006, h: 760, alt: "Vita with wings open" }}
      />

      {groups.map((g) => {
        const people = TEAM.filter((m) => m.group === g.key);
        if (!people.length) return null;
        return (
          <section key={g.key} className="border-t border-slate-200/70 bg-white py-16 sm:py-20" aria-labelledby={`g-${g.key}`}>
            <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
              <h2 id={`g-${g.key}`} className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#0e2343] sm:text-3xl">{g.title}</h2>
              <ul className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
                {people.map((m) => <Person key={m.name} m={m} />)}
              </ul>
            </div>
          </section>
        );
      })}

      {!only && (
        <>
          <section id="why" className="scroll-mt-20 bg-[#f6f8fb] py-20 sm:py-28" aria-labelledby="why-title">
            <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#12857a]">Why NexEagle</p>
              <h2 id="why-title" className="mt-3 max-w-3xl font-display text-[2.2rem] font-bold leading-[1.04] tracking-[-0.03em] text-[#0e2343] sm:text-5xl">Hospital software that fits how Indian hospitals really work</h2>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-600">Most hospital software asks your staff to change how they work. NexEagle starts from your OPD, wards and counters, and takes the paperwork off them.</p>
              <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {REASONS.map(({ Icon, title, body }, i) => (
                  <Reveal as="li" key={title} delay={(i % 4) * 0.06} className="rounded-[20px] border border-slate-200 bg-white p-6">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#1ea99b]/10 text-[#12857a]"><Icon className="h-5 w-5" /></span>
                    <h3 className="mt-4 font-display text-lg font-bold leading-snug text-[#0e2343]">{title}</h3>
                    <p className="mt-1.5 leading-relaxed text-slate-600">{body}</p>
                  </Reveal>
                ))}
              </ul>
            </div>
          </section>
          <ClientsStrip />
          <BeforeAfter />
        </>
      )}

      <ClosingCTA />
    </main>
  );
}
