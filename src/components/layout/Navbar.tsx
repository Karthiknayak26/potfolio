"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Download, MousePointer2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const sections = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
];

const RESUME_URL = "/resume/Karthik_Nayak_CSE_2026.pdf";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(
    () => typeof window !== "undefined" && window.scrollY > 10,
  );
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("home");
  const navRef = useRef<HTMLDivElement>(null);

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 10);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  useEffect(() => {
    if (typeof window === "undefined" || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.boundingClientRect.top - a.boundingClientRect.top);
        if (visible.length) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-10% 0% -65% 0%", threshold: 0 },
    );
    document.querySelectorAll("section[id]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollTo = useCallback(
    (id: string) => {
      setOpen(false);
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    },
    [],
  );

  const base =
    "fixed top-0 left-0 right-0 z-40 border-b border-line bg-background/60 backdrop-blur-md transition-colors duration-300";
  const glass =
    "bg-panel/90 backdrop-blur-lg border-line/60 shadow-[0_0_30px_rgba(0,0,0,0.35)]";
  const isActive = (id: string) => activeId === id || pathname === `#${id}`;

  return (
    <>
      <nav ref={navRef} className={cn(base, scrolled ? glass : "")} aria-label="Main navigation">
        <div className="flex items-center justify-between px-6 md:px-10 h-16 md:h-20">
          <Link
            href="#home"
            className="flex items-center gap-2.5"
            onClick={() => setOpen(false)}
            aria-label="KARTHIKVERSE home"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-primary/40 bg-primary/5 text-primary text-xs font-mono font-bold shadow-[0_0_14px_rgba(0,255,127,0.15)]">
              KN
            </div>
            <span className="font-display font-bold text-xl tracking-tight">
              KARTHIK<span className="text-primary">VERSE</span>
            </span>
          </Link>

          <div className="flex items-center gap-4 md:gap-6">
            <div className="hidden md:flex items-center gap-1 text-[10px] md:text-xs uppercase tracking-widest text-muted-text font-mono">
              {sections.map((s) => (
                <Link
                  key={s.id}
                  href={`#${s.id}`}
                  onClick={() => scrollTo(s.id)}
                  className={cn(
                    "transition-colors px-3 py-1.5 rounded-md",
                    isActive(s.id)
                      ? "text-primary bg-primary/10 shadow-[0_0_12px_rgba(0,255,127,0.12)]"
                      : "hover:text-primary hover:bg-primary/5",
                  )}
                >
                  {s.label}
                </Link>
              ))}
            </div>

            <div className="flex items-center gap-2.5 md:gap-4">
              <Button asChild variant="ghost" size="sm">
                <Link href={RESUME_URL} onClick={() => setOpen(false)}>
                  Resume
                  <Download className="ml-1 h-3.5 w-3.5" />
                </Link>
              </Button>
              <Button variant="primary" size="sm" onClick={() => setOpen(false)}>
                Contact
                <MousePointer2 className="ml-1 h-3.5 w-3.5" />
              </Button>
            </div>

            <button
              className="md:hidden flex items-center justify-center h-9 w-9 rounded-lg border border-line hover:bg-primary/5 text-foreground"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-label={open ? "Close navigation" : "Open navigation"}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {open && (
          <div
            className="fixed inset-0 z-50 bg-background/95 backdrop-blur-xl flex flex-col items-center justify-center gap-6"
            onClick={() => setOpen(false)}
          >
            <div className="text-center space-y-4">
              <p className="font-display font-bold text-4xl tracking-tighter">KARTHIK<span className="text-primary">VERSE</span></p>
              <nav className="flex flex-col gap-2 text-xs uppercase tracking-widest text-muted-text font-mono">
                {sections.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => scrollTo(s.id)}
                    className={cn(
                      "hover:text-primary transition-colors",
                      isActive(s.id) && "text-primary font-bold",
                    )}
                  >
                    {s.label}
                  </button>
                ))}
              </nav>
              <Button
                variant="primary"
                asChild
                className="mt-4"
                onClick={() => setOpen(false)}
              >
                <a href={RESUME_URL}>Download Resume</a>
              </Button>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="absolute top-6 right-6 p-2 rounded-md hover:bg-primary/5 text-foreground"
              aria-label="Close menu"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        )}
      </nav>
    </>
  );
}
