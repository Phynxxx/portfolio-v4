"use client";

import { AnimatePresence } from "framer-motion";
import { useCallback, useState } from "react";
import { ContactFooter } from "@/components/ContactFooter";
import { Explorations } from "@/components/Explorations";
import { Hero } from "@/components/Hero";
import { LoadingScreen } from "@/components/LoadingScreen";
import { Navbar } from "@/components/Navbar";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import { Stats } from "@/components/Stats";
import { ThoughtsWork } from "@/components/ThoughtsWork";

export function PortfolioPage() {
  const [isLoading, setIsLoading] = useState(true);
  const completeLoading = useCallback(() => {
    setIsLoading(false);
  }, []);

  return (
    <>
      <AnimatePresence>
        {isLoading ? <LoadingScreen onComplete={completeLoading} /> : null}
      </AnimatePresence>
      <Navbar />
      <main>
        <Hero />
        <Skills />
        <Projects />
        <ThoughtsWork />
        <Explorations />
        <Stats />
        <ContactFooter />
      </main>
    </>
  );
}

