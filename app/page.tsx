import Hero from "@/components/sections/Hero";
import ClientGrowth from "@/components/sections/ClientGrowth";
import TrustBar from "@/components/sections/TrustBar";
import Problem from "@/components/sections/Problem";

import ContactSection from "@/components/sections/services/ContactSection";
// import WebsiteSection from "@/components/sections/services/WebsiteSection";
// import LeadGenerationSection from "@/components/sections/services/LeadGenerationSection";
// import SocialMediaSection from "@/components/sections/services/SocialMediaSection";
// import BrandingSection from "@/components/sections/services/BrandingSection";

import WhoWeHelp from "@/components/sections/WhoWeHelp";
import WhyFutureMind from "@/components/sections/WhyFutureMind";
import Process from "@/components/sections/Process";
import Results from "@/components/sections/Results";
import About from "@/components/sections/About";
import FinalCTA from "@/components/sections/FinalCTA";
import AppointmentSection from "@/components/sections/AppointmentSection";

export default function Home() {
  return (
    <main>
      <Hero />

      <ContactSection />
      <AppointmentSection />
      <ClientGrowth />

      <TrustBar />

      <Problem />

      {/* What We Can Build For You */}
      {/* <WebsiteSection />
      <LeadGenerationSection />
      <SocialMediaSection />
      <BrandingSection /> */}

      <WhoWeHelp />
      <WhyFutureMind />
      <Process />
      <Results />
      <About />
      <FinalCTA />
    </main>
  );
}