"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "../_lib/gsap";

const SRC = "/olumorin-samuel.JPG";
const FOCUS_Y = 0.45; // matches object-position 50% 45%
const MAX_PIXEL = 56;

/**
 * Portrait, fig. 01.
 * - Scroll: starts as coarse grayscale pixel blocks and resolves to the sharp photo, with a scan line.
 * - Pointer: a soft spotlight reveals the full-colour photo under the cursor (tap on touch).
 * - Slow parallax, crop marks, live resolution readout.
 */
export default function Portrait() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    (_, contextSafe) => {
      const fig = root.current!;
      const canvas = fig.querySelector<HTMLCanvasElement>("[data-pixel]")!;
      const scan = fig.querySelector<HTMLElement>("[data-scan]")!;
      const res = fig.querySelector<HTMLElement>("[data-res]")!;
      const color = fig.querySelector<HTMLElement>("[data-color]")!;
      const reduced = prefersReducedMotion();

      /* ── Colour spotlight ── */
      const spot = { x: 50, y: 45, r: 0 };
      const paint = () => {
        const g = `radial-gradient(circle at ${spot.x}% ${spot.y}%, #000 ${spot.r * 0.45}px, transparent ${spot.r}px)`;
        color.style.maskImage = g;
        color.style.webkitMaskImage = g;
      };
      paint();
      const rTo = gsap.quickTo(spot, "r", { duration: 0.7, ease: "power3.out", onUpdate: paint });
      const xTo = gsap.quickTo(spot, "x", { duration: 0.45, ease: "power3.out", onUpdate: paint });
      const yTo = gsap.quickTo(spot, "y", { duration: 0.45, ease: "power3.out", onUpdate: paint });

      const setPos = (e: PointerEvent) => {
        const b = fig.getBoundingClientRect();
        xTo(((e.clientX - b.left) / b.width) * 100);
        yTo(((e.clientY - b.top) / b.height) * 100);
      };
      const radius = () => fig.getBoundingClientRect().width * 0.42;
      const enter = contextSafe!((e: PointerEvent) => {
        if (e.pointerType !== "mouse") return;
        setPos(e);
        rTo(radius());
      });
      const move = contextSafe!((e: PointerEvent) => {
        if (e.pointerType === "mouse") setPos(e);
      });
      const leave = contextSafe!(() => rTo(0));
      let tapTimer = 0;
      const tap = contextSafe!((e: PointerEvent) => {
        if (e.pointerType === "mouse") return;
        setPos(e);
        rTo(radius());
        window.clearTimeout(tapTimer);
        tapTimer = window.setTimeout(() => rTo(0), 1600);
      });
      fig.addEventListener("pointerenter", enter);
      fig.addEventListener("pointermove", move);
      fig.addEventListener("pointerleave", leave);
      fig.addEventListener("pointerdown", tap);

      const cleanupPointer = () => {
        window.clearTimeout(tapTimer);
        fig.removeEventListener("pointerenter", enter);
        fig.removeEventListener("pointermove", move);
        fig.removeEventListener("pointerleave", leave);
        fig.removeEventListener("pointerdown", tap);
      };

      if (reduced) {
        canvas.style.display = "none";
        scan.style.display = "none";
        res.textContent = "1:1";
        return cleanupPointer;
      }

      /* ── Parallax ── */
      gsap.fromTo(
        "[data-media]",
        { yPercent: -6, scale: 1.14 },
        {
          yPercent: 6,
          ease: "none",
          scrollTrigger: { trigger: fig, start: "top bottom", end: "bottom top", scrub: true },
        },
      );

      /* ── Pixel resolve ── */
      const ctx = canvas.getContext("2d")!;
      const small = document.createElement("canvas");
      const sctx = small.getContext("2d", { willReadFrequently: true })!;
      const img = new window.Image();
      img.decoding = "async";
      // The pixel effect only needs a small copy: use Next's optimised (resized, WebP) version,
      // and only fetch it once the portrait is getting close to the viewport.
      ScrollTrigger.create({
        trigger: fig,
        start: "top bottom+=800",
        once: true,
        onEnter: () => {
          img.src = `/_next/image?url=${encodeURIComponent(SRC)}&w=640&q=75`;
        },
      });
      let loaded = false;
      let current = MAX_PIXEL;

      const draw = (pixel: number) => {
        if (!loaded) return;
        const w = canvas.clientWidth;
        const h = canvas.clientHeight;
        if (!w || !h) return;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        if (canvas.width !== Math.round(w * dpr)) {
          canvas.width = Math.round(w * dpr);
          canvas.height = Math.round(h * dpr);
        }

        // object-fit: cover crop
        const ir = img.naturalWidth / img.naturalHeight;
        const cr = w / h;
        let sw = img.naturalWidth;
        let sh = img.naturalHeight;
        let sx = 0;
        let sy = 0;
        if (ir > cr) {
          sw = sh * cr;
          sx = (img.naturalWidth - sw) / 2;
        } else {
          sh = sw / cr;
          sy = (img.naturalHeight - sh) * FOCUS_Y;
        }

        const cols = Math.max(1, Math.round(w / pixel));
        const rows = Math.max(1, Math.round(h / pixel));
        small.width = cols;
        small.height = rows;
        sctx.drawImage(img, sx, sy, sw, sh, 0, 0, cols, rows);

        // grayscale + a touch of contrast (manual: canvas filters aren't supported everywhere)
        const data = sctx.getImageData(0, 0, cols, rows);
        const d = data.data;
        for (let i = 0; i < d.length; i += 4) {
          const l = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
          const c = Math.max(0, Math.min(255, (l - 128) * 1.12 + 128));
          d[i] = d[i + 1] = d[i + 2] = c;
        }
        sctx.putImageData(data, 0, 0);

        ctx.imageSmoothingEnabled = false;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(small, 0, 0, canvas.width, canvas.height);

        // faint grid between blocks while still coarse
        if (pixel > 6) {
          ctx.strokeStyle = "rgba(13,13,12,0.35)";
          ctx.lineWidth = 1;
          ctx.beginPath();
          const cw = canvas.width / cols;
          const rh = canvas.height / rows;
          for (let x = 1; x < cols; x++) {
            ctx.moveTo(Math.round(x * cw) + 0.5, 0);
            ctx.lineTo(Math.round(x * cw) + 0.5, canvas.height);
          }
          for (let y = 1; y < rows; y++) {
            ctx.moveTo(0, Math.round(y * rh) + 0.5);
            ctx.lineTo(canvas.width, Math.round(y * rh) + 0.5);
          }
          ctx.stroke();
        }
      };

      const state = { p: 0 };
      const render = () => {
        const p = state.p;
        // ease the pixel size so most of the resolving happens late
        const pixel = Math.max(1, MAX_PIXEL * Math.pow(1 - p, 2.2));
        const stepped = pixel > 2 ? Math.round(pixel / 2) * 2 : pixel;
        if (stepped !== current) {
          current = stepped;
          draw(stepped);
        }
        canvas.style.opacity = p >= 0.98 ? "0" : "1";
        res.textContent = p >= 0.98 ? "1:1" : `${String(Math.round(pixel)).padStart(2, "0")}px`;
        scan.style.transform = `translateY(${p * fig.clientHeight}px)`;
        scan.style.opacity = p > 0.02 && p < 0.98 ? "1" : "0";
      };

      img.onload = () => {
        loaded = true;
        current = -1;
        render();
      };

      gsap.to(state, {
        p: 1,
        ease: "none",
        onUpdate: render,
        scrollTrigger: { trigger: fig, start: "top 85%", end: "center 45%", scrub: 0.4 },
      });

      const ro = new ResizeObserver(() => {
        current = -1;
        render();
      });
      ro.observe(canvas);

      return () => {
        cleanupPointer();
        ro.disconnect();
      };
    },
    { scope: root },
  );

  const corner = "pointer-events-none absolute h-3.5 w-3.5 border-v3-fg/70";

  return (
    <figure
      ref={root}
      data-cursor-hide
      className="group relative aspect-[4/5] w-full max-w-[420px] touch-manipulation select-none overflow-hidden rounded-[4px] bg-v3-bg2"
    >
      {/* Media (parallax target) */}
      <div data-media className="absolute inset-0 will-change-transform">
        <Image
          src={SRC}
          alt="Samuel Olumorin sitting at a café table with a coffee"
          fill
          sizes="(min-width: 1024px) 30vw, 90vw"
          className="object-cover object-[50%_45%] contrast-[1.08] grayscale"
          priority={false}
        />
        <div data-color className="absolute inset-0" aria-hidden>
          <Image
            src={SRC}
            alt=""
            fill
            sizes="(min-width: 1024px) 30vw, 90vw"
            className="object-cover object-[50%_45%] saturate-[1.15]"
          />
        </div>
        <canvas data-pixel className="absolute inset-0 h-full w-full transition-opacity duration-500" aria-hidden />
      </div>

      {/* Scan line */}
      <div
        data-scan
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-v3-accent opacity-0 shadow-[0_0_18px_2px_rgb(var(--v3-accent)/0.55)]"
      />

      {/* Vignette for legibility */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(13,13,12,0.35),transparent_22%,transparent_70%,rgba(13,13,12,0.65))]"
      />

      {/* Crop marks */}
      <span aria-hidden className={`${corner} left-3 top-3 border-l border-t`} />
      <span aria-hidden className={`${corner} right-3 top-3 border-r border-t`} />
      <span aria-hidden className={`${corner} bottom-3 left-3 border-b border-l`} />
      <span aria-hidden className={`${corner} bottom-3 right-3 border-b border-r`} />

      {/* Readouts */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-7 top-6 flex items-center justify-between font-v3mono text-[10px] uppercase tracking-[0.08em] text-v3-fg/80"
      >
        <span className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-v3-accent" /> fig. 01
        </span>
        <span>
          res <span data-res className="tabular-nums text-v3-accent">{MAX_PIXEL}px</span>
        </span>
      </div>
      <figcaption className="pointer-events-none absolute inset-x-7 bottom-6 flex items-end justify-between font-v3mono text-[10px] uppercase tracking-[0.08em] text-v3-fg/80">
        <span>Samuel Olumorin</span>
        <span className="hidden text-v3-fg/50 transition-colors group-hover:text-v3-accent [@media(pointer:fine)]:inline">
          {"// hover for colour"}
        </span>
      </figcaption>
    </figure>
  );
}
