import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
}) {
  return (
    <div className={cn("mb-10 md:mb-12", className)}>
      {eyebrow && (
        <p className="text-xs uppercase tracking-wider text-primary font-semibold mb-2">
          {eyebrow}
        </p>
      )}
      <h2 className="text-[32px] md:text-[44px] font-display font-bold tracking-tight text-foreground leading-tight">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-muted-text text-base md:text-[17px] leading-[1.6] max-w-2xl">
          {description}
        </p>
      )}
    </div>
  );
}
