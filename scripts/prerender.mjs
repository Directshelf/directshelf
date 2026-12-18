// Prerender: turns the built SPA into one static HTML file per route, with the full
// page text, per-route head tags and JSON-LD. Runs after both Vite builds:
//   vite build                     -> dist/ (client)
//   vite build --ssr ...           -> dist-ssr/entry-server.js
//   node scripts/prerender.mjs     -> one dist/<path>/index.html per routeMeta entry, dist/404.html, dist/sitemap.xml
import { readFileSync, writeFileSync, mkdirSync, rmSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const DIST = resolve("dist");
const SSR = resolve("dist-ssr/entry-server.js");
const { render, routeMeta, faqs, company, cities, servicePages, SITE_URL } = await import(pathToFileURL(SSR).href);

const template = readFileSync(join(DIST, "index.html"), "utf8");
if (!template.includes("<!--app-head-->") || !template.includes('<div id="root"></div>')) {
  throw new Error("dist/index.html is missing the <!--app-head--> or root markers");
}

const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
// Homepage hero (logo, headline, control-centre animation) at 1200x630, JPEG under 300 KB for WhatsApp (2026-12-18)
const OG_IMAGE = `${SITE_URL}/og-image.jpg`;

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: company.name,
  legalName: company.legalName,
  // No taxID here: Venky (2026-12-18) wants the GST number off the homepage. It stays in the legal pages only.
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/icon-512.png`,
  image: OG_IMAGE,
  slogan: company.tagline,
  description: `${company.positioning}. ${company.summary}`,
  telephone: company.phone.replace(/\s/g, ""),
  email: company.email,
  // Social profiles, only those filled in src/content/site.ts
  ...(Object.values(company.social).some(Boolean) && { sameAs: Object.values(company.social).filter(Boolean) }),
  address: {
    "@type": "PostalAddress",
    streetAddress: company.address.street,
    addressLocality: company.address.city,
    addressRegion: company.address.region,
    postalCode: company.address.postalCode,
    addressCountry: company.address.country,
  },
  areaServed: cities.map((c) => ({ "@type": "City", name: c })),
  knowsAbout: ["3PL warehousing", "Order fulfilment", "Omni-channel fulfilment", "B2B distribution", "Warehouse management (WMS)", "Control tower monitoring"],
};

const faqPage = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

// Service pages (src/content/pages.ts): Service + FAQPage + BreadcrumbList
const servicePageLd = (page) => {
  const url = `${SITE_URL}${page.path}`;
  const crumbs = [{ name: "Home", url: `${SITE_URL}/` }];
  if (page.parent) crumbs.push({ name: page.parent.name, url: `${SITE_URL}${page.parent.href}` });
  crumbs.push({ name: page.name, url });
  return [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: page.name,
      serviceType: page.name,
      description: page.description,
      url,
      provider: { "@id": `${SITE_URL}/#organization` },
      areaServed: cities.map((c) => ({ "@type": "City", name: c })),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: page.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: c.url })),
    },
  ];
};

const ldFor = (path, meta) => {
  if (path === "/") return [organization, faqPage];
  if (path === "/404") return [];
  const service = servicePages.find((p) => p.path === path);
  if (service) return servicePageLd(service);
  // Any other page: a WebPage that belongs to the DirectShelf site and organisation
  return [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: meta.title,
      description: meta.description,
      url: `${SITE_URL}${path}`,
      isPartOf: { "@type": "WebSite", name: company.name, url: `${SITE_URL}/` },
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ];
};

for (const meta of routeMeta) {
  const isNotFound = meta.path === "/404";
  const url = isNotFound ? SITE_URL + "/404" : SITE_URL + (meta.path === "/" ? "/" : meta.path);
  const head = [
    `<meta name="description" content="${esc(meta.description)}" />`,
    meta.noindex
      ? `<meta name="robots" content="noindex" />`
      : `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="DirectShelf" />`,
    `<meta property="og:locale" content="en_IN" />`,
    !isNotFound && `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${esc(meta.title)}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
    `<meta property="og:image" content="${OG_IMAGE}" />`,
    `<meta property="og:image:type" content="image/jpeg" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="DirectShelf: ${esc(company.tagline)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(meta.title)}" />`,
    `<meta name="twitter:description" content="${esc(meta.description)}" />`,
    `<meta name="twitter:image" content="${OG_IMAGE}" />`,
    ...ldFor(meta.path, meta).map(
      (ld) => `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, "\\u003c")}</script>`,
    ),
  ]
    .filter(Boolean)
    .join("\n    ");

  const body = render(isNotFound ? "/__not-found__" : meta.path);
  const html = template
    .replace(/<title>[^<]*<\/title>/, `<title>${esc(meta.title)}</title>`)
    .replace("<!--app-head-->", head)
    .replace('<div id="root"></div>', `<div id="root" data-route="${isNotFound ? "404" : meta.path}">${body}</div>`);

  const out = isNotFound
    ? join(DIST, "404.html")
    : meta.path === "/"
      ? join(DIST, "index.html")
      : join(DIST, meta.path.slice(1), "index.html");
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, html);
  console.log(`prerendered ${meta.path.padEnd(16)} -> ${out.replace(DIST, "dist")} (${body.length} chars)`);
}

// Sitemap from the same route list, so new pages are added automatically
const today = new Date().toISOString().slice(0, 10);
const urls = routeMeta
  .filter((m) => !m.noindex)
  .map((m) => `  <url>\n    <loc>${SITE_URL}${m.path === "/" ? "/" : m.path}</loc>\n    <lastmod>${m.lastmod || today}</lastmod>\n  </url>`);
writeFileSync(
  join(DIST, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`,
);
console.log(`sitemap.xml      -> ${urls.length} URLs`);

rmSync(resolve("dist-ssr"), { recursive: true, force: true });
