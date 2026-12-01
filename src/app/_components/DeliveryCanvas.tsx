"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "../_lib/gsap";
import { onReady } from "../_lib/store";

/**
 * Ambient hero visual: event packets flow tenant → API → Postgres → Delivery → receivers.
 * Some deliveries fail at the receiver, turn red, travel back to the queue and get retried.
 * Plain canvas 2D, DPR aware, paused while off-screen.
 */

type Pt = { x: number; y: number };
type NodeDef = { id: string; label: string; x: number; y: number; small?: boolean };

const NODES: NodeDef[] = [
  { id: "tenant", label: "tenant", x: 0.06, y: 0.5 },
  { id: "api", label: "api", x: 0.27, y: 0.5 },
  { id: "dispatch", label: "dispatcher", x: 0.47, y: 0.2, small: true },
  { id: "pg", label: "postgres", x: 0.47, y: 0.5 },
  { id: "delivery", label: "delivery ×6", x: 0.67, y: 0.5 },
  { id: "limiter", label: "limiter", x: 0.67, y: 0.8, small: true },
  { id: "r0", label: "shop.io", x: 0.93, y: 0.2 },
  { id: "r1", label: "crm.app", x: 0.93, y: 0.4 },
  { id: "r2", label: "ledger.dev", x: 0.93, y: 0.6 },
  { id: "r3", label: "mail.co", x: 0.93, y: 0.8 },
];

const EDGES: [string, string, boolean?][] = [
  ["tenant", "api"],
  ["api", "pg"],
  ["api", "dispatch", true],
  ["dispatch", "delivery", true],
  ["pg", "delivery"],
  ["delivery", "limiter", true],
  ["delivery", "r0"],
  ["delivery", "r1"],
  ["delivery", "r2"],
  ["delivery", "r3"],
];

type Packet = {
  path: string[];
  seg: number;
  t: number;
  speed: number;
  fail: boolean;
  failed: boolean;
};

const DANGER = "255,84,112";
const FG = "236,232,225";

export default function DeliveryCanvas({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = prefersReducedMotion();
    let w = 0;
    let h = 0;
    let raf = 0;
    // Accent comes from the --v3-accent CSS variable ("R G B"); re-read when the theme changes.
    let ACCENT = "245,184,61";
    const readAccent = () => {
      const v = getComputedStyle(canvas).getPropertyValue("--v3-accent").trim();
      if (v) ACCENT = v.split(/\s+/).join(",");
    };
    readAccent();
    window.addEventListener("v3:accent", readAccent);
    let visible = false;
    let ready = false;
    let running = false;
    let last = performance.now();
    let spawnAcc = 0;
    const packets: Packet[] = [];
    const flashes = new Map<string, { t: number; ok: boolean }>();

    const pos = (id: string): Pt => {
      const n = NODES.find((n) => n.id === id)!;
      return { x: n.x * w, y: n.y * h };
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const spawn = () => {
      const r = `r${Math.floor(Math.random() * 4)}`;
      packets.push({
        path: ["tenant", "api", "pg", "delivery", r],
        seg: 0,
        t: 0,
        speed: 0.9 + Math.random() * 0.6,
        fail: Math.random() < 0.16,
        failed: false,
      });
    };

    const draw = (dt: number) => {
      ctx.clearRect(0, 0, w, h);
      const fontSize = w < 500 ? 9 : 10.5;
      ctx.font = `${fontSize}px ui-monospace, "JetBrains Mono", monospace`;
      ctx.textBaseline = "middle";

      // edges
      for (const [a, b, dashed] of EDGES) {
        const p = pos(a);
        const q = pos(b);
        ctx.beginPath();
        ctx.setLineDash(dashed ? [3, 5] : []);
        ctx.strokeStyle = `rgba(${FG},${dashed ? 0.1 : 0.13})`;
        ctx.lineWidth = 1;
        ctx.moveTo(p.x, p.y);
        if (a === "delivery" && b.startsWith("r")) {
          const mx = (p.x + q.x) / 2;
          ctx.bezierCurveTo(mx, p.y, mx, q.y, q.x, q.y);
        } else {
          ctx.lineTo(q.x, q.y);
        }
        ctx.stroke();
      }
      ctx.setLineDash([]);

      // packets
      for (let i = packets.length - 1; i >= 0; i--) {
        const pk = packets[i];
        pk.t += dt * pk.speed * (pk.failed ? 1.4 : 1);
        if (pk.t >= 1) {
          pk.t = 0;
          pk.seg += 1;
          if (pk.seg >= pk.path.length - 1) {
            const dest = pk.path[pk.path.length - 1];
            if (dest.startsWith("r")) {
              flashes.set(dest, { t: 1, ok: !pk.fail });
              if (pk.fail) {
                // bounce back to the queue as a retry
                pk.failed = true;
                pk.fail = Math.random() < 0.25;
                pk.path = [dest, "delivery", "pg"];
                pk.seg = 0;
                continue;
              }
            } else if (dest === "pg" && pk.failed) {
              // retry after "backoff"
              flashes.set("pg", { t: 1, ok: false });
              const r = `r${Math.floor(Math.random() * 4)}`;
              pk.path = ["pg", "delivery", r];
              pk.seg = 0;
              pk.failed = false;
              pk.speed *= 0.9;
              continue;
            }
            packets.splice(i, 1);
            continue;
          }
        }
        const a = pos(pk.path[pk.seg]);
        const b = pos(pk.path[pk.seg + 1]);
        let x: number;
        let y: number;
        const curved =
          (pk.path[pk.seg] === "delivery" && pk.path[pk.seg + 1].startsWith("r")) ||
          (pk.path[pk.seg].startsWith("r") && pk.path[pk.seg + 1] === "delivery");
        if (curved) {
          const t = pk.t;
          const mx = (a.x + b.x) / 2;
          const u = 1 - t;
          x = u * u * u * a.x + 3 * u * u * t * mx + 3 * u * t * t * mx + t * t * t * b.x;
          y = u * u * u * a.y + 3 * u * u * t * a.y + 3 * u * t * t * b.y + t * t * t * b.y;
        } else {
          x = a.x + (b.x - a.x) * pk.t;
          y = a.y + (b.y - a.y) * pk.t;
        }
        const col = pk.failed ? DANGER : ACCENT;
        ctx.beginPath();
        ctx.fillStyle = `rgba(${col},0.18)`;
        ctx.arc(x, y, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.fillStyle = `rgb(${col})`;
        ctx.arc(x, y, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }

      // nodes
      for (const n of NODES) {
        const p = pos(n.id);
        const flash = flashes.get(n.id);
        const size = n.small ? 5 : 7;
        if (flash) {
          flash.t -= dt * 1.6;
          if (flash.t <= 0) flashes.delete(n.id);
          else {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(${flash.ok ? ACCENT : DANGER},${flash.t * 0.8})`;
            ctx.lineWidth = 1;
            ctx.arc(p.x, p.y, size + (1 - flash.t) * 18, 0, Math.PI * 2);
            ctx.stroke();
          }
        }
        ctx.fillStyle = "#0D0D0C";
        ctx.strokeStyle = `rgba(${FG},0.45)`;
        ctx.lineWidth = 1;
        ctx.fillRect(p.x - size, p.y - size, size * 2, size * 2);
        ctx.strokeRect(p.x - size + 0.5, p.y - size + 0.5, size * 2 - 1, size * 2 - 1);
        if (flash) {
          ctx.fillStyle = `rgba(${flash.ok ? ACCENT : DANGER},${Math.max(flash.t, 0)})`;
          ctx.fillRect(p.x - size + 2, p.y - size + 2, size * 2 - 4, size * 2 - 4);
        }
        ctx.fillStyle = `rgba(${FG},0.42)`;
        const isRight = n.id.startsWith("r");
        ctx.textAlign = isRight ? "right" : "center";
        if (isRight) ctx.fillText(n.label, p.x - size - 8, p.y);
        else ctx.fillText(n.label, p.x, p.y + size + 12);
      }
    };

    const loop = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      spawnAcc += dt;
      if (spawnAcc > 0.32) {
        spawnAcc = 0;
        if (packets.length < 40) spawn();
      }
      draw(dt);
      if (visible) raf = requestAnimationFrame(loop);
      else running = false;
    };

    // Only animate once the page is revealed (not behind the preloader) and while on screen.
    const run = () => {
      if (running || !ready || !visible) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(loop);
    };

    resize();
    const ro = new ResizeObserver(() => {
      resize();
      if (reduced) draw(0);
    });
    ro.observe(canvas);

    if (reduced) {
      draw(0);
      return () => {
        ro.disconnect();
        window.removeEventListener("v3:accent", readAccent);
      };
    }

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      run();
    });
    io.observe(canvas);
    const offReady = onReady(() => {
      ready = true;
      run();
    });

    return () => {
      offReady();
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("v3:accent", readAccent);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      role="img"
      aria-label="Animated diagram of webhook events flowing from a tenant through the API, Postgres and delivery workers to receiving endpoints, with failed deliveries retried."
    />
  );
}
