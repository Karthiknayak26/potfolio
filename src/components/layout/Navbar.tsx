"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Download, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const sections = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "achievements", label: "Achievements" },
];

const RESUME_URL = "/resume/Karthik_Nayak_CSE_2026.pdf";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(
    () => typeof window !== "undefined" && window.scrollY > 10,
  );
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("home");

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 10);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  useEffect(() => {
    if (pathname !== "/" || typeof window === "undefined" || !("IntersectionObserver" in window)) {
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.boundingClientRect.top - a.boundingClientRect.top);
        if (visible.length) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-15% 0% -65% 0%", threshold: 0 },
    );
    document.querySelectorAll("section[id]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  const handleSectionClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
      setOpen(false);
      if (pathname === "/") {
        const el = document.getElementById(id);
        if (el) {
          e.preventDefault();
          el.scrollIntoView({ behavior: "smooth" });
        }
      }
    },
    [pathname],
  );

  const isActive = (id: string) => {
    if (pathname === "/") return activeId === id;
    if (id === "projects") return pathname.startsWith("/projects");
    if (id === "about") return pathname === "/about";
    if (id === "contact") return pathname === "/contact";
    return false;
  };

  return (
    <>
      <nav
        className={cn(
          "fixed top-0 left-0 right-0 z-40 border-b border-line bg-background/75 backdrop-blur-md transition-colors duration-300",
          scrolled && "bg-panel/95 backdrop-blur-lg border-line/70 shadow-[0_0_30px_rgba(0,0,0,0.35)]",
        )}
        aria-label="Main navigation"
      >
        <div className="mx-auto max-w-7xl flex items-center justify-between px-6 md:px-10 h-16 md:h-20">
          <Link
            href="/#home"
            className="flex items-center gap-2.5 shrink-0"
            onClick={(e) => handleSectionClick(e, "home")}
            aria-label="KARTHIKVERSE home"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-primary/40 bg-primary/10 text-primary text-xs font-bold">
              KN
            </div>
            <span className="font-display font-bold text-lg md:text-xl tracking-tight">
              KARTHIK<span className="text-primary">VERSE</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-1 text-sm font-medium text-muted-text">
            {sections.map((s) => (
              <Link
                key={s.id}
                href={`/#${s.id}`}
                onClick={(e) => handleSectionClick(e, s.id)}
                className={cn(
                  "transition-colors px-3 py-1.5 rounded-md",
                  isActive(s.id)
                    ? "text-primary bg-primary/10"
                    : "hover:text-foreground hover:bg-primary/5",
                )}
              >
                {s.label}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3 shrink-0">
            <Button asChild variant="ghost" size="sm">
              <a href={RESUME_URL} download>
                Resume
                <Download className="h-3.5 w-3.5" />
              </a>
            </Button>
            <Button asChild variant="primary" size="sm">
              <Link href="/#contact" onClick={(e) => handleSectionClick(e, "contact")}>
                Contact
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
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
      </nav>

      {open && (
        <div
          className="fixed inset-0 z-50 bg-background/95 backdrop-blur-xl flex flex-col items-center justify-center gap-6 px-6 md:hidden"
          onClick={() => setOpen(false)}
        >
          <div
            className="text-center space-y-6 w-full max-w-xs"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="font-display font-bold text-3xl tracking-tight">
              KARTHIK<span className="text-primary">VERSE</span>
            </p>
            <nav className="flex flex-col gap-3 text-base font-medium text-muted-text">
              <Link
                href="/#home"
                onClick={(e) => handleSectionClick(e, "home")}
                className={cn("py-1 hover:text-primary transition-colors", isActive("home") && "text-primary font-semibold")}
              >
                Home
              </Link>
              {sections.map((s) => (
                <Link
                  key={s.id}
                  href={`/#${s.id}`}
                  onClick={(e) => handleSectionClick(e, s.id)}
                  className={cn(
                    "py-1 hover:text-primary transition-colors",
                    isActive(s.id) && "text-primary font-semibold",
                  )}
                >
                  {s.label}
                </Link>
              ))}
              <Link
                href="/#contact"
                onClick={(e) => handleSectionClick(e, "contact")}
                className={cn("py-1 hover:text-primary transition-colors", isActive("contact") && "text-primary font-semibold")}
              >
                Contact
              </Link>
            </nav>
            <div className="flex flex-col gap-3 pt-2">
              <Button variant="primary" asChild onClick={() => setOpen(false)}>
                <a href={RESUME_URL} download>
                  Download Resume
                  <Download className="h-4 w-4" />
                </a>
              </Button>
              <Button variant="secondary" asChild>
                <Link href="/#contact" onClick={(e) => handleSectionClick(e, "contact")}>
                  Contact
                </Link>
              </Button>
            </div>
          </div>
          <button
            onClick={() => setOpen(false)}
            className="absolute top-4 right-6 p-2 rounded-md hover:bg-primary/5 text-foreground"
            aria-label="Close menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      )}
    </>
  );
}
