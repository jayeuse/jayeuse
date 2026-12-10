import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Stagger, Item } from "./motion/Reveal";
import SectionHeading from "./SectionHeading";

const researchItems = [
  {
    title: "Query Optimization & Indexing",
    description:
      "Going deeper into database management, with a focus on query optimization and indexing strategies for high-volume data streams.",
  },
  {
    title: "Python Backend Frameworks",
    description:
      "Building with different backend frameworks in the Python ecosystem to compare performance baselines and how each one shapes system design.",
  },
  {
    title: "DevOps & System Maintenance",
    description:
      "Learning how to keep systems running after launch: CI/CD for automated builds and deploys, Docker-based environments, monitoring and logs, and routine upkeep like updates and backups.",
  },
];

export default function Research() {
  const spineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: spineRef,
    offset: ["start 0.75", "end 0.6"],
  });
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    mass: 0.4,
  });

  return (
    <section id="research" className="bg-background px-6 py-28 md:px-12">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          section="research"
          eyebrow="Current research"
          title="What I'm studying now."
        />

        <div ref={spineRef} className="relative mt-16 max-w-4xl">
          <div
            aria-hidden="true"
            className="absolute top-0 left-0 h-full w-px bg-border"
          />
          <motion.div
            aria-hidden="true"
            style={{ scaleY }}
            className="absolute top-0 left-0 h-full w-px origin-top bg-foreground/50"
          />

          <Stagger className="flex flex-col gap-12">
            {researchItems.map((item, i) => (
              <Item key={item.title}>
                <article className="relative border-b border-border pb-10 pl-10">
                  <span
                    aria-hidden="true"
                    className="absolute top-1.5 left-0 h-2 w-2 -translate-x-[3.5px] border border-border-strong bg-background"
                  />
                  <span className="font-mono text-xs tracking-[0.2em] text-faint">
                    R-{String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 text-xl font-semibold tracking-tight text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-2 max-w-[65ch] leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </article>
              </Item>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
