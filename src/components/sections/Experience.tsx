"use client";

import { motion } from "framer-motion";
import { Laptop, Code2, Cpu } from "lucide-react";
import { experience } from "@/data/experience";

const icons: Record<string, typeof Laptop> = {
  "Freelance Full-Stack Developer": Laptop,
  "Independent Robotics Engineer": Cpu,
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export function Experience() {
  return (
    <section id="experience" className="py-20 md:py-28 lg:py-36 relative overflow-hidden">
      <div className="mx-auto max-w-6xl px-6 md:px-10 relative z-10">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 mb-14">
          <div>
            <h2 className="text-4xl md:text-6xl font-display font-bold tracking-tight text-foreground mb-3 leading-tight">
              Experience
            </h2>
            <p className="text-muted-text text-sm md:text-base max-w-md">
              Engineering work that ships — from freelance full-stack products
              to independent robotics research.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-1 gap-8">
          {experience.map((exp, i) => {
            const Icon = icons[exp.role] || Code2;
            return (
              <motion.div
                key={exp.id}
                initial="hidden"
                animate="show"
                variants={item}
                transition={{ delay: i * 0.12 }}
                whileHover={{ y: -4 }}
                className="flex gap-4 group relative"
              >
                <div className="flex-shrink-0 w-12 h-12 rounded-xl border border-line/50 bg-panel/60 flex items-center justify-center text-accent">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="flex-1 bg-panel/60 backdrop-blur-sm rounded-2xl border border-line/50 p-6 md:p-8 relative overflow-hidden group-hover:border-primary/50 transition-colors duration-300">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                  <div className="flex flex-wrap gap-2 mb-3">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded border border-line/60 text-[10px] font-mono text-muted-text">
                      {exp.type}
                    </span>
                    {exp.ongoing && (
                      <span className="relative flex h-6 w-6 items-center justify-center rounded-full border border-primary/40 bg-primary/5 text-primary text-[10px] font-mono font-bold animate-pulse shadow-[0_0_10px_rgba(0,255,127,0.3)]">
                        <span className="absolute -inset-0.5 rounded-full border border-primary/20 animate-[spin_3s_linear_infinite]" />
                        <span className="relative z-10">●</span>
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded border border-line/60 text-[10px] font-mono text-muted-text">
                      {exp.period}
                    </span>
                  </div>
                  <h3 className="text-xl font-display font-bold text-foreground mb-1">{exp.role}</h3>
                  <p className="text-xs md:text-sm text-muted-text font-mono mb-4 leading-tight">
                    {exp.location} · {exp.status}
                  </p>
                  <p className="text-sm md:text-base text-muted-text leading-relaxed mb-5">
                    {exp.description}
                  </p>
                  <ul className="space-y-2 text-sm md:text-base text-muted-text leading-relaxed">
                    {exp.details.map((detail) => (
                      <li key={detail} className="flex items-start gap-2.5">
                        <span className="mt-[2px] h-[6px] w-[6px] rounded-full bg-primary shrink-0" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {exp.tags.map((tag) => (
                      <span key={tag} className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-line/60 text-[10px] font-mono text-muted-text hover:border-primary/50 hover:text-primary transition-colors group-hover:border-primary/40 group-hover:text-primary">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
