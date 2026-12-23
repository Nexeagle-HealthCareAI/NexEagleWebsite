import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import AnalyticsTracker from "@/components/AnalyticsTracker";
import { shareMeta } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";
import { GENERAL_ASKS, getJob, getOpenJobs, jobMeta, jobPosting, type CareerJob } from "@/lib/careers";
import ApplyForm from "./apply-form";

// One role from the CMS (Manage Website → Careers) with its application form, or /careers/general for an application
// without a role. A role that is closed or past its closing date is not found here; its applications stay in the CMS.

export const revalidate = 120;
export const dynamicParams = true;

export async function generateStaticParams() {
  const jobs = await getOpenJobs();
  return [{ slug: "general" }, ...(jobs ?? []).map((j) => ({ slug: j.slug }))];
}

const GENERAL_TITLE = "Send a general application | NexEagle careers";
const GENERAL_DESCRIPTION = "Don't see your role at NexEagle? Send your résumé and a few lines on what you'd bring, and we will keep it in mind when a role opens.";

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  if (params.slug === "general") {
    return {
      title: { absolute: GENERAL_TITLE }, description: GENERAL_DESCRIPTION, alternates: { canonical: "/careers/general" },
      robots: { index: false, follow: true }, ...shareMeta("/careers/general", GENERAL_TITLE, GENERAL_DESCRIPTION),
    };
  }
  const job = await getJob(params.slug);
  if (!job) return { title: "Role not open", robots: { index: false, follow: true } };
  const title = `${job.title}: ${job.jobTypeLabel} at NexEagle | NexEagle careers`;
  const description = job.summary.length > 155 ? `${job.summary.slice(0, 152).trimEnd()}…` : job.summary;
  // No Markdown copy: roles open and close between builds, and a copy would outlive its role.
  return {
    title: { absolute: title }, description, alternates: { canonical: `/careers/${job.slug}` },
    ...shareMeta(`/careers/${job.slug}`, title, description),
  };
}

function Points({ title, items }: { title: string; items: string[] }) {
  if (items.length === 0) return null;
  return (
    <>
      <h2 className="mt-8 font-display text-xl font-semibold text-[#0e2343]">{title}</h2>
      <ul className="mt-3 list-disc space-y-1.5 pl-5 text-slate-700">{items.map((d) => <li key={d}>{d}</li>)}</ul>
    </>
  );
}

function Role({ job }: { job: CareerJob }) {
  return (
    <div>
      <p className="text-xs font-bold uppercase tracking-[0.08em] text-[#12857a]">{[job.team, job.jobTypeLabel].filter(Boolean).join(" · ")}</p>
      <h1 className="mt-2 font-display text-3xl font-semibold tracking-[-0.02em] text-[#0e2343] sm:text-4xl">{job.title}</h1>
      <p className="mt-2 text-slate-500">{jobMeta(job, true)}</p>
      <p className="mt-5 text-lg leading-relaxed text-slate-700">{job.summary}</p>
      {(job.pay || job.startsText) && (
        <dl className="mt-5 flex flex-wrap gap-x-8 gap-y-2 text-sm">
          {job.pay && <div><dt className="text-slate-500">Stipend or salary</dt><dd className="font-semibold text-[#0e2343]">{job.pay}</dd></div>}
          {job.startsText && <div><dt className="text-slate-500">Starts</dt><dd className="font-semibold text-[#0e2343]">{job.startsText}</dd></div>}
        </dl>
      )}
      <Points title="What you'll do" items={job.duties} />
      <Points title="What we look for" items={job.requirements} />
      <Points title="Nice to have" items={job.niceToHave} />
      {job.skills.length > 0 && (
        <div className="mt-6 flex flex-wrap gap-2">{job.skills.map((s) => <span key={s} className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-600">{s}</span>)}</div>
      )}
    </div>
  );
}

export default async function CareerRolePage({ params }: { params: { slug: string } }) {
  const general = params.slug === "general";
  const job = general ? null : await getJob(params.slug);
  if (!general && !job) notFound();

  return (
    <main className="pb-20 pt-6 sm:pb-28 sm:pt-10">
      {job && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", ...jobPosting(job, SITE_URL) }) }} />}
      <AnalyticsTracker title={job ? `Careers: ${job.title}` : "Careers: general application"} />
      <div className="mx-auto max-w-[1100px] px-5 sm:px-8 lg:px-12">
        <Link href="/careers" className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#12857a] hover:text-[#0e2343]"><ArrowLeft className="h-4 w-4" aria-hidden="true" /> All roles</Link>
        <div className="mt-6 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            {job ? <Role job={job} /> : (
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.08em] text-[#12857a]">Careers</p>
                <h1 className="mt-2 font-display text-3xl font-semibold tracking-[-0.02em] text-[#0e2343] sm:text-4xl">Send a general application</h1>
                <p className="mt-5 text-lg leading-relaxed text-slate-700">
                  No open role fits, but you want to build software that hospitals rely on? Send your résumé and tell us what you&apos;d bring.
                  We read every application and keep it in mind when a role opens.
                </p>
              </div>
            )}
          </div>
          <div className="lg:col-span-6" data-md="skip">
            <ApplyForm slug={job ? job.slug : "general"} title={job ? job.title : "General application"} asks={job ? job.asks : GENERAL_ASKS} questions={job ? job.questions : []} />
          </div>
        </div>
      </div>
    </main>
  );
}
