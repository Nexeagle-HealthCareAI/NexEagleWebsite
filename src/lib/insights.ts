import { cache } from "react";
import { DOCTORDEKHO_URL } from "@/lib/site";

// Insights: writing on health technology, hospital operations, research and policy. The articles live on Doctor Dekho
// (doctordekho.nexeagle.com/insights), where they are read in full. This site shows a card and a short summary for the newest ones
// and links there, so search engines see one copy of each article and this site's visitors are sent to it.
//
// Read on the server from the EasyHMS public API, kept for ten minutes. If the API is not set up, cannot be reached in four seconds,
// or has no such article yet, the list is empty and the section is simply not shown.

const BASE_URL = (process.env.EASYHMS_API_BASE_URL ?? "").replace(/\/+$/, "");
const API_KEY = process.env.EASYHMS_API_KEY ?? "";
const KEY_HEADER = process.env.EASYHMS_API_KEY_HEADER ?? "X-Api-Key";

export interface InsightCard {
  title: string;
  summary: string;
  /** "Rohan Mehta, Product manager, HealthTech India" or just the name. Empty when the article names nobody. */
  by: string;
  /** "26 Nov 2026" */
  date: string;
  /** The full article, on Doctor Dekho. */
  href: string;
}

export const INSIGHTS_URL = `${DOCTORDEKHO_URL}/insights`;

const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const text = (v: unknown, max: number): string => (typeof v === "string" ? v.trim().slice(0, max) : "");

function formatDate(iso: unknown): string {
  const d = typeof iso === "string" ? new Date(iso) : null;
  if (!d || Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
}

/** A summary cut at a word, for a card. */
function clip(s: string, max: number): string {
  if (s.length <= max) return s;
  const cut = s.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[\s,;:.\-–—]+$/, "")}…`;
}

/** The newest sector updates as cards. Anything that does not read right (no title, an odd address) is left out. */
export function toInsightCards(raw: unknown, limit = 3): InsightCard[] {
  const list = (raw as { articles?: unknown })?.articles;
  if (!Array.isArray(list)) return [];
  return list
    .flatMap((x) => {
      const a = (x ?? {}) as Record<string, unknown>;
      const slug = text(a.id, 200), title = text(a.title, 300);
      if (a.type !== "SECTOR_UPDATE" || !title || !SLUG.test(slug)) return [];
      const author = (a.author ?? {}) as Record<string, unknown>;
      const by = [text(author.fullName, 120), text(author.roleTitle, 80), text(author.organisation, 80)].filter(Boolean).join(", ");
      const when = (typeof a.publishedAt === "string" && a.publishedAt) || (typeof a.updatedAt === "string" && a.updatedAt) || "";
      return [{ title, summary: clip(text(a.description, 1000), 180), by, date: formatDate(when), href: `${INSIGHTS_URL}/${slug}`, when }];
    })
    .sort((a, b) => b.when.localeCompare(a.when))
    .slice(0, limit)
    .map(({ when: _when, ...card }) => card);
}

type Fetcher = (url: string, init?: RequestInit & { next?: { revalidate?: number } }) => Promise<Response>;

export async function fetchInsights(limit = 3, fetchImpl: Fetcher = fetch): Promise<InsightCard[]> {
  if (!BASE_URL) return [];
  try {
    const res = await fetchImpl(`${BASE_URL}/public/health-articles?pageSize=500`, {
      headers: { Accept: "application/json", ...(API_KEY ? { [KEY_HEADER]: API_KEY } : {}) },
      next: { revalidate: 600 },
      signal: AbortSignal.timeout(4000),
    });
    if (!res.ok) return [];
    return toInsightCards(await res.json(), limit);
  } catch {
    return [];
  }
}

/** Once per request, however many components ask. */
export const getInsights = cache(() => fetchInsights());
