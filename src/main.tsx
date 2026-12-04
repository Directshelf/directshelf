import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

const rootElement = document.getElementById("root");
if (!rootElement) throw new Error("Failed to find the root element");

const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

// Production pages arrive prerendered (scripts/prerender.mjs) and carry the route
// they were rendered for. Hydrate only when that matches the URL; otherwise (dev
// server, or a host that served a fallback page) render from scratch.
const normalise = (p: string) => (p.length > 1 ? p.replace(/\/+$/, "") : p);
const knownRoute = rootElement.dataset.route === "404" || rootElement.dataset.route === normalise(location.pathname);

if (rootElement.hasChildNodes() && knownRoute) {
  hydrateRoot(rootElement, app);
} else {
  rootElement.replaceChildren();
  createRoot(rootElement).render(app);
}
