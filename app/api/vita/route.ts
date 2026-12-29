import { NextRequest, NextResponse } from "next/server";
import { CMS_ORIGIN } from "@/lib/careers";

export const dynamic = "force-dynamic";

// POST /api/vita  ->  Vita's AI answer from the CMS (website/public/nexeagle/vita/ask). Only the conversation goes,
// with the visitor's address so the CMS can limit repeats; what Vita knows is decided there (the site's own pages
// and Site facts). Any failure answers { success: false } and the chat falls back to its fixed answers.
type Turn = { role: "user" | "assistant"; text: string };

export async function POST(req: NextRequest) {
  let body: { messages?: unknown; page?: unknown };
  try { body = (await req.json()) as typeof body; } catch { return NextResponse.json({ success: false }, { status: 400 }); }
  const messages: Turn[] = Array.isArray(body.messages)
    ? (body.messages as unknown[])
        .filter((m): m is Turn => !!m && typeof m === "object" && typeof (m as Turn).text === "string" && ((m as Turn).role === "user" || (m as Turn).role === "assistant"))
        .slice(-8)
        .map((m) => ({ role: m.role, text: m.text.slice(0, 600) }))
    : [];
  if (messages.length === 0 || messages[messages.length - 1].role !== "user") return NextResponse.json({ success: false }, { status: 400 });
  const page = typeof body.page === "string" ? body.page.slice(0, 120) : undefined;
  const ip = (req.headers.get("x-forwarded-for") || req.headers.get("x-real-ip") || "").split(",")[0].trim();
  try {
    const res = await fetch(`${CMS_ORIGIN}/api/v1/website/public/nexeagle/vita/ask`, {
      method: "POST",
      headers: { "content-type": "application/json", ...(ip ? { "x-forwarded-for": ip } : {}) },
      body: JSON.stringify({ messages, page }),
      signal: AbortSignal.timeout(25_000),
      cache: "no-store",
    });
    const r = (await res.json().catch(() => null)) as { success?: boolean; data?: unknown } | null;
    if (!res.ok || !r?.success) return NextResponse.json({ success: false, limited: res.status === 429 }, { status: res.status === 429 ? 429 : 502 });
    return NextResponse.json({ success: true, data: r.data });
  } catch {
    return NextResponse.json({ success: false }, { status: 502 });
  }
}
