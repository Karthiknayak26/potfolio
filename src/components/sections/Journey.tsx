"use client";

import { motion } from "framer-motion";
import { journeyItems } from "@/data/journey";
import { Code, Laptop, Brain, Bot, GraduationCap } from "lucide-react";

const icons: Record<string, typeof Code> = {
  "cs-education": GraduationCap,
  fullstack: Laptop,
  "machine-learning": Brain,
  robotics: Bot,
  postgraduate: GraduationCap,
};

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

export function Journey() {
  return (
    <section id="journey" className="py-20 md:py-28 lg:py-36 relative overflow-hidden">
      <div className="mx-auto max-w-5xl px-6 md:px-10 relative z-10">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 mb-16">
          <div>
            <h2 className="text-4xl md:text-6xl font-display font-bold tracking-tight text-foreground mb-3 leading-tight">
              My Engineering Journey
            </h2>
            <p className="text-muted-text text-sm md:text-base max-w-md">
              A continuous evolution from computer science foundations to AI,
              full-stack engineering and autonomous robotics.
            </p>
          </div>
        </div>

        <div className="relative">
          <div className="absolute left-0 top-0 w-[2px] h-full bg-gradient-to-b from-primary/20 via-primary/5 to-transparent -ml-[1px]" />
          {journeyItems.map((step, i) => {
            const Icon = icons[step.id] || Code;
            const isLast = i === journeyItems.length - 1;
            return (
              <motion.div
                key={step.id}
                initial="hidden"
                animate="show"
                variants={container}
                transition={{ delay: i * 0.1 }}
                className="relative pl-10 mb-14 md:mb-20"
              >
                <div className="absolute left-0 top-2 w-4 h-4 rounded-full bg-primary border-2 border-background z-10 shadow-[0_0_0_6px_rgba(0,255,127,0.2)]" />
                {!isLast && (
                  <div className="absolute left-1 top-6 w-[2px] h-[calc(100%-10px)] bg-gradient-to-b from-primary/20 via-primary/5 to-transparent" />
                )}
                <div className="bg-panel/60 backdrop-blur-sm rounded-2xl border border-line/50 p-6 md:p-8 relative">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary border border-primary/20 shrink-0">
                      <Icon className="h-4 w-4" />
                    </div>
                    <span className="text-[10px] uppercase tracking-widest text-muted-text font-mono font-bold">
                      {step.period}
                    </span>
                  </div>
                  <h3 className="text-lg font-display font-bold text-foreground mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm md:text-base text-muted-text leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
