"use client";

import { motion } from "framer-motion";
import { Award, BookOpen } from "lucide-react";
import { education } from "@/data/education";

const item = {
  hidden: { opacity: 0, x: -20 },
  show: { opacity: 1, x: 0, transition: { duration: 0.5 } },
};

export function Education() {
  return (
    <section id="education" className="py-20 md:py-28 lg:py-36 relative overflow-hidden">
      <div className="mx-auto max-w-4xl px-6 md:px-10 relative z-10">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 mb-14">
          <div>
            <h2 className="text-4xl md:text-6xl font-display font-bold tracking-tight text-foreground mb-3 leading-tight">
              Education Timeline
            </h2>
            <p className="text-muted-text text-sm md:text-base max-w-md">
              A continuous path of learning — from computer science foundations
              to advanced artificial intelligence and machine learning.
            </p>
          </div>
        </div>

        <div className="relative">
          <div className="absolute inset-0 w-[1px] bg-gradient-to-b from-primary/20 via-primary/10 to-transparent top-[60px] bottom-[60px] mx-auto hidden md:block" />

          {education.map((edu, i) => {
            const isLast = i === education.length - 1;
            return (
              <motion.div
                key={edu.id}
                initial="hidden"
                animate="show"
                variants={item}
                transition={{ delay: i * 0.15 }}
                className="relative mb-20 md:mb-28"
              >
                <div className="absolute left-1/2 -top-8 -translate-x-1/2 w-3 h-3 rounded-full bg-primary shadow-[0_0_0_6px_rgba(0,255,127,0.25)] z-10 md:left-1/2" />
                {!isLast && (
                  <div className="absolute left-1/2 -translate-x-1/2 w-[1px] h-[calc(100%+44px)] top-[-36px] bottom-0 bg-gradient-to-b from-primary/20 via-primary/10 to-transparent md:left-1/2 hidden md:block" />
                )}
                <div className="flex flex-col md:flex-row gap-6 items-start md:items-center">
                  <div className="flex-shrink-0 w-full md:w-56 text-right md:pr-6">
                    <span className="block text-[10px] md:text-xs uppercase tracking-widest text-primary font-mono font-bold">
                      {edu.period}
                    </span>
                    <span className="block mt-1 text-xs text-muted-text font-mono">
                      {edu.status}
                    </span>
                  </div>
                  <div className="flex-1 bg-panel/60 backdrop-blur-sm rounded-2xl border border-line/50 p-6 md:p-8 relative">
                    <div className="flex items-start gap-3 mb-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary border border-primary/20 shrink-0">
                        {i === 0 ? <BookOpen className="h-5 w-5" /> : <Award className="h-5 w-5" />}
                      </div>
                      <div>
                        <h3 className="text-lg font-display font-bold text-foreground leading-tight">
                          {edu.degree}
                        </h3>
                        <p className="text-accent text-sm font-mono font-medium">
                          {edu.field}
                        </p>
                      </div>
                    </div>
                    <p className="text-sm text-muted-text leading-relaxed mb-4">
                      {edu.institution}, {edu.location}
                    </p>
                    {edu.cgpa && (
                      <div className="flex items-center gap-2 text-sm font-mono text-primary">
                        <span className="text-muted-text">CGPA:</span>
                        <span className="font-bold">{edu.cgpa}</span>
                      </div>
                    )}
                    <ul className="mt-4 space-y-2 text-sm text-muted-text">
                      {edu.highlights.map((h) => (
                        <li key={h} className="flex items-center gap-2">
                          <span className="h-[6px] w-[6px] rounded-full bg-secondary" />
                          {h}
                        </li>
                      ))}
                    </ul>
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
