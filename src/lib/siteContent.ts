import { cache } from "react";
import { CUSTOMERS, type Customer } from "@/lib/customers";
import { FAQ } from "@/lib/homeContent";

// Site content written in the NexEagle CMS (Marketing → Manage Website → Site content, nexeagle.com): the homepage
// numbers, customers, contact details, questions and answers, and the notice bar. Only what a person has published
// there is public. Read on the server, cached for five minutes. A section that was never published, or a CMS that cannot
// be reached in four seconds, leaves the text below (the site's own), so the site never depends on the CMS being up.

const API_ORIGIN = (process.env.NEXT_PUBLIC_API_URL || "https://cms-api.nexeagle.com").replace(/\/api\/v1\/?$/, "").replace(/\/+$/, "");

export interface SiteNumber { value: string; label: string }
export interface SiteContact { phone: string; whatsapp: string; email: string; office: string; linkedin: string | null }
export interface SiteNotice { on: boolean; text: string; linkText: string | null; link: string | null }
export interface SiteContent {
  numbers: { items: SiteNumber[]; liveSitesFromCustomers: boolean };
  customers: Customer[];
  contact: SiteContact;
  faqs: { q: string; a: string }[];
  notice: SiteNotice;
}

export const SITE_CONTENT_DEFAULTS: SiteContent = {
  numbers: { items: [{ value: "10,000+", label: "patients served on 1HMS" }, { value: "15,000+", label: "patients served on 1Rad" }], liveSitesFromCustomers: true },
  customers: CUSTOMERS,
  contact: { phone: "+91 80749 06808", whatsapp: "+91 80749 06808", email: "info@nexeagle.com", office: "Kolkata, West Bengal, India", linkedin: "https://linkedin.com/company/nexeagle" },
  faqs: FAQ,
  notice: { on: false, text: "", linkText: null, link: null },
};

type Fetcher = (url: string, init?: RequestInit & { next?: { revalidate?: number } }) => Promise<Response>;

const str = (v: unknown, max: number): string | null => (typeof v === "string" && v.trim() && v.length <= max ? v.trim() : null);
const link = (v: unknown): string | null => {
  const s = str(v, 400);
  return s && (/^https?:\/\//i.test(s) || (s.startsWith("/") && !s.startsWith("//"))) ? s : null;
};

/** Each section is checked on its own: a section that does not read right keeps the site's own text. */
export function mergeSiteContent(raw: unknown, base: SiteContent = SITE_CONTENT_DEFAULTS): SiteContent {
  const d = (raw && typeof raw === "object" ? raw : {}) as Record<string, Record<string, unknown> | undefined>;
  const out: SiteContent = { ...base };

  const n = d.numbers;
  if (n && Array.isArray(n.items)) {
    const items = n.items.map((i) => ({ value: str((i as SiteNumber)?.value, 20), label: str((i as SiteNumber)?.label, 80) }))
      .filter((i): i is SiteNumber => Boolean(i.value && i.label)).slice(0, 4);
    out.numbers = { items, liveSitesFromCustomers: n.liveSitesFromCustomers !== false };
  }

  const c = d.customers;
  if (c && Array.isArray(c.items)) {
    out.customers = c.items.flatMap((x) => {
      const i = x as Record<string, unknown>;
      const name = str(i.name, 150), type = str(i.type, 80), id = str(i.id, 60);
      if (!name || !type || !id || i.shown === false) return [];
      const coded = base.customers.find((b) => b.id === id);
      return [{
        id: id as Customer["id"], name, type, place: str(i.place, 80) ?? undefined, state: str(i.state, 60) ?? undefined,
        url: link(i.url) ?? undefined, logo: (() => { const l = str(i.logo, 400); return l && /^\/assets\/[A-Za-z0-9._/-]+\.(png|jpe?g|webp|svg)$/.test(l) ? l : undefined; })(), initials: str(i.initials, 3) ?? name.slice(0, 2).toUpperCase(),
        ...(coded?.story ? { story: coded.story } : {}),
      }];
    });
  }

  const k = d.contact;
  if (k) {
    const phone = str(k.phone, 30), whatsapp = str(k.whatsapp, 30), email = str(k.email, 120), office = str(k.office, 150);
    if (phone && whatsapp && email && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) && office) {
      out.contact = { phone, whatsapp, email, office, linkedin: link(k.linkedin) };
    }
  }

  const f = d.faqs;
  if (f && Array.isArray(f.items)) {
    const items = f.items.map((i) => ({ q: str((i as { q?: unknown })?.q, 200), a: str((i as { a?: unknown })?.a, 1500) }))
      .filter((i): i is { q: string; a: string } => Boolean(i.q && i.a));
    if (items.length > 0) out.faqs = items;
  }

  const t = d.notice;
  if (t) {
    const text = str(t.text, 160) ?? "", linkText = str(t.linkText, 40), href = link(t.link);
    out.notice = { on: t.on === true && text.length > 0, text, linkText: linkText && href ? linkText : null, link: linkText && href ? href : null };
  }
  return out;
}

export async function fetchSiteContent(fetchImpl: Fetcher = fetch): Promise<SiteContent> {
  try {
    const res = await fetchImpl(`${API_ORIGIN}/api/v1/website/public/nexeagle/content`, {
      headers: { Accept: "application/json" },
      next: { revalidate: 300 },
      signal: AbortSignal.timeout(4000),
    });
    if (!res.ok) return SITE_CONTENT_DEFAULTS;
    const body = (await res.json()) as { data?: unknown };
    return mergeSiteContent(body?.data);
  } catch {
    return SITE_CONTENT_DEFAULTS;
  }
}

/** Once per request, however many components ask. */
export const getSiteContent = cache(() => fetchSiteContent());

// ── helpers ─────────────────────────────────────────────────────────────

export const digits = (s: string) => s.replace(/\D/g, "");
/** tel: link, e.g. tel:+918074906808 */
export const telHref = (phone: string) => `tel:+${digits(phone)}`;
/** wa.me link with a ready message. */
export const whatsappHref = (number: string, msg: string) => `https://wa.me/${digits(number)}?text=${encodeURIComponent(msg)}`;

/** Hospitals and diagnostic centres among the shown customers ("diagnos" in the kind counts as a centre). */
export function liveSites(customers: Customer[]) {
  const centres = customers.filter((c) => c.type.toLowerCase().includes("diagnos")).length;
  const hospitals = customers.length - centres;
  const words = `${hospitals === 1 ? "1 hospital" : `${hospitals} hospitals`}${centres === 0 ? "" : centres === 1 ? " and a diagnostic centre" : ` and ${centres} diagnostic centres`}`;
  return { hospitals, centres, figure: centres > 0 ? `${hospitals} + ${centres}` : `${hospitals}`, words };
}

/** The homepage numbers, with live sites counted from the customers when the CMS says so. */
export function homeNumbers(content: SiteContent): SiteNumber[] {
  const items = [...content.numbers.items];
  if (content.numbers.liveSitesFromCustomers && content.customers.length > 0) {
    const live = liveSites(content.customers);
    const what = live.centres === 0 ? (live.hospitals === 1 ? "hospital" : "hospitals") : live.centres === 1 ? (live.hospitals === 1 ? "hospital and a diagnostic centre" : "hospitals and a diagnostic centre") : "hospitals and diagnostic centres";
    items.push({ value: live.figure, label: `${what} live in Bihar` });
  }
  return items.slice(0, 4);
}
