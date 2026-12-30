import { useScrollReveal } from "@/hooks/useScrollReveal";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/home/Hero";
import Contact from "@/components/home/Contact";
import LeadPopup from "@/components/home/LeadPopup";
import {
  Certifications,
  Challenges,
  Channels,
  Clients,
  Faq,
  GrowthPartner,
  HowItWorks,
  Models,
  Monitored,
  Reach,
  ScaleStats,
  Services,
  Team,
  Testimonials,
} from "@/components/home/Sections";

// Order after Santosh's review (2026-12-11): the old site's flow (problem, then what we do, then results),
// keeping the new animation and video. What we do comes before how we do it.
// 2026-12-11 (Venky): the control-centre animation moved into the hero; "One partner" sits right under the hero.
const Index = () => {
  useScrollReveal();
  return (
  <div className="min-h-screen">
    <Header />
    <main className="pt-[72px]">
      <Hero />
      <Services />
      <Clients />
      <Challenges />
      <GrowthPartner />
      <Channels />
      <Monitored />
      <ScaleStats />
      <HowItWorks />
      <Models />
      <Reach />
      <Team />
      <Testimonials />
      <Faq />
      <Certifications />
      <Contact />
    </main>
    <LeadPopup />
    <Footer />
  </div>
  );
};

export default Index;
