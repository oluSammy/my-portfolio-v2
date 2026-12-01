"use client";

import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "../../_lib/gsap";

type Line = { text: string; tone?: "cmd" | "ok" | "bad" | "dim" | "fg" };

const lines: Line[] = [
  { text: "$ curl -X POST $WDS/api/events \\", tone: "cmd" },
  { text: "    -H 'Idempotency-Key: ord_8812' \\", tone: "cmd" },
  { text: "    -d '{\"type\":\"order.paid\",\"data\":{…}}'", tone: "cmd" },
  { text: "← 202 Accepted  evt_7hQ2  18ms", tone: "fg" },
  { text: "" },
  { text: "// deliveries", tone: "dim" },
  { text: "→ shop.io/hooks      200  41ms   ✓ attempt 1", tone: "ok" },
  { text: "→ crm.app/in         503  retry in 47s", tone: "bad" },
  { text: "→ ledger.dev/events  200  36ms   ✓ attempt 1", tone: "ok" },
  { text: "→ crm.app/in         200  38ms   ✓ attempt 2", tone: "ok" },
  { text: "" },
  { text: "headers  webhook-id · webhook-timestamp", tone: "dim" },
  { text: "         webhook-signature  v1,K3a9…", tone: "dim" },
];

const tone = {
  cmd: "text-v3-fg",
  ok: "text-v3-accent",
  bad: "text-v3-danger",
  dim: "text-v3-muted",
  fg: "text-v3-fg",
};

/** Faux terminal that "plays" a request and its deliveries when scrolled into view. */
export default function Terminal() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.from("[data-tline]", {
        autoAlpha: 0,
        x: -6,
        duration: 0.35,
        stagger: 0.16,
        ease: "power2.out",
        scrollTrigger: { trigger: root.current, start: "top 75%", once: true },
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="overflow-hidden rounded-lg border border-v3-fg/10 bg-[#0A0A09]">
      <div className="flex items-center justify-between border-b border-v3-fg/10 px-4 py-2.5">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-v3-fg/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-v3-fg/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-v3-fg/15" />
        </div>
        <span className="font-v3mono text-[10.5px] text-v3-dim">zsh · wds</span>
      </div>
      <pre className="overflow-x-auto p-5 font-v3mono text-[11.5px] leading-[1.85] sm:text-[12.5px]">
        {lines.map((l, i) => (
          <div key={i} data-tline className={l.tone ? tone[l.tone] : undefined}>
            {l.text || " "}
          </div>
        ))}
        <span className="inline-block h-[1.1em] w-[0.55em] translate-y-[3px] animate-pulse bg-v3-accent" />
      </pre>
    </div>
  );
}
