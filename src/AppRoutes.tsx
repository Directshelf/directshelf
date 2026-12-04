import { Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import OfficeSetup from "./pages/OfficeSetup";
import NotFound from "./pages/NotFound";
import WhatsAppButton from "./components/layout/WhatsAppButton";

// Shared by the browser entry (main.tsx) and the prerender entry (entry-server.tsx).
// Every route here must also be listed in routeMeta (src/content/site.ts) to be prerendered.
const AppRoutes = () => (
  <>
    <Routes>
      <Route path="/" element={<Index />} />
      <Route path="/office-setup" element={<OfficeSetup />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
    <WhatsAppButton />
  </>
);

export default AppRoutes;
