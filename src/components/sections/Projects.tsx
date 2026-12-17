"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { featuredProjects } from "@/data/projects";
import { ProjectCard } from "@/components/ui/project-card";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: {} },
};

export function Projects() {
  return (
    <section id="projects" className="py-20 md:py-28 lg:py-36 relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 md:px-10 relative z-10">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 mb-16">
          <div>
            <h2 className="text-4xl md:text-6xl font-display font-bold tracking-tight text-foreground mb-3 leading-tight">
              Featured Projects
            </h2>
            <p className="text-muted-text text-sm md:text-base max-w-md">
              A curated showcase of engineering work — from agricultural
              robotics to AI recommendation systems.
            </p>
          </div>
        </div>

        <motion.div
          initial="hidden"
          animate="show"
          variants={container}
          className="grid md:grid-cols-1 lg:grid-cols-2 gap-8"
        >
          {featuredProjects.map((project) => (
            <motion.div
              key={project.slug}
              initial="hidden"
              animate="show"
              variants={item}
              className="relative"
            >
              <ProjectCard project={project} featured />
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-16 text-center">
          <Link href="/projects" className="inline-flex items-center gap-2 text-primary font-mono font-bold text-sm uppercase tracking-widest hover:text-accent transition-colors">
            View all projects <span className="h-4 w-4">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
