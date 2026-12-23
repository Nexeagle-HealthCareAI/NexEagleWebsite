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
          <h2 id="roles-title" className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#0e2343] sm:text-3xl">Open roles</h2>
          {list.length > 0 && internships.length > 0 && others.length > 0 && (
            <div role="group" aria-label="Show" className="flex gap-2" data-md="skip">
              {tabs.map((t) => (
                <button key={t.id} type="button" aria-pressed={filter === t.id} onClick={() => setFilter(t.id)}
                  className={`h-10 rounded-full px-4 text-sm font-semibold transition-colors ${filter === t.id ? "bg-[#0e2343] text-white" : "border border-slate-300 bg-white text-[#0e2343] hover:border-[#0e2343]"}`}>
                  {t.label} <span className={filter === t.id ? "text-white/70" : "text-slate-400"}>{t.n}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {jobs === null ? (
          <p className="mt-6 rounded-[1.5rem] border border-slate-200 bg-white p-6 text-slate-600">
            The list of open roles could not be loaded just now. Please try again in a few minutes, or send a general application below.
          </p>
        ) : list.length === 0 ? (
          <p className="mt-6 rounded-[1.5rem] border border-slate-200 bg-white p-6 text-slate-600">
            No roles are open right now. You can still send a general application, and we will keep it in mind when a role opens.
          </p>
        ) : (
          <ul className="mt-6 grid gap-4 md:grid-cols-2">
            {shown.map((r) => (
              <li key={r.slug}>
                <Link href={`/careers/${r.slug}`} className="group flex h-full flex-col rounded-[1.5rem] border border-slate-200 bg-white p-6 transition-shadow hover:border-[#1ea99b]/50 hover:shadow-[0_24px_60px_-30px_rgba(14,35,67,0.4)] sm:p-7">
                  <span className="text-xs font-bold uppercase tracking-[0.08em] text-[#12857a]">{[r.team, r.jobTypeLabel].filter(Boolean).join(" · ")}</span>
                  <span className="mt-2 block font-display text-xl font-semibold text-[#0e2343] sm:text-2xl">{r.title}</span>
                  <span className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm text-slate-500">
                    <span className="flex items-center gap-1.5"><MapPin className="h-4 w-4" aria-hidden="true" />{jobMeta(r)}</span>
                    {r.closesOn && <span className="flex items-center gap-1.5"><Clock className="h-4 w-4" aria-hidden="true" />Applications close {formatDate(r.closesOn)}</span>}
                  </span>
                  <span className="mt-4 flex-1 leading-relaxed text-slate-700">{r.summary}</span>
                  <span className="mt-5 inline-flex items-center gap-1.5 font-semibold text-[#0e2343] group-hover:text-[#12857a]">See the role and apply <ArrowRight className="h-4 w-4" aria-hidden="true" /></span>
                </Link>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-10 rounded-[1.5rem] bg-[#f4f8f8] p-6 sm:flex sm:items-center sm:justify-between sm:p-8">
          <div>
            <p className="font-display text-xl font-semibold text-[#0e2343]">Don&apos;t see your role?</p>
            <p className="mt-1 text-slate-600">If you want to build software that hospitals rely on, tell us what you&apos;d bring.</p>
          </div>
          <Link href="/careers/general" className="mt-4 inline-flex h-12 items-center rounded-full border border-slate-300 bg-white px-6 font-semibold text-[#0e2343] hover:border-[#0e2343] sm:mt-0">Send a general application</Link>
        </div>
      </div>
    </section>
  );
}
