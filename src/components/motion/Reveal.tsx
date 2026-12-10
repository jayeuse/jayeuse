import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

export type RevealVariant = "fade-up" | "settle" | "line-grow";

interface RevealProps {
  children: ReactNode;
  variant?: RevealVariant;
  delay?: number;
  y?: number;
  className?: string;
  once?: boolean;
}

const EASE = [0.22, 1, 0.36, 1] as const;

function variantsFor(variant: RevealVariant, y: number): Variants {
  switch (variant) {
    // Visible from the first paint; only the position settles. Use for
    // above-the-fold content so it never waits on JS to become readable.
    case "settle":
      return {
        hidden: { y },
        visible: { y: 0 },
      };
    case "line-grow":
      return {
        hidden: { opacity: 0, scaleX: 0 },
        visible: { opacity: 1, scaleX: 1 },
      };
    case "fade-up":
    default:
      return {
        hidden: { opacity: 0, y },
        visible: { opacity: 1, y: 0 },
      };
  }
}

/**
 * Reusable scroll-reveal wrapper (framer-motion, whileInView, once).
 */
export default function Reveal({
  children,
  variant = "fade-up",
  delay = 0,
  y = 24,
  className,
  once = true,
}: RevealProps) {
  const isLine = variant === "line-grow";
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: "-80px" }}
      variants={variantsFor(variant, y)}
      transition={{ duration: 0.7, delay, ease: [...EASE] }}
      style={isLine ? { transformOrigin: "left center" } : undefined}
    >
      {children}
    </motion.div>
  );
}

const staggerItem: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [...EASE] },
  },
};

interface StaggerProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function Stagger({ children, className, delay = 0 }: StaggerProps) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.08,
            delayChildren: delay + 0.05,
          },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

export function Item({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div className={className} variants={staggerItem}>
      {children}
    </motion.div>
  );
}
