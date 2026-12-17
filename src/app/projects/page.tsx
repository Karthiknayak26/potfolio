import { Metadata } from "next";
import Link from "next/link";
import { projects } from "@/data/projects";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata: Metadata = {
  title: "Projects",
  description: "A curated showcase of Karthik Nayak's engineering projects.",
};

export default function ProjectsPage() {
  return (
    <div className="min-h-[100svh] flex flex-col px-6 md:px-10 py-20 md:py-28">
      <SectionHeading
        title="Projects"
        description="Explore the engineering work behind KARTHIKVERSE — from agricultural robotics to AI recommendation systems."
      />
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <Link
            key={project.slug}
            href={`/projects/${project.slug}`}
            className="flex flex-col rounded-2xl border border-line/50 bg-panel/60 backdrop-blur-sm p-6 md:p-8 hover:border-primary/50 hover:shadow-[0_0_40px_rgba(0,255,127,0.08)] transition-all duration-300"
          >
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded border border-line/60 text-[10px] font-mono text-muted-text mb-4">
              {project.category}
            </span>
            <h3 className="text-xl font-display font-bold text-foreground mb-3 leading-tight">
              {project.title}
            </h3>
            <p className="text-sm text-muted-text leading-relaxed mb-6 flex-1">
              {project.description}
            </p>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-line/60 text-[10px] font-mono text-muted-text"
                >
                  {t}
                </span>
              ))}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
