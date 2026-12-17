"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight, ExternalLink, GitBranch } from "lucide-react";
import { getProjectDemos } from "@/lib/utils";
import type { Project } from "@/types";

interface ProjectCardProps {
  project: Project;
  featured?: boolean;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const demos = getProjectDemos(project);

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="group relative flex flex-col rounded-2xl border border-line/50 bg-panel/60 backdrop-blur-sm p-6 md:p-8 transition-all duration-200 hover:border-primary/50"
    >
      <div className="flex items-center justify-between gap-3 mb-4">
        <span className="text-sm font-medium text-primary">
          {project.category}
        </span>
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-text border border-line/60 rounded-full px-3 py-0.5">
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
      </div>

      <Link
        href={`/projects/${project.slug}`}
        className="group/link inline-flex items-start justify-between gap-2 mb-3"
      >
        <h3 className="text-2xl font-display font-bold text-foreground leading-snug group-hover/link:text-primary transition-colors">
          {project.title}
        </h3>
        <ArrowUpRight className="h-5 w-5 text-muted-text group-hover/link:text-primary shrink-0 mt-1 transition-colors" />
      </Link>

      <p className="text-base text-muted-text leading-[1.6] mb-5">
        {project.description}
      </p>

      <ul className="space-y-1.5 text-sm text-muted-text mb-6">
        {project.highlights.slice(0, 3).map((highlight) => (
          <li key={highlight} className="flex items-start gap-2">
            <span className="mt-2 h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
            <span>{highlight}</span>
          </li>
        ))}
      </ul>

      <div className="mt-auto pt-4 border-t border-line/30 flex flex-col gap-4">
        <div className="flex flex-wrap gap-2">
          {project.tech.slice(0, 5).map((tech) => (
            <span
              key={tech}
              className="inline-flex items-center px-2.5 py-1 rounded-md border border-line/60 text-sm text-muted-text"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          {demos.length > 0 ? (
            <div className="flex flex-wrap items-center gap-2">
              {demos.map((demo) => (
                <a
                  key={demo.url}
                  href={demo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-primary/40 bg-primary/10 text-primary text-sm font-medium hover:bg-primary/20 transition-colors"
                >
                  {demo.label}
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          ) : (
            <span />
          )}

          <Link
            href={`/projects/${project.slug}`}
            className="text-sm font-medium text-primary hover:underline shrink-0"
          >
            Read case study →
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
