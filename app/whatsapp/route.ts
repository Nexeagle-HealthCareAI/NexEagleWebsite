import { NextRequest, NextResponse } from "next/server";
import { fetchSiteContent, whatsappHref } from "@/lib/siteContent";

// GET /whatsapp?text=…  ->  302 to wa.me with the WhatsApp number published in the CMS (Manage Website → Site content →
// Contact details), so every WhatsApp button on the site follows the CMS without a rebuild.
export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const text = (req.nextUrl.searchParams.get("text") || "Hi NexEagle, I have a question about your hospital software.").slice(0, 500);
  const { contact } = await fetchSiteContent();
  return NextResponse.redirect(whatsappHref(contact.whatsapp, text), { status: 302, headers: { "X-Robots-Tag": "noindex" } });
}
