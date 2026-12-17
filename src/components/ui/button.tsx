"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "secondary" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";

    const variants: Record<ButtonVariant, string> = {
      primary:
        "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-transparent bg-gradient-to-r from-primary via-accent to-secondary text-[#020b06] font-display font-semibold shadow-[0_0_20px_rgba(0,255,127,0.25)] hover:shadow-[0_0_32px_rgba(0,255,127,0.35)] transition-all duration-300",
      secondary:
        "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-line bg-panel text-foreground font-display font-semibold hover:border-primary/60 hover:shadow-[0_0_18px_rgba(0,255,127,0.12)] transition-all duration-300",
      ghost:
        "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-muted-text hover:text-primary hover:shadow-[0_0_14px_rgba(0,255,127,0.1)] transition-all duration-300",
    };

    const sizes: Record<ButtonSize, string> = {
      sm: "h-9 px-3 text-xs",
      md: "h-11 px-5 text-sm",
      lg: "h-12 px-8 text-base",
    };

    return (
      <Comp
        ref={ref}
        className={cn(
          "relative overflow-hidden group",
          variants[variant],
          sizes[size],
          className,
        )}
        {...props}
      />
    );
  },
);

Button.displayName = "Button";

export { Button };
