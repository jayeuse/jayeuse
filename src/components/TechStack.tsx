import {
  Cloud,
  Code2,
  Database,
  Server,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import Reveal, { Stagger, Item } from "./motion/Reveal";
import SectionHeading from "./SectionHeading";

interface Category {
  title: string;
  skills: string[];
  icon: LucideIcon;
}

const categories: Category[] = [
  { title: "Languages", skills: ["Python", "TypeScript", "SQL", "C++", "Java"], icon: Code2 },
  { title: "Frameworks", skills: ["FastAPI", "Next.js", "React", "SFML"], icon: Server },
  { title: "Databases", skills: ["PostgreSQL", "MySQL", "SQLite", "Redis"], icon: Database },
  { title: "Tools", skills: ["Docker", "Git", "Linux"], icon: Wrench },
  { title: "Cloud", skills: ["AWS", "Supabase", "Vercel"], icon: Cloud },
];

const marqueeItems = categories.flatMap((c) => c.skills);

export default function TechStack() {
  return (
    <section id="techstack" className="relative bg-background py-28">
      <div className="px-6 md:px-12">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            section="techstack"
            eyebrow="Capabilities"
            title="A tight, proven toolkit."
            description="The tools I use to build reliable and accurate data systems."
          />
        </div>
      </div>

      <Reveal variant="fade-up" className="mt-14" y={12}>
        <div
          aria-hidden="true"
          className="tech-marquee overflow-hidden border-y border-border py-4"
        >
          <div className="tech-marquee-track flex w-max items-center whitespace-nowrap">
            {[0, 1].map((copy) => (
              <span
                key={copy}
                className="font-mono text-xs tracking-[0.25em] text-faint uppercase"
              >
                {marqueeItems.map((item) => (
                  <span key={`${copy}-${item}`} className="mx-5 inline-block">
                    {item}
                    <span className="ml-10 inline-block text-border-strong">·</span>
                  </span>
                ))}
              </span>
            ))}
          </div>
        </div>
      </Reveal>

      <div className="mt-4 px-6 md:px-12">
        <Stagger className="mx-auto max-w-7xl border-b border-border">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <Item key={category.title}>
                <div className="grid gap-4 border-t border-border px-2 py-6 md:grid-cols-[220px_1fr] md:items-center md:gap-8 md:px-6">
                  <div className="flex items-center gap-3">
                    <Icon
                      aria-hidden="true"
                      className="h-5 w-5 text-muted-foreground"
                      strokeWidth={1.5}
                    />
                    <h3 className="font-semibold tracking-tight text-foreground">
                      {category.title}
                    </h3>
                  </div>
                  <ul className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <li
                        key={skill}
                        className="border border-border px-3 py-1 font-mono text-xs text-muted-foreground"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </Item>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
