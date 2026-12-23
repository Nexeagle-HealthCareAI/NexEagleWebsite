"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Clock, MapPin } from "lucide-react";
import { formatDate, jobMeta, type CareerJob } from "@/lib/careers";

// The open roles, as written in the NexEagle CMS (Manage Website → Careers). Each card opens the role's own page,
// where the application form is.

type Filter = "all" | "jobs" | "internships";

export default function CareersClient({ jobs }: { jobs: CareerJob[] | null }) {
  const [filter, setFilter] = useState<Filter>("all");
  const list = jobs ?? [];
  const internships = list.filter((j) => j.jobType === "Internship");
  const others = list.filter((j) => j.jobType !== "Internship");
  const shown = filter === "jobs" ? others : filter === "internships" ? internships : list;
  const tabs: { id: Filter; label: string; n: number }[] = [
    { id: "all", label: "All", n: list.length },
    { id: "jobs", label: "Jobs", n: others.length },
    { id: "internships", label: "Internships", n: internships.length },
  ];

  return (
    <section className="pb-20 sm:pb-28" aria-labelledby="roles-title">
      <div className="mx-auto max-w-[1100px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="roles-title" className="font-display text-2xl font-medium tracking-[-0.02em] text-[#12203A] sm:text-3xl">Open roles</h2>
          {list.length > 0 && internships.length > 0 && others.length > 0 && (
            <div role="group" aria-label="Show" className="flex gap-2" data-md="skip">
              {tabs.map((t) => (
                <button key={t.id} type="button" aria-pressed={filter === t.id} onClick={() => setFilter(t.id)}
                  className={`h-10 rounded-[4px] px-4 text-sm font-medium transition-colors ${filter === t.id ? "bg-[#12203A] text-white" : "border border-[#C9C2B4] bg-white text-[#12203A] hover:border-[#12203A]"}`}>
                  {t.label} <span className={filter === t.id ? "text-white/70" : "text-[#8A93A3]"}>{t.n}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {jobs === null ? (
          <p className="mt-6 border-t border-[#12203A] pt-6 text-[#3D4A5F]">
            The list of open roles could not be loaded just now. Please try again in a few minutes, or send a general application below.
          </p>
        ) : list.length === 0 ? (
          <p className="mt-6 border-t border-[#12203A] pt-6 text-[#3D4A5F]">
            No roles are open right now. You can still send a general application, and we will keep it in mind when a role opens.
          </p>
        ) : (
          <ul className="mt-6 grid gap-4 md:grid-cols-2">
            {shown.map((r) => (
              <li key={r.slug}>
                <Link href={`/careers/${r.slug}`} className="group flex h-full flex-col border-t border-[#12203A] pt-6 transition-shadow hover:border-[#0E7A70]/50 sm:p-7">
                  <span className="text-xs font-bold uppercase tracking-[0.08em] text-[#0E7A70]">{[r.team, r.jobTypeLabel].filter(Boolean).join(" · ")}</span>
                  <span className="mt-2 block font-display text-xl font-medium text-[#12203A] sm:text-2xl">{r.title}</span>
                  <span className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm text-[#5A6578]">
                    <span className="flex items-center gap-1.5"><MapPin className="h-4 w-4" aria-hidden="true" />{jobMeta(r)}</span>
                    {r.closesOn && <span className="flex items-center gap-1.5"><Clock className="h-4 w-4" aria-hidden="true" />Applications close {formatDate(r.closesOn)}</span>}
                  </span>
                  <span className="mt-4 flex-1 leading-relaxed text-[#2B3850]">{r.summary}</span>
                  <span className="mt-5 inline-flex items-center gap-1.5 font-semibold text-[#12203A] group-hover:text-[#0E7A70]">See the role and apply <ArrowRight className="h-4 w-4" aria-hidden="true" /></span>
                </Link>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-10 rounded-lg bg-[#ECE8DF] p-6 sm:flex sm:items-center sm:justify-between sm:p-8">
          <div>
            <p className="font-display text-xl font-medium text-[#12203A]">Don&apos;t see your role?</p>
            <p className="mt-1 text-[#3D4A5F]">If you want to build software that hospitals rely on, tell us what you&apos;d bring.</p>
          </div>
          <Link href="/careers/general" className="mt-4 inline-flex h-12 items-center rounded-[4px] border border-[#C9C2B4] bg-white px-6 font-medium text-[#12203A] hover:border-[#12203A] sm:mt-0">Send a general application</Link>
        </div>
      </div>
    </section>
  );
}
