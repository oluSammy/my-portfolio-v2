"use client";

import { useRef, useState } from "react";
import { webhookProject } from "@/data/webhookProject";
import { ScrollTrigger, useGSAP } from "../../_lib/gsap";
import ArchitectureDiagram, { NODE_META } from "./ArchitectureDiagram";

const steps = webhookProject.journey;

/** Sticky system diagram; scrolling through the steps walks one event through the system. */
export default function Journey() {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      const els = root.current!.querySelectorAll<HTMLElement>("[data-step]");
      els.forEach((el, i) => {
        ScrollTrigger.create({
          trigger: el,
          start: "top 62%",
          end: "bottom 62%",
          onToggle: (self) => self.isActive && setActive(i),
        });
      });
    },
    { scope: root },
  );

  const step = steps[active];

  return (
    <div ref={root} className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
      {/* Diagram */}
      <div className="sticky top-[45px] z-[2] -mx-5 self-start sm:-mx-8 sm:px-8 border-b border-v3-fg/[0.08] bg-v3-bg2 px-5 pb-4 pt-4 lg:top-[14vh] lg:col-span-7 lg:mx-0 lg:h-fit lg:border-0 lg:bg-transparent lg:p-0">
        <div className="mb-3 flex items-center justify-between font-v3mono text-[11px] text-v3-muted">
          <span>fig. 02 · one event, arrival → delivery</span>
          <span className="tabular-nums text-v3-fg">
            {String(active + 1).padStart(2, "0")}
            <span className="text-v3-dim"> / {String(steps.length).padStart(2, "0")}</span>
          </span>
        </div>
        <ArchitectureDiagram
          activeNodes={step.nodes}
          activeEdges={step.edges}
          stepKey={step.id}
          className="h-auto w-full"
        />
        <div className="mt-3 h-px w-full bg-v3-fg/10">
          <div
            className="h-px origin-left bg-v3-accent transition-transform duration-500"
            style={{ transform: `scaleX(${(active + 1) / steps.length})` }}
          />
        </div>
      </div>

      {/* Steps */}
      <ol className="lg:col-span-5">
        {steps.map((s, i) => (
          <li
            key={s.id}
            data-step
            className={`flex min-h-[48vh] flex-col justify-center border-l py-10 pl-6 transition-[opacity,border-color] duration-500 lg:min-h-[62vh] ${
              i === active ? "border-v3-accent opacity-100" : "border-v3-fg/10 opacity-35"
            }`}
          >
            <p className="font-v3mono text-[12px] text-v3-muted">
              <span className="text-v3-accent">{String(i + 1).padStart(2, "0")}</span>
              {"  "}
              <span className="text-v3-fg/90">{s.cmd}</span>
            </p>
            <h4 className="mt-4 text-[clamp(26px,2.4vw,38px)] font-light leading-[1.1] tracking-[-0.03em]">
              {s.title}
            </h4>
            <p className="mt-4 max-w-[48ch] text-[16px] leading-[1.65] text-v3-fg/70">{s.body}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {s.nodes.map((n) => (
                <span
                  key={n}
                  className="rounded-full border border-v3-fg/15 px-2.5 py-1 font-v3mono text-[10.5px] text-v3-fg/70"
                >
                  {NODE_META[n].label}
                </span>
              ))}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
