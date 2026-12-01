"use client";

import { useEffect, useState } from "react";

const states = [
  { label: "CLOSED", cls: "border-v3-accent/50 text-v3-accent" },
  { label: "OPEN", cls: "border-v3-danger/60 text-v3-danger" },
  { label: "HALF-OPEN", cls: "border-v3-fg/40 text-v3-fg" },
];

/** Cycles through the circuit breaker's states. */
export default function BreakerChip() {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setI((v) => (v + 1) % states.length), 1600);
    return () => window.clearInterval(id);
  }, []);

  const s = states[i];
  return (
    <span
      className={`inline-flex min-w-[96px] justify-center rounded-full border px-2.5 py-1 font-v3mono text-[10.5px] transition-colors duration-500 ${s.cls}`}
      aria-label="Circuit breaker states: closed, open, half-open"
    >
      {s.label}
    </span>
  );
}
