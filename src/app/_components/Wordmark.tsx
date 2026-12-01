const parts: { text: string; className: string }[] = [
  { text: "/*", className: "font-v3mono font-normal text-v3-dim" },
  { text: "s", className: "v3-serif-em text-v3-accent" },
  { text: "*/", className: "font-v3mono font-normal text-v3-dim" },
  { text: "olumorin", className: "font-medium tracking-[-0.04em] text-v3-fg" },
];

/** `/*s*\/olumorin`. With `split`, every character is its own span (for staggered reveals). */
export default function Wordmark({ split = false }: { split?: boolean }) {
  if (!split) {
    return (
      <span className="inline-flex items-baseline" aria-label="Samuel Olumorin">
        {parts.map((p) => (
          <span key={p.text} className={p.className} aria-hidden>
            {p.text}
          </span>
        ))}
      </span>
    );
  }

  return (
    <>
      {parts.flatMap((p) =>
        p.text.split("").map((ch, i) => (
          <span key={`${p.text}-${i}`} className={`inline-block ${p.className}`}>
            {ch}
          </span>
        )),
      )}
    </>
  );
}
