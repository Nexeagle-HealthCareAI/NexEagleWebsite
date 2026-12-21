import type { Metadata } from "next";

// Page titles and descriptions set for nexeagle.com in the NexEagle CMS (Marketing → Manage Website → Page text, site
// "nexeagle.com"). Only text a person has applied there is public; drafts never are. Read on the server, cached for five
// minutes, and if the CMS cannot be reached in four seconds the page keeps the title and description written in its code,
// so the site never depends on the CMS being up.
// Only the title and description are used here: this site's pages are laid out by hand, so an intro or questions
// written in the CMS for nexeagle.com are not shown.

const API_ORIGIN = (process.env.NEXT_PUBLIC_API_URL || "https://cms-api.nexeagle.com").replace(/\/api\/v1\/?$/, "").replace(/\/+$/, "");

export interface CmsPageText { path: string; title?: string | null; description?: string | null }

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
