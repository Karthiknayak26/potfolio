"use client";

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { GitBranch, Link as LucideLink, Mail, ArrowUpRight, ChevronUp } from "lucide-react";

const SOCIALS = [
  { label: "GitHub", url: "https://github.com/Karthiknayak26", icon: "github" },
  { label: "LinkedIn", url: "https://www.linkedin.com/in/karthik-nayak-b90105306/", icon: "linkedin" },
  { label: "Email", url: "mailto:karthiknayak26@gmail.com", icon: "mail" },
] as const;

const ICONS: Record<string, React.ElementType> = {
  github: GitBranch,
  linkedin: LucideLink,
  mail: Mail,
};

export default function Footer() {
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="border-t border-line bg-background/80 backdrop-blur-sm pt-10 pb-14">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-8 border-b border-line pb-6">
          <div className="flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded border border-primary/40 bg-primary/5 text-primary text-[10px] font-mono font-bold">
              KN
            </div>
            <span className="font-display font-bold text-lg tracking-tight">
              KARTHIK<span className="text-primary">VERSE</span>
            </span>
          </div>
          <p className="hidden lg:block text-xs text-muted-text font-mono uppercase tracking-widest">
            Designed and built with curiosity.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-10 text-xs font-mono uppercase tracking-widest">
          <div>
            <p className="text-primary font-bold mb-4">Navigation</p>
            <ul className="space-y-2">
              {["Home", "About", "Experience", "Projects", "Skills", "Achievements", "Contact"].map(
                (item) => (
                  <li key={item}>
                    <Link
                      href={`#${item.toLowerCase()}`}
                      className="text-muted-text hover:text-primary transition-colors"
                    >
                      {item}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </div>
          <div>
            <p className="text-primary font-bold mb-4">Connect</p>
            <ul className="space-y-2">
              {SOCIALS.map((s) => {
                const Icon = ICONS[s.icon];
                return (
                  <li key={s.label} className="flex items-center gap-2">
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-muted-text hover:text-primary transition-colors"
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
            <p className="text-primary font-bold mb-4">Location</p>
            <p className="text-muted-text">Manipal, Karnataka, India</p>
          </div>
          <div>
            <p className="text-primary font-bold mb-4">Back to top</p>
            <button
              className="flex items-center gap-1.5 text-muted-text hover:text-primary transition-colors"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            >
              <ChevronUp className="h-4 w-4" /> <span>Top</span>
            </button>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 border-t border-line pt-6">
          <p className="text-xs text-muted-text font-mono">
            © {year ?? ""} KARTHIKVERSE. All rights reserved.
          </p>
          <div className="flex gap-4">
            {SOCIALS.map((s) => {
              const Icon = ICONS[s.icon];
              return (
                <a
                  key={s.label}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-line hover:border-primary hover:text-primary text-muted-text transition-all"
                  aria-label={s.label}
                >
                  <Icon className="h-4 w-4" />
                  <ArrowUpRight className="hidden h-3.5 w-3.5 md:block opacity-50 group-hover:opacity-100" />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
}
