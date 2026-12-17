"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { Download, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { profile } from "@/data/profile";

const container = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55 },
  },
};

export function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[calc(100svh-4rem)] md:min-h-[calc(100svh-5rem)] flex items-center py-10 md:py-16"
      aria-label="Hero section"
    >
      <div className="mx-auto max-w-7xl w-full px-6 md:px-10 flex flex-col-reverse lg:flex-row items-center justify-between gap-10 lg:gap-14">
        <motion.div
          initial="hidden"
          animate="show"
          variants={container}
          className="w-full lg:w-3/5 flex flex-col gap-5"
        >
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-primary shadow-[0_0_10px_rgba(0,255,127,0.8)] animate-pulse" />
            <span className="text-xs uppercase tracking-wider text-primary font-semibold">
              Engineering Intelligence
            </span>
          </div>

          <h1 className="text-[40px] sm:text-5xl md:text-6xl lg:text-[72px] font-display font-bold leading-[1.05] tracking-tight text-foreground">
            Hi, I&apos;m <span className="text-primary">Karthik.</span>
          </h1>

          <div className="flex flex-wrap items-center gap-2.5">
            {profile.roles.map((role) => (
              <span
                key={role}
                className="text-sm text-muted-text border border-line/70 rounded-full px-3.5 py-1 bg-panel/40"
              >
                {role}
              </span>
            ))}
          </div>

          <p className="text-base md:text-[17px] text-muted-text leading-[1.6] max-w-xl">
            {profile.description}
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3 md:gap-4">
            <Button asChild size="lg">
              <Link href="#projects">Explore My Work</Link>
            </Button>
            <Button variant="secondary" asChild size="lg">
              <a href="/resume/Karthik_Nayak_CSE_2026.pdf" download>
                Download Resume <Download className="h-4 w-4" />
              </a>
            </Button>
            <Link
              href="#contact"
              className="text-sm font-medium text-muted-text hover:text-primary transition-colors inline-flex items-center gap-1.5 px-2 py-2"
            >
              Let&apos;s Connect <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-text">
            <span>{profile.location}</span>
            <span className="hidden sm:inline text-line">•</span>
            <span>{profile.educationStatus}</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="w-full lg:w-2/5 flex flex-col items-center justify-center"
        >
          <div className="relative">
            <Image
              src={profile.image}
              alt={profile.imageAlt}
              width={320}
              height={320}
              className="w-44 h-44 sm:w-56 sm:h-56 lg:w-72 lg:h-72 rounded-full border border-primary/40 shadow-[0_0_0_10px_rgba(0,255,127,0.06),0_0_40px_rgba(0,255,127,0.12)] object-cover"
              priority
            />
          </div>
          <p className="mt-4 text-sm text-muted-text text-center">
            {profile.name} · {profile.location}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
