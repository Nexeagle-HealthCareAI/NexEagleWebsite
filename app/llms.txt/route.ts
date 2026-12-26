import { getPageText } from "@/lib/cmsPageText";
import { LLMS_BASE, withNotes } from "@/lib/llmsBase";

// GET /llms.txt: the guide to NexEagle for AI assistants (llmstxt.org), with the team's own lines from the NexEagle CMS
// (Manage Website → Pages → llms.txt lines) added after the key facts. When the CMS has none or cannot be reached, the
// fixed guide is served as it was.
export const revalidate = 300;

export async function GET() {
  const cms = await getPageText("/llms.txt");
  return new Response(withNotes(LLMS_BASE, cms?.intro), { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=300" } });
}
