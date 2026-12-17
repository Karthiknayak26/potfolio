"use client";

import { useEffect, useState } from "react";
import { useMotionValue, useSpring } from "framer-motion";

export interface PreloaderProps {
  visible: boolean;
  onFinish?: () => void;
}

export function Preloader({ visible, onFinish }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const progressValue = useMotionValue(0);
  const spring = useSpring(progressValue, { stiffness: 200, damping: 20 });

  useEffect(() => {
    if (!visible) return;
    let completed = false;
    const start = performance.now();
    const duration = 700;

    const frame = (time: number) => {
      const elapsed = time - start;
      const p = Math.min(elapsed / duration, 1);
      setProgress(p * 100);
      progressValue.set(p);
      if (p < 1 && !completed) {
        requestAnimationFrame(frame);
      } else if (!completed) {
        completed = true;
        setTimeout(() => {
          onFinish?.();
        }, 300);
      }
    };
    requestAnimationFrame(frame);
    return () => {
      completed = true;
    };
  }, [visible, progressValue, onFinish]);

  const reducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!visible && !reducedMotion) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-[100] bg-deep-bg flex flex-col items-center justify-center transition-opacity duration-500 ease-out"
      data-hidden={!visible ? "true" : undefined}
      style={{ opacity: visible ? 1 : 0 }}
    >
      <div className="flex items-center gap-3 mb-8">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-primary/50 bg-primary/5 text-primary text-xs font-mono font-bold shadow-[0_0_20px_rgba(0,255,127,0.2)]">
          KN
        </div>
        <div>
          <div className="font-display font-bold text-xl tracking-tight">KARTHIK</div>
          <div className="text-primary font-mono text-xs uppercase tracking-widest">VERSE</div>
        </div>
      </div>

      <div className="relative w-full max-w-xs mx-auto">
        <span className="flex justify-between mb-2 text-[10px] uppercase tracking-widest text-muted-text font-mono">
          <span>Initializing</span>
          <span className="text-primary">{Math.round(progress)}%</span>
        </span>
        <div className="h-1 w-full rounded-full bg-line/40 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-primary via-accent to-secondary shadow-[0_0_16px_rgba(0,255,127,0.4)]"
            style={{ width: `${spring}%` }}
          />
        </div>
      </div>

      {reducedMotion && (
        <p className="mt-6 text-xs text-muted-text font-mono uppercase tracking-widest">
          Animation disabled
        </p>
      )}
    </div>
  );
}
