"use client";

import { useEffect, useRef, useState } from "react";
import { webhookProject } from "@/data/webhookProject";

/**
 * Poster that swaps in the Google Drive player the first time the section scrolls into view
 * (or on click, whichever comes first). Drive's player has no autoplay, so playback itself
 * still starts from its own play button.
 */
export default function VideoFacade() {
  const root = useRef<HTMLDivElement>(null);
  const [play, setPlay] = useState(false);
  const { videoEmbed, video } = webhookProject.links;

  useEffect(() => {
    const el = root.current;
    if (!el || play) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPlay(true);
          io.disconnect();
        }
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [play]);

  return (
    <div
      ref={root}
      className="relative aspect-video w-full overflow-hidden rounded-lg border border-v3-fg/10 bg-[#0A0A09]"
    >
      {play ? (
        <iframe
          src={videoEmbed}
          title="Webhook delivery system: video walkthrough"
          allow="autoplay; fullscreen"
          className="absolute inset-0 h-full w-full"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlay(true)}
          className="group absolute inset-0 flex h-full w-full flex-col justify-between p-5 text-left sm:p-8"
          aria-label="Play the video walkthrough"
        >
          {/* backdrop */}
          <span
            aria-hidden
            className="absolute inset-0 opacity-60"
            style={{ background: "radial-gradient(60% 80% at 70% 40%, rgb(var(--v3-accent) / 0.12), transparent 70%)" }}
          />
          <span
            aria-hidden
            className="absolute inset-0 opacity-[0.35] [background-image:linear-gradient(rgba(236,232,225,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(236,232,225,0.06)_1px,transparent_1px)] [background-size:40px_40px]"
          />

          <span className="relative flex items-center justify-between font-v3mono text-[11px] text-v3-muted">
            <span>demo.mp4</span>
            <span>walkthrough · architecture · live dashboard</span>
          </span>

          <span className="relative flex items-end justify-between gap-6">
            <span className="v3-display max-w-[14ch] text-[clamp(30px,4.4vw,72px)]">
              Watch the <span className="v3-serif-em text-v3-accent">walkthrough</span>
            </span>
            <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-v3-accent text-v3-bg transition-transform duration-500 group-hover:scale-110 sm:h-24 sm:w-24">
              <svg viewBox="0 0 24 24" className="ml-1 h-6 w-6 sm:h-8 sm:w-8" fill="currentColor" aria-hidden>
                <path d="M7 4.5v15l13-7.5z" />
              </svg>
            </span>
          </span>
        </button>
      )}
      <a
        href={video}
        target="_blank"
        rel="noopener noreferrer"
        className="sr-only focus:not-sr-only focus:absolute focus:right-3 focus:top-3 focus:rounded focus:bg-v3-bg focus:px-2 focus:py-1 focus:text-[12px]"
      >
        Open the video in Google Drive
      </a>
    </div>
  );
}
