import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { projects } from "@/data/projects";
import { projectDetails } from "@/data/project-details";
import { SectionHeading } from "@/components/ui/section-heading";

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const project = projects.find((p) => p.slug === params.slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: `${project.title}`,
    description: project.description,
  };
}

export default function ProjectDetailPage({ params }: { params: { slug: string } }) {
  const project = projects.find((p) => p.slug === params.slug);
  const detail = projectDetails[params.slug];
  if (!project) notFound();

  return (
    <div className="min-h-[100svh] flex flex-col px-6 md:px-10 py-20 md:py-28">
      <nav className="mb-10">
        <Link href="/projects" className="text-[10px] uppercase tracking-widest text-muted-text font-mono hover:text-primary transition-colors">
          ← Back to projects
        </Link>
      </nav>

      <article className="max-w-4xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 mb-16">
          <div className="lg:w-2/5">
            <div className="aspect-video rounded-2xl border border-line/50 bg-deep-bg/40 overflow-hidden relative">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full border border-primary/30 bg-primary/5 text-primary text-sm font-mono font-bold shadow-[0_0_20px_rgba(0,255,127,0.15)]">
                  <span className="text-xs">↗</span>
                </div>
              </div>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-line/60 text-[10px] font-mono text-muted-text hover:border-primary/50 hover:text-primary transition-colors"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
          <div className="lg:w-3/5 flex flex-col justify-center">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-primary/40 bg-primary/5 text-primary text-[10px] font-mono font-bold uppercase tracking-widest mb-4">
              {project.category}
            </span>
            <h1 className="text-4xl md:text-6xl font-display font-bold tracking-tight text-foreground mb-6 leading-tight">
              {project.title}
            </h1>
            <p className="text-lg md:text-xl text-muted-text leading-relaxed mb-8">
              {project.description}
            </p>
            <p className="text-sm text-muted-text font-mono mb-1">
              <span className="text-primary font-bold uppercase tracking-widest">Status:</span>{" "}
              {project.status}
            </p>
            <div className="mt-auto flex flex-wrap gap-3 md:gap-5">
              {project.github && (
                <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-xs font-mono text-muted-text hover:text-primary transition-colors">
                  <span className="h-4 w-4 flex shrink-0">⌘</span> GitHub
                </a>
              )}
              {project.live && (
                <a href={project.live} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-xs font-mono text-muted-text hover:text-primary transition-colors">
                  <span className="h-4 w-4 flex shrink-0">↗</span> Live Demo
                </a>
              )}
              {!project.github && !project.live && (
                <span className="text-xs font-mono text-muted-text">Repository link not yet published</span>
              )}
            </div>
          </div>
        </div>

        <SectionHeading
          title="Problem Statement"
          description={project.problemStatement}
        />

        {detail && (
          <>
            <SectionHeading title="Engineering Objectives" />
            <ul className="space-y-3 text-sm text-muted-text leading-relaxed mb-12">
              {detail.objectives.map((o, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="mt-[2px] h-3 w-3 rounded-full bg-primary shrink-0" />
                  {o}
                </li>
              ))}
            </ul>

            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <div>
                <SectionHeading title="System Architecture" />
                <ul className="space-y-3 text-sm text-muted-text leading-relaxed">
                  {detail.architecture.map((a, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="mt-[2px] h-3 w-3 rounded-full bg-secondary shrink-0" />
                      {a}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <SectionHeading title="Hardware & Software" />
                <div className="space-y-6">
                  <div>
                    <h4 className="text-xs uppercase tracking-widest text-primary font-mono font-bold mb-3">Hardware</h4>
                    <ul className="space-y-2 text-sm text-muted-text">
                      {detail.hardware.map((h, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="mt-[2px] h-2 w-2 rounded-full bg-muted-text/40 shrink-0" />
                          {h}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-xs uppercase tracking-widest text-primary font-mono font-bold mb-3">Software</h4>
                    <ul className="space-y-2 text-sm text-muted-text">
                      {detail.software.map((s, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="mt-[2px] h-2 w-2 rounded-full bg-muted-text/40 shrink-0" />
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <div>
                <SectionHeading title="Dataset & Workflow" />
                <ul className="space-y-3 text-sm text-muted-text leading-relaxed">
                  {detail.dataset.map((d, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="mt-[2px] h-3 w-3 rounded-full bg-accent shrink-0" />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <SectionHeading title="Design Challenges" />
                <ul className="space-y-3 text-sm text-muted-text leading-relaxed">
                  {detail.challenges.map((c, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="mt-[2px] h-3 w-3 rounded-full bg-secondary shrink-0" />
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <SectionHeading title="Development Roadmap" />
            <ul className="space-y-3 text-sm text-muted-text leading-relaxed mb-12">
              {detail.roadmap.map((r, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="mt-[2px] h-3 w-3 rounded-full bg-primary shrink-0" />
                  {r}
                </li>
              ))}
            </ul>

            <SectionHeading title="Future Improvements" />
            <ul className="space-y-3 text-sm text-muted-text leading-relaxed mb-16">
              {detail.future.map((f, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="mt-[2px] h-3 w-3 rounded-full bg-accent shrink-0" />
                  {f}
                </li>
              ))}
            </ul>

            {detail.note && (
              <div className="rounded-2xl border border-primary/20 bg-primary/5 p-6 md:p-8 mb-16">
                <p className="text-sm md:text-base text-primary font-mono leading-relaxed">
                  {detail.note}
                </p>
              </div>
            )}
          </>
        )}

        <div className="flex items-center justify-between border-t border-line/40 pt-10">
          <Link href="/projects" className="text-[10px] uppercase tracking-widest text-muted-text font-mono hover:text-primary transition-colors">
            ← Back to projects
          </Link>
        </div>
      </article>
    </div>
  );
}
