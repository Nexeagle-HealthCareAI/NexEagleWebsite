// Jobs and internships written in the NexEagle CMS (Manage Website → Careers, site nexeagle.com). Only open roles are
// public; drafts and closed roles never are. Read on the server, cached for two minutes. If the CMS cannot be reached in
// four seconds the careers page says so and keeps the general application, so the site never depends on the CMS being up.

export const CMS_ORIGIN = (process.env.NEXT_PUBLIC_API_URL || "https://cms-api.nexeagle.com").replace(/\/api\/v1\/?$/, "").replace(/\/+$/, "");
const BASE = `${CMS_ORIGIN}/api/v1/website/public/nexeagle/careers`;

export type AskLevel = "Required" | "Optional" | "Off";
export interface CareerAsks { resume: AskLevel; letter: AskLevel; links: AskLevel; education: AskLevel; notice: AskLevel }
export interface CareerQuestion { id: string; label: string; required: boolean }

export interface CareerJob {
  slug: string; title: string; team: string | null; jobType: "FullTime" | "PartTime" | "Internship" | "Contract"; jobTypeLabel: string;
  location: string | null; workMode: "OnSite" | "Hybrid" | "Remote"; workModeLabel: string; experience: string | null; pay: string | null;
  startsText: string | null; summary: string; duties: string[]; requirements: string[]; niceToHave: string[]; skills: string[];
  closesOn: string | null; publishedAt: string | null; updatedAt: string; asks: CareerAsks; questions: CareerQuestion[];
}

/** The form for a general application: a résumé and a letter; the rest is optional. */
export const GENERAL_ASKS: CareerAsks = { resume: "Required", letter: "Required", links: "Optional", education: "Optional", notice: "Optional" };

type Fetcher = (url: string, init?: RequestInit & { next?: { revalidate?: number } }) => Promise<Response>;

/** Open roles, or null when the CMS could not be reached (not the same as "no roles open"). */
export async function getOpenJobs(fetchImpl: Fetcher = fetch): Promise<CareerJob[] | null> {
  try {
    const res = await fetchImpl(BASE, { headers: { Accept: "application/json" }, next: { revalidate: 120 }, signal: AbortSignal.timeout(4000) });
    if (!res.ok) return null;
    const body = (await res.json()) as { data?: unknown };
    return Array.isArray(body?.data) ? (body.data as CareerJob[]).filter((j) => typeof j?.slug === "string") : null;
  } catch {
    return null;
  }
}

/** One open role, or null when it is not open (or the CMS could not be reached). */
export async function getJob(slug: string, fetchImpl: Fetcher = fetch): Promise<CareerJob | null> {
  if (!/^[a-z0-9-]{1,100}$/.test(slug)) return null;
  try {
    const res = await fetchImpl(`${BASE}/${slug}`, { headers: { Accept: "application/json" }, next: { revalidate: 120 }, signal: AbortSignal.timeout(4000) });
    if (!res.ok) return null;
    const body = (await res.json()) as { data?: CareerJob };
    return body?.data && typeof body.data.slug === "string" ? body.data : null;
  } catch {
    return null;
  }
}

const TYPE: Record<CareerJob["jobType"], string> = { FullTime: "FULL_TIME", PartTime: "PART_TIME", Internship: "INTERN", Contract: "CONTRACTOR" };

/** "Remote · Kolkata · 6 months" as the cards and the page show it. */
export function jobMeta(j: CareerJob, withClose = false): string {
  const where = j.workMode === "OnSite" ? j.location : [j.workModeLabel, j.location].filter(Boolean).join(" · ");
  const close = withClose && j.closesOn ? `applications close ${formatDate(j.closesOn)}` : null;
  return [where, j.experience, close].filter(Boolean).join(" · ");
}

export function formatDate(iso: string): string {
  return new Date(`${iso.slice(0, 10)}T00:00:00Z`).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
}

/** Schema.org JobPosting for one role: only what the page itself shows. */
export function jobPosting(j: CareerJob, siteUrl: string) {
  const description = [
    `<p>${esc(j.summary)}</p>`,
    j.duties.length ? `<p>What you'll do:</p><ul>${j.duties.map((d) => `<li>${esc(d)}</li>`).join("")}</ul>` : "",
    j.requirements.length ? `<p>What we look for:</p><ul>${j.requirements.map((d) => `<li>${esc(d)}</li>`).join("")}</ul>` : "",
  ].join("");
  return {
    "@type": "JobPosting",
    "@id": `${siteUrl}/careers/${j.slug}#job`,
    url: `${siteUrl}/careers/${j.slug}`,
    title: j.title,
    description,
    datePosted: (j.publishedAt ?? j.updatedAt).slice(0, 10),
    ...(j.closesOn ? { validThrough: `${j.closesOn.slice(0, 10)}T23:59:59+05:30` } : {}),
    employmentType: TYPE[j.jobType],
    hiringOrganization: { "@type": "Organization", "@id": `${siteUrl}/#organization`, name: "NexEagle", sameAs: siteUrl, logo: `${siteUrl}/assets/logo.webp` },
    ...(j.location ? { jobLocation: { "@type": "Place", address: { "@type": "PostalAddress", addressLocality: j.location.replace(/\s+or remote$/i, ""), addressCountry: "IN" } } } : {}),
    ...(j.workMode === "Remote" ? { jobLocationType: "TELECOMMUTE", applicantLocationRequirements: { "@type": "Country", name: "India" } } : {}),
    ...(j.skills.length ? { skills: j.skills.join(", ") } : {}),
    directApply: true,
  };
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
