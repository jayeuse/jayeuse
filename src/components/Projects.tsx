import { ArrowUpRight, Github, Globe } from "lucide-react";
import { Stagger, Item } from "./motion/Reveal";
import SectionHeading from "./SectionHeading";

interface Project {
  title: string;
  type: string;
  description: string;
  tech: string[];
  github: string;
  /** Public site or demo. When set, the row opens it; Source stays a second link. */
  live?: string;
  status?: string;
}

const projects: Project[] = [
  {
    title: "SlateOps",
    type: "No-code system",
    description:
      "A self-hosted system that an organization shapes to its own structure, without code. You lay out departments, tables and links on a canvas, then publish them into one workspace with records, boards, messages, role-based access and nightly encrypted backups.",
    tech: ["FastAPI", "PostgreSQL", "Supabase", "Next.js", "Docker"],
    status: "In development",
    github: "https://github.com/jayeuse/slateops",
    live: "https://openslate-website.vercel.app/",
  },
  {
    title: "ciac",
    type: "LLM context compiler",
    description:
      "A Python library that gives language models memory. It compiles raw input into typed records and renders token-budgeted, KV-cache-friendly context blocks.",
    tech: ["Python", "SQLite"],
    status: "In development",
    github: "https://github.com/jayeuse/ciac",
  },
  {
    title: "sql-proctor",
    type: "SQL practical exams",
    description:
      "Web-based SQL practical exams with classroom codes, sandboxed query execution and automatic grading.",
    tech: ["Next.js", "Laravel", "PostgreSQL", "MariaDB"],
    github: "https://github.com/jayeuse/sql-proctor",
  },
  {
    title: "sprintban",
    type: "Kanban boards",
    description:
      "Personal Kanban boards with custom card types, tags and card history.",
    tech: ["Next.js", "Supabase"],
    github: "https://github.com/jayeuse/sprintban",
    live: "https://sprintban.vercel.app/sign-in",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="bg-background px-6 py-28 md:px-12">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          section="projects"
          eyebrow="Selected work"
          title="Systems in build."
          description="Robust backends and orchestrated data flows — each project is a working system, not a mockup."
        />

        <Stagger className="mt-16 border-b border-border">
          {projects.map((project, i) => (
            <Item key={project.title}>
              <article
                className="group relative grid gap-6 border-t border-border px-2 py-10 transition-colors duration-300 hover:bg-white/[0.03] md:grid-cols-[180px_1fr_auto] md:gap-10 md:px-6"
              >
                <dl className="flex flex-wrap gap-x-6 gap-y-3 font-mono text-xs tracking-[0.18em] uppercase md:flex-col md:gap-4">
                  <div>
                    <dt className="sr-only">Project</dt>
                    <dd className="text-faint">
                      {String(i + 1).padStart(2, "0")}
                    </dd>
                  </div>
                  <div>
                    <dt className="sr-only">Type</dt>
                    <dd className="text-muted-foreground">{project.type}</dd>
                  </div>
                  {project.status ? (
                    <div>
                      <dt className="sr-only">Status</dt>
                      <dd className="inline-flex items-center gap-2 whitespace-nowrap text-muted-foreground">
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-foreground/70"
                        />
                        {project.status}
                      </dd>
                    </div>
                  ) : null}
                </dl>

                <div className="min-w-0">
                  <h3 className="text-3xl font-semibold tracking-tight text-foreground md:text-5xl">
                    {/* Stretched link: the whole row is clickable, and the
                        description stays readable to screen readers. */}
                    <a
                      href={project.live ?? project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="outline-none after:absolute after:inset-0 focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-ring"
                    >
                      <span className="relative inline-block transition-transform duration-300 group-hover:translate-x-1">
                        {project.title}
                        <span
                          aria-hidden="true"
                          className="absolute -bottom-2 left-0 h-px w-full origin-left scale-x-0 bg-foreground transition-transform duration-300 group-hover:scale-x-100"
                        />
                      </span>
                      <span className="sr-only">
                        {project.live ? " (live site)" : " (source code on GitHub)"}
                      </span>
                    </a>
                  </h3>
                  <p className="mt-5 max-w-[65ch] leading-relaxed text-muted-foreground">
                    {project.description}
                  </p>
                  <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tech stack">
                    {project.tech.map((t) => (
                      <li
                        key={t}
                        className="border border-border px-3 py-1 font-mono text-xs tracking-[0.12em] text-muted-foreground uppercase transition-colors duration-300 group-hover:border-border-strong"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-center gap-5 md:flex-col md:items-end md:justify-between">
                  <span
                    aria-hidden="true"
                    className="flex h-12 w-12 items-center justify-center border border-border-strong text-muted-foreground transition-all duration-300 group-hover:border-foreground group-hover:bg-foreground group-hover:text-background"
                  >
                    <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                  <ul className="flex gap-5 font-mono text-xs tracking-[0.18em] uppercase md:flex-col md:items-end md:gap-3">
                    {project.live ? (
                      <li className="inline-flex items-center gap-2 text-muted-foreground">
                        <Globe aria-hidden="true" className="h-3.5 w-3.5" />
                        Live site
                      </li>
                    ) : null}
                    <li>
                      {/* Sits above the stretched link so it stays clickable. */}
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={project.live ? `${project.title} source code on GitHub` : undefined}
                        tabIndex={project.live ? undefined : -1}
                        aria-hidden={project.live ? undefined : true}
                        className="relative z-10 inline-flex min-h-6 items-center gap-2 text-faint transition-colors hover:text-foreground"
                      >
                        <Github aria-hidden="true" className="h-3.5 w-3.5" />
                        Source
                      </a>
                    </li>
                  </ul>
                </div>
              </article>
            </Item>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
