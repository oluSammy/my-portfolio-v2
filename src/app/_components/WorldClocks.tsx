"use client";

import { useEffect, useState } from "react";

type Zone = { tz: string; city: string; locale: string; fixedLabel?: string; home?: boolean };

const ZONES: Zone[] = [
  { tz: "Africa/Lagos", city: "Lagos", locale: "en-GB", fixedLabel: "WAT", home: true },
  { tz: "Europe/London", city: "London", locale: "en-GB" },
  { tz: "America/New_York", city: "New York", locale: "en-US" },
  { tz: "America/Los_Angeles", city: "San Francisco", locale: "en-US" },
];

function read(z: Zone, now: Date) {
  const parts = new Intl.DateTimeFormat(z.locale, {
    timeZone: z.tz,
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZoneName: "short",
  }).formatToParts(now);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  return {
    // Intl gives "GMT+1" for Lagos; the others switch automatically (GMT/BST, EST/EDT, PST/PDT).
    label: z.fixedLabel ?? get("timeZoneName"),
    time: `${get("hour").replace(/^24$/, "00")}:${get("minute")}`,
  };
}

/** Home time (WAT) plus three major hubs. Placeholder on the server to avoid hydration mismatch. */
export default function WorldClocks() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const id = window.setInterval(() => setNow(new Date()), 15_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <ul className="flex flex-wrap items-center gap-x-5 gap-y-2" aria-label="Current time in four time zones">
      {ZONES.map((z) => {
        const r = now ? read(z, now) : { label: z.fixedLabel ?? "···", time: "--:--" };
        return (
          <li
            key={z.tz}
            title={z.city}
            className={`flex items-center gap-2 tabular-nums ${z.home ? "text-v3-fg" : "text-v3-muted"}`}
          >
            {z.home && <span className="v3-dot !h-1.5 !w-1.5" aria-hidden />}
            <span className={z.home ? "text-v3-accent" : "text-v3-dim"}>{r.label}</span>
            <span>{r.time}</span>
            <span className="sr-only">{z.city}</span>
          </li>
        );
      })}
    </ul>
  );
}
