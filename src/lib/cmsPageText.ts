import type { Metadata } from "next";

// Page titles and descriptions set for nexeagle.com in the NexEagle CMS (Marketing → Manage Website → Page text, site
// "nexeagle.com"). Only text a person has applied there is public; drafts never are. Read on the server, cached for five
// minutes, and if the CMS cannot be reached in four seconds the page keeps the title and description written in its code,
// so the site never depends on the CMS being up.
// The title and description go into every page's metadata. The product and "For…" pages also show the intro, sections,
// questions, a Hindi intro and related-page links in one block above their own questions (CmsPageExtras), with the
// questions added to the page's FAQ structured data and the page's topics and other names to its WebPage or
// SoftwareApplication node. Every other page is laid out by hand and uses only the title and description.

const API_ORIGIN = (process.env.NEXT_PUBLIC_API_URL || "https://cms-api.nexeagle.com").replace(/\/api\/v1\/?$/, "").replace(/\/+$/, "");

export interface CmsFaq { q: string; a: string }
export interface CmsPageText {
  path: string; title?: string | null; description?: string | null; intro?: string | null; faq?: CmsFaq[];
  sections?: { heading: string; body: string }[]; links?: { text: string; path: string }[]; introHi?: string | null;
  about?: { about?: string[]; alternateNames?: string[] } | null;
}

type Fetcher = (url: string, init?: RequestInit & { next?: { revalidate?: number } }) => Promise<Response>;

/** A page address as the CMS keeps it: lower case, no trailing slash. */
export function normalizePath(path: string): string {
  let p = (path || "/").split(/[?#]/)[0].trim().toLowerCase();
  if (!p.startsWith("/")) p = `/${p}`;
  while (p.length > 1 && p.endsWith("/")) p = p.slice(0, -1);
  return p;
}

export async function getPageTexts(fetchImpl: Fetcher = fetch): Promise<CmsPageText[]> {
  try {
    const res = await fetchImpl(`${API_ORIGIN}/api/v1/website/public/nexeagle/page-texts`, {
      headers: { Accept: "application/json" },
      next: { revalidate: 300 },
      signal: AbortSignal.timeout(4000),
    });
    if (!res.ok) return [];
    const body = (await res.json()) as { data?: unknown };
    return Array.isArray(body?.data) ? (body.data as CmsPageText[]).filter((t) => typeof t?.path === "string") : [];
  } catch {
    return [];
  }
}

export async function getPageText(path: string, fetchImpl?: Fetcher): Promise<CmsPageText | null> {
  const want = normalizePath(path);
  return (await getPageTexts(fetchImpl)).find((t) => normalizePath(t.path) === want) ?? null;
}

const clean = (s: string | null | undefined, max: number) => {
  const t = (s ?? "").replace(/\s+/g, " ").trim();
  return t.length > 0 && t.length <= max ? t : null;
};

/**
 * The page's own metadata with the CMS title and description in place of the coded ones, in the search result and the
 * share card alike. The CMS title is used exactly as written (absolute), so what the CMS preview shows is what Google gets.
 */
export function withPageText(meta: Metadata, text: CmsPageText | null): Metadata {
  const title = clean(text?.title, 70);
  const description = clean(text?.description, 200);
  if (!title && !description) return meta;
  return {
    ...meta,
    ...(title ? { title: { absolute: title } } : {}),
    ...(description ? { description } : {}),
    openGraph: { ...(meta.openGraph ?? {}), ...(title ? { title } : {}), ...(description ? { description } : {}) },
    twitter: { ...(meta.twitter ?? {}), ...(title ? { title } : {}), ...(description ? { description } : {}) },
  };
}

/** For a page whose metadata is written in its code: the same, with any CMS title and description for its address. */
export async function pageMetadata(path: string, meta: Metadata): Promise<Metadata> {
  return withMarkdown(path, withPageText(meta, await getPageText(path)));
}

/** The address of a page's Markdown copy, made at build time by scripts/build-markdown.mjs. */
export function markdownPath(path: string): string {
  const p = normalizePath(path);
  return p === "/" ? "/index.md" : `${p}.md`;
}

/** Adds <link rel="alternate" type="text/markdown"> so readers and AI tools can find the page's plain-text copy. */
export function withMarkdown(path: string, meta: Metadata): Metadata {
  return { ...meta, alternates: { ...(meta.alternates ?? {}), types: { ...(meta.alternates?.types ?? {}), "text/markdown": markdownPath(path) } } };
}

/** Only an address on this site: "/something", never another site or a script. */
export const isSitePath = (p: unknown): p is string =>
  typeof p === "string" && p.startsWith("/") && !p.startsWith("//") && p.length <= 300 && !/[\s:\\]/.test(p);

const str = (v: unknown, max: number) => (typeof v === "string" ? v.replace(/\r/g, "").trim().slice(0, max) : "");
const words = (v: unknown) => (Array.isArray(v) ? v.map((x) => str(x, 80)).filter(Boolean).slice(0, 6) : []);

/** The CMS's slots for a page, cleaned again here so a bad value never reaches the page. */
export function pageSlots(t: CmsPageText | null) {
  return {
    intro: str(t?.intro, 4000),
    faq: (t?.faq ?? []).map((f) => ({ q: str(f?.q, 300), a: str(f?.a, 2000) })).filter((f) => f.q && f.a).slice(0, 12),
    sections: (t?.sections ?? []).map((x) => ({ heading: str(x?.heading, 100), body: str(x?.body, 2500) })).filter((x) => x.heading && x.body).slice(0, 4),
    links: (t?.links ?? []).filter((l) => isSitePath(l?.path)).map((l) => ({ text: str(l.text, 80), path: l.path })).filter((l) => l.text).slice(0, 8),
    introHi: /[\u0900-\u097F]/.test(t?.introHi ?? "") ? str(t?.introHi, 1500) : "",
    about: words(t?.about?.about),
    alternateNames: words(t?.about?.alternateNames),
  };
}
export type PageSlots = ReturnType<typeof pageSlots>;

/** The page's own questions, then the CMS's that it does not already have. */
export function mergeFaq(own: CmsFaq[], cms: CmsFaq[]): CmsFaq[] {
  const seen = new Set(own.map((f) => f.q.trim().toLowerCase()));
  return [...own, ...cms.filter((f) => !seen.has(f.q.trim().toLowerCase()))];
}

/** schema.org about and alternateName for the page's main node, when the CMS gives any. */
export function aboutSchema(s: PageSlots) {
  return {
    ...(s.about.length ? { about: s.about.map((name) => ({ "@type": "Thing", name })) } : {}),
    ...(s.alternateNames.length ? { alternateName: s.alternateNames } : {}),
  };
}
