import { useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Download, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import PillLink from "@/components/PillLink";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useScrolled } from "@/hooks/useScrolled";
import { EMAIL, RESUME_URL, SECTIONS, sectionNumber } from "@/lib/site";

const DESKTOP_LINKS = SECTIONS.filter((s) => s.id !== "contact");

const Navbar: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const scrolled = useScrolled(24);
  const active = useActiveSection();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    mass: 0.4,
  });

  return (
    <nav className="fixed top-0 left-0 z-50 w-full">
      <motion.div
        aria-hidden
        style={{ scaleX: progress }}
        className="h-px origin-left bg-foreground/60"
      />

      <div
        className={`flex items-center justify-between gap-6 px-6 py-3 transition-colors duration-300 md:px-12 ${
          scrolled
            ? "border-b border-border bg-background/80 backdrop-blur-md"
            : "border-b border-transparent"
        }`}
      >
        <a
          href="#home"
          className="font-mono text-sm tracking-[0.25em] text-foreground uppercase transition-colors hover:text-muted-foreground"
        >
          Ceejay Feruelo
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {DESKTOP_LINKS.map((link) => {
            const isActive = active === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                aria-current={isActive ? "location" : undefined}
                className={`group relative font-mono text-xs tracking-[0.2em] uppercase transition-colors ${
                  isActive
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {link.label}
                <span
                  aria-hidden
                  className={`absolute -bottom-2 left-0 h-px bg-foreground transition-all duration-300 ${
                    isActive ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </a>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          {RESUME_URL ? (
            <PillLink
              href={RESUME_URL}
              variant="secondary"
              size="sm"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex"
            >
              Résumé
            </PillLink>
          ) : null}
          <PillLink
            href="#contact"
            size="sm"
            aria-current={active === "contact" ? "location" : undefined}
            className="hidden md:inline-flex"
          >
            Contact
          </PillLink>

          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Open navigation menu"
                  className="size-11 text-foreground hover:bg-white/10 hover:text-foreground md:hidden"
                />
              }
            >
              <Menu className="size-5" />
            </SheetTrigger>
            <SheetContent className="border-l border-border bg-popover text-foreground">
              <SheetHeader className="px-6 pt-6 text-left">
                <SheetTitle className="font-mono text-xs tracking-[0.25em] text-faint uppercase">
                  Menu
                </SheetTitle>
                <SheetDescription className="sr-only">
                  Jump to a section of the portfolio.
                </SheetDescription>
              </SheetHeader>
              <div className="flex flex-col px-6">
                {SECTIONS.map((link) => (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={() => setMenuOpen(false)}
                    aria-current={active === link.id ? "location" : undefined}
                    className="group flex items-baseline justify-between border-b border-border py-5"
                  >
                    <span className="text-3xl font-bold tracking-tight text-foreground transition-colors group-hover:text-muted-foreground">
                      {link.label}
                    </span>
                    <span className="font-mono text-xs tracking-[0.2em] text-faint">
                      {sectionNumber(link.id)}
                    </span>
                  </a>
                ))}
                <div className="flex flex-col gap-3 pt-8 font-mono text-sm">
                  <a
                    href={`mailto:${EMAIL}`}
                    className="text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {EMAIL}
                  </a>
                  {RESUME_URL ? (
                    <a
                      href={RESUME_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
                    >
                      <Download className="h-4 w-4" />
                      Résumé (PDF)
                    </a>
                  ) : null}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
