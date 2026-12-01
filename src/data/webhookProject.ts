// Case-study content for the Distributed Webhook Delivery System.
// Sourced from the project's architecture.md, docs/walkthrough2.md and docs/RESULTS.md.

export type NodeId =
  | "client"
  | "api"
  | "dispatcher"
  | "creator"
  | "delivery"
  | "limiter"
  | "db"
  | "receiver";

export const webhookProject = {
  name: "Distributed Webhook Delivery System",
  shortName: "Webhook Delivery System",
  file: "webhooks.ts",
  year: "2026",
  role: "Solo build: architecture, backend, infra, dashboard",
  tagline:
    "A multi-tenant service that signs, delivers and retries webhooks, and runs entirely on free tiers.",
  summary:
    "Companies report events through one API call. The system delivers each event to every endpoint that subscribed to it, signs every request, and keeps retrying when the receiver is slow, failing or down. One tenant's traffic spike never delays the others. Five Cloudflare Workers and Durable Objects run in front of a Postgres queue, with a Next.js dashboard on top.",

  links: {
    repo: "https://github.com/oluSammy/distributed-webhook-delivery-system",
    video:
      "https://drive.google.com/file/d/1WnkusbQe5sqhB1sV2eoplZvx-vnQBXPu/view?usp=drive_link",
    videoEmbed:
      "https://drive.google.com/file/d/1WnkusbQe5sqhB1sV2eoplZvx-vnQBXPu/preview",
  },

  meta: [
    { key: "type", value: "Distributed system · SaaS backend" },
    {
      key: "stack",
      value: "TypeScript, Cloudflare Workers, Durable Objects, Hyperdrive",
    },
    { key: "data", value: "Postgres (Neon), partitioned, Postgres as the queue" },
    { key: "ui", value: "Next.js 16, React Query" },
    { key: "proof", value: "Vitest suites, k6 load tests, chaos + invariant scripts" },
  ],

  headline: [
    { value: "1,000", unit: "events/s", label: "ingested in batches, 0 failures" },
    { value: "~50", unit: "ms", label: "from stored event to first send" },
    { value: "$0", unit: "/month", label: "runs entirely on free tiers" },
  ],

  journey: [
    {
      id: "ingest",
      cmd: "POST /api/events",
      title: "Accepted in milliseconds",
      body: "The API Worker checks the event type, counts usage, claims the Idempotency-Key, stores the event and answers 202. Ingest doesn't slow down whether the event matches 1 endpoint or 1,000.",
      nodes: ["client", "api", "db"] as NodeId[],
      edges: ["client-api", "api-db"],
    },
    {
      id: "wake",
      cmd: "dispatcher.wake()",
      title: "One alarm decides when work happens",
      body: "The API wakes the Dispatcher Durable Object through waitUntil. It sets its alarm for now. When there's no work it doesn't poll, which is part of how the system stays at $0.",
      nodes: ["api", "dispatcher"] as NodeId[],
      edges: ["api-dispatcher"],
    },
    {
      id: "create",
      cmd: "creator.createBatch()",
      title: "Fan-out, fairly",
      body: "The Creator takes 10 tenants and 20 events per tick, letting tenants take turns. It matches subscriptions and writes one delivery per endpoint in a single statement.",
      nodes: ["dispatcher", "creator", "db"] as NodeId[],
      edges: ["dispatcher-creator", "creator-db"],
    },
    {
      id: "claim",
      cmd: "delivery.runBatch(0..5)",
      title: "Claimed with a token and a lease",
      body: "Six Delivery runs in parallel each claim 10 due rows, using a claim token and a 90-second lease. If two runs race for the same row, only the one holding the token can write the result.",
      nodes: ["dispatcher", "delivery", "db"] as NodeId[],
      edges: ["dispatcher-delivery", "delivery-db"],
    },
    {
      id: "limit",
      cmd: "limiter.acquire()",
      title: "Asks before it sends",
      body: "Each endpoint has its own Limiter Durable Object, which holds a token bucket, concurrency slots, the throttle and the circuit breaker. It answers go, wait until a set time, or park.",
      nodes: ["delivery", "limiter"] as NodeId[],
      edges: ["delivery-limiter"],
    },
    {
      id: "send",
      cmd: "POST https://receiver/hooks",
      title: "Signed, so receivers can trust it",
      body: "Each request carries webhook-id, webhook-timestamp and webhook-signature headers. The receiver can verify the request is genuine, and it can drop duplicates by ID because delivery is at-least-once.",
      nodes: ["delivery", "receiver"] as NodeId[],
      edges: ["delivery-receiver"],
    },
    {
      id: "record",
      cmd: "record(attempt, nextStep)",
      title: "Recorded in one guarded statement",
      body: "A 2xx response marks the delivery succeeded. A failure schedules a retry with full jitter, and a 4xx kills it. The write only happens where the claim token is still this run's, so a stale run can't overwrite a newer result.",
      nodes: ["delivery", "db", "limiter"] as NodeId[],
      edges: ["delivery-db", "delivery-limiter"],
    },
    {
      id: "next",
      cmd: "alarm(nextDue)",
      title: "Then it sleeps until it's needed",
      body: "The Dispatcher asks Postgres for the earliest due row and sets its next alarm for now, for that time, or not at all. If a wake-up gets lost, the 15-minute cron picks the work up.",
      nodes: ["dispatcher", "db"] as NodeId[],
      edges: ["dispatcher-db"],
    },
  ],

  failures: [
    {
      code: "5xx · timeout",
      title: "Backoff, then the dead-letter queue",
      body: "Each failure waits a random time up to min(2 h, 30 s × 2ⁿ). After 10 attempts or 72 hours the delivery dies into the DLQ, where it can be redelivered or discarded.",
    },
    {
      code: "429 · Retry-After",
      title: "Throttled, not failed",
      body: "A 429 pauses the endpoint and halves its rate, but never below 1/s. The rate then climbs back 5/s each minute. Throttled attempts are counted separately and never kill a delivery.",
    },
    {
      code: "breaker",
      title: "A circuit breaker per endpoint",
      body: "If more than 90% of the last 50 attempts in 10 minutes failed (with at least 20 attempts), the endpoint is disabled and its deliveries are parked. A single probe is sent later, and the wait between probes doubles from 1 to 30 minutes.",
    },
    {
      code: "race",
      title: "Two workers, one row",
      body: "Leases expire and get reclaimed. A run only writes the outcome if its claim token is still on the row, so a slow run can't overwrite a newer one's result.",
    },
    {
      code: "duplicates",
      title: "At-least-once, safely",
      body: "An Idempotency-Key on ingest makes the API's retries safe for 24 hours. A stable webhook-id on every send lets receivers drop duplicates.",
    },
  ],

  benchmarks: [
    { value: "1,000/s", label: "Events ingested in batches of 100", note: "0 failures · p99 102 ms" },
    { value: "40–55 ms", label: "Median time from stored event to first send", note: "p95 52–73 ms" },
    { value: "15–24 ms", label: "Ingest median, for events matching 1, 100 or 1,000 endpoints", note: "flat, doesn't grow" },
    { value: "18 MB", label: "Queue size after 3 min at 2,000 rows/s", note: "flat, vs 178 MB growing for a single table" },
  ],

  decisions: [
    {
      title: "Postgres is the queue",
      body: "I used a small queue table plus a history table instead of Cloudflare Queues. That gives one source of truth, per-tenant fairness in SQL, and a queue that stays the same size under load.",
    },
    {
      title: "Partitions and retention",
      body: "Events, deliveries and attempts are partitioned by day and dropped once they age out. A cron creates partitions 7 days ahead.",
    },
    {
      title: "Nothing polls",
      body: "The Dispatcher sleeps when there's no work and wakes on the next event or the next due retry. The system costs $0 when idle and starts sending about 50 ms after an event arrives.",
    },
    {
      title: "Built to be measured",
      body: "k6 load tests, fairness and backlog benchmarks, chaos and invariant scripts. Three of the benchmarks found real problems, and I fixed them before publishing the numbers.",
    },
  ],
};
