import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import Reveal from "@/components/motion/Reveal";
import PillLink from "@/components/PillLink";
import { RESUME_URL } from "@/lib/site";

const PROFILE_ROWS = [
  { label: "Role", value: "Backend Developer & Database Engineer" },
  {
    label: "Education",
    value: "BS Information Technology",
    detail: "Pamantasan ng Lungsod ng Pasig, expected 2027",
  },
  {
    label: "Award",
    value: "Champion, Database Programming",
    detail: "14th IT Skills Olympics, 2025",
  },
  { label: "Stack", value: "FastAPI · PostgreSQL · Next.js" },
  { label: "Based in", value: "Pasig City, PH", detail: "UTC+8 · Remote-ready" },
];

export default function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="relative flex min-h-svh flex-col px-6 pt-28 pb-12 md:px-12"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col">
        <Reveal variant="settle" y={8}>
          <div className="flex items-center justify-between gap-6 border-b border-border pb-5">
            <p className="flex items-center gap-2.5 font-mono text-xs tracking-[0.18em] text-foreground uppercase">
              <span className="relative flex h-1.5 w-1.5 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-foreground opacity-60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-foreground" />
              </span>
              Open to backend internships &amp; junior roles
            </p>
            <p className="hidden font-mono text-xs tracking-[0.18em] text-muted-foreground uppercase lg:block">
              Pasig City, PH · UTC+8
            </p>
          </div>
        </Reveal>

        <div className="grid flex-1 grid-cols-1 items-center gap-14 py-12 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
          <div>
            <Reveal variant="settle" y={14}>
              <h1 aria-label="Ceejay Feruelo, Backend Developer">
                <span className="block text-lg font-medium text-muted-foreground sm:text-xl">
                  Ceejay Feruelo
                </span>
                <span className="mt-4 block text-[3.25rem] leading-[0.95] font-bold tracking-tighter text-foreground uppercase sm:text-7xl lg:text-8xl">
                  Backend
                </span>
                <span className="text-outline block text-[3.25rem] leading-[0.95] font-bold tracking-tighter uppercase sm:text-7xl lg:text-8xl">
                  Developer
                </span>
              </h1>
            </Reveal>

            <Reveal variant="settle" delay={0.08} y={14}>
              <p className="mt-8 max-w-[52ch] text-base leading-relaxed text-muted-foreground sm:text-lg">
                I build APIs and PostgreSQL data systems with FastAPI, and I
                keep them running: secure sign-in, role-based access, audit
                logs, and backups.
              </p>
            </Reveal>

            <Reveal variant="settle" delay={0.14} y={14}>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <PillLink href="#projects">
                  View projects
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/pill:translate-x-0.5" />
                </PillLink>
                {RESUME_URL ? (
                  <PillLink
                    href={RESUME_URL}
                    variant="secondary"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Download className="h-4 w-4" />
                    Résumé
                  </PillLink>
                ) : (
                  <PillLink href="#contact" variant="secondary">
                    Get in touch
                  </PillLink>
                )}
              </div>
            </Reveal>
          </div>

          <Reveal variant="settle" delay={0.1} y={14} className="lg:pb-2">
            <p className="border-b border-border pb-4 font-mono text-xs tracking-[0.2em] text-faint uppercase">
              Profile
            </p>
            <dl>
              {PROFILE_ROWS.map((row) => (
                <div
                  key={row.label}
                  className="flex items-baseline justify-between gap-6 border-b border-border py-4"
                >
                  <dt className="shrink-0 font-mono text-xs tracking-[0.18em] text-muted-foreground uppercase">
                    {row.label}
                  </dt>
                  <dd className="text-right text-sm text-foreground">
                    {row.value}
                    {row.detail ? (
                      <span className="mt-1 block text-[13px] text-faint">
                        {row.detail}
                      </span>
                    ) : null}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <div
          aria-hidden="true"
          className="hidden items-center gap-4 sm:flex"
        >
          <div className="relative h-px w-16 overflow-hidden bg-border">
            {!reduceMotion && (
              <motion.span
                className="absolute top-0 left-0 h-px w-4 bg-foreground"
                animate={{ x: [0, 48] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              />
            )}
          </div>
          <span className="font-mono text-xs tracking-[0.3em] text-faint uppercase">
            Scroll
          </span>
        </div>
      </div>
    </section>
  );
}
