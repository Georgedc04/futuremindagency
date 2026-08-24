"use client";

import { useState } from "react";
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

export type Language = "en" | "ar";

export default function Home() {
  const [language, setLanguage] = useState<Language>("en");

  return (
    <main
      dir={language === "ar" ? "rtl" : "ltr"}
      className="min-h-screen bg-white transition-all duration-300"
    >
      {/* 1. First impression */}
      <Hero language={language} onLanguageChange={setLanguage} />

      {/* 2. Build immediate trust */}
      <TrustBar language={language} />

      {/* 3. Show the problem */}
      <Problem language={language} />

      {/* 4. Show the transformation */}
      <ClientGrowth language={language} />

      {/* 5. Explain what you do */}
      <Services  language={language}/>

      {/* 6. Show what they actually get */}
      <DeliverablesShowcase language={language}/>

      {/* 7. Show who you work with */}
      <WhoWeHelp language={language} />

      {/* 8. Explain why choose you */}
      <WhyFutureMind language={language} />

      {/* 9. Show how you work */}
      <Process language={language} />

      {/* 10. Show results/proof */}
      <Results language={language} />

      {/* 11. Introduce the agency */}
      <About language={language} />

      {/* 12. Main contact section */}
      <ContactUs language={language} />

      {/* SocialMediaBar */}
      <SocialMediaBar language={language} />

      {/* 13. Final conversion */}
      <FinalCTA language={language}/>
      {/* 14. Footer */}
      <Footer language={language}/>
    </main>
  );
}