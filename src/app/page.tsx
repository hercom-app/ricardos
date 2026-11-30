import { Background } from "@/components/Background";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { BentoGrid } from "@/components/bento/BentoGrid";
import { LogoStrip } from "@/components/LogoStrip";
import { ExpertiseTabs } from "@/components/ExpertiseTabs";
import { WhyChooseUs } from "@/components/WhyChooseUs";
import { EditorialMetrics } from "@/components/EditorialMetrics";
import { Onboarding } from "@/components/Onboarding";
import { SolutionsSection } from "@/components/SolutionsSection";
import { Faq } from "@/components/Faq";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { LegalShell } from "@/components/legal/LegalShell";

export default function Home() {
  return (
    <LegalShell>
    <div className="relative isolate flex-1 overflow-hidden">
      <Background />
      <Navbar />
      <main>
        <Hero />
        <BentoGrid />
        <LogoStrip />
        <ExpertiseTabs />
        <WhyChooseUs />
        <EditorialMetrics />
        <Onboarding />
        <SolutionsSection />
        <Faq />
        <ContactSection />
      </main>
      <Footer />
    </div>
    </LegalShell>
  );
}