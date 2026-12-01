"use client";

import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "../_lib/gsap";

/** Small accent dot that trails the pointer and grows over interactive elements. Fine pointers only. */
export default function Cursor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!window.matchMedia("(pointer: fine)").matches || prefersReducedMotion()) return;

    const xTo = gsap.quickTo(el, "x", { duration: 0.35, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.35, ease: "power3.out" });

    const move = (e: PointerEvent) => {
      const target = e.target instanceof Element ? e.target : null;
      // Elements with their own pointer effect (e.g. the portrait spotlight) hide the dot.
      el.style.opacity = target?.closest("[data-cursor-hide]") ? "0" : "1";
      xTo(e.clientX);
      yTo(e.clientY);
      const interactive = target?.closest("a, button, [data-cursor]");
      el.dataset.hover = interactive ? "true" : "false";
    };
    const leave = () => {
      el.style.opacity = "0";
    };

    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, []);

  return <div ref={ref} className="v3-cursor" aria-hidden />;
}
