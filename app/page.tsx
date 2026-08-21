import Hero from "@/components/sections/Hero";
import TrustBar from "@/components/sections/TrustBar";
import Problem from "@/components/sections/Problem";
import ClientGrowth from "@/components/sections/ClientGrowth";
import Services from "@/components/sections/Services";
import DeliverablesShowcase from "@/components/DeliverablesShowcase";
import WhoWeHelp from "@/components/sections/WhoWeHelp";
import WhyFutureMind from "@/components/sections/WhyFutureMind";
import Process from "@/components/sections/Process";
import Results from "@/components/sections/Results";
import About from "@/components/sections/About";
import ContactUs from "@/components/ContactUs";
import FinalCTA from "@/components/sections/FinalCTA";
import Footer from "@/components/Footer";
import SocialMediaBar from "@/components/SocialMediaBar";

export default function Home() {
  return (
    <main>
      {/* 1. First impression */}
      <Hero />

      {/* 2. Build immediate trust */}
      <TrustBar />

      {/* 3. Show the problem */}
      <Problem />

      {/* 4. Show the transformation */}
      <ClientGrowth />

      {/* 5. Explain what you do */}
      <Services />

      {/* 6. Show what they actually get */}
      <DeliverablesShowcase />

      {/* 7. Show who you work with */}
      <WhoWeHelp />

      {/* 8. Explain why choose you */}
      <WhyFutureMind />

      {/* 9. Show how you work */}
      <Process />

      {/* 10. Show results/proof */}
      <Results />

      {/* 11. Introduce the agency */}
      <About />

      {/* 12. Main contact section */}
      <ContactUs />

      {/* SocialMediaBar */}
      <SocialMediaBar />
      
      {/* 13. Final conversion */}
      <FinalCTA />

      {/* 14. Footer */}
      <Footer />

    </main>
  );
}