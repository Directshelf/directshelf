import { useScrollReveal } from "@/hooks/useScrollReveal";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/home/Hero";
import Contact from "@/components/home/Contact";
import OpsFlow from "@/components/home/OpsFlow";
import {
  Challenges,
  Channels,
  Clients,
  Faq,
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
const Index = () => {
  useScrollReveal();
  return (
  <div className="min-h-screen">
    <Header />
    <main className="pt-[72px]">
      <Hero />
      <Clients />
      <Challenges />
      <Services />
      <Channels />
      <Monitored />
      <OpsFlow />
      <ScaleStats />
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
