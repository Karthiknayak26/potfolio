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
        "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-transparent bg-primary text-[#020b06] font-display font-semibold hover:bg-primary/90 shadow-[0_0_20px_rgba(0,255,127,0.2)] hover:shadow-[0_0_28px_rgba(0,255,127,0.3)] transition-all duration-200",
      secondary:
        "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-line bg-panel text-foreground font-display font-semibold hover:border-primary/60 hover:text-primary transition-all duration-200",
      ghost:
        "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-muted-text hover:text-primary hover:bg-primary/5 transition-all duration-200",
    };

    const sizes: Record<ButtonSize, string> = {
      sm: "h-9 px-3.5 text-sm",
      md: "h-11 px-5 text-sm",
      lg: "h-12 px-7 text-base",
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
