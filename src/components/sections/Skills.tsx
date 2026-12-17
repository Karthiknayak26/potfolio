"use client";

import { motion } from "framer-motion";
import { Code2, Monitor, Server, Cpu, Database, Microchip, Settings } from "lucide-react";
import { skills, skillIntro } from "@/data/skills";
import { SectionHeading } from "@/components/ui/section-heading";

const icons: Record<string, typeof Code2> = {
  programming: Code2,
  frontend: Monitor,
  backend: Server,
  "ai-ml": Cpu,
  database: Database,
  embedded: Microchip,
  tools: Settings,
};

export function Skills() {
  return (
    <section id="skills" className="py-14 md:py-20 relative">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeading
          eyebrow="Capabilities"
          title="Technical Skills"
          description={skillIntro}
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((cat, i) => {
            const Icon = icons[cat.id];
            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.35, delay: i * 0.05 }}
                className="flex flex-col rounded-2xl border border-line/50 bg-panel/60 backdrop-blur-sm p-6 hover:border-primary/50 transition-colors"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary shrink-0">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-display font-bold text-foreground">
                    {cat.label}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {cat.items.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center px-3 py-1 rounded-md border border-line/60 text-sm text-muted-text"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
