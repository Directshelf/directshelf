import { useScrollReveal } from "@/hooks/useScrollReveal";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/home/Hero";
import Contact from "@/components/home/Contact";
import OpsFlow from "@/components/home/OpsFlow";
import {
  Channels,
  Clients,
  Faq,
  HowItWorks,
  Models,
  Monitored,
  Reach,
  Services,
  Team,
  Testimonials,
} from "@/components/home/Sections";

// Section order follows the audit (Phase 1, item 2) and the company deck.
const Index = () => {
  useScrollReveal();
  return (
  <div className="min-h-screen">
    <Header />
    <main className="pt-[72px]">
      <Hero />
      <Clients />
      <OpsFlow />
      <Channels />
      <Services />
      <Monitored />
      <HowItWorks />
      <Models />
      <Reach />
      <Team />
      <Testimonials />
      <Faq />
      <Contact />
    </main>
    <Footer />
  </div>
  );
};

export default Index;
