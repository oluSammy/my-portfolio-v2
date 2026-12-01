import SectionHead from "./SectionHead";
import Reveal from "./Reveal";

const groups = [
  {
    title: "Frontend",
    body: "Interfaces that feel instant. I like design systems and accessible components, and I measure performance.",
    items: [
      "React",
      "Next.js",
      "TypeScript",
      "React Native",
      "Redux Toolkit",
      "TanStack Query",
      "Tailwind CSS",
      "Radix UI",
      "Framer Motion",
      "Recharts",
      "D3.js",
      "React Hook Form",
      "Wagmi / Viem",
    ],
  },
  {
    title: "Backend & distributed systems",
    body: "APIs and workers that cope with retries, races and duplicates, backed by data models that stay fast as they grow.",
    items: [
      "Node.js",
      "NestJS",
      "Express",
      "Postgres",
      "MySQL",
      "MongoDB",
      "Redis",
      "Elasticsearch",
      "TypeORM",
      "Prisma",
      "Stripe",
      "Socket.io",
      "Ethers.js",
    ],
  },
  {
    title: "Cloud & infrastructure",
    body: "Event-driven pipelines on AWS and Cloudflare that cost little and come with the monitoring to prove they work.",
    items: [
      "AWS Lambda",
      "SQS",
      "EventBridge",
      "Step Functions",
      "S3",
      "AWS SAM",
      "Cloudflare Workers",
      "Durable Objects",
      "Docker",
      "GitHub Actions",
      "Turborepo",
      "Jest",
    ],
  },
];

export default function Capabilities() {
  return (
    <section id="capabilities" className="v3-wrap relative z-[1] py-24 lg:py-36">
      <SectionHead
        index="04"
        label="Capabilities"
        title={
          <>
            The <span className="v3-serif-em">whole</span> stack.
          </>
        }
      />
      <Reveal stagger={0.1} className="mt-16 grid gap-x-8 gap-y-14 md:grid-cols-3 lg:mt-24">
        {groups.map((g, i) => (
          <div key={g.title} className="border-t border-v3-fg/15 pt-6">
            <p className="font-v3mono text-[12px] text-v3-accent">{String(i + 1).padStart(2, "0")}</p>
            <h3 className="mt-8 text-[clamp(28px,2.6vw,40px)] font-light leading-[1.05] tracking-[-0.035em]">
              {g.title}
            </h3>
            <p className="mt-4 max-w-[38ch] text-[15.5px] leading-[1.65] text-v3-fg/65">{g.body}</p>
            <ul className="mt-8 flex flex-wrap gap-2">
              {g.items.map((it) => (
                <li
                  key={it}
                  className="rounded-full border border-v3-fg/[0.12] px-3 py-1.5 font-v3mono text-[11.5px] text-v3-fg/75 transition-colors duration-300 hover:border-v3-accent hover:text-v3-accent"
                >
                  {it}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Reveal>
    </section>
  );
}
