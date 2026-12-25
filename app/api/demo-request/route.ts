import { NextRequest, NextResponse } from "next/server";
import { CMS_ORIGIN } from "@/lib/careers";

export const dynamic = "force-dynamic";

// POST /api/demo-request  ->  the contact page's form, as a lead in the CMS (website-leads/nexeagle: CMS → Google →
// Leads and Sales leads), with the visitor's address so the CMS can limit repeats. The CMS checks every field again.
// The 1,000-doctor drive page also sends the state and its link's code (utmContent, e.g. LI-0111).
const FIELDS = ["name", "phone", "email", "organisation", "city", "state", "message", "page", "landingPage", "gclid", "gbraid", "wbraid", "utmSource", "utmMedium", "utmCampaign", "utmTerm", "utmContent", "website"] as const;

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try { body = (await req.json()) as Record<string, unknown>; } catch { return NextResponse.json({ success: false }, { status: 400 }); }
  const lead: Record<string, string> = {};
  for (const k of FIELDS) if (typeof body[k] === "string" && (body[k] as string).length <= 2000) lead[k] = body[k] as string;
  const ip = (req.headers.get("x-forwarded-for") || req.headers.get("x-real-ip") || "").split(",")[0].trim();
  try {
    const res = await fetch(`${CMS_ORIGIN}/api/v1/google/website-leads/nexeagle`, {
      method: "POST",
      headers: { "content-type": "application/json", ...(ip ? { "x-forwarded-for": ip } : {}) },
      body: JSON.stringify(lead),
      signal: AbortSignal.timeout(10_000),
      cache: "no-store",
    });
    const r = (await res.json().catch(() => null)) as { message?: string } | null;
    return NextResponse.json({ success: res.ok, message: r?.message ?? null }, { status: res.status });
  } catch {
    return NextResponse.json({ success: false, message: null }, { status: 502 });
  }
}
