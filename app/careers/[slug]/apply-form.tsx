"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { CheckCircle2, FileText, Upload } from "lucide-react";
import type { CareerAsks, CareerQuestion } from "@/lib/careers";

// The application form. Sent to this site's own /api/careers/apply/{slug}, which forwards it to the NexEagle CMS.
// Files are checked here for type and size only to save the applicant a wasted upload; the CMS checks them again.

const field = "h-12 w-full rounded-xl border border-slate-300 bg-white px-4 text-[0.98rem] text-[#0e2343] outline-none transition-colors placeholder:text-slate-400 focus:border-[#1ea99b] focus:ring-4 focus:ring-[#1ea99b]/15";
const area = "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-[0.98rem] text-[#0e2343] outline-none transition-colors placeholder:text-slate-400 focus:border-[#1ea99b] focus:ring-4 focus:ring-[#1ea99b]/15";
const label = "mb-1.5 block text-sm font-semibold text-[#0e2343]";
const MAX = 5 * 1024 * 1024;
const ACCEPT = ".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document";

function Opt({ on }: { on: boolean }) {
  return on ? <span className="font-normal text-slate-500"> (optional)</span> : null;
}

function FilePick({ id, name, required, file, onPick, error }: { id: string; name: string; required: boolean; file: File | null; onPick: (f: File | null) => void; error: string | null }) {
  const ref = useRef<HTMLInputElement>(null);
  return (
    <div>
      <input ref={ref} id={id} name={name} type="file" accept={ACCEPT} className="sr-only" aria-required={required}
        onChange={(e) => onPick(e.target.files?.[0] ?? null)} aria-describedby={`${id}-help`} />
      <label htmlFor={id} className="flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-slate-300 bg-white px-4 py-3 hover:border-[#1ea99b]">
        {file ? <FileText className="h-5 w-5 text-[#12857a]" aria-hidden="true" /> : <Upload className="h-5 w-5 text-slate-400" aria-hidden="true" />}
        <span className="flex-1 truncate text-[0.98rem] text-[#0e2343]">{file ? file.name : "Choose a file"}</span>
        <span className="text-sm font-semibold text-[#12857a]">{file ? "Change" : "Browse"}</span>
      </label>
      <p id={`${id}-help`} className={`mt-1 text-xs ${error ? "text-red-600" : "text-slate-500"}`}>{error ?? "PDF or Word, up to 5 MB"}</p>
    </div>
  );
}

export default function ApplyForm({ slug, title, asks, questions }: { slug: string; title: string; asks: CareerAsks; questions: CareerQuestion[] }) {
  const [resume, setResume] = useState<File | null>(null);
  const [letterFile, setLetterFile] = useState<File | null>(null);
  const [letterAsFile, setLetterAsFile] = useState(false);
  const [fileError, setFileError] = useState<{ resume: string | null; letter: string | null }>({ resume: null, letter: null });
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState<string | null>(null);

  const pick = (which: "resume" | "letter", f: File | null) => {
    const bad = f && f.size > MAX ? "This file is larger than 5 MB." : f && !/\.(pdf|docx?)$/i.test(f.name) ? "Choose a PDF or Word file." : null;
    setFileError((e) => ({ ...e, [which]: bad }));
    if (which === "resume") setResume(bad ? null : f); else setLetterFile(bad ? null : f);
  };

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    if (asks.resume === "Required" && !resume) { setFileError((x) => ({ ...x, resume: "Attach your résumé or CV." })); return; }
    if (asks.letter === "Required" && letterAsFile && !letterFile) { setFileError((x) => ({ ...x, letter: "Attach your letter, or write it here instead." })); return; }
    const data = new FormData(e.currentTarget);
    data.delete("resume"); data.delete("letterFile");
    if (resume) data.set("resume", resume);
    if (letterAsFile && letterFile) { data.set("letterFile", letterFile); data.delete("letter"); }
    data.set("sourcePage", window.location.pathname);
    setState("sending");
    try {
      const res = await fetch(`/api/careers/apply/${slug}`, { method: "POST", body: data });
      const body = (await res.json().catch(() => null)) as { message?: string } | null;
      if (!res.ok) { setError(body?.message || "Your application could not be sent. Please try again."); setState("idle"); return; }
      setState("sent");
    } catch {
      setError("Your application could not be sent. Check your connection and try again.");
      setState("idle");
    }
  };

  if (state === "sent") {
    return (
      <div className="rounded-[1.5rem] border border-[#1ea99b]/40 bg-[#f4f8f8] p-6 sm:p-8" role="status">
        <CheckCircle2 className="h-8 w-8 text-[#12857a]" aria-hidden="true" />
        <p className="mt-3 font-display text-2xl font-semibold text-[#0e2343]">Thank you. Your application has reached us.</p>
        <p className="mt-2 text-slate-600">We have emailed you a receipt. The team reads every application, and if your experience fits {slug === "general" ? "a role" : "the role"}, someone will contact you by email or phone.</p>
        <Link href="/careers" className="mt-5 inline-flex h-11 items-center rounded-full border border-slate-300 bg-white px-5 font-semibold text-[#0e2343] hover:border-[#0e2343]">See all roles</Link>
      </div>
    );
  }

  const letterRequired = asks.letter === "Required";
  return (
    <form onSubmit={submit} className="rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-[0_24px_60px_-40px_rgba(14,35,67,0.45)] sm:p-8" aria-labelledby="apply-title">
      <h2 id="apply-title" className="font-display text-2xl font-semibold text-[#0e2343]">Apply{slug === "general" ? "" : ` for ${title}`}</h2>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2"><label className={label} htmlFor="fullName">Full name</label><input id="fullName" name="fullName" required autoComplete="name" className={field} /></div>
        <div><label className={label} htmlFor="email">Email</label><input id="email" name="email" type="email" required autoComplete="email" className={field} /></div>
        <div><label className={label} htmlFor="phone">Phone, ideally WhatsApp</label><input id="phone" name="phone" type="tel" required autoComplete="tel" inputMode="tel" placeholder="+91" className={field} /></div>
        <div><label className={label} htmlFor="city">City</label><input id="city" name="city" required autoComplete="address-level2" className={field} /></div>
        {asks.education !== "Off" && (
          <div><label className={label} htmlFor="graduationYear">Graduation year<Opt on={asks.education === "Optional"} /></label>
            <input id="graduationYear" name="graduationYear" inputMode="numeric" pattern="(19[7-9][0-9]|20[0-3][0-9]|2040)" required={asks.education === "Required"} placeholder="2027" className={field} /></div>
        )}
        {asks.education !== "Off" && (
          <div className="sm:col-span-2"><label className={label} htmlFor="college">College and course<Opt on={asks.education === "Optional"} /></label>
            <input id="college" name="college" required={asks.education === "Required"} className={field} /></div>
        )}
        {asks.links !== "Off" && (
          <div className="sm:col-span-2"><label className={label} htmlFor="links">LinkedIn, GitHub or portfolio<Opt on={asks.links === "Optional"} /></label>
            <input id="links" name="links" required={asks.links === "Required"} placeholder="linkedin.com/in/yourname" className={field} /></div>
        )}
        {asks.notice !== "Off" && (
          <div className="sm:col-span-2"><label className={label} htmlFor="noticePeriod">When could you start?<Opt on={asks.notice === "Optional"} /></label>
            <input id="noticePeriod" name="noticePeriod" required={asks.notice === "Required"} placeholder="After my exams in May, or a one-month notice" className={field} /></div>
        )}
        {asks.resume !== "Off" && (
          <div className="sm:col-span-2"><span className={label}>Résumé or CV<Opt on={asks.resume === "Optional"} /></span>
            <FilePick id="resume" name="resume" required={asks.resume === "Required"} file={resume} onPick={(f) => pick("resume", f)} error={fileError.resume} /></div>
        )}
        {asks.letter !== "Off" && (
          <div className="sm:col-span-2">
            <label className={label} htmlFor="letter">{slug === "general" ? "What would you bring to NexEagle?" : "Why do you want this role?"}<Opt on={!letterRequired} /></label>
            {letterAsFile ? (
              <FilePick id="letterFile" name="letterFile" required={letterRequired} file={letterFile} onPick={(f) => pick("letter", f)} error={fileError.letter} />
            ) : (
              <textarea id="letter" name="letter" rows={6} required={letterRequired} maxLength={8000} className={area} placeholder="A few paragraphs is plenty." />
            )}
            <button type="button" className="mt-1 text-sm font-semibold text-[#12857a] hover:text-[#0e2343]" onClick={() => setLetterAsFile((v) => !v)}>
              {letterAsFile ? "Or write it here instead" : "Or upload it as a file"}
            </button>
          </div>
        )}
        {questions.map((q) => (
          <div key={q.id} className="sm:col-span-2"><label className={label} htmlFor={`q-${q.id}`}>{q.label}<Opt on={!q.required} /></label>
            <textarea id={`q-${q.id}`} name={`answer_${q.id}`} rows={3} required={q.required} maxLength={1000} className={area} /></div>
        ))}
        <div className="hidden" aria-hidden="true"><label htmlFor="website">Website</label><input id="website" name="website" tabIndex={-1} autoComplete="off" /></div>
        <div className="sm:col-span-2">
          <label className="flex items-start gap-3 text-sm text-slate-600">
            <input type="checkbox" name="consent" value="true" required className="mt-1 h-4 w-4 accent-[#12857a]" />
            <span>I agree that NexEagle keeps my application to consider me for this and similar roles, as the <Link href="/privacy#job-applications" className="font-semibold text-[#12857a] underline">privacy policy</Link> explains.</span>
          </label>
        </div>
      </div>
      {error && <p className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">{error}</p>}
      <button type="submit" disabled={state === "sending"} className="mt-6 inline-flex h-12 w-full items-center justify-center rounded-full bg-[#0e2343] font-semibold text-white hover:bg-[#13305c] disabled:opacity-60">
        {state === "sending" ? "Sending…" : "Send application"}
      </button>
      <p className="mt-2 text-center text-xs text-slate-500">You&apos;ll get an email that we&apos;ve received it.</p>
    </form>
  );
}
