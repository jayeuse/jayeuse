import type { ReactNode } from "react";
import Reveal from "./motion/Reveal";
import { cn } from "@/lib/utils";
import { sectionNumber, type SectionId } from "@/lib/site";

interface EyebrowProps {
  section: SectionId;
  label: string;
}

/** Mono section number + hairline + label. The number follows nav order. */
export function Eyebrow({ section, label }: EyebrowProps) {
  return (
    <div className="flex items-center gap-4 font-mono text-xs tracking-[0.2em] uppercase">
      <span className="text-faint">{sectionNumber(section)}</span>
      <span aria-hidden="true" className="h-px w-8 bg-border-strong" />
      <span className="text-muted-foreground">{label}</span>
    </div>
  );
}

interface SectionHeadingProps {
  section: SectionId;
  eyebrow: string;
  title: ReactNode;
  description?: string;
  className?: string;
}

/**
 * Precision-editorial section header.
 * Mono number + eyebrow, tracking-tight title, muted description,
 * hairline rule that grows (scaleX) on scroll into view. Monochrome only.
 */
export default function SectionHeading({
  section,
  eyebrow,
  title,
  description,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("max-w-5xl", className)}>
      <Reveal variant="fade-up" y={16}>
        <Eyebrow section={section} label={eyebrow} />
      </Reveal>

      <Reveal variant="fade-up" delay={0.08} y={16}>
        <h2 className="mt-5 text-4xl font-semibold tracking-tight text-balance text-foreground sm:text-5xl lg:text-6xl">
          {title}
        </h2>
      </Reveal>

      {description ? (
        <Reveal variant="fade-up" delay={0.16} y={16}>
          <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-muted-foreground sm:text-lg">
            {description}
          </p>
        </Reveal>
      ) : null}

      <Reveal
        variant="line-grow"
        delay={0.22}
        className="mt-8 h-px w-full origin-left bg-border"
      >
        <div className="h-px w-full bg-border" />
      </Reveal>
    </div>
  );
}
