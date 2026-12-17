"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { GitBranch, Link as LucideLink, Mail, ChevronUp } from "lucide-react";
import { profile, socials } from "@/data/profile";

const ICONS: Record<string, React.ElementType> = {
  github: GitBranch,
  linkedin: LucideLink,
  mail: Mail,
};

const subscribe = () => () => {};

export default function Footer() {
  const year = useSyncExternalStore(
    subscribe,
    () => String(new Date().getFullYear()),
    () => "2026",
  );

  return (
    <footer className="border-t border-line bg-background/80 backdrop-blur-sm py-12">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8 border-b border-line pb-6">
          <div className="flex items-center gap-2.5">
            <div className="flex h-7 w-7 items-center justify-center rounded border border-primary/40 bg-primary/10 text-primary text-xs font-bold">
              KN
            </div>
            <span className="font-display font-bold text-lg tracking-tight">
              KARTHIK<span className="text-primary">VERSE</span>
            </span>
          </div>
          <p className="text-sm text-muted-text">
            {profile.tagline}
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-8 text-sm">
          <div>
            <p className="text-xs uppercase tracking-wider text-primary font-semibold mb-3">Navigation</p>
            <ul className="space-y-2">
              {[
                { label: "Home", href: "/#home" },
                { label: "About", href: "/#about" },
                { label: "Education", href: "/#education" },
                { label: "Experience", href: "/#experience" },
                { label: "Projects", href: "/#projects" },
                { label: "Skills", href: "/#skills" },
                { label: "Contact", href: "/#contact" },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-muted-text hover:text-primary transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wider text-primary font-semibold mb-3">Connect</p>
            <ul className="space-y-2">
              {socials.map((s) => {
                const Icon = ICONS[s.icon];
                const isExternal = s.url.startsWith("http");
                return (
                  <li key={s.label}>
                    <a
                      href={s.url}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noopener noreferrer" : undefined}
                      className="inline-flex items-center gap-2 text-muted-text hover:text-primary transition-colors"
                    >
                      <Icon className="h-4 w-4" />
                      <span>{s.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wider text-primary font-semibold mb-3">Location</p>
            <p className="text-muted-text">{profile.location}</p>
            <p className="text-muted-text mt-2 break-all">{profile.email}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wider text-primary font-semibold mb-3">Back to top</p>
            <button
              className="inline-flex items-center gap-1.5 text-muted-text hover:text-primary transition-colors"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            >
              <ChevronUp className="h-4 w-4" /> <span>Top</span>
            </button>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 border-t border-line pt-6">
          <p className="text-sm text-muted-text">
            © {year} KARTHIKVERSE. All rights reserved.
          </p>
          <div className="flex gap-3">
            {socials.map((s) => {
              const Icon = ICONS[s.icon];
              const isExternal = s.url.startsWith("http");
              return (
                <a
                  key={s.label}
                  href={s.url}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-line hover:border-primary hover:text-primary text-muted-text transition-colors"
                  aria-label={s.label}
                >
                  <Icon className="h-4 w-4" />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
}
