"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { Download, Power } from "lucide-react";import { Button } from "@/components/ui/button";
import { HeroScene } from "@/components/three/HeroScene";
import { profile } from "@/data/profile";

const container = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: 0.2 },
  },
};

export function Hero() {
  return (
    <section
      id="home"
      className="relative -mt-20 min-h-[100svh] flex flex-col lg:flex-row items-center justify-center overflow-hidden px-6 md:px-10 pt-20 pb-24"
      aria-label="Hero section"
    >
      <div className="relative z-10 w-full lg:w-1/2 flex flex-col justify-center lg:pl-4">
        <motion.div
          initial="hidden"
          animate="show"
          variants={container}
          className="flex flex-col gap-4 md:gap-6"
        >
          <div className="flex items-center gap-2">
            <span className="relative h-1.5 w-1.5 rounded-full bg-primary shadow-[0_0_12px_rgba(0,255,127,0.8)] animate-pulse" />
            <span className="text-xs md:text-sm uppercase tracking-widest text-primary font-mono font-semibold">
              Active · Engineering Intelligence
            </span>
          </div>
          <motion.h1
            initial="hidden"
            animate="show"
            variants={item}
            className="text-5xl md:text-7xl lg:text-8xl font-display font-bold leading-[0.95] tracking-tighter text-foreground"
          >
            Hi, I&apos;m <span className="text-transparent bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text">Karthik.</span>
          </motion.h1>
          <motion.div
            initial="hidden"
            animate="show"
            variants={item}
            className="flex flex-wrap items-center gap-2 md:gap-3 mt-2"
          >
            {profile.roles.map((role, i) => (
              <span
                key={i}
                className="text-xs md:text-sm font-mono text-muted-text border border-line/60 rounded-full px-3 py-1 hover:border-primary/50 transition-colors"
              >
                {role}
              </span>
            ))}
          </motion.div>
          <motion.p
            initial="hidden"
            animate="show"
            variants={item}
            className="mt-6 md:mt-8 text-base md:text-lg text-muted-text leading-relaxed max-w-md lg:max-w-xl"
          >
            {profile.description}
          </motion.p>
          <motion.div
            initial="hidden"
            animate="show"
            variants={item}
            className="mt-8 md:mt-10 flex flex-wrap gap-3 md:gap-4"
          >
            <Button asChild size="lg" className="w-auto">
              <Link href="#projects">Explore My Work</Link>
            </Button>
            <Button variant="secondary" asChild size="lg" className="w-auto">
              <a href="/resume/Karthik_Nayak_CSE_2026.pdf" download>
                Download Resume <Download className="ml-2 h-4 w-4" />
              </a>
            </Button>
            <a
              href="#contact"
              className="text-xs md:text-sm uppercase tracking-widest text-muted-text font-mono hover:text-primary transition-colors flex items-center gap-1.5"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Let&apos;s Connect <Power className="ml-1 h-3.5 w-3.5" />
            </a>
          </motion.div>

          <motion.div
            initial="hidden"
            animate="show"
            variants={item}
            className="mt-10 md:mt-12 flex flex-wrap items-center gap-3 md:gap-4 text-[10px] md:text-xs uppercase tracking-widest text-muted-text font-mono"
          >
            <div className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-secondary shadow-[0_0_10px_rgba(0,195,255,0.6)]" />
              <span>{profile.location}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_10px_rgba(50,205,50,0.6)]" />
              <span>{profile.educationStatus}</span>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <div className="relative z-10 w-full lg:w-1/2 flex flex-col items-center justify-center lg:pr-4 mt-12 lg:mt-0">
        <HeroScene className="w-full lg:w-[420px] h-[360px] lg:h-[460px] max-w-full shadow-[0_0_60px_rgba(0,255,127,0.12)]" />
        <div className="mt-10 lg:mt-12 flex flex-col items-center gap-3">
          <Image
            src={profile.image}
            alt={profile.imageAlt}
            width={320}
            height={320}
            className="w-48 h-48 lg:w-64 lg:h-64 rounded-full border border-primary/40 shadow-[0_0_0_12px_rgba(0,255,127,0.08),0_0_40px_rgba(0,255,127,0.12)] object-cover"
            priority
          />
          <div className="text-xs text-muted-text font-mono uppercase tracking-widest opacity-70">
            {profile.location} · {profile.imageAlt}
          </div>
        </div>
      </div>
    </section>
  );
}
