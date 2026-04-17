"use client";

import { useState, useEffect } from "react";
import { Header } from "@/components/cv/header";
import { AboutSection } from "@/components/cv/about-section";
import { EducationSection } from "@/components/cv/education-section";
import { SkillsSection } from "@/components/cv/skills-section";
import { ContactSection } from "@/components/cv/contact-section";
import { ScrollToTop } from "@/components/cv/scroll-to-top";
import { WelcomeModal } from "@/components/cv/welcome-modal";

export default function CVPage() {
  const [showWelcome, setShowWelcome] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowWelcome(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="min-h-screen bg-gradient-to-br from-[#85a0c0] to-[#556378] py-10 px-4">
      {showWelcome && <WelcomeModal onClose={() => setShowWelcome(false)} />}
      
      <div className="max-w-[900px] mx-auto bg-white p-8 rounded-xl shadow-xl">
        <Header />
        <AboutSection />
        <EducationSection />
        <SkillsSection />
        <ContactSection />
      </div>

      <ScrollToTop />
    </main>
  );
}
