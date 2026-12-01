"use client";

import { useRef, useState } from "react";
import { webhookProject as p } from "@/data/webhookProject";
import { ScrollTrigger, useGSAP } from "../../_lib/gsap";
import { scrollToTarget } from "../../_lib/store";
import SectionHead from "../SectionHead";
import Reveal from "../Reveal";
import Terminal from "./Terminal";
import Journey from "./Journey";
import BreakerChip from "./BreakerChip";
import VideoFacade from "./VideoFacade";

const tabs = [
  { id: "cs-readme", file: "README.md" },
  { id: "cs-arch", file: "architecture.ts" },
  { id: "cs-failures", file: "failures.md" },
  { id: "cs-results", file: "RESULTS.md" },
  { id: "cs-decisions", file: "decisions.md" },
  { id: "cs-demo", file: "demo.mp4" },
];

function Sub({ id, n, label, children }: { id: string; n: string; label: string; children: React.ReactNode }) {
  return (
    <div id={id} className="scroll-mt-16 border-t border-v3-fg/[0.08] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
      <p className="mb-10 font-v3mono text-[12px] text-v3-muted">
        <span className="text-v3-dim">{n}</span>
        {"  "}
        {`// ${label}`}
      </p>
      {children}
    </div>
  );
}

/** Tab bar with its own state, so a tab change re-renders only the tabs, not the whole case study. */
function CaseTabs() {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(tabs[0].id);

  useGSAP(
    () => {
      tabs.forEach((t) => {
        ScrollTrigger.create({
          trigger: `#${t.id}`,
          start: "top 45%",
          end: "bottom 45%",
          onToggle: (self) => self.isActive && setActive(t.id),
        });
      });
    },
    { scope: root },
  );

  return (
    <div
      ref={root}
      className="sticky top-0 z-30 overflow-x-auto rounded-t-xl border-b border-v3-fg/10 bg-v3-bg2 [scrollbar-width:none]"
    >
      <div className="flex w-max min-w-full">
        {tabs.map((t) => {
          const on = active === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => scrollToTarget(`#${t.id}`)}
              className={`relative flex items-center gap-2 whitespace-nowrap border-r border-v3-fg/10 px-4 py-3 font-v3mono text-[12px] transition-colors ${
                on ? "bg-v3-bg text-v3-fg" : "text-v3-muted hover:text-v3-fg"
              }`}
              aria-current={on ? "true" : undefined}
            >
              <span className={`h-1.5 w-1.5 rounded-full transition-colors ${on ? "bg-v3-accent" : "bg-transparent"}`} />
              {t.file}
              {on && <span className="absolute inset-x-0 top-0 h-px bg-v3-accent" />}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function CaseStudy() {
  return (
    <section id="work" className="v3-wrap relative z-[1] py-24 lg:py-36">
      <SectionHead
        index="02"
        label="Selected work"
        title={
          <>
            Selected <span className="v3-serif-em">work.</span>
          </>
        }
        aside="one project, end to end. scroll to open each file."
      />

      <div className="mt-14 rounded-xl border border-v3-fg/10 bg-v3-bg2 lg:mt-20">
        <CaseTabs />

        {/* README */}
        <Sub id="cs-readme" n="01" label="readme">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-6">
              <h3 className="text-[clamp(34px,4vw,64px)] font-light leading-[1.02] tracking-[-0.04em]">
                {p.name.split(" ").slice(0, 2).join(" ")}{" "}
                <span className="v3-serif-em text-v3-accent">{p.name.split(" ").slice(2).join(" ")}</span>
              </h3>
              <p className="mt-6 max-w-[52ch] text-[17px] leading-[1.65] text-v3-fg/75">{p.summary}</p>

              <dl className="mt-10 divide-y divide-v3-fg/[0.08] border-y border-v3-fg/[0.08] font-v3mono text-[12.5px]">
                {[{ key: "role", value: p.role }, { key: "year", value: p.year }, ...p.meta].map((m) => (
                  <div key={m.key} className="grid grid-cols-[80px_1fr] gap-4 py-3">
                    <dt className="text-v3-muted">{m.key}</dt>
                    <dd className="text-v3-fg/90">{m.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-10 flex flex-wrap gap-3">
                <a
                  href={p.links.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full bg-v3-accent px-5 py-3 text-[15px] font-medium text-v3-bg transition-transform duration-300 hover:-translate-y-0.5"
                >
                  View the code
                  <span className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
                </a>
                <button
                  type="button"
                  onClick={() => scrollToTarget("#cs-demo")}
                  className="inline-flex items-center gap-2 rounded-full border border-v3-fg/20 px-5 py-3 text-[15px] transition-colors duration-300 hover:border-v3-fg"
                >
                  Watch the walkthrough ▶
                </button>
              </div>
            </div>

            <Reveal className="lg:col-span-6">
              <Terminal />
            </Reveal>
          </div>

          <Reveal stagger={0.1} className="mt-20 grid gap-10 border-t border-v3-fg/[0.08] pt-12 md:grid-cols-3">
            {p.headline.map((h) => (
              <div key={h.label}>
                <p className="v3-display text-[clamp(64px,7.5vw,128px)] leading-[0.85]">
                  {h.value}
                  <span className="ml-2 font-v3mono text-[clamp(13px,1vw,15px)] tracking-normal text-v3-accent">
                    {h.unit}
                  </span>
                </p>
                <p className="mt-4 text-[15px] text-v3-muted">{h.label}</p>
              </div>
            ))}
          </Reveal>
        </Sub>

        {/* Architecture + journey */}
        <Sub id="cs-arch" n="02" label="architecture · one event's journey">
          <h3 className="mb-14 max-w-[22ch] text-[clamp(30px,3.4vw,54px)] font-light leading-[1.05] tracking-[-0.035em]">
            Five Workers, two Durable Objects, and{" "}
            <span className="v3-serif-em text-v3-accent">Postgres as the queue.</span>
          </h3>
          <Journey />
        </Sub>

        {/* Failures */}
        <Sub id="cs-failures" n="03" label="when things go wrong">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <h3 className="text-[clamp(30px,3.4vw,54px)] font-light leading-[1.05] tracking-[-0.035em] lg:col-span-4">
              Failure is the <span className="v3-serif-em text-v3-danger">normal</span> case.
            </h3>
            <Reveal as="ul" stagger={0.08} className="divide-y divide-v3-fg/[0.08] border-y border-v3-fg/[0.08] lg:col-span-8">
              {p.failures.map((f) => (
                <li key={f.code} className="group grid gap-3 py-7 sm:grid-cols-[160px_1fr] sm:gap-8">
                  <div className="flex items-start">
                    {f.code === "breaker" ? (
                      <BreakerChip />
                    ) : (
                      <span className="rounded-full border border-v3-danger/40 px-2.5 py-1 font-v3mono text-[10.5px] text-v3-danger">
                        {f.code}
                      </span>
                    )}
                  </div>
                  <div>
                    <h4 className="text-[22px] font-normal tracking-[-0.02em]">{f.title}</h4>
                    <p className="mt-2 max-w-[60ch] text-[15.5px] leading-[1.65] text-v3-fg/65">{f.body}</p>
                  </div>
                </li>
              ))}
            </Reveal>
          </div>
        </Sub>

        {/* Results */}
        <Sub id="cs-results" n="04" label="results · load tested">
          <Reveal stagger={0.08} className="grid gap-px overflow-hidden rounded-lg border border-v3-fg/10 bg-v3-fg/10 sm:grid-cols-2 lg:grid-cols-4">
            {p.benchmarks.map((b) => (
              <div key={b.label} className="flex flex-col justify-between gap-10 bg-v3-bg2 p-6 lg:p-8">
                <p className="v3-display text-[clamp(44px,4.4vw,72px)] leading-[0.9]">{b.value}</p>
                <div>
                  <p className="text-[15px] leading-snug text-v3-fg/85">{b.label}</p>
                  <p className="mt-2 font-v3mono text-[11px] text-v3-muted">{b.note}</p>
                </div>
              </div>
            ))}
          </Reveal>
        </Sub>

        {/* Decisions */}
        <Sub id="cs-decisions" n="05" label="design decisions">
          <Reveal stagger={0.08} className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {p.decisions.map((d, i) => (
              <div key={d.title} className="border-t border-v3-fg/15 pt-5">
                <p className="font-v3mono text-[12px] text-v3-accent">{String(i + 1).padStart(2, "0")}</p>
                <h4 className="mt-6 text-[24px] font-normal leading-tight tracking-[-0.025em]">{d.title}</h4>
                <p className="mt-3 text-[15px] leading-[1.65] text-v3-fg/65">{d.body}</p>
              </div>
            ))}
          </Reveal>
        </Sub>

        {/* Demo */}
        <Sub id="cs-demo" n="06" label="demo">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
            <div className="lg:col-span-4">
              <h3 className="text-[clamp(30px,3vw,48px)] font-light leading-[1.05] tracking-[-0.035em]">
                The whole system, <span className="v3-serif-em text-v3-accent">explained.</span>
              </h3>
              <ul className="mt-8 space-y-3 font-v3mono text-[12.5px] text-v3-fg/70">
                {[
                  "the problem a webhook service solves",
                  "one event's journey through the system",
                  "what happens when deliveries fail",
                  "design decisions and trade-offs",
                  "the dashboard, live",
                ].map((item, i) => (
                  <li key={item} className="flex gap-3">
                    <span className="text-v3-accent">{String(i + 1).padStart(2, "0")}</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="w-full max-w-[900px] lg:col-span-8 lg:justify-self-end">
              <VideoFacade />
            </div>
          </div>
        </Sub>

        {/* Status bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-b-xl border-t border-v3-fg/10 px-5 py-3 font-v3mono text-[11px] text-v3-muted sm:px-8">
          <span>
            <span className="text-v3-accent">●</span> main · webhook-delivery-system · typescript · cloudflare
          </span>
          <a href={p.links.repo} target="_blank" rel="noopener noreferrer" className="v3-link text-v3-fg/80 hover:text-v3-fg">
            github.com/oluSammy/distributed-webhook-delivery-system ↗
          </a>
        </div>
      </div>
    </section>
  );
}
