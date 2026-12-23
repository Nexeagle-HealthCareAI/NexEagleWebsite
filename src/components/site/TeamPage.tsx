import Image from "next/image";
import Link from "next/link";
import { Linkedin } from "lucide-react";
import PageHero, { btnPrimary, btnSecondary } from "./PageHero";
import { Reveal } from "./Motion";
import { TEAM, type Member } from "@/lib/team";
import { ClientsStrip } from "@/components/home-v2/Sections";
import { ClosingA as ClosingCTA } from "@/components/home-a/HomeA";
import AnalyticsTracker from "@/components/AnalyticsTracker";



const GROUPS: { key: Member["group"]; title: string }[] = [
  { key: "Founding team", title: "Founding team" },
  { key: "Medical & research", title: "Medical & research" },
  { key: "Product & engineering", title: "Product & engineering" },
];

function Person({ m }: { m: Member }) {
  return (
    <li className="group">
      <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-transparent">
        {m.image ? (
          <Image src={m.image} alt={m.name} fill sizes="(min-width: 1024px) 280px, 45vw" className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]" />
        ) : (
          <span className="absolute inset-0 grid place-items-center font-display text-5xl font-medium text-[#0E7A70]/70">
            {m.name.split(" ").slice(-2).map((w) => w[0]).join("")}
          </span>
        )}
      </div>
      <div className="mt-4 flex items-start justify-between gap-3">
        <div>
          <p className="font-display text-lg font-medium leading-tight text-[#12203A]">{m.name}</p>
          <p className="mt-0.5 text-sm font-medium text-[#0E7A70]">{m.role}</p>
        </div>
        {m.linkedin && (
          <a href={m.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${m.name} on LinkedIn`} className="grid h-9 w-9 shrink-0 place-items-center rounded-[4px] border border-[#D9D4CA] text-[#5A6578] transition-colors hover:border-[#0a66c2] hover:text-[#0a66c2]">
            <Linkedin className="h-4 w-4" />
          </a>
        )}
      </div>
      {m.credential !== m.role && <p className="mt-1 text-sm text-[#5A6578]">{m.credential}</p>}
      <p className="mt-2 text-[0.95rem] leading-relaxed text-[#3D4A5F]">{m.focus}</p>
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
        intro={intro ?? "A surgeon on the founding team checks every clinical workflow. Engineers from NIT Warangal and IIT Bombay build it. The deployment team sets it up in your hospital and stays close after go-live."}
        actions={<><Link href="/contact" className={btnPrimary}>Book a demo</Link><Link href="/careers" className={btnSecondary}>Join the team</Link></>}
        pose={{ src: "/assets/vita/vita-happy.webp", w: 1006, h: 760, alt: "Vita with wings open" }}
      />

      {groups.map((g) => {
        const people = TEAM.filter((m) => m.group === g.key);
        if (!people.length) return null;
        return (
          <section key={g.key} className="border-t border-[#D9D4CA] py-16 sm:py-20" aria-labelledby={`g-${g.key}`}>
            <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
              <h2 id={`g-${g.key}`} className="font-display text-2xl font-medium tracking-[-0.02em] text-[#12203A] sm:text-3xl">{g.title}</h2>
              <ul className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
                {people.map((m) => <Person key={m.name} m={m} />)}
              </ul>
            </div>
          </section>
        );
      })}

      {!only && (
        <>
          <section id="why" className="scroll-mt-20 border-t border-[#D9D4CA] py-16" aria-labelledby="why-title">
            <div className="mx-auto flex max-w-[1280px] flex-col gap-4 px-5 sm:px-8 md:flex-row md:items-end md:justify-between lg:px-10">
              <div>
                <p className="font-mono text-[0.8rem] uppercase tracking-[0.02em] text-[#0E7A70]">Why NexEagle</p>
                <h2 id="why-title" className="mt-3 max-w-3xl font-display text-[2rem] font-medium leading-[1.08] text-[#12203A] sm:text-[2.6rem]">One patient record, from the first search to the signed report</h2>
              </div>
              <Link href="/why-nexeagle" className="font-medium text-[#12203A] hover:text-[#0E7A70]">Five facts you can check →</Link>
            </div>
          </section>
          <ClientsStrip />
        </>
      )}

      <ClosingCTA />
    </main>
  );
}
