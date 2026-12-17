"use client";

import { motion } from "framer-motion";
import { Trophy, Globe, Layers } from "lucide-react";
import { achievements, activities, certifications } from "@/data/achievements";

const icons: Record<string, typeof Trophy> = {
  trophy: Trophy,
  globe: Globe,
  layers: Layers,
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

export function Achievements() {
  return (
    <section id="achievements" className="py-20 md:py-28 lg:py-36 relative overflow-hidden">
      <div className="mx-auto max-w-6xl px-6 md:px-10 relative z-10">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 mb-14">
          <div>
            <h2 className="text-4xl md:text-6xl font-display font-bold tracking-tight text-foreground mb-3 leading-tight">
              Achievements & Activities
            </h2>
            <p className="text-muted-text text-sm md:text-base max-w-md">
              Recognition, community involvement and continuous learning.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-16">
          <motion.div
            initial="hidden"
            animate="show"
            variants={container}
            className="col-span-1 md:col-span-3 bg-panel/60 backdrop-blur-sm rounded-2xl border border-line/50 p-8 md:p-10"
          >
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
              <div>
                <h2 className="text-3xl font-display font-bold text-foreground leading-tight">Recognition</h2>
                <p className="text-muted-text text-sm mt-2">Competitive placements in innovation and sustainability.</p>
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {achievements.map((a) => {
                const Icon = icons[a.icon];
                return (
                  <motion.div
                    key={a.id}
                    initial="hidden"
                    animate="show"
                    variants={item}
                    className="flex items-start gap-3 p-4 rounded-xl border border-line/50 bg-background/30 hover:border-primary/50 transition-colors"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-line/60 bg-[color:var(--tw-text-color)]/5 shrink-0">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className={`font-display font-bold ${a.color} text-sm`}>{a.title}</h4>
                      <p className="text-xs text-muted-text leading-relaxed">{a.subtitle}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            key="activities"
            initial="hidden"
            animate="show"
            variants={container}
            className="col-span-1 md:col-span-3 bg-panel/60 backdrop-blur-sm rounded-2xl border border-line/50 p-8 md:p-10"
          >
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
              <div>
                <h2 className="text-3xl font-display font-bold text-foreground leading-tight">Activities</h2>
                <p className="text-muted-text text-sm mt-2">Community engagement and technical participation.</p>
              </div>
            </div>
            <div className="space-y-3">
              {activities.map((act) => (
                <div key={act.id} className="flex items-start gap-3">
                  <span className="mt-[2px] h-[6px] w-[6px] rounded-full bg-secondary shrink-0" />
                  <div>
                    <p className="text-sm text-foreground font-medium">{act.label}</p>
                    <p className="text-xs text-muted-text">{act.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            key="certs"
            initial="hidden"
            animate="show"
            variants={container}
            className="col-span-1 md:col-span-3 bg-panel/60 backdrop-blur-sm rounded-2xl border border-line/50 p-8 md:p-10"
          >
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
              <div>
                <h2 className="text-3xl font-display font-bold text-foreground leading-tight">Certifications</h2>
                <p className="text-muted-text text-sm mt-2">Verified learning across web, security and programming.</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              {certifications.map((c) => (
                <span
                  key={c.id}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-line/60 bg-background/30 text-xs font-mono text-muted-text hover:border-primary/50 hover:text-primary transition-colors"
                >
                  {c.name}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
