import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import Reveal, { Stagger, Item } from "./motion/Reveal";
import PillLink from "./PillLink";
import SectionHeading from "./SectionHeading";

const REPO = "https://github.com/jayeuse/skills";
const INSTALL = "npx skills add jayeuse/skills";

/** `folder` is the directory under skills/ in the repository. */
const groups = [
  {
    title: "Workflow",
    skills: [
      { label: "sdd", folder: "sdd-workflow" },
      { label: "tdd", folder: "tdd-workflow" },
      { label: "debugging", folder: "debugging-best-practices" },
      { label: "code review", folder: "code-review-rules" },
    ],
  },
  {
    title: "Backend",
    skills: [
      { label: "fastapi", folder: "fastapi-best-practices" },
      { label: "auth", folder: "auth-best-practices" },
      { label: "app conventions", folder: "app-conventions" },
      { label: "python", folder: "python-best-practices" },
    ],
  },
  {
    title: "Data",
    skills: [
      { label: "database", folder: "database-best-practices" },
      { label: "supabase", folder: "supabase-best-practices" },
    ],
  },
  {
    title: "Frontend",
    skills: [
      { label: "react", folder: "react-best-practices" },
      { label: "typescript", folder: "typescript-best-practices" },
    ],
  },
  {
    title: "Operations",
    skills: [{ label: "deployment", folder: "deployment-best-practices" }],
  },
];

const count = groups.reduce((total, group) => total + group.skills.length, 0);

type CopyState = "idle" | "copied" | "failed";

const COPY_LABEL: Record<CopyState, string> = {
  idle: "Copy",
  copied: "Copied",
  failed: "Copy failed",
};

function InstallCommand() {
  const [state, setState] = useState<CopyState>("idle");
  const reset = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(reset.current), []);

  async function copy() {
    window.clearTimeout(reset.current);
    try {
      await navigator.clipboard.writeText(INSTALL);
      setState("copied");
    } catch {
      setState("failed");
    }
    reset.current = window.setTimeout(() => setState("idle"), 2000);
  }

  const Icon = state === "copied" ? Check : Copy;

  return (
    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border border-border-strong bg-card py-2 pr-2 pl-4 md:pl-6">
      <code className="min-w-0 py-2 font-mono text-sm break-words text-foreground md:text-base">
        <span aria-hidden="true" className="mr-3 text-faint select-none">
          $
        </span>
        {INSTALL}
      </code>
      <button
        type="button"
        onClick={copy}
        className="ml-auto inline-flex min-h-11 min-w-28 cursor-pointer items-center justify-center gap-2 border border-border px-4 font-mono text-xs tracking-[0.18em] text-muted-foreground uppercase transition-colors hover:border-foreground hover:text-foreground"
      >
        <Icon aria-hidden="true" className="h-3.5 w-3.5" />
        <span aria-live="polite">{COPY_LABEL[state]}</span>
      </button>
    </div>
  );
}

export default function AgentSkills() {
  return (
    <section id="skills" className="bg-background px-6 py-28 md:px-12">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          section="skills"
          eyebrow="Open source"
          title="Agent skills."
          description={`${count} skills for building and running web applications.`}
        />

        <Reveal variant="fade-up" className="mt-16" y={12}>
          <InstallCommand />
        </Reveal>

        <Stagger className="mt-10 border-b border-border">
          {groups.map((group) => (
            <Item key={group.title}>
              <div className="grid gap-4 border-t border-border px-2 py-6 md:grid-cols-[220px_1fr] md:items-center md:gap-8 md:px-6">
                <h3 className="font-semibold tracking-tight text-foreground">
                  {group.title}
                </h3>
                <ul className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li key={skill.folder}>
                      <a
                        href={`${REPO}/tree/main/skills/${skill.folder}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-8 items-center gap-2 border border-border-strong px-3 font-mono text-xs text-muted-foreground transition-colors hover:border-foreground hover:bg-foreground hover:text-background"
                      >
                        {skill.label}
                        <ArrowUpRight aria-hidden="true" className="h-3 w-3" />
                        <span className="sr-only"> skill on GitHub</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </Item>
          ))}
        </Stagger>

        <div className="mt-8 flex justify-end">
          <PillLink
            href={REPO}
            variant="secondary"
            target="_blank"
            rel="noopener noreferrer"
          >
            View on GitHub
            <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </PillLink>
        </div>
      </div>
    </section>
  );
}
