import { useScrollReveal } from "@/hooks/useScrollReveal";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import OfficeHero from "@/components/office-setup/OfficeHero";
import AboutSection from "@/components/office-setup/AboutSection";
import ExpertiseSection from "@/components/office-setup/ExpertiseSection";
import WhyChooseUs from "@/components/office-setup/WhyChooseUs";
import ClientsSection from "@/components/office-setup/ClientsSection";
import OfficeCTA from "@/components/office-setup/OfficeCTA";

const OfficeSetup = () => {
  useScrollReveal();
  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-[72px]">
        <OfficeHero />
        <AboutSection />
        <ExpertiseSection />
        <WhyChooseUs />
        <ClientsSection />
        <OfficeCTA />
      </main>
      <Footer />
    </div>
  );
};

export default OfficeSetup;
