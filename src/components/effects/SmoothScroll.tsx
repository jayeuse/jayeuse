import { useEffect, type ReactNode } from "react";
import Lenis from "lenis";
import { SECTION_IDS } from "@/lib/site";

const ANCHOR_IDS = new Set(SECTION_IDS);

interface SmoothScrollProps {
  children: ReactNode;
}

/**
 * Buttery smooth scrolling via Lenis.
 * - Uses `autoRaf` so no manual raf loop is needed.
 * - Skips entirely when the user prefers reduced motion.
 * - Intercepts in-page anchor clicks for the section ids in SECTION_IDS
 *   and routes them through lenis.scrollTo for inertial motion.
 */
export default function SmoothScroll({ children }: SmoothScrollProps) {
  useEffect(() => {
    if (typeof window === "undefined") return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const lenis = new Lenis({
      autoRaf: true,
      duration: 1.15,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    const onClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest?.('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;

      const hash = anchor.getAttribute("href");
      if (!hash || hash.length < 2) return;

      const id = hash.slice(1);
      if (!ANCHOR_IDS.has(id)) return;

      const el = document.getElementById(id);
      if (!el) return;

      event.preventDefault();
      lenis.scrollTo(el, { offset: 0, duration: 1.4 });
      // Keep URL in sync without triggering a native jump.
      window.history.replaceState(null, "", hash);
    };

    document.addEventListener("click", onClick);

    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;

    return () => {
      document.removeEventListener("click", onClick);
      if ((window as unknown as { __lenis?: Lenis }).__lenis === lenis) {
        delete (window as unknown as { __lenis?: Lenis }).__lenis;
      }
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
