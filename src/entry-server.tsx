/* eslint-disable react-refresh/only-export-components -- build-time entry, never hot-reloaded */
// Prerender entry: renders each route to static HTML at build time so search engines
// and AI assistants (which do not run JavaScript) see the full page.
import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import AppRoutes from "./AppRoutes";
import { routeMeta as baseMeta } from "./content/site";
import { servicePages } from "./content/pages";

export { faqs, company, cities, SITE_URL } from "./content/site";
export { servicePages };

// Service pages carry their own title and description; they are prerendered and listed in the sitemap too
export const routeMeta = [
  ...baseMeta.slice(0, 1),
  ...servicePages.map(({ path, title, description }) => ({ path, title, description })),
  ...baseMeta.slice(1),
];

export function render(url: string): string {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <AppRoutes />
      </StaticRouter>
    </StrictMode>,
  );
}
