import { useEffect, useState } from "react";
import { SECTION_IDS } from "@/lib/site";

/**
 * Tracks the currently visible section via IntersectionObserver.
 * Returns the id of the section nearest the viewport middle.
 */
export function useActiveSection(ids: string[] = SECTION_IDS): string {
  const [active, setActive] = useState<string>(ids[0] ?? "home");

  useEffect(() => {
    if (typeof window === "undefined") return;

    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        }
      },
      {
        // Active when the section crosses the middle band of the viewport.
        rootMargin: "-45% 0px -50% 0px",
        threshold: 0,
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ids.join("|")]);

  return active;
}

export default useActiveSection;
