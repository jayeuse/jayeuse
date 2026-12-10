import type { AnchorHTMLAttributes, ReactNode } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const pillLink = cva(
  "group/pill inline-flex items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap transition-colors duration-300",
  {
    variants: {
      variant: {
        primary: "bg-primary text-primary-foreground hover:bg-primary/85",
        secondary:
          "border border-border-strong text-foreground hover:border-faint hover:bg-white/5",
      },
      size: {
        md: "h-11 px-6 text-sm",
        sm: "h-9 px-4 text-[13px]",
        lg: "h-14 px-8 text-base",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

type PillLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> &
  VariantProps<typeof pillLink> & { children: ReactNode };

/** Pill-shaped link. The only CTA style on the site. */
export default function PillLink({
  variant,
  size,
  className,
  children,
  ...props
}: PillLinkProps) {
  return (
    <a className={cn(pillLink({ variant, size }), className)} {...props}>
      {children}
    </a>
  );
}
