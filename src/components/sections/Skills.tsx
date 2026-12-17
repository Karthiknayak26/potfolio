"use client";

import { motion } from "framer-motion";
import { Code2, Monitor, Server, Cpu, Database, Microchip, Settings } from "lucide-react";
import { skills, skillIntro } from "@/data/skills";

const icons: Record<string, typeof Code2> = {
  programming: Code2,
  frontend: Monitor,
  backend: Server,
  "ai-ml": Cpu,
  database: Database,
  embedded: Microchip,
  tools: Settings,
};

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: {} },
};

export function Skills() {
  return (
    <section id="skills" className="py-20 md:py-28 lg:py-36 relative overflow-hidden">
      <div className="mx-auto max-w-6xl px-6 md:px-10 relative z-10">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 mb-14">
          <div>
            <h2 className="text-4xl md:text-6xl font-display font-bold tracking-tight text-foreground mb-3 leading-tight">
              Technical Skills
            </h2>
            <p className="text-muted-text text-sm md:text-base max-w-md">{skillIntro}</p>
          </div>
        </div>

        <motion.div
          initial="hidden"
          animate="show"
          variants={container}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {skills.map((cat, i) => {
            const Icon = icons[cat.id];
            return (
              <motion.div
                key={cat.id}
                initial="hidden"
                animate="show"
                variants={item}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -6 }}
                className="flex flex-col rounded-2xl border border-line/50 bg-panel/60 backdrop-blur-sm p-7 md:p-9 transition-all duration-300 group hover:border-primary/50 hover:shadow-[0_0_30px_rgba(0,255,127,0.08)]"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-line/60 bg-[color:var(--tw-text-color)]/5 shrink-0 group-hover:scale-105 transition-transform duration-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className={`text-sm font-display font-bold ${cat.color} tracking-tight uppercase`}>
                    {cat.label}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {cat.items.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-line/60 text-xs font-mono text-muted-text hover:border-primary/50 hover:text-primary hover:shadow-[0_0_12px_rgba(0,255,127,0.12)] transition-all duration-200 group-hover:bg-primary/5"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        <p className="mt-12 text-center text-xs text-muted-text font-mono uppercase tracking-widest opacity-60">
          Proficiency is demonstrated through projects and experience — not
          arbitrary percentages.
        </p>
      </div>
    </section>
  );
}
