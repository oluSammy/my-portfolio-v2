"use client";

// Effects that swap the word inside a SwapSlot (see _components/SwapSlot.tsx).
// Each adds its tweens to the given timeline starting at `at`, and cleans up after itself.

import { gsap } from "./gsap";

type Tl = gsap.core.Timeline;

export const SWAP_MODES = ["roll", "flap", "scramble", "pixel", "wipe", "cross"] as const;
export type SwapMode = (typeof SWAP_MODES)[number];

const layerOf = (slot: HTMLElement) => slot.querySelector<HTMLElement>("[data-layer]")!;

export function makeLayer(word: string) {
  const layer = document.createElement("span");
  layer.dataset.layer = "";
  layer.className = "inline-block whitespace-nowrap";
  for (const ch of word) {
    const c = document.createElement("span");
    c.className = "inline-block";
    c.textContent = ch;
    layer.appendChild(c);
  }
  return layer;
}

/** Adds the incoming layer on top of the old one and locks the slot's current width. */
function begin(slot: HTMLElement, word: string) {
  const old = layerOf(slot);
  const w0 = slot.offsetWidth;
  const pad = w0 - old.offsetWidth; // the italic's right padding
  const next = makeLayer(word);
  Object.assign(next.style, { position: "absolute", left: "0", top: "0" });
  slot.appendChild(next);
  const w1 = next.offsetWidth + pad;
  slot.style.width = `${w0}px`;
  return { old, next, w0, w1 };
}

function end(slot: HTMLElement, old: HTMLElement, next: HTMLElement) {
  old.remove();
  next.style.cssText = "";
  slot.style.width = "";
  gsap.set(next.children, { clearProps: "all" });
}

/* A · letters roll out and in; dir 1 = old leaves upward, -1 = downward */
export function roll(slot: HTMLElement, word: string, tl: Tl, at = 0, dir: 1 | -1 = 1) {
  const { old, next, w1 } = begin(slot, word);
  tl.to(
    old.children,
    { yPercent: -dir * 170, opacity: 0, filter: "blur(8px)", duration: 0.75, stagger: 0.03, ease: "expo.in" },
    at,
  )
    .fromTo(
      next.children,
      { yPercent: dir * 170, opacity: 0, filter: "blur(8px)" },
      { yPercent: 0, opacity: 1, filter: "blur(0px)", duration: 1.1, stagger: 0.035, ease: "expo.out" },
      at + 0.45,
    )
    .to(slot, { width: w1, duration: 1.2, ease: "expo.inOut" }, at + 0.15)
    .add(() => end(slot, old, next));
}

/* B · split-flap departure board */
export function flap(slot: HTMLElement, word: string, tl: Tl, at = 0) {
  const { old, next, w1 } = begin(slot, word);
  gsap.set([...old.children, ...next.children], { transformPerspective: 500, transformOrigin: "50% 55%" });
  tl.to(old.children, { rotationX: 90, opacity: 0, duration: 0.32, stagger: 0.045, ease: "power2.in" }, at)
    .fromTo(
      next.children,
      { rotationX: -90, opacity: 0 },
      { rotationX: 0, opacity: 1, duration: 0.6, stagger: 0.045, ease: "back.out(2)" },
      at + 0.28,
    )
    .to(slot, { width: w1, duration: 0.9, ease: "power3.inOut" }, at + 0.1)
    .add(() => end(slot, old, next));
}

/* C · scramble / decode */
const GLYPHS = "abcdefghijklmnopqrstuvwxyz";
export function scramble(slot: HTMLElement, word: string, tl: Tl, at = 0) {
  const layer = layerOf(slot);
  const from = layer.textContent ?? "";
  const len = Math.max(from.length, word.length);
  const state = { p: 0 };
  let frame = 0;
  let cache = "";
  tl.to(
    state,
    {
      p: 1,
      duration: 1.3,
      ease: "none",
      onUpdate: () => {
        frame++;
        if (frame % 3 !== 0 && cache) return; // change glyphs every 3rd frame so it reads, not flickers
        let s = "";
        for (let i = 0; i < len; i++) {
          const settle = 0.35 + (i / len) * 0.6;
          const leave = (i / len) * 0.25;
          if (state.p >= settle) s += word[i] ?? "";
          else if (state.p < leave) s += from[i] ?? "";
          else if (i < word.length || state.p < 0.5) s += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        }
        cache = s;
        layer.textContent = s;
      },
      onComplete: () => {
        layer.replaceWith(makeLayer(word));
      },
    },
    at,
  );
}

/* D · pixel dissolve: lime blocks cover the old word, then fall away revealing the new one */
export function pixel(slot: HTMLElement, word: string, tl: Tl, at = 0) {
  const { old, next, w0, w1 } = begin(slot, word);
  next.style.opacity = "0";
  const H = slot.offsetHeight * 1.2;
  const W = Math.max(w0, w1);
  const cell = Math.max(8, Math.round(H / 8));
  const cols = Math.ceil(W / cell);
  const rows = Math.ceil(H / cell);
  const grid = document.createElement("span");
  Object.assign(grid.style, {
    position: "absolute",
    left: "0",
    top: `${-slot.offsetHeight * 0.06}px`,
    width: `${cols * cell}px`,
    height: `${rows * cell}px`,
    display: "grid",
    gridTemplateColumns: `repeat(${cols}, ${cell}px)`,
    pointerEvents: "none",
  });
  const cells: HTMLElement[] = [];
  for (let i = 0; i < cols * rows; i++) {
    const c = document.createElement("span");
    c.style.background = "rgb(var(--v3-accent))";
    c.style.opacity = "0";
    grid.appendChild(c);
    cells.push(c);
  }
  slot.appendChild(grid);

  tl.to(cells, { opacity: 1, duration: 0.01, stagger: { amount: 0.55, from: "random" } }, at)
    .add(() => {
      old.style.opacity = "0";
      next.style.opacity = "1";
    }, at + 0.6)
    .to(slot, { width: w1, duration: 0.5, ease: "power3.inOut" }, at + 0.6)
    .to(cells, { opacity: 0, duration: 0.01, stagger: { amount: 0.65, from: "random" } }, at + 0.75)
    .add(() => {
      grid.remove();
      end(slot, old, next);
    });
}

/* E · wipe: a lime bar sweeps across, the word changes underneath, the bar exits the other side */
export function wipe(slot: HTMLElement, word: string, tl: Tl, at = 0) {
  const { old, next, w1 } = begin(slot, word);
  next.style.opacity = "0";
  const bar = document.createElement("span");
  Object.assign(bar.style, {
    position: "absolute",
    left: "-0.04em",
    right: "-0.04em",
    top: "4%",
    bottom: "-8%",
    background: "rgb(var(--v3-accent))",
    transformOrigin: "left center",
    transform: "scaleX(0)",
    pointerEvents: "none",
  });
  slot.appendChild(bar);
  tl.to(bar, { scaleX: 1, duration: 0.55, ease: "expo.inOut" }, at)
    .add(() => {
      old.style.opacity = "0";
      next.style.opacity = "1";
      bar.style.transformOrigin = "right center";
    }, at + 0.55)
    .to(slot, { width: w1, duration: 0.55, ease: "expo.inOut" }, at + 0.45)
    .to(bar, { scaleX: 0, duration: 0.6, ease: "expo.inOut" }, at + 0.65)
    .add(() => {
      bar.remove();
      end(slot, old, next);
    });
}

/* F · cross-over: the two words physically trade places, curving past each other.
   Sets up synchronously, so call it with at = 0 on a fresh timeline. */
export function cross(slotA: HTMLElement, slotB: HTMLElement, tl: Tl, at = 0) {
  const la = layerOf(slotA);
  const lb = layerOf(slotB);
  const lines = [slotA.closest<HTMLElement>(".v3-line"), slotB.closest<HTMLElement>(".v3-line")];

  // Where each word sits now, in normal flow.
  const ra = la.getBoundingClientRect();
  const rb = lb.getBoundingClientRect();
  const padA = slotA.offsetWidth - la.offsetWidth;
  const padB = slotB.offsetWidth - lb.offsetWidth;
  const wa = la.offsetWidth;
  const wb = lb.offsetWidth;

  // Take both words out of flow (slots keep their width) so the slots can resize independently.
  lines.forEach((l) => l && (l.style.overflow = "visible"));
  slotA.style.width = `${slotA.offsetWidth}px`;
  slotB.style.width = `${slotB.offsetWidth}px`;
  for (const l of [la, lb]) Object.assign(l.style, { position: "absolute", left: "0", top: "0" });
  la.style.zIndex = "2";

  // Absolute positioning moves the words' origin (an empty inline-block sits on the baseline),
  // so measure again and express everything relative to the new origin.
  const a0 = la.getBoundingClientRect();
  const b0 = lb.getBoundingClientRect();
  const aStart = { x: ra.left - a0.left, y: ra.top - a0.top };
  const aEnd = { x: rb.left - a0.left, y: rb.top - a0.top };
  const bStart = { x: rb.left - b0.left, y: rb.top - b0.top };
  const bEnd = { x: ra.left - b0.left, y: ra.top - b0.top };
  gsap.set(la, aStart);
  gsap.set(lb, bStart);

  // Sideways swing so the words pass each other instead of colliding mid-way.
  const bump = Math.max(wa, wb) * 0.28;
  const mid = (s: number, e: number) => (s + e) / 2;

  // Top word travels down, swinging right and passing in front.
  tl.to(
    la,
    {
      keyframes: {
        x: [aStart.x, mid(aStart.x, aEnd.x) + bump, aEnd.x],
        y: [aStart.y, mid(aStart.y, aEnd.y), aEnd.y],
        scale: [1, 1.08, 1],
        easeEach: "sine.inOut",
      },
      duration: 1.25,
      ease: "power2.inOut",
    },
    at,
  )
    // Bottom word travels up, swinging left and passing behind.
    .to(
      lb,
      {
        keyframes: {
          x: [bStart.x, mid(bStart.x, bEnd.x) - bump, bEnd.x],
          y: [bStart.y, mid(bStart.y, bEnd.y), bEnd.y],
          scale: [1, 0.86, 1],
          opacity: [1, 0.35, 1],
          easeEach: "sine.inOut",
        },
        duration: 1.25,
        ease: "power2.inOut",
      },
      at,
    )
    .to(slotA, { width: wb + padA, duration: 1.1, ease: "expo.inOut" }, at + 0.05)
    .to(slotB, { width: wa + padB, duration: 1.1, ease: "expo.inOut" }, at + 0.05)
    .add(() => {
      for (const l of [la, lb]) {
        l.style.cssText = "";
        gsap.set(l, { clearProps: "all" });
      }
      slotA.replaceChildren(lb);
      slotB.replaceChildren(la);
      slotA.style.width = "";
      slotB.style.width = "";
      lines.forEach((l) => l && (l.style.overflow = ""));
    });
}

/** Runs one swap of both slots with the chosen effect. */
export function swapWords(mode: SwapMode, a: HTMLElement, b: HTMLElement, wordA: string, wordB: string) {
  const tl = gsap.timeline();
  switch (mode) {
    case "roll":
      roll(a, wordA, tl, 0, 1);
      roll(b, wordB, tl, 0.08, -1);
      break;
    case "flap":
      flap(a, wordA, tl, 0);
      flap(b, wordB, tl, 0.12);
      break;
    case "scramble":
      scramble(a, wordA, tl, 0);
      scramble(b, wordB, tl, 0.1);
      break;
    case "pixel":
      pixel(a, wordA, tl, 0);
      pixel(b, wordB, tl, 0.1);
      break;
    case "wipe":
      wipe(a, wordA, tl, 0);
      wipe(b, wordB, tl, 0.12);
      break;
    case "cross":
      cross(a, b, tl, 0);
      break;
  }
  return tl;
}
