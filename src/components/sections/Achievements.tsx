"use client";

import { motion } from "framer-motion";
import { Trophy, Globe } from "lucide-react";
import { achievements, activities } from "@/data/achievements";
import { SectionHeading } from "@/components/ui/section-heading";

const icons: Record<string, typeof Trophy> = {
  trophy: Trophy,
  globe: Globe,
};

export function Achievements() {
  return (
    <section id="achievements" className="py-14 md:py-20 relative">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeading
          eyebrow="Recognition"
          title="Hackathons & Involvement"
          description="Competitive placements in applied AI and social innovation, alongside technical community work."
        />

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {achievements.map((a, i) => {
            const Icon = icons[a.icon] || Trophy;
            return (
              <motion.div
                key={a.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.35, delay: i * 0.08 }}
                className="flex flex-col rounded-2xl border border-line/50 bg-panel/60 backdrop-blur-sm p-6 hover:border-primary/50 transition-colors"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-primary/25 bg-primary/10 text-primary mb-4 shrink-0">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-display font-bold text-lg text-foreground">
                  {a.title}
                </h3>
                <p className="text-sm font-medium text-primary mt-1">
                  {a.event}
                </p>
                <p className="text-base text-muted-text leading-[1.6] mt-2">
                  {a.subtitle}
                </p>
              </motion.div>
            );
          })}
        </div>

        <div className="rounded-2xl border border-line/50 bg-panel/60 backdrop-blur-sm p-6 md:p-8">
          <h3 className="text-xl font-display font-bold text-foreground mb-4">
            Technical Community
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {activities.map((act) => (
              <div key={act.id} className="flex items-start gap-3">
                <span className="mt-2 h-2 w-2 rounded-full bg-primary shrink-0" />
                <div>
                  <p className="text-base text-foreground font-medium">{act.label}</p>
                  <p className="text-sm text-muted-text leading-[1.6] mt-1">{act.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
