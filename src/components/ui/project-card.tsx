"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ExternalLink, GitBranch, Play } from "lucide-react";
import type { Project } from "@/types";

interface ProjectCardProps {
  project: Project;
  featured?: boolean;
}

export function ProjectCard({ project, featured = false }: ProjectCardProps) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      className={cn(
        "group relative flex flex-col rounded-2xl border border-line/50 bg-panel/60 backdrop-blur-sm overflow-hidden transition-all duration-300 hover:border-primary/50 hover:shadow-[0_0_40px_rgba(0,255,127,0.08)]",
        featured
          ? "grid grid-cols-1 lg:grid-cols-2 gap-0 min-h-[420px]"
          : "min-h-[320px]",
      )}
    >
      <div className="relative h-64 lg:h-auto w-full bg-deep-bg/40 border-b border-line/40 lg:border-b-0 lg:border-r overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 via-transparent to-secondary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full border border-primary/30 bg-primary/5 text-primary text-sm font-mono font-bold shadow-[0_0_20px_rgba(0,255,127,0.15)] group-hover:scale-110 transition-transform duration-300">
            <Play className="h-5 w-5" />
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-background/90 via-background/20 to-transparent">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded border border-line/60 text-[10px] font-mono text-muted-text">
            {project.category}
          </span>
        </div>
      </div>

      <div className="p-6 md:p-8 flex flex-col">
        <div className="flex items-start justify-between mb-3">
          <span className="text-xs font-mono text-primary font-bold uppercase tracking-widest">
            {project.status}
          </span>
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 text-muted-text hover:text-primary transition-colors"
              aria-label="GitHub repository"
            >
              <GitBranch className="h-4 w-4" />
            </a>
          )}
        </div>
        <Link
          href={`/projects/${project.slug}`}
          className="group flex items-center gap-1.5"
        >
          <h3 className="text-lg font-display font-bold text-foreground leading-tight group-hover:text-primary transition-colors">
            {project.title}
          </h3>
          <ExternalLink className="h-4 w-4 text-muted-text group-hover:text-primary transition-colors opacity-0 group-hover:opacity-100" />
        </Link>
        <p className="mt-3 text-sm md:text-base text-muted-text leading-relaxed line-clamp-3">
          {project.description}
        </p>
        <div className="mt-auto pt-6 flex flex-wrap gap-2">
          {project.tech.slice(0, 5).map((tech) => (
            <span key={tech} className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-line/60 text-[10px] font-mono text-muted-text hover:border-primary/50 hover:text-primary transition-colors">
              {tech}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function cn(...classes: (string | undefined | null | boolean)[]) {
  return classes.filter(Boolean).join(" ");
}
