// Site gate: checks the built site in dist/ (and the source) against the rules
// that matter for search, AI answers and the brand guidelines.
// Exit code 1 if any ERROR. WARN lines are printed but do not fail.
//
// Usage: npm run build && npm run check:site
import { readFileSync, readdirSync, existsSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const SITE = "https://directshelf.in";
const DIST = "dist";
const results = [];
const error = (msg) => results.push(["ERROR", msg]);
const warn = (msg) => results.push(["WARN", msg]);
const pass = (msg) => results.push(["PASS", msg]);

function walk(dir, exts) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) return walk(p, exts);
    return exts.some((e) => name.endsWith(e)) ? [p] : [];
  });
}

const attr = (html, re) => (html.match(re) || [])[1];

// 1. Build output exists
if (!existsSync(join(DIST, "index.html"))) {
  console.error("ERROR dist/index.html missing. Run `npm run build` first.");
  process.exit(1);
}

// 1b. Every route in the source produced a page (catches a route dropped from the prerender list)
const appRoutes = [...readFileSync("src/AppRoutes.tsx", "utf8").matchAll(/<Route path="(\/[^"*]*)"/g)].map((m) => m[1]);
const servicePaths = [...readFileSync("src/content/pages.ts", "utf8").matchAll(/^\s{4}path: "(\/[^"]*)"/gm)].map((m) => m[1]);
if (servicePaths.length === 0) error("found no service page paths in src/content/pages.ts");
for (const route of [...appRoutes, ...servicePaths]) {
  const file = route === "/" ? join(DIST, "index.html") : join(DIST, route.slice(1), "index.html");
  if (!existsSync(file)) error(`${route}: route exists in the source but no prerendered page in dist/`);
}
pass(`every source route prerendered (${appRoutes.length + servicePaths.length} routes)`);

// Placeholders block a production release: on a pull request into main they are errors, elsewhere warnings.
const releasing = process.env.GITHUB_BASE_REF === "main" || process.env.CONTEXT === "production";

// 2. Per-page checks on every HTML file
const pages = walk(DIST, [".html"]);
for (const file of pages) {
  const page = "/" + relative(DIST, file).replace(/index\.html$/, "").replace(/\.html$/, "");
  const html = readFileSync(file, "utf8");
  const tag = (name) => `${page}: ${name}`;

  // The 404 page must not be indexed; it skips the content checks below.
  if (page === "/404") {
    if (!/<meta\s+name="robots"\s+content="noindex/i.test(html)) error(tag("404 page is missing noindex"));
    else pass(tag("404 page is noindex"));
    if (/<link\s+rel="canonical"/i.test(html)) error(tag("404 page must not have a canonical"));
    continue;
  }

  // Facts we do not know yet (src/content/legal.ts TO_CONFIRM). Fine locally, must be filled before launch.
  const unconfirmed = html.match(/\[To confirm: [^\]]+\]/g);
  if (unconfirmed) (releasing ? error : warn)(tag(`${unconfirmed.length} unconfirmed fact(s): ${[...new Set(unconfirmed)].join(", ")}`));

  const title = attr(html, /<title>([^<]*)<\/title>/i);
  if (!title) error(tag("missing <title>"));
  else if (title.length > 65) warn(tag(`title is ${title.length} chars (keep under 65)`));
  else pass(tag("title"));

  const desc = attr(html, /<meta\s+name="description"\s+content="([^"]*)"/i);
  if (!desc) error(tag("missing meta description"));
  else if (desc.length < 50 || desc.length > 160) warn(tag(`description is ${desc.length} chars (50 to 160)`));
  else pass(tag("meta description"));

  const canonical = attr(html, /<link\s+rel="canonical"\s+href="([^"]*)"/i);
  const noindex = /<meta\s+name="robots"\s+content="noindex/i.test(html);
  // Deliberately unindexed pages (e.g. the blog placeholder) carry noindex instead of a canonical
  if (noindex) {
    if (canonical) error(tag("noindex page must not have a canonical"));
    else pass(tag("noindex page, no canonical"));
  } else if (!canonical) error(tag("missing canonical"));
  else if (!canonical.startsWith(SITE)) error(tag(`canonical points to ${canonical}, not ${SITE}`));
  else pass(tag("canonical"));

  const ogUrl = attr(html, /<meta\s+property="og:url"\s+content="([^"]*)"/i);
  if (ogUrl && !ogUrl.startsWith(SITE)) error(tag(`og:url points to ${ogUrl}`));

  const ogImage = attr(html, /<meta\s+property="og:image"\s+content="([^"]*)"/i);
  if (!ogImage) warn(tag("missing og:image"));
  else if (!ogImage.startsWith(SITE)) warn(tag(`og:image hosted off-site: ${ogImage}`));

  const body = (html.match(/<body[^>]*>([\s\S]*)<\/body>/i) || [])[1] || "";
  const text = body
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (text.length < 300) error(tag(`only ${text.length} chars of text in the HTML; crawlers and AI assistants see an empty page (needs prerendering)`));
  else pass(tag(`${text.length} chars of text in the HTML`));

  const h1s = (body.match(/<h1[\s>]/gi) || []).length;
  if (h1s !== 1) error(tag(`${h1s} <h1> tags in the HTML (need exactly 1)`));
  else pass(tag("one <h1>"));

  if (/cdn\.gpteng\.co/.test(html)) error(tag("Lovable editor script (cdn.gpteng.co) loads on the live site"));
  if (!/application\/ld\+json/.test(html)) warn(tag("no JSON-LD structured data"));

  for (const m of body.matchAll(/<img\b[^>]*>/gi)) {
    // alt="" is allowed: it marks a decorative image on purpose.
    if (!/\balt="/i.test(m[0])) warn(tag(`image without alt attribute: ${m[0].slice(0, 80)}`));
  }
}

// 3. Crawl files
for (const f of ["robots.txt", "sitemap.xml"]) {
  if (!existsSync(join(DIST, f))) error(`/${f} missing`);
  else pass(`/${f} present`);
}
if (existsSync(join(DIST, "sitemap.xml"))) {
  const sm = readFileSync(join(DIST, "sitemap.xml"), "utf8");
  const locs = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const bad = locs.filter((u) => !u.startsWith(SITE));
  if (bad.length) error(`sitemap has URLs outside ${SITE}: ${bad.join(", ")}`);
}
if (!existsSync(join(DIST, "llms.txt"))) warn("/llms.txt missing (helps AI assistants describe DirectShelf)");

// 4. Brand-guideline claims (DirectShelf has no last-mile service; claims must match the company deck)
const BANNED = [
  [/2\s*(-|to|–)\s*4\s*h(ou)?r/i, "2-4 hour delivery"],
  [/same[\s-]day/i, "same-day delivery"],
  [/last[\s-]mile/i, "last-mile delivery"],
  [/doorstep/i, "doorstep delivery"],
  [/full-fillment/i, "typo 'Full-fillment'"],
  [/game[\s-]changer|revolutioni[sz]e|seamless|\bunlock|\bleverag/i, "banned filler word"],
];
// Old-site copy Venky approved word for word on 2026-12-11 (Santosh's review call): the hero line and three
// customer testimonials. Only these exact phrases are let through; the rules still apply to every other line.
const APPROVED = [
  "enabling seamless growth across online, offline",
  "faster last-mile deliveries have helped us",
  "dependable last-mile delivery network",
  "has been a game-changer for our corporate gifting",
  "Timely deliveries and seamless order management",
];
const sources = [...walk("src", [".tsx", ".ts"]), "index.html", ...walk("public", [".txt", ".xml", ".html"])];
for (const file of sources) {
  const lines = readFileSync(file, "utf8").split("\n");
  lines.forEach((line, i) => {
    if (/^\s*(\/\/|\*|\{\/\*)/.test(line)) return; // skip comments
    const checked = APPROVED.reduce((l, phrase) => l.split(phrase).join(""), line);
    for (const [re, label] of BANNED) {
      if (re.test(checked)) error(`${file}:${i + 1} banned claim: ${label}`);
    }
  });
}

// Report
const order = { ERROR: 0, WARN: 1, PASS: 2 };
results.sort((a, b) => order[a[0]] - order[b[0]]);
for (const [level, msg] of results) console.log(`${level.padEnd(5)} ${msg}`);
const errors = results.filter((r) => r[0] === "ERROR").length;
const warns = results.filter((r) => r[0] === "WARN").length;
console.log(`\n${errors} errors, ${warns} warnings, ${results.length - errors - warns} passed`);
process.exit(errors ? 1 : 0);
