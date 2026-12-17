"use client";

import { motion } from "framer-motion";
import { Award, BookOpen } from "lucide-react";
import { education } from "@/data/education";
import { SectionHeading } from "@/components/ui/section-heading";

export function Education() {
  return (
    <section id="education" className="py-14 md:py-20 relative">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeading
          eyebrow="Education"
          title="Academic Foundation"
          description="From computer science and systems fundamentals to postgraduate research in artificial intelligence and machine learning."
        />

        <div className="grid md:grid-cols-2 gap-6">
          {education.map((edu, i) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="flex flex-col bg-panel/60 backdrop-blur-sm rounded-2xl border border-line/50 p-6 md:p-8 hover:border-primary/50 transition-colors"
            >
              <div className="flex items-center justify-between gap-3 mb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary border border-primary/25 shrink-0">
                  {i === 0 ? <BookOpen className="h-5 w-5" /> : <Award className="h-5 w-5" />}
                </div>
                <div className="text-right">
                  <span className="text-sm font-semibold text-primary block">
                    {edu.period}
                  </span>
                  <span className="text-sm text-muted-text capitalize">
                    {edu.status}
                  </span>
                </div>
              </div>

              <h3 className="text-xl font-display font-bold text-foreground leading-tight">
                {edu.degree}
              </h3>
              <p className="text-primary text-base font-medium mt-1">
                {edu.field}
              </p>
              <p className="text-base text-muted-text mt-2 leading-[1.6]">
                {edu.institution}, {edu.location}
              </p>

              {edu.cgpa && (
                <div className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-foreground">
                  <span className="text-muted-text">CGPA:</span>
                  <span className="text-primary font-semibold">{edu.cgpa}</span>
                </div>
              )}

              <ul className="mt-4 pt-4 border-t border-line/30 space-y-2 text-base text-muted-text leading-[1.6]">
                {edu.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5">
                    <span className="mt-2.5 h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
