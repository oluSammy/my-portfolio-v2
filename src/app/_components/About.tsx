"use client";

import Portrait from "./Portrait";
import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "../_lib/gsap";
import SectionHead from "./SectionHead";

// *word* = emphasised (serif italic)
const statement =
  "I'm Samuel, a full stack engineer from Lagos. For seven years I've built the parts of products people *touch* and the parts they *never* see: interfaces that feel fast, APIs that hold up under load, and pipelines on AWS and Cloudflare that keep working when something fails. I care about the boring details: retries, idempotency, and a queue that stays small under load.";

const stats = [
  { value: 7, suffix: "+", label: "Years building for the web" },
  { value: 4, suffix: "", label: "Teams, from Lagos to Cyprus and Bangkok" },
  { value: 1, suffix: "M", label: "Queued deliveries in one benchmark" },
  { value: 0, suffix: "", label: "Failed requests at 1,000 events/s" },
];

export default function About() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      // Scrubbed word highlight
      gsap.fromTo(
        "[data-word]",
        { opacity: 0.16 },
        {
          opacity: 1,
          stagger: 0.05,
          ease: "none",
          scrollTrigger: {
            trigger: "[data-statement]",
            start: "top 80%",
            end: "bottom 45%",
            scrub: true,
          },
        },
      );

      // Stat count-ups
      gsap.utils.toArray<HTMLElement>("[data-stat]").forEach((el, i) => {
        const target = Number(el.dataset.stat);
        const num = el.querySelector<HTMLElement>("[data-num]")!;
        const obj = { v: 0 };
        gsap.from(el, {
          autoAlpha: 0,
          y: 40,
          duration: 1.2,
          delay: i * 0.08,
          ease: "expo.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
          onStart: () => {
            gsap.to(obj, {
              v: target,
              duration: 1.6,
              ease: "power3.out",
              onUpdate: () => {
                num.textContent = String(Math.round(obj.v));
              },
            });
          },
        });
      });
    },
    { scope: root },
  );

  const words = statement.split(" ");

  return (
    <section ref={root} id="about" className="v3-wrap relative z-[1] py-24 lg:py-36">
      <SectionHead
        index="01"
        label="About"
        title={
          <>
            Engineer, <span className="v3-serif-em">end to end.</span>
          </>
        }
        aside="frontend → backend → cloud. one person, the whole stack."
      />

      <div className="mt-16 grid grid-cols-1 gap-12 lg:mt-24 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <Portrait />
        </div>

        <p
          data-statement
          className="text-[clamp(26px,3.2vw,50px)] font-light leading-[1.18] tracking-[-0.025em] lg:col-span-8"
        >
          {words.map((w, i) => {
            const em = w.startsWith("*");
            const clean = w.replace(/\*/g, "");
            return (
              <span key={i}>
                <span data-word className={em ? "v3-serif-em text-v3-accent" : undefined}>
                  {clean}
                </span>{" "}
              </span>
            );
          })}
        </p>
      </div>

      <dl className="mt-24 grid grid-cols-2 gap-x-6 gap-y-14 border-t border-v3-fg/[0.08] pt-12 lg:mt-32 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} data-stat={s.value}>
            <dt className="sr-only">{s.label}</dt>
            <dd>
              <span className="v3-display block text-[clamp(72px,10vw,168px)] leading-[0.85] text-v3-fg">
                <span data-num>{s.value}</span>
                <span className="text-v3-accent">{s.suffix}</span>
              </span>
              <span className="mt-4 block max-w-[22ch] text-[15px] leading-snug text-v3-muted" aria-hidden>
                {s.label}
              </span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
