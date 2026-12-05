/* eslint-disable react-refresh/only-export-components -- build-time entry, never hot-reloaded */
// Prerender entry: renders each route to static HTML at build time so search engines
// and AI assistants (which do not run JavaScript) see the full page.
import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import AppRoutes from "./AppRoutes";

export { routeMeta, faqs, company, cities, SITE_URL } from "./content/site";
export { openRoles } from "./content/careers";

export function render(url: string): string {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <AppRoutes />
      </StaticRouter>
    </StrictMode>,
  );
}
