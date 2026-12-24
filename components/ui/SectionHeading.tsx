import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: SectionHeadingProps) {
  const isCentered = align === "center";

  return (
    <div className={cn(isCentered && "mx-auto max-w-2xl text-center", className)}>
      {eyebrow ? (
        <div
          className={cn(
            "mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted",
            isCentered && "justify-center"
          )}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-gold-soft" aria-hidden="true" />
          <span>{eyebrow}</span>
        </div>
      ) : null}
      <h2 className="text-2xl font-semibold tracking-tight text-ink-dark sm:text-3xl lg:text-[2.15rem]">
        {title}
      </h2>
      {description ? (
        <p className="mt-3 text-sm text-ink-muted sm:text-base">{description}</p>
      ) : null}
    </div>
  );
}