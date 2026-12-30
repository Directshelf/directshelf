// Runs after `vite build` on Netlify.
// Netlify sets CONTEXT to production, deploy-preview, branch-deploy or dev.
// Anything that is not production must never be indexed by search engines or AI crawlers.
import { appendFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const dist = "dist";
const context = process.env.CONTEXT || "local";

if (!existsSync(dist)) {
  console.error("env-guard: dist/ not found. Run the build first.");
  process.exit(1);
}

if (context === "production") {
  console.log("env-guard: production build, indexing allowed.");
  process.exit(0);
}

// robots.txt must NOT block crawling here: a crawler that may not fetch a page never sees its noindex header
// and can still list the bare URL. Allow crawling, and send noindex on every response instead.
writeFileSync(join(dist, "robots.txt"), "User-agent: *\nAllow: /\n");
appendFileSync(
  join(dist, "_headers"),
  "\n/*\n  X-Robots-Tag: noindex, nofollow\n"
);
console.log(`env-guard: ${context} build, X-Robots-Tag noindex on every response, no sitemap in robots.txt.`);
