"use client";

import { useState } from "react";
import { portfolio } from "@/data/portfolio";
import SectionHead from "./SectionHead";
import Reveal from "./Reveal";

export default function Experience() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="experience" className="v3-wrap relative z-[1] py-24 lg:py-36">
      <SectionHead
        index="03"
        label="Experience"
        title={
          <>
            Where I&apos;ve <span className="v3-serif-em">shipped.</span>
          </>
        }
        aside="2019 → now. remote teams in cyprus, bangkok and lagos."
      />

      <Reveal as="ul" stagger={0.06} className="mt-16 border-t border-v3-fg/10 lg:mt-24">
        {portfolio.experience.map((job, i) => {
          const isOpen = open === i;
          return (
            <li key={job.company} className="group relative border-b border-v3-fg/10">
              <span
                aria-hidden
                className={`absolute bottom-[-1px] left-0 h-px w-full origin-left bg-v3-accent transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isOpen ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                }`}
              />
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                className="grid w-full grid-cols-[auto_1fr_auto] items-baseline gap-x-4 gap-y-2 py-7 text-left md:grid-cols-12 md:gap-x-6 lg:py-9"
              >
                <span className="font-v3mono text-[12px] text-v3-dim md:col-span-1">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="v3-display text-[clamp(34px,5vw,84px)] leading-[0.95] transition-colors duration-300 group-hover:text-v3-accent md:col-span-5">
                  {job.company}
                </span>
                <span
                  className={`font-v3mono text-[18px] text-v3-muted transition-transform duration-500 md:order-last md:col-span-1 md:justify-self-end ${
                    isOpen ? "rotate-45 text-v3-accent" : ""
                  }`}
                  aria-hidden
                >
                  +
                </span>
                <span className="col-span-3 col-start-2 text-[16px] text-v3-fg/85 md:col-span-3 md:col-start-auto">
                  {job.role}
                </span>
                <span className="col-span-3 col-start-2 font-v3mono text-[12px] text-v3-muted md:col-span-2 md:col-start-auto">
                  {job.period}
                  <br className="hidden md:block" />
                  <span className="md:hidden"> · </span>
                  {job.location}
                </span>
              </button>
              <div
                className={`grid transition-[grid-template-rows] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                }`}
              >
                <div className="overflow-hidden">
                  <ul className="grid gap-x-10 gap-y-4 pb-10 md:grid-cols-12">
                    {job.highlights.map((h, j) => (
                      <li
                        key={j}
                        className="flex gap-4 text-[15.5px] leading-[1.6] text-v3-fg/70 md:col-span-5 md:[&:nth-child(odd)]:col-start-2 md:[&:nth-child(even)]:col-start-7"
                      >
                        <span className="mt-[0.7em] h-px w-4 shrink-0 bg-v3-accent" aria-hidden />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </li>
          );
        })}
      </Reveal>
    </section>
  );
}
