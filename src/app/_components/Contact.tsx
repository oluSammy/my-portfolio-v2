"use client";

import { useRef, useState } from "react";
import { portfolio } from "@/data/portfolio";
import { gsap, useGSAP, prefersReducedMotion } from "../_lib/gsap";
import { scrollToTarget } from "../_lib/store";

const socials = [
  { label: "GitHub", href: portfolio.github },
  { label: "LinkedIn", href: portfolio.linkedin },
  { label: "Email", href: `mailto:${portfolio.email}` },
];

export default function Contact() {
  const root = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.utils.toArray<HTMLElement>("[data-contact-fade]").forEach((el) => {
        gsap.from(el, {
          autoAlpha: 0,
          y: 30,
          duration: 1.1,
          ease: "expo.out",
          scrollTrigger: { trigger: el, start: "top bottom-=40", once: true },
        });
      });
    },
    { scope: root },
  );

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(portfolio.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${portfolio.email}`;
    }
  };

  return (
    <section ref={root} id="contact" className="relative z-[1] overflow-hidden pt-24 lg:pt-36">
      <div className="v3-wrap">
        <div className="mb-10 flex items-center justify-between border-t border-v3-fg/[0.1] pt-4 font-v3mono text-[12px] text-v3-muted">
          <span>
            <span className="text-v3-accent">05</span> / Contact
          </span>
          <span className="flex items-center gap-2">
            <span className="v3-dot" /> available for work
          </span>
        </div>

        <div data-contact-fade className="mt-6 lg:mt-10">
          <h2 className="mb-4 font-v3mono text-[12px] font-normal text-v3-muted">{"// say hello"}</h2>
          <div className="flex flex-wrap items-end gap-x-6 gap-y-4">
            <a
              href={`mailto:${portfolio.email}`}
              className="v3-link break-all text-[clamp(26px,5.4vw,92px)] font-light leading-[1] tracking-[-0.04em] transition-colors hover:text-v3-accent"
            >
              {portfolio.email}
            </a>
            <button
              type="button"
              onClick={copy}
              className="mb-1 rounded-full border border-v3-fg/20 px-4 py-2 font-v3mono text-[12px] text-v3-fg/80 transition-colors hover:border-v3-accent hover:text-v3-accent"
              aria-live="polite"
            >
              {copied ? "copied ✓" : "copy"}
            </button>
          </div>
        </div>

        <div data-contact-fade className="mt-20 border-t border-v3-fg/10 pt-10">
          <div>
            <p className="font-v3mono text-[12px] text-v3-muted">{"// elsewhere"}</p>
            <ul className="mt-4 flex flex-wrap gap-x-10 gap-y-2">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target={s.href.startsWith("http") ? "_blank" : undefined}
                    rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="group inline-flex items-center gap-2 text-[20px] text-v3-fg/90"
                  >
                    <span className="v3-link">{s.label}</span>
                    <span className="text-v3-muted transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-v3-accent">
                      ↗
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <footer className="v3-wrap mt-24 flex flex-col gap-4 border-t border-v3-fg/10 py-6 font-v3mono text-[11.5px] text-v3-muted sm:flex-row sm:items-center sm:justify-between">
        <span>© {new Date().getFullYear()} Samuel Olumorin</span>
        <button
          type="button"
          onClick={() => scrollToTarget(0)}
          className="v3-link self-start text-v3-fg/80 hover:text-v3-fg sm:self-auto"
        >
          back to top ↑
        </button>
      </footer>
    </section>
  );
}
