"use client";

import { motion } from "framer-motion";
import { Brain, Code2, Bot } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";

const cards = [
  {
    id: "ai",
    title: "Artificial Intelligence",
    icon: Brain,
    items: ["Machine learning", "Computer vision", "Predictive systems"],
  },
  {
    id: "software",
    title: "Software Engineering",
    icon: Code2,
    items: ["Full-stack development", "API development", "Database systems"],
  },
  {
    id: "robotics",
    title: "Robotics and Automation",
    icon: Bot,
    items: ["Embedded systems", "Autonomous systems", "Agricultural automation"],
  },
];

export function About() {
  return (
    <section id="about" className="py-14 md:py-20 relative">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <SectionHeading
          eyebrow="About"
          title="Beyond the Code."
        />

        <div className="max-w-3xl space-y-4 text-base md:text-[17px] text-muted-text leading-[1.6]">
          <p>
            I am a Computer Science graduate currently pursuing an M.E. in
            Artificial Intelligence and Machine Learning at Manipal Academy
            of Higher Education.
          </p>
          <p>
            I enjoy transforming ideas into working products, exploring
            machine learning applications and developing software that
            addresses practical challenges. My interests include computer
            vision, intelligent automation, full-stack development and
            agricultural robotics.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45 }}
          className="mt-10 grid md:grid-cols-3 gap-6"
        >
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.id}
                className="flex flex-col rounded-2xl border border-line/50 bg-panel/60 backdrop-blur-sm p-6 md:p-7 transition-all duration-200 hover:border-primary/50"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary mb-4">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-xl font-display font-bold text-foreground mb-3">
                  {card.title}
                </h3>
                <ul className="space-y-2 text-base text-muted-text leading-[1.6]">
                  {card.items.map((itemText) => (
                    <li key={itemText} className="flex items-center gap-2.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                      <span>{itemText}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
