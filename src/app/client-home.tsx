"use client";

import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Preloader } from "@/components/layout/Preloader";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Education } from "@/components/sections/Education";
import { Experience } from "@/components/sections/Experience";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { Achievements } from "@/components/sections/Achievements";
import { Journey } from "@/components/sections/Journey";
import { Contact } from "@/components/sections/Contact";

export default function ClientHome() {
  const [preloaderVisible, setPreloaderVisible] = useState(true);

  return (
    <div className="min-h-full flex flex-col selection:bg-primary/30 selection:text-[#020b06]">
      <Navbar />
      <main className="flex-1 relative overflow-x-hidden">
        <Preloader
          visible={preloaderVisible}
          onFinish={() => setPreloaderVisible(false)}
        />
        <Hero />
        <About />
        <Education />
        <Experience />
        <Projects />
        <Skills />
        <Achievements />
        <Journey />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
