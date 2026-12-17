import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { DemoLink, Project } from "@/types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Resolve all live demo links for a project, falling back to `project.live`. */
export function getProjectDemos(project: Pick<Project, "demoLinks" | "live">): DemoLink[] {
  if (project.demoLinks && project.demoLinks.length > 0) {
    return project.demoLinks;
  }
  if (project.live) {
    return [{ label: "Live Demo", url: project.live }];
  }
  return [];
}
