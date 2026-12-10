import { useEffect, useState } from "react";

/**
 * Returns true once the page has scrolled past `threshold` px.
 * Uses a passive scroll listener with rAF coalescing (no layout shift).
 */
export function useScrolled(threshold = 24): boolean {
  const [scrolled, setScrolled] = useState<boolean>(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    let rafId = 0;
    let queued = false;

    const update = () => {
      queued = false;
      setScrolled(window.scrollY > threshold);
    };

    const onScroll = () => {
      if (queued) return;
      queued = true;
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(rafId);
    };
  }, [threshold]);

  return scrolled;
}

export default useScrolled;
