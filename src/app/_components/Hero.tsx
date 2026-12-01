"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "../_lib/gsap";
import { onReady, scrollToTarget } from "../_lib/store";
import { swapWords, type SwapMode } from "../_lib/wordSwap";
import DeliveryCanvas from "./DeliveryCanvas";
import SwapSlot from "./SwapSlot";
import WorldClocks from "./WorldClocks";

/** Which word-swap effect the headline uses (see _lib/wordSwap.ts for the other effects). */
const SWAP_MODE: SwapMode = "wipe";

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    (_, contextSafe) => {
      if (prefersReducedMotion()) return;

      // Resolve elements now: the intro runs later (from the preloader), outside this context's scope.
      const el = root.current!;
      const lines = el.querySelectorAll("[data-line] > span");
      const fades = el.querySelectorAll("[data-fade]");
      const canvas = el.querySelector("[data-canvas]");

      gsap.set(lines, { yPercent: 115 });
      gsap.set(fades, { autoAlpha: 0, y: 24 });
      gsap.set(canvas, { autoAlpha: 0 });

      /* ── Word swap: "from pixels to pipelines" ⇄ "from pipelines to pixels" ── */
      const slotA = el.querySelector<HTMLElement>("[data-slot='a']")!;
      const slotB = el.querySelector<HTMLElement>("[data-slot='b']")!;
      let flipped = false;
      let inView = true;

      ScrollTrigger.create({
        trigger: el,
        start: "top bottom",
        end: "bottom top",
        onToggle: (self) => {
          inView = self.isActive;
        },
      });

      const HOLD = 3.4;
      const cycle = contextSafe!(() => {
        if (inView && !document.hidden) {
          flipped = !flipped;
          swapWords(SWAP_MODE, slotA, slotB, flipped ? "pipelines" : "pixels", flipped ? "pixels" : "pipelines");
        }
        gsap.delayedCall(HOLD, cycle);
      });

      const intro = contextSafe!(() => {
        gsap
          .timeline({ delay: 0.15 })
          .to(lines, { yPercent: 0, duration: 1.4, stagger: 0.1, ease: "expo.out" })
          .to(canvas, { autoAlpha: 1, duration: 1.6, ease: "power2.out" }, 0.2)
          .to(fades, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.07, ease: "expo.out" }, 0.5);
        gsap.delayedCall(HOLD + 0.8, cycle);
      });
      const off = onReady(intro);

      // Parallax out on scroll
      gsap.to("[data-headline]", {
        yPercent: -12,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });

      return off;
    },
    { scope: root },
  );

  return (
    <section ref={root} id="top" className="relative z-[1] flex min-h-[100svh] flex-col">
      {/* Visual */}
      <div
        data-canvas
        className="pointer-events-none absolute inset-x-0 top-[72px] h-[44svh] [mask-image:linear-gradient(to_bottom,black_70%,transparent)] lg:inset-y-0 lg:left-auto lg:right-0 lg:top-0 lg:h-full lg:w-[44%] lg:[mask-image:linear-gradient(to_right,transparent,black_12%)]"
      >
        <DeliveryCanvas className="h-full w-full lg:h-[78%] lg:translate-y-[12%]" />
      </div>

      <div className="v3-wrap relative flex flex-1 flex-col justify-end pb-10 pt-[calc(72px+44svh)] lg:pb-14 lg:pt-40">
        <div
          data-fade
          className="mb-8 flex flex-wrap items-center gap-x-5 gap-y-2 font-v3mono text-[12px] text-v3-muted"
        >
          <WorldClocks />
          <span>{"// full stack engineer · 7+ yrs"}</span>
        </div>

        <h1
          data-headline
          className="v3-display text-[clamp(44px,9.4vw,172px)]"
          aria-label="From pixels to pipelines, and from pipelines to pixels."
        >
          <span data-line className="v3-line" aria-hidden>
            <span className="whitespace-nowrap">
              from <SwapSlot id="a" word="pixels" />
            </span>
          </span>
          <span data-line className="v3-line" aria-hidden>
            <span className="whitespace-nowrap">
              to <SwapSlot id="b" word="pipelines" />
              <span className="v3-serif-em text-v3-accent">.</span>
            </span>
          </span>
        </h1>

        <div className="mt-12 grid gap-8 border-t border-v3-fg/[0.08] pt-8 md:grid-cols-12 lg:mt-16">
          <p data-fade className="max-w-[46ch] text-[17px] leading-[1.55] text-v3-fg/80 md:col-span-5">
            I&apos;m Samuel, a full stack engineer. I design and ship whole products: interfaces
            that feel instant, APIs that hold up, and cloud pipelines that recover when something
            fails.
          </p>
          <p data-fade className="font-v3mono text-[12px] leading-[1.9] text-v3-muted md:col-span-3 md:col-start-7">
            {"// now"}
            <br />
            <span className="text-v3-fg/90">Senior Frontend Engineer</span>
            <br />
            NFT Valuations · remote
          </p>
          <div data-fade className="flex items-start gap-3 md:col-span-3 md:col-start-10 md:justify-end">
            <a
              href="#work"
              onClick={(e) => {
                e.preventDefault();
                scrollToTarget("#work");
              }}
              className="group inline-flex items-center gap-3 rounded-full bg-v3-accent px-5 py-3 text-[15px] font-medium text-v3-bg transition-transform duration-300 hover:-translate-y-0.5"
            >
              See the work
              <span className="transition-transform duration-300 group-hover:translate-y-0.5">↓</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
