"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "../_lib/gsap";
import { getLenis, markReady } from "../_lib/store";
import LocalClock from "./LocalClock";
import Wordmark from "./Wordmark";

const SESSION_KEY = "v3-preloaded";

function alreadyPlayed() {
  try {
    return sessionStorage.getItem(SESSION_KEY) === "1";
  } catch {
    return false;
  }
}

function rememberPlayed() {
  try {
    sessionStorage.setItem(SESSION_KEY, "1");
  } catch {
    /* storage unavailable: the loader will just play again */
  }
}

export default function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useGSAP(
    () => {
      if (alreadyPlayed() || prefersReducedMotion()) {
        setDone(true);
        markReady();
        return;
      }

      const html = document.documentElement;
      html.style.overflow = "hidden";
      getLenis()?.stop();

      const counter = root.current!.querySelector<HTMLElement>("[data-count]")!;
      const state = { v: 0 };

      const finish = () => {
        html.style.overflow = "";
        getLenis()?.start();
        rememberPlayed();
        setDone(true);
      };

      gsap
        .timeline({ onComplete: finish })
        .from("[data-mark] > span", {
          yPercent: 110,
          duration: 0.9,
          stagger: 0.04,
          ease: "expo.out",
        })
        .to(
          state,
          {
            v: 100,
            duration: 1.6,
            ease: "power2.inOut",
            onUpdate: () => {
              counter.textContent = String(Math.round(state.v)).padStart(3, "0");
            },
          },
          0.1,
        )
        .to("[data-bar]", { scaleX: 1, duration: 1.6, ease: "power2.inOut" }, 0.1)
        .to("[data-mark] > span", {
          yPercent: -110,
          duration: 0.6,
          stagger: 0.025,
          ease: "power3.in",
        })
        .add(markReady, "-=0.1")
        .to(root.current, { yPercent: -100, duration: 1, ease: "expo.inOut" }, "-=0.3");
    },
    { scope: root },
  );

  if (done) return null;

  return (
    <div
      ref={root}
      data-preloader
      className="fixed inset-0 z-[70] flex flex-col bg-v3-bg"
      aria-hidden
    >
      <div className="flex flex-1 items-center justify-center overflow-hidden">
        <div data-mark className="flex overflow-hidden text-[clamp(44px,10vw,148px)] leading-none">
          <Wordmark split />
        </div>
      </div>
      <div className="v3-wrap pb-8">
        <div className="flex items-end justify-between font-v3mono text-[13px] text-v3-muted">
          <span>
            {"// loading "}
            <span data-count className="text-v3-fg tabular-nums">
              000
            </span>
            %
          </span>
          <span>
            lagos, ng <LocalClock />
          </span>
        </div>
        <div className="mt-3 h-px w-full bg-v3-fg/10">
          <div data-bar className="h-px origin-left scale-x-0 bg-v3-fg" />
        </div>
      </div>
    </div>
  );
}
