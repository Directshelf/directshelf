import { Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import LegalPage from "./pages/LegalPage";
import Careers from "./pages/Careers";
import BlogComingSoon from "./pages/BlogComingSoon";
import ServicePage from "./pages/ServicePage";
import { servicePages } from "./content/pages";
import { privacyPolicy, termsOfUse } from "./content/legal";
import WhatsAppButton from "./components/layout/WhatsAppButton";

// Shared by the browser entry (main.tsx) and the prerender entry (entry-server.tsx).
// Every route here must also be listed in routeMeta (src/content/site.ts) to be prerendered.
const AppRoutes = () => (
  <>
    <Routes>
      <Route path="/" element={<Index />} />
      {servicePages.map((p) => (
        <Route key={p.path} path={p.path} element={<ServicePage path={p.path} />} />
      ))}
      <Route path="/careers" element={<Careers />} />
      <Route path="/blog" element={<BlogComingSoon />} />
      <Route path="/privacy" element={<LegalPage doc={privacyPolicy} />} />
      <Route path="/terms" element={<LegalPage doc={termsOfUse} />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
    <WhatsAppButton />
  </>
);

export default AppRoutes;
