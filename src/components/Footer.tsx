import { ArrowUp, ArrowUpRight, Download, Github, Linkedin } from "lucide-react";
import { FaViber, FaTelegramPlane } from "react-icons/fa";
import Reveal, { Stagger, Item } from "./motion/Reveal";
import PillLink from "./PillLink";
import { Eyebrow } from "./SectionHeading";
import { EMAIL, LOCATION, PHONE, PHONE_DISPLAY, RESUME_URL } from "@/lib/site";

const profiles = [
  {
    label: "LinkedIn",
    handle: "Ceejay Feruelo",
    href: "https://www.linkedin.com/in/ceejay-feruelo-33940422a/",
    Icon: Linkedin,
  },
  {
    label: "GitHub",
    handle: "jayeuse",
    href: "https://github.com/jayeuse",
    Icon: Github,
  },
];

const messengers = [
  { label: "Telegram", href: "https://t.me/unfairuelo", Icon: FaTelegramPlane },
  {
    label: "Viber",
    href: `viber://chat?number=${encodeURIComponent(PHONE)}`,
    Icon: FaViber,
  },
];

function scrollToTop() {
  const w = window as unknown as {
    __lenis?: { scrollTo: (target: number, options?: Record<string, unknown>) => void };
  };
  if (w.__lenis) {
    w.__lenis.scrollTo(0);
    return;
  }
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
}

const labelClass = "font-mono text-xs tracking-[0.2em] text-faint uppercase";
const rowLinkClass =
  "inline-flex items-center gap-2.5 text-muted-foreground transition-colors duration-300 hover:text-foreground";

export default function Footer() {
  return (
    <footer
      id="contact"
      className="relative border-t border-border bg-background px-6 pt-28 pb-10 md:px-12"
    >
      <div className="mx-auto max-w-7xl">
        <Reveal variant="fade-up" y={16}>
          <Eyebrow section="contact" label="Contact" />
        </Reveal>

        <Reveal variant="fade-up" delay={0.08} y={16}>
          <h2 className="mt-6 text-5xl font-semibold tracking-tighter text-balance md:text-7xl">
            <span className="block text-foreground">Let&apos;s build</span>
            <span className="block text-muted-foreground">
              something reliable.
            </span>
          </h2>
        </Reveal>

        <Reveal variant="fade-up" delay={0.16} y={16}>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <PillLink href={`mailto:${EMAIL}`} size="lg">
              Email me
              <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover/pill:translate-x-0.5 group-hover/pill:-translate-y-0.5" />
            </PillLink>
            {RESUME_URL ? (
              <PillLink
                href={RESUME_URL}
                variant="secondary"
                size="lg"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Download className="h-5 w-5" />
                Résumé
              </PillLink>
            ) : null}
          </div>
        </Reveal>

        <Stagger className="mt-16 grid gap-10 border-t border-border pt-8 sm:grid-cols-2 lg:grid-cols-4">
          <Item>
            <p className="font-semibold tracking-[0.2em] text-foreground uppercase">
              Ceejay Feruelo
            </p>
            <p className="mt-3 text-sm text-muted-foreground">
              Backend developer &amp; database engineer · BSIT student
            </p>
          </Item>

          <Item>
            <dl className="flex flex-col gap-5 text-sm">
              <div className="flex flex-col gap-1.5">
                <dt className={labelClass}>Email</dt>
                <dd>
                  <a href={`mailto:${EMAIL}`} className={rowLinkClass}>
                    {EMAIL}
                  </a>
                </dd>
              </div>
              <div className="flex flex-col gap-1.5">
                <dt className={labelClass}>Location</dt>
                <dd className="text-muted-foreground">{LOCATION}</dd>
              </div>
            </dl>
          </Item>

          <Item>
            <p className={labelClass}>Profiles</p>
            <ul className="mt-3 flex flex-col gap-3 text-sm">
              {profiles.map(({ label, handle, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={rowLinkClass}
                  >
                    <Icon aria-hidden="true" className="h-4 w-4" />
                    {label}
                    <span className="text-faint">/ {handle}</span>
                  </a>
                </li>
              ))}
            </ul>
          </Item>

          <Item>
            <p className={labelClass}>Phone &amp; chat</p>
            <ul className="mt-3 flex flex-col gap-3 text-sm">
              <li>
                <a href={`tel:${PHONE}`} className={rowLinkClass}>
                  {PHONE_DISPLAY}
                </a>
              </li>
              {messengers.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(href.startsWith("http")
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className={rowLinkClass}
                  >
                    <Icon aria-hidden="true" className="h-4 w-4" />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </Item>
        </Stagger>

        <Reveal
          variant="fade-up"
          y={12}
          className="mt-12 flex items-center justify-between gap-6 border-t border-border pt-6"
        >
          <p className="font-mono text-xs tracking-[0.18em] text-faint uppercase">
            © {new Date().getFullYear()} Ceejay Feruelo
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-border-strong text-muted-foreground transition-colors duration-300 hover:border-foreground hover:bg-foreground hover:text-background"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        </Reveal>
      </div>
    </footer>
  );
}
