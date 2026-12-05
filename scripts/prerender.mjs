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
const { render, routeMeta, faqs, company, cities, SITE_URL, openRoles } = await import(pathToFileURL(SSR).href);

const template = readFileSync(join(DIST, "index.html"), "utf8");
if (!template.includes("<!--app-head-->") || !template.includes('<div id="root"></div>')) {
  throw new Error("dist/index.html is missing the <!--app-head--> or root markers");
}

const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const OG_IMAGE = `${SITE_URL}/og-image.png`;

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: company.name,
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
  knowsAbout: ["3PL warehousing", "Order fulfilment", "Omni-channel fulfilment", "B2B distribution", "Quick-commerce replenishment"],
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

const ldFor = (path, meta) => {
  if (path === "/") return [organization, faqPage];
  if (path === "/404") return [];
  // Google for Jobs: one JobPosting per open role page
  const role = openRoles.find((r) => path === `/careers/${r.slug}`);
  if (role) {
    const description = [`<p>${esc(role.summary)}</p>`]
      .concat(role.sections.map((s) => `<h3>${esc(s.heading)}</h3><ul>${s.points.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`))
      .join("");
    return [
      {
        "@context": "https://schema.org",
        "@type": "JobPosting",
        title: role.title,
        description,
        datePosted: role.datePosted,
        validThrough: role.validThrough,
        employmentType: role.employmentType,
        hiringOrganization: {
          "@type": "Organization",
          name: company.name,
          sameAs: `${SITE_URL}/`,
          logo: `${SITE_URL}/icon-512.png`,
        },
        jobLocation: {
          "@type": "Place",
          address: {
            "@type": "PostalAddress",
            addressLocality: role.location.split(",")[0].trim(),
            addressRegion: (role.location.split(",")[1] || "").trim(),
            addressCountry: "IN",
          },
        },
        url: `${SITE_URL}${path}`,
        directApply: false,
      },
    ];
  }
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
    // Home LCP is the hero photo: start fetching it from <head>, not when the parser reaches <img>
    meta.path === "/" &&
      `<link rel="preload" as="image" href="/images/warehouse-aisle.webp" type="image/webp" fetchpriority="high" />`,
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

// Sitemap from the same route list, so careers roles and blog posts are added automatically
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
