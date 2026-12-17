import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { projects } from "@/data/projects";
import { projectDetails } from "@/data/project-details";
import { SectionHeading } from "@/components/ui/section-heading";
import { getProjectDemos } from "@/lib/utils";

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: project.title,
    description: project.description,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  const detail = projectDetails[slug];
  if (!project) notFound();
  const demos = getProjectDemos(project);

  return (
    <div className="mx-auto max-w-4xl px-6 md:px-10 py-12 md:py-16">
      <nav className="mb-8">
        <Link
          href="/projects"
          className="text-sm font-medium text-muted-text hover:text-primary transition-colors"
        >
          ← Back to projects
        </Link>
      </nav>

      <article>
        <header className="mb-12 pb-10 border-b border-line/40">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="text-xs uppercase tracking-wider text-primary font-semibold">
              {project.category}
            </span>
            <span className="text-sm text-muted-text border border-line/60 rounded-full px-3 py-0.5">
              {project.status}
            </span>
          </div>

          <h1 className="text-[36px] md:text-[52px] font-display font-bold tracking-tight text-foreground mb-5 leading-[1.1]">
            {project.title}
          </h1>

          <p className="text-base md:text-[17px] text-muted-text leading-[1.6] mb-6 max-w-3xl">
            {project.longDescription}
          </p>

          <div className="flex flex-wrap gap-2 mb-6">
            {project.tech.map((t) => (
              <span
                key={t}
                className="inline-flex items-center px-3 py-1 rounded-md border border-line/60 text-sm text-muted-text"
              >
                {t}
              </span>
            ))}
          </div>

          {(project.github || demos.length > 0) && (
            <div className="space-y-3 pt-2">
              <div className="flex flex-wrap gap-3">
                {demos.map((demo) => (
                  <a
                    key={demo.url}
                    href={demo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-primary/40 bg-primary/10 text-primary text-sm font-medium hover:bg-primary/20 transition-colors"
                  >
                    {demo.label} ↗
                  </a>
                ))}
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-line text-foreground text-sm font-medium hover:border-primary/50 hover:text-primary transition-colors"
                  >
                    View Source on GitHub ↗
                  </a>
                )}
              </div>
              {project.demoNote && (
                <p className="text-sm text-muted-text leading-[1.6]">
                  {project.demoNote}
                </p>
              )}
            </div>
          )}
        </header>

        <SectionHeading
          title="Problem Statement"
          description={project.problemStatement}
        />

        {detail && (
          <>
            <section className="mb-12">
              <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-4">
                Engineering Objectives
              </h2>
              <ul className="space-y-3 text-base text-muted-text leading-[1.6]">
                {detail.objectives.map((o) => (
                  <li key={o} className="flex items-start gap-3">
                    <span className="mt-2.5 h-2 w-2 rounded-full bg-primary shrink-0" />
                    <span>{o}</span>
                  </li>
                ))}
              </ul>
            </section>

            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <section className="rounded-2xl border border-line/50 bg-panel/60 p-6">
                <h2 className="text-2xl font-display font-bold text-foreground mb-4">
                  System Architecture
                </h2>
                <ul className="space-y-3 text-base text-muted-text leading-[1.6]">
                  {detail.architecture.map((a) => (
                    <li key={a} className="flex items-start gap-3">
                      <span className="mt-2.5 h-2 w-2 rounded-full bg-primary shrink-0" />
                      <span>{a}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="rounded-2xl border border-line/50 bg-panel/60 p-6">
                <h2 className="text-2xl font-display font-bold text-foreground mb-4">
                  Hardware & Software
                </h2>
                <div className="space-y-5">
                  <div>
                    <h3 className="text-xs uppercase tracking-wider text-primary font-semibold mb-2">
                      Hardware
                    </h3>
                    <ul className="space-y-2 text-base text-muted-text leading-[1.6]">
                      {detail.hardware.map((h) => (
                        <li key={h} className="flex items-start gap-2.5">
                          <span className="mt-2.5 h-1.5 w-1.5 rounded-full bg-muted-text shrink-0" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-xs uppercase tracking-wider text-primary font-semibold mb-2">
                      Software
                    </h3>
                    <ul className="space-y-2 text-base text-muted-text leading-[1.6]">
                      {detail.software.map((s) => (
                        <li key={s} className="flex items-start gap-2.5">
                          <span className="mt-2.5 h-1.5 w-1.5 rounded-full bg-muted-text shrink-0" />
                          <span>{s}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </section>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <section className="rounded-2xl border border-line/50 bg-panel/60 p-6">
                <h2 className="text-2xl font-display font-bold text-foreground mb-4">
                  Dataset & Workflow
                </h2>
                <ul className="space-y-3 text-base text-muted-text leading-[1.6]">
                  {detail.dataset.map((d) => (
                    <li key={d} className="flex items-start gap-3">
                      <span className="mt-2.5 h-2 w-2 rounded-full bg-primary shrink-0" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="rounded-2xl border border-line/50 bg-panel/60 p-6">
                <h2 className="text-2xl font-display font-bold text-foreground mb-4">
                  Design Challenges
                </h2>
                <ul className="space-y-3 text-base text-muted-text leading-[1.6]">
                  {detail.challenges.map((c) => (
                    <li key={c} className="flex items-start gap-3">
                      <span className="mt-2.5 h-2 w-2 rounded-full bg-primary shrink-0" />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            <section className="mb-12">
              <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-4">
                Development Roadmap
              </h2>
              <ul className="space-y-3 text-base text-muted-text leading-[1.6]">
                {detail.roadmap.map((r) => (
                  <li key={r} className="flex items-start gap-3">
                    <span className="mt-2.5 h-2 w-2 rounded-full bg-primary shrink-0" />
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-4">
                Future Improvements
              </h2>
              <ul className="space-y-3 text-base text-muted-text leading-[1.6]">
                {detail.future.map((f) => (
                  <li key={f} className="flex items-start gap-3">
                    <span className="mt-2.5 h-2 w-2 rounded-full bg-primary shrink-0" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </section>

            {detail.note && (
              <div className="rounded-2xl border border-primary/25 bg-primary/5 p-6 mb-12">
                <p className="text-base text-foreground leading-[1.6]">
                  {detail.note}
                </p>
              </div>
            )}
          </>
        )}

        <div className="flex items-center justify-between border-t border-line/40 pt-8">
          <Link
            href="/projects"
            className="text-sm font-medium text-muted-text hover:text-primary transition-colors"
          >
            ← Back to projects
          </Link>
        </div>
      </article>
    </div>
  );
}
