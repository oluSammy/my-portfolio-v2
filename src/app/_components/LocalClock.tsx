"use client";

import { useEffect, useState } from "react";

const fmt = () =>
  new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "Africa/Lagos",
  }).format(new Date());

/** Live Lagos time. Renders a placeholder on the server to avoid hydration mismatch. */
export default function LocalClock({ suffix = "WAT" }: { suffix?: string }) {
  const [time, setTime] = useState("--:--");

  useEffect(() => {
    setTime(fmt());
    const id = window.setInterval(() => setTime(fmt()), 15_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className="tabular-nums">
      {time} {suffix}
    </span>
  );
}
