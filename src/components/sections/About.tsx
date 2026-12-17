"use client";

import { motion } from "framer-motion";
import { Brain, Code2, Bot } from "lucide-react";

const cards = [
  {
    id: "ai",
    title: "Artificial Intelligence",
    icon: Brain,
    color: "text-primary",
    items: ["Machine learning", "Computer vision", "Predictive systems"],
  },
  {
    id: "software",
    title: "Software Engineering",
    icon: Code2,
    color: "text-secondary",
    items: ["Full-stack development", "API development", "Database systems"],
  },
  {
    id: "robotics",
    title: "Robotics and Automation",
    icon: Bot,
    color: "text-accent",
    items: ["Embedded systems", "Autonomous systems", "Agricultural automation"],
  },
];

const container = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export function About() {
  return (
    <section id="about" className="py-20 md:py-28 lg:py-36 relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 md:px-10 relative z-10">
        <div className="grid md:grid-cols-12 gap-8 md:gap-12">
          <div className="md:col-span-4 lg:col-span-3 hidden lg:block">
            <div className="h-full border-r border-line/40 pl-8">
              <div className="absolute -top-16 left-0 w-1 h-[200px] bg-gradient-to-b from-primary/20 via-transparent to-transparent" />
              <span className="text-[10px] uppercase tracking-widest text-muted-text font-mono">
                Section {String.fromCharCode(65)}
              </span>
            </div>
          </div>
          <div className="md:col-span-8 lg:col-span-9">
            <motion.div initial="hidden" animate="show" variants={container}>
              <h2 className="text-4xl md:text-6xl font-display font-bold tracking-tight text-foreground mb-4 leading-tight">
                Beyond the Code.
              </h2>
              <p className="text-lg md:text-xl text-muted-text leading-relaxed max-w-xl">
                I am a Computer Science graduate currently pursuing an M.E. in
                Artificial Intelligence and Machine Learning at Manipal Academy
                of Higher Education.
              </p>
              <p className="mt-5 text-lg md:text-xl text-muted-text leading-relaxed max-w-xl">
                I enjoy transforming ideas into working products, exploring
                machine learning applications and developing software that
                addresses practical challenges. My interests include computer
                vision, intelligent automation, full-stack development and
                agricultural robotics.
              </p>
            </motion.div>
          </div>
        </div>

        <motion.div
          initial="hidden"
          animate="show"
          variants={container}
          className="mt-16 md:mt-20 grid md:grid-cols-3 gap-6"
        >
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.id}
                whileHover={{ y: -6 }}
                className="flex flex-col rounded-2xl border border-line/50 bg-panel/60 backdrop-blur-sm p-7 md:p-9 transition-all duration-300 group hover:border-primary/50 hover:shadow-[0_0_30px_rgba(0,255,127,0.08)]"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[color:var(--tw-text-color)]/5 text-[color:var(--tw-text-color)] mb-5 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-xl font-display font-bold text-foreground mb-3">{card.title}</h3>
                <ul className="space-y-2.5 text-sm text-muted-text leading-relaxed">
                  {card.items.map((itemText) => (
                    <li key={itemText} className="flex items-center gap-2.5">
                      <span className="h-[7px] w-[7px] rounded-full bg-primary" />
                      <span>{itemText}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
