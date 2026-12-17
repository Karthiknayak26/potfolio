import { cn } from "@/lib/utils";

export function SectionHeading({
  title,
  description,
  className,
}: {
  title: string;
  description?: string;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col lg:flex-row justify-between items-start lg:items-end gap-4 mb-10", className)}>
      <div>
        <h2 className="text-3xl md:text-5xl font-display font-bold tracking-tight text-foreground mb-2">
          {title}
        </h2>
        {description && (
          <p className="text-muted-text text-sm md:text-base max-w-lg leading-relaxed">
            {description}
          </p>
        )}
      </div>
    </div>
  );
}
