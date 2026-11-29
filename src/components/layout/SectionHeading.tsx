import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  titlePrefix?: string;
  titleHighlight: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}

/**
 * Consistent editorial section header matching the Hero's selection-frame eyebrow
 * and italic Dusty Rose underline accent.
 */
export function SectionHeading({
  eyebrow,
  titlePrefix,
  titleHighlight,
  subtitle,
  align = "left",
  className,
}: SectionHeadingProps) {
  const isCentered = align === "center";

  return (
    <div
      className={cn(
        isCentered ? "mx-auto max-w-2xl text-center" : "max-w-2xl text-left",
        className
      )}
    >
      <div className="relative inline-block border border-foreground/65 bg-surface/80 px-3 py-1 text-xs font-semibold tracking-wide text-foreground uppercase">
        <span>{eyebrow}</span>
        <span
          aria-hidden="true"
          className="absolute -top-1 -left-1 h-1.5 w-1.5 border border-foreground bg-accent"
        />
        <span
          aria-hidden="true"
          className="absolute -top-1 -right-1 h-1.5 w-1.5 border border-foreground bg-accent"
        />
        <span
          aria-hidden="true"
          className="absolute -bottom-1 -left-1 h-1.5 w-1.5 border border-foreground bg-accent"
        />
        <span
          aria-hidden="true"
          className="absolute -bottom-1 -right-1 h-1.5 w-1.5 border border-foreground bg-accent"
        />
      </div>

      <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
        {titlePrefix && <>{titlePrefix} </>}
        <span className="font-semibold italic text-accent-text underline decoration-accent decoration-[3px] underline-offset-[6px]">
          {titleHighlight}
        </span>
      </h2>

      {subtitle && (
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
          {subtitle}
        </p>
      )}
    </div>
  );
}
