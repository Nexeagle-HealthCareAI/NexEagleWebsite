import { SITE_URL, IS_PRODUCTION_SITE } from "@/lib/site";

// robots.txt, written out by hand (it used to be app/robots.ts) so it can carry the comment lines
// that point readers to the Markdown copies. The rules are the same as before.
export const dynamic = "force-static";

const AI_AGENTS = [
  "ChatGPT-User", "OAI-SearchBot", "GPTBot", "anthropic-ai", "ClaudeBot", "Claude-User", "Claude-SearchBot",
  "PerplexityBot", "Perplexity-User", "Google-Extended", "Applebot", "Applebot-Extended", "Meta-ExternalAgent", "DuckAssistBot",
];

function body(): string {
  // The dev host (nexeagle-dev.*) mirrors prod content under a different origin: keep it out of search indexes.
  if (!IS_PRODUCTION_SITE) return "User-Agent: *\nDisallow: /\n";
  return [
    "# NexEagle: hospital software for India with Vita AI agents.",
    `# Every page is also available as plain Markdown. List of pages: ${SITE_URL}/sitemap.md`,
    `# A short guide for AI assistants: ${SITE_URL}/llms.txt`,
    "",
    "User-Agent: *",
    "Allow: /",
    "Disallow: /whatsapp",
    "",
    // Named allow for AI crawlers and answer engines: the same as the wildcard rule, stated plainly.
    ...AI_AGENTS.map((a) => `User-Agent: ${a}`),
    "Allow: /",
    "",
    // ChatGPT's live search uses Bing's index.
    "User-Agent: Bingbot",
    "Allow: /",
    "",
    `Sitemap: ${SITE_URL}/sitemap.xml`,
    "",
  ].join("\n");
}

export function GET() {
  return new Response(body(), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
