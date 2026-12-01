"use client";

import { useEffect, useState } from "react";
import Wordmark from "./Wordmark";
import { scrollToTarget } from "../_lib/store";

const links = [
  { href: "#about", label: "About", n: "01" },
  { href: "#work", label: "Work", n: "02" },
  { href: "#experience", label: "Experience", n: "03" },
  { href: "#contact", label: "Contact", n: "05" },
];

export default function Header() {
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    // Mirror state in locals so React only re-renders when a value actually flips,
    // and read the scroll position at most once per frame.
    let curScrolled = false;
    let curHidden = false;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const s = y > 40;
      if (s !== curScrolled) setScrolled((curScrolled = s));
      if (Math.abs(y - last) > 6) {
        const h = y > last && y > 400;
        if (h !== curHidden) setHidden((curHidden = h));
        last = y;
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const go = (href: string) => {
    setOpen(false);
    scrollToTarget(href);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[transform,background-color,border-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          hidden && !open ? "-translate-y-full" : "translate-y-0"
        } ${
          scrolled || open
            ? "border-b border-v3-fg/[0.07] bg-v3-bg"
            : "border-b border-transparent"
        }`}
      >
        <div className="v3-wrap flex h-[72px] items-center justify-between gap-6">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              go("#top");
            }}
            className="text-[22px] leading-none"
          >
            <Wordmark />
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-9 lg:flex">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={(e) => {
                  e.preventDefault();
                  go(l.href);
                }}
                className="group flex items-start gap-1 text-[15px] text-v3-fg/80 transition-colors hover:text-v3-fg"
              >
                <span className="v3-link pb-0.5">{l.label}</span>
                <sup className="font-v3mono text-[9px] text-v3-dim transition-colors group-hover:text-v3-accent">
                  {l.n}
                </sup>
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <span className="hidden items-center gap-2.5 rounded-full border border-v3-fg/10 px-3.5 py-1.5 font-v3mono text-[11px] uppercase tracking-[0.08em] text-v3-muted md:flex">
              <span className="v3-dot" />
              Available for work
            </span>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                go("#contact");
              }}
              className="hidden rounded-full border border-v3-accent px-4 py-1.5 text-[14px] text-v3-accent transition-colors duration-300 hover:bg-v3-accent hover:text-v3-bg sm:inline-block"
            >
              Get in touch
            </a>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="v3-menu"
              className="font-v3mono text-[12px] uppercase tracking-[0.1em] text-v3-fg lg:hidden"
            >
              {open ? "// close" : "// menu"}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile index overlay */}
      <div
        id="v3-menu"
        className={`fixed inset-0 z-40 bg-v3-bg transition-[clip-path] duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] lg:hidden ${
          open ? "[clip-path:inset(0_0_0_0)]" : "pointer-events-none [clip-path:inset(0_0_100%_0)]"
        }`}
        aria-hidden={!open}
      >
        <nav aria-label="Index" className="v3-wrap flex h-full flex-col justify-center pt-[72px]">
          <p className="mb-6 font-v3mono text-[12px] text-v3-muted">{"// index"}</p>
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              tabIndex={open ? 0 : -1}
              onClick={(e) => {
                e.preventDefault();
                go(l.href);
              }}
              className="flex items-baseline justify-between border-b border-v3-fg/10 py-4"
            >
              <span className="v3-display text-[clamp(44px,13vw,80px)]">{l.label}</span>
              <span className="font-v3mono text-[12px] text-v3-dim">{l.n}</span>
            </a>
          ))}
          <div className="mt-10 flex items-center gap-2.5 font-v3mono text-[11px] uppercase tracking-[0.08em] text-v3-muted">
            <span className="v3-dot" /> Available for work
          </div>
        </nav>
      </div>
    </>
  );
}
