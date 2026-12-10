import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/**
 * Fixed monochrome interactive background.
 * - Canvas dot-grid on #050505; dots brighten + repel near the cursor.
 * - Soft white spotlight follows the cursor via framer-motion motion values.
 * - DPR-aware, resize-safe, single rAF loop, pointer-events-none.
 * - Renders nothing when `prefers-reduced-motion` is set.
 * - Touch devices (no hover pointer) get one static frame and no spotlight.
 * - The loop runs only while the hero is on screen; later sections are opaque.
 * - Film grain (SVG noise data-uri, ~0.06 opacity) + vignette overlays.
 */
export default function InteractiveBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [reducedMotion, setReducedMotion] = useState<boolean>(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  const spotX = useMotionValue(-800);
  const spotY = useMotionValue(-800);
  const springX = useSpring(spotX, { stiffness: 60, damping: 20, mass: 0.6 });
  const springY = useSpring(spotY, { stiffness: 60, damping: 20, mass: 0.6 });

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const isTouch = !window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let running = false;
    let heroVisible = true;

    const mouse = { x: -9999, y: -9999 };
    const smooth = { x: -9999, y: -9999 };

    const GAP = 32;
    const BASE_ALPHA = 0.1;
    const PEAK_ALPHA = 0.55;
    const INFLUENCE = 150;
    const REPEL = 9;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (isTouch) draw();
    };

    const onPointerMove = (e: PointerEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      spotX.set(e.clientX);
      spotY.set(e.clientY);
    };

    const onPointerLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    // Start or stop the loop to match page visibility and hero visibility.
    const syncLoop = () => {
      const shouldRun = !isTouch && heroVisible && !document.hidden;
      if (shouldRun === running) return;
      running = shouldRun;
      if (running) {
        last = performance.now();
        rafId = requestAnimationFrame(tick);
      } else {
        cancelAnimationFrame(rafId);
      }
    };

    let last = performance.now();

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      for (let gy = GAP / 2; gy < height + GAP; gy += GAP) {
        for (let gx = GAP / 2; gx < width + GAP; gx += GAP) {
          const dx = gx - smooth.x;
          const dy = gy - smooth.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const t = Math.max(0, 1 - dist / INFLUENCE);

          const alpha = BASE_ALPHA + (PEAK_ALPHA - BASE_ALPHA) * t * t;
          const radius = 1 + t * 1.1;

          let ox = 0;
          let oy = 0;
          if (t > 0 && dist > 0.001) {
            const push = (1 - dist / INFLUENCE) * REPEL * t;
            ox = (dx / dist) * push;
            oy = (dy / dist) * push;
          }

          ctx.beginPath();
          ctx.arc(gx + ox, gy + oy, radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
          ctx.fill();
        }
      }
    };

    const tick = (now: number) => {
      if (!running) return;
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      // Ease the interactive point toward the pointer (inertial feel).
      const ease = 1 - Math.pow(0.001, dt);
      smooth.x += (mouse.x - smooth.x) * ease;
      smooth.y += (mouse.y - smooth.y) * ease;

      draw();
      rafId = requestAnimationFrame(tick);
    };

    if (!isTouch) {
      // Center the spotlight so the first paint has a soft glow.
      spotX.set(window.innerWidth / 2);
      spotY.set(window.innerHeight / 2);
      mouse.x = window.innerWidth / 2;
      mouse.y = window.innerHeight / 2;
      smooth.x = mouse.x;
      smooth.y = mouse.y;
    }
    resize();

    const hero = document.getElementById("home");
    const heroObserver = hero
      ? new IntersectionObserver(([entry]) => {
          heroVisible = entry.isIntersecting;
          syncLoop();
        })
      : null;
    if (hero) heroObserver?.observe(hero);

    window.addEventListener("resize", resize);
    if (!isTouch) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", onPointerLeave);
    }
    document.addEventListener("visibilitychange", syncLoop);
    syncLoop();

    return () => {
      running = false;
      cancelAnimationFrame(rafId);
      heroObserver?.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", syncLoop);
    };
  }, [reducedMotion, spotX, spotY]);

  if (reducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-background"
    >
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {/* Soft spotlight following the cursor (monochrome white, low alpha).
          Centered via negative margins so the spring-driven x/y transform
          lands the glow's center exactly on the cursor — no translate
          utilities here, they would stack with the transform and offset it. */}
      <motion.div
        className="absolute top-0 left-0 h-[560px] w-[560px] rounded-full"
        style={{
          x: springX,
          y: springY,
          marginLeft: -280,
          marginTop: -280,
          background:
            "radial-gradient(circle, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0.025) 35%, transparent 65%)",
        }}
      />

      {/* Film grain — SVG noise, ~0.06 opacity, monochrome. */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundSize: "160px 160px",
        }}
      />

      {/* Vignette to keep edges deep black. */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 90% 80% at 50% 40%, transparent 55%, rgba(0,0,0,0.55) 100%)",
        }}
      />
    </div>
  );
}
