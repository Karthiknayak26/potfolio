"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { featuredProjects } from "@/data/projects";
import { ProjectCard } from "@/components/ui/project-card";
import { SectionHeading } from "@/components/ui/section-heading";

export function Projects() {
  return (
    <section id="projects" className="py-14 md:py-20 relative">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 md:mb-12">
          <SectionHeading
            eyebrow="Selected Work"
            title="Featured Projects"
            description="Engineering work spanning agricultural robotics and AI recommendation systems."
            className="mb-0 md:mb-0"
          />
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-primary font-medium text-sm hover:underline shrink-0"
          >
            View all projects <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 md:gap-8">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} featured />
          ))}
        </div>
      </div>
    </section>
  );
}
