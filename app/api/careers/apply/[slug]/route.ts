import { NextRequest, NextResponse } from "next/server";
import { CMS_ORIGIN } from "@/lib/careers";

export const dynamic = "force-dynamic";

// POST /api/careers/apply/{slug}  ->  the application form, forwarded as it is (multipart, with the résumé) to the CMS
// (website/public/nexeagle/careers/{slug}/apply), with the visitor's address so the CMS can limit repeats.
// The CMS checks every field and file again; this only keeps oversize bodies and odd addresses away from it.
const MAX_BYTES = 12_000_000;

export async function POST(req: NextRequest, { params }: { params: { slug: string } }) {
  const slug = params.slug;
  if (!/^[a-z0-9-]{1,100}$/.test(slug)) return NextResponse.json({ success: false, message: "This role was not found." }, { status: 404 });
  const length = Number(req.headers.get("content-length") || 0);
  if (length > MAX_BYTES) return NextResponse.json({ success: false, message: "The files are too large. Each may be up to 5 MB." }, { status: 413 });
  const type = req.headers.get("content-type") || "";
  if (!type.startsWith("multipart/form-data")) return NextResponse.json({ success: false, message: "Send the form from the careers page." }, { status: 400 });

  const ip = (req.headers.get("x-forwarded-for") || req.headers.get("x-real-ip") || "").split(",")[0].trim();
  try {
    const res = await fetch(`${CMS_ORIGIN}/api/v1/website/public/nexeagle/careers/${slug}/apply`, {
      method: "POST",
      headers: { "content-type": type, ...(ip ? { "x-forwarded-for": ip } : {}) },
      body: await req.arrayBuffer(),
      signal: AbortSignal.timeout(60_000),
      cache: "no-store",
    });
    const body = (await res.json().catch(() => null)) as { success?: boolean; message?: string } | null;
    return NextResponse.json(
      { success: res.ok, message: body?.message || (res.ok ? "Thank you." : "Your application could not be sent. Please try again.") },
      { status: res.status },
    );
  } catch {
    return NextResponse.json(
      { success: false, message: "Your application could not be sent just now. Please try again in a few minutes, or email it to info@nexeagle.com." },
      { status: 502 },
    );
  }
}
