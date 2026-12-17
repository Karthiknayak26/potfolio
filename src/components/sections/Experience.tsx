"use client";

import { motion } from "framer-motion";
import { Laptop, Code2, Cpu, ExternalLink } from "lucide-react";
import { experience } from "@/data/experience";
import { SectionHeading } from "@/components/ui/section-heading";

const icons: Record<string, typeof Laptop> = {
  "Freelance Full-Stack Developer": Laptop,
  "Independent Robotics Engineer": Cpu,
};

export function Experience() {
  return (
    <section id="experience" className="py-14 md:py-20 relative">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeading
          eyebrow="Experience"
          title="Engineering in Practice"
          description="From shipping freelance full-stack software to independent robotics research."
        />

        <div className="grid md:grid-cols-2 gap-6">
          {experience.map((exp, i) => {
            const Icon = icons[exp.role] || Code2;
            return (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="flex flex-col bg-panel/60 backdrop-blur-sm rounded-2xl border border-line/50 p-6 md:p-8 hover:border-primary/50 transition-colors"
              >
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary shrink-0">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="text-right text-sm">
                    <span className="text-primary font-medium block">{exp.period}</span>
                    <span className="text-muted-text">{exp.type}</span>
                  </div>
                </div>

                <h3 className="text-xl font-display font-bold text-foreground mb-1">
                  {exp.role}
                </h3>
                <p className="text-sm text-muted-text mb-4">
                  {exp.location} · {exp.status}
                </p>

                <p className="text-base text-muted-text leading-[1.6] mb-4">
                  {exp.description}
                </p>

                <ul className="space-y-2 text-base text-muted-text leading-[1.6] mb-6">
                  {exp.details.map((detail) => (
                    <li key={detail} className="flex items-start gap-2.5">
                      <span className="mt-2.5 h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto space-y-4">
                  {exp.demoLinks && exp.demoLinks.length > 0 && (
                    <div className="flex flex-wrap gap-2.5 pt-2">
                      {exp.demoLinks.map((demo) => (
                        <a
                          key={demo.url}
                          href={demo.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          title={demo.description}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-primary/40 bg-primary/10 text-primary text-sm font-medium hover:bg-primary/20 transition-colors"
                        >
                          {demo.label}
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      ))}
                    </div>
                  )}

                  <div className="flex flex-wrap gap-2">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center px-2.5 py-1 rounded-md border border-line/60 text-sm text-muted-text"
                      >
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
