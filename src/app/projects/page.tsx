import { Metadata } from "next";
import { projects } from "@/data/projects";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProjectCard } from "@/components/ui/project-card";

export const metadata: Metadata = {
  title: "Projects",
  description: "A curated showcase of Karthik Nayak's engineering projects.",
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 md:px-10 py-14 md:py-20">
      <SectionHeading
        eyebrow="Portfolio"
        title="Projects"
        description="Engineering work spanning agricultural robotics, AI recommendation systems, computer vision, and web applications."
      />
      <div className="grid md:grid-cols-2 gap-6 md:gap-8">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </div>
  );
}
