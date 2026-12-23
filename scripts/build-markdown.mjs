// Builds a plain Markdown copy of every public page, after `next build` (npm "postbuild").
//
// Why: AI assistants and other readers can read a page's text without the menu, scripts and
// animations. Each copy is made from the HTML that this same build prerendered, so it always
// says what the page says. Nothing here is hand-written.
//
// Output (all generated, listed in .gitignore):
//   public/index.md                 the homepage
//   public/<path>.md                every other page, e.g. public/solutions/1hms.md
//   public/sitemap.md               a list of every copy with its title and summary
//
// A Markdown copy is not a second page for Google: next.config.mjs serves each one with
// "X-Robots-Tag: noindex" and a Link header pointing to the HTML page as canonical.

import { readdirSync, readFileSync, writeFileSync, mkdirSync, statSync, rmSync, existsSync } from "node:fs";
import { join, dirname, relative, sep } from "node:path";
import TurndownService from "turndown";

const ROOT = process.cwd();
const APP = join(ROOT, ".next", "server", "app");
const PUBLIC = join(ROOT, "public");

// Pages that are not content: error pages and anything under /api.
const SKIP = new Set(["/_not-found", "/404", "/500"]);

function htmlFiles(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    const st = statSync(p);
    if (st.isDirectory()) {
      if (name === "api" || name.startsWith("[")) continue;
      out.push(...htmlFiles(p));
    } else if (name.endsWith(".html")) out.push(p);
  }
  return out;
}

function routeOf(file) {
  const rel = relative(APP, file).split(sep).join("/").replace(/\.html$/, "");
  return rel === "index" ? "/" : `/${rel}`;
}

const decode = (s) =>
  s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");

function meta(html, re) {
  const m = html.match(re);
  return m ? decode(m[1]).trim() : "";
}

function makeTurndown(origin) {
  const td = new TurndownService({ headingStyle: "atx", bulletListMarker: "-", codeBlockStyle: "fenced" });
  // Turndown checks the most recently added rule first, so the general rules come first here and the
  // rules that drop content come last.
  // Layout wrappers become plain blocks.
  td.addRule("blocks", {
    filter: ["div", "section", "article", "header", "footer", "aside", "figure", "dl", "dd", "dt", "details", "summary"],
    replacement: (content) => `\n\n${content}\n\n`,
  });
  // Links: absolute, so the copy works on its own.
  td.addRule("absLinks", {
    filter: (node) => node.nodeName === "A" && node.getAttribute("href"),
    replacement: (content, node) => {
      // A card link holds several lines (name, summary, "See ..."): keep them apart.
      const parts = [...node.childNodes].map((c) => (c.textContent || "").replace(/\s+/g, " ").trim()).filter(Boolean);
      let lines = parts.filter((p, i) => i === 0 || !/^(See|Read|Explore|Open|Visit)\b/.test(p));
      // The last line of a card is often its button label ("For clinics", "Find a doctor").
      if (lines.length > 2 && lines[lines.length - 1].split(" ").length <= 3) lines = lines.slice(0, -1);
      lines = lines.map((l) => l.replace(/[.:]$/, ""));
      const text = lines.length > 1 && node.querySelector && node.querySelector("span, p, strong")
        ? `${lines[0]}: ${lines.slice(1).join(". ")}`
        : content.replace(/\s+/g, " ").trim();
      if (!text) return "";
      let href = node.getAttribute("href");
      if (href.startsWith("#")) return text;
      if (href.startsWith("/")) href = origin + href;
      return ` [${text}](${href}) `;
    },
  });
  // Not text: media, controls and scripts.
  const DROP = new Set(["SCRIPT", "STYLE", "NOSCRIPT", "SVG", "IMG", "PICTURE", "VIDEO", "BUTTON", "FORM", "INPUT", "SELECT", "TEXTAREA", "IFRAME", "NAV"]);
  td.addRule("drop", { filter: (node) => DROP.has(node.nodeName), replacement: () => "" });
  // Sample demos, decorative and duplicate (aria-hidden) content stay out of the copy.
  td.addRule("skip", {
    filter: (node) =>
      node.nodeType === 1 &&
      (node.getAttribute("data-md") === "skip" || node.getAttribute("aria-hidden") === "true" || node.getAttribute("role") === "tablist"),
    replacement: () => "",
  });
  return td;
}

function tidy(md) {
  return md
    .split("\n")
    .map((l) => l.replace(/\s+$/, ""))
    .join("\n")
    .replace(/^ +\[/gm, "[")
    .replace(/\) +\[/g, ")  \n[")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function main() {
  if (!existsSync(APP)) {
    console.error("build-markdown: no .next/server/app; run next build first");
    process.exit(1);
  }
  const pages = [];
  for (const file of htmlFiles(APP)) {
    const route = routeOf(file);
    // Roles come and go between builds (CMS → Careers), so only the careers list gets a Markdown copy.
    if (SKIP.has(route) || route.startsWith("/careers/")) continue;
    const html = readFileSync(file, "utf8");
    const canonical = meta(html, /<link rel="canonical" href="([^"]+)"/);
    if (!canonical) continue; // only canonical pages get a copy
    const origin = new URL(canonical).origin;
    const title = meta(html, /<title>([^<]*)<\/title>/);
    const description = meta(html, /<meta name="description" content="([^"]*)"/);
    const mainHtml = (html.match(/<main[^>]*>([\s\S]*)<\/main>/) || [])[1];
    if (!mainHtml) continue;
    const body = tidy(makeTurndown(origin).turndown(mainHtml));
    const mdPath = route === "/" ? "/index.md" : `${route}.md`;
    const text = [
      `# ${title}`,
      "",
      description ? `> ${description}` : "",
      "",
      `Page: ${canonical}`,
      "",
      "---",
      "",
      body,
      "",
      "---",
      "",
      `This is a plain-text copy of ${canonical}, made from the same build as the page. All pages: ${origin}/sitemap.md`,
      "",
    ].join("\n");
    const out = join(PUBLIC, mdPath);
    mkdirSync(dirname(out), { recursive: true });
    writeFileSync(out, text, "utf8");
    pages.push({ route, mdPath, title, description, canonical, origin });
  }
  pages.sort((a, b) => (a.route === "/" ? -1 : b.route === "/" ? 1 : a.route.localeCompare(b.route)));

  const groups = [
    ["Start here", (r) => r === "/"],
    ["Products", (r) => r.startsWith("/solutions") || r === "/products" || r === "/ai"],
    ["Who it's for", (r) => r.startsWith("/for/") || r === "/customers"],
    ["Guides and answers", (r) => r.startsWith("/guides") || r === "/faqs" || r === "/how-it-works"],
    ["Company", (r) => ["/team", "/careers", "/services", "/contact"].includes(r)],
    ["Trust and legal", (r) => ["/security", "/privacy", "/terms"].includes(r)],
  ];
  const origin = pages[0]?.origin ?? "";
  const lines = [
    "# NexEagle: every page as Markdown",
    "",
    "> Hospital software for India with Vita AI agents: 1HMS hospital management and EMR, 1Rad cloud PACS, 1Lab, 1Pharma and Doctor Dekho patient booking.",
    "",
    `Each link below is a plain-text copy of a page on ${origin}, made from the same build as the page. The page itself is the one to link to.`,
    "",
  ];
  const used = new Set();
  for (const [name, test] of groups) {
    const items = pages.filter((p) => test(p.route) && !used.has(p.route));
    if (!items.length) continue;
    lines.push(`## ${name}`, "");
    for (const p of items) {
      used.add(p.route);
      lines.push(`- [${p.title}](${p.origin}${p.mdPath})${p.description ? `: ${p.description}` : ""}`);
    }
    lines.push("");
  }
  const rest = pages.filter((p) => !used.has(p.route));
  if (rest.length) {
    lines.push("## Other pages", "");
    for (const p of rest) lines.push(`- [${p.title}](${p.origin}${p.mdPath})${p.description ? `: ${p.description}` : ""}`);
    lines.push("");
  }
  writeFileSync(join(PUBLIC, "sitemap.md"), lines.join("\n"), "utf8");
  console.log(`build-markdown: ${pages.length} pages written, and public/sitemap.md`);
}

main();
