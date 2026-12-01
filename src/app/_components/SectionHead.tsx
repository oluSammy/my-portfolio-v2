"use client";

import { useRef, type ReactNode } from "react";
import { gsap, SplitText, useGSAP, prefersReducedMotion } from "../_lib/gsap";

type Props = {
  index: string;
  label: string;
  title: ReactNode;
  aside?: ReactNode;
  className?: string;
};

/** Numbered editorial section header: `01 / About` + giant title revealed line by line. */
export default function SectionHead({ index, label, title, aside, className = "" }: Props) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const title = root.current!.querySelector("h2")!;
      SplitText.create(title, {
        type: "lines",
        mask: "lines",
        linesClass: "v3-split",
        autoSplit: true,
        onSplit: (self) =>
          gsap.from(self.lines, {
            yPercent: 110,
            duration: 1.2,
            stagger: 0.08,
            ease: "expo.out",
            scrollTrigger: { trigger: title, start: "top 88%", once: true },
          }),
      });
      gsap.from("[data-head-meta]", {
        autoAlpha: 0,
        y: 12,
        duration: 0.9,
        ease: "expo.out",
        stagger: 0.08,
        scrollTrigger: { trigger: root.current, start: "top 90%", once: true },
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className={`relative ${className}`}>
      <div
        data-head-meta
        className="mb-6 flex items-center justify-between border-t border-v3-fg/[0.1] pt-4 font-v3mono text-[12px] text-v3-muted"
      >
        <span>
          <span className="text-v3-accent">{index}</span> / {label}
        </span>
        <span className="hidden sm:inline">{`// ${label.toLowerCase()}`}</span>
      </div>
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <h2 className="v3-display text-[clamp(48px,8vw,140px)]">{title}</h2>
        {aside && (
          <div data-head-meta className="max-w-[34ch] font-v3mono text-[12px] leading-[1.8] text-v3-muted md:pb-3 md:text-right">
            {aside}
          </div>
        )}
      </div>
    </div>
  );
}
