import type { NodeId } from "@/data/webhookProject";

// SVG presentation attributes can't read CSS variables, so accent colours go through `style`.
const ACCENT = "rgb(var(--v3-accent))";

const W = 130;
const H = 52;

export const NODE_META: Record<NodeId, { x: number; y: number; label: string; sub: string }> = {
  client: { x: 20, y: 184, label: "Tenant code", sub: "api key" },
  api: { x: 190, y: 184, label: "API Worker", sub: "ingest · auth" },
  creator: { x: 360, y: 40, label: "Creator", sub: "worker · rpc" },
  dispatcher: { x: 360, y: 184, label: "Dispatcher", sub: "durable object" },
  delivery: { x: 530, y: 184, label: "Delivery ×6", sub: "worker · rpc" },
  receiver: { x: 700, y: 184, label: "Receivers", sub: "tenants' endpoints" },
  db: { x: 360, y: 330, label: "Postgres", sub: "neon · the queue" },
  limiter: { x: 530, y: 330, label: "Limiter", sub: "do · per endpoint" },
};

export const EDGE_PATHS: Record<string, string> = {
  "client-api": "M150 210 H190",
  "api-dispatcher": "M320 210 H360",
  "api-db": "M255 236 V356 H360",
  "dispatcher-creator": "M425 184 V92",
  "creator-db": "M360 66 H340 V345 H360",
  "dispatcher-delivery": "M490 210 H530",
  "dispatcher-db": "M425 236 V330",
  "delivery-db": "M545 236 V300 H460 V330",
  "delivery-limiter": "M610 236 V330",
  "delivery-receiver": "M660 210 H700",
};

type Props = {
  activeNodes: NodeId[];
  activeEdges: string[];
  stepKey: string;
  className?: string;
};

/** Hand-drawn system diagram; the active step's nodes and edges light up with a travelling packet. */
export default function ArchitectureDiagram({ activeNodes, activeEdges, stepKey, className = "" }: Props) {
  return (
    <svg
      viewBox="0 0 850 400"
      className={className}
      role="img"
      aria-label="System diagram: tenant code calls the API Worker, which stores events in Postgres and wakes the Dispatcher Durable Object. The Dispatcher runs the Creator and six Delivery runs; Delivery asks a per-endpoint Limiter before sending signed requests to receivers."
    >
      <defs>
        <pattern id="v3-dots" width="20" height="20" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="1" fill="rgba(236,232,225,0.06)" />
        </pattern>
      </defs>
      <rect width="850" height="400" fill="url(#v3-dots)" />

      {/* Edges */}
      {Object.entries(EDGE_PATHS).map(([id, d]) => {
        const active = activeEdges.includes(id);
        return (
          <path
            key={id}
            d={d}
            fill="none"
            strokeWidth={active ? 1.6 : 1}
            className={active ? "v3-edge-active" : undefined}
            style={{ stroke: active ? ACCENT : "rgba(236,232,225,0.16)", transition: "stroke 0.4s" }}
          />
        );
      })}

      {/* Packets on active edges */}
      {activeEdges.map((id) => (
        <circle key={`${stepKey}-${id}`} r="4" style={{ fill: ACCENT }}>
          <animateMotion dur="1.6s" repeatCount="indefinite" path={EDGE_PATHS[id]} />
        </circle>
      ))}

      {/* Nodes */}
      {(Object.keys(NODE_META) as NodeId[]).map((id) => {
        const n = NODE_META[id];
        const active = activeNodes.includes(id);
        return (
          <g key={id} style={{ transition: "opacity 0.4s" }} opacity={active ? 1 : 0.55}>
            <rect
              x={n.x}
              y={n.y}
              width={W}
              height={H}
              rx={6}
              strokeWidth={1}
              style={{
                fill: active ? "rgb(var(--v3-accent) / 0.08)" : "#121211",
                stroke: active ? ACCENT : "rgba(236,232,225,0.18)",
                transition: "fill 0.4s, stroke 0.4s",
              }}
            />
            <text
              x={n.x + 14}
              y={n.y + 22}
              fill={active ? "#ECE8E1" : "rgba(236,232,225,0.75)"}
              fontSize="15"
              style={{ fontFamily: "var(--font-v3-sans)" }}
            >
              {n.label}
            </text>
            <text
              x={n.x + 14}
              y={n.y + 39}
              fontSize="10.5"
              style={{ fill: active ? ACCENT : "rgba(236,232,225,0.4)", fontFamily: "var(--font-v3-mono)" }}
            >
              {n.sub}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
