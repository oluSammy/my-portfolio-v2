"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "../_lib/gsap";

// Row 1 (solid): core languages, frameworks and data stores.
const core = [
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "NestJS",
  "React Native",
  "Postgres",
  "MySQL",
  "Redis",
  "Elasticsearch",
  "Cloudflare Workers",
  "AWS Lambda",
];

// Row 2 (outlined): cloud services, tooling and libraries.
const tools = [
  "Step Functions",
  "SQS",
  "EventBridge",
  "AWS SAM",
  "Docker",
  "GitHub Actions",
  "Turborepo",
  "Stripe",
  "Tailwind CSS",
  "Radix UI",
  "TanStack Query",
  "Redux Toolkit",
  "Framer Motion",
  "D3.js",
  "Socket.io",
  "Ethers.js",
  "Jest",
  "Puppeteer",
];

/**
 * Two giant rows running in opposite directions. Scrolling speeds them up and skews them;
 * they ease back to a slow drift when scrolling stops.
 */
export default function Marquee() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      const rows = gsap.utils.toArray<HTMLElement>("[data-row]");
      // Half-widths are measured once (and on resize), never inside the per-frame loop.
      const halves = rows.map((r) => r.scrollWidth / 2);
      const ro = new ResizeObserver(() => rows.forEach((r, i) => (halves[i] = r.scrollWidth / 2)));
      rows.forEach((r) => ro.observe(r));
      // Rows moving right start half a loop in, so they never show an empty edge.
      const xs = rows.map((_, i) => (i % 2 === 0 ? 0 : -halves[i]));
      const setX = rows.map((r) => gsap.quickSetter(r, "x", "px"));
      let boost = 0;
      let paused = false;
      let skewed = false;
      const skewTo = gsap.quickTo(rows, "skewX", { duration: 0.5, ease: "power3.out" });

      ScrollTrigger.create({
        trigger: root.current,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          const v = self.getVelocity();
          boost = gsap.utils.clamp(-14, 14, v / 220);
          skewTo(gsap.utils.clamp(-7, 7, v / 450));
          skewed = true;
        },
        onToggle: (self) => {
          paused = !self.isActive;
        },
      });

      const tick = () => {
        if (paused) return;
        boost *= 0.94;
        if (skewed && Math.abs(boost) < 0.05) {
          skewTo(0); // once, when scrolling settles
          skewed = false;
        }
        for (let i = 0; i < rows.length; i++) {
          const dir = i % 2 === 0 ? -1 : 1;
          const half = halves[i];
          xs[i] += dir * (0.55 + Math.abs(boost));
          if (xs[i] <= -half) xs[i] += half;
          if (xs[i] >= 0) xs[i] -= half;
          setX[i](xs[i]);
        }
      };
      gsap.ticker.add(tick);
      return () => {
        gsap.ticker.remove(tick);
        ro.disconnect();
      };
    },
    { scope: root },
  );

  const row = (items: string[], outline: boolean) => (
    <div data-row className="flex w-max will-change-transform" aria-hidden>
      {[...items, ...items].map((n, i) => (
        <span key={i} className="flex items-center">
          <span
            className={`v3-display whitespace-nowrap px-[0.3em] ${
              outline
                ? "text-[clamp(48px,7vw,116px)] text-transparent [-webkit-text-stroke:1px_rgba(236,232,225,0.4)]"
                : "text-[clamp(56px,8.5vw,140px)] text-v3-fg/90"
            }`}
          >
            {n}
          </span>
          <span className="v3-serif-em text-[clamp(32px,4.6vw,76px)] text-v3-accent">✳</span>
        </span>
      ))}
    </div>
  );

  return (
    <section ref={root} aria-label="Tech stack" className="relative z-[1] overflow-hidden py-16 lg:py-24">
      <p className="sr-only">
        Core stack: {core.join(", ")}. Tools: {tools.join(", ")}.
      </p>
      {row(core, false)}
      {row(tools, true)}
    </section>
  );
}
