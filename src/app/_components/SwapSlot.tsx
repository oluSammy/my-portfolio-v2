/** A word slot for the hero headline swap. Every character is its own span so effects can animate them. */
export default function SwapSlot({ id, word }: { id: "a" | "b"; word: string }) {
  return (
    <span data-slot={id} className="v3-serif-em relative inline-block text-v3-accent">
      <span data-layer className="inline-block whitespace-nowrap">
        {word.split("").map((c, i) => (
          <span key={i} className="inline-block">
            {c}
          </span>
        ))}
      </span>
    </span>
  );
}
