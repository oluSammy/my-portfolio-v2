"use client";

import { Space_Grotesk } from "next/font/google";
import { portfolio } from "@/data/portfolio";
import { useInView } from "@/hooks/useInView";

const spaceGrotesk = Space_Grotesk({ subsets: ["latin"] });

const marqueeTop =
  "FULL STACK ENGINEER • REACT • NEXT.JS • NODE.JS • AWS • TYPESCRIPT • ";
const marqueeMiddle =
  "BUILDING THE FUTURE • ONE LINE AT A TIME • CODE • DESIGN • DEPLOY • ";

function Marquee({
  text,
  reverse = false,
  accent = false,
}: {
  text: string;
  reverse?: boolean;
  accent?: boolean;
}) {
  const repeated = text.repeat(10);
  return (
    <div
      className={`overflow-hidden whitespace-nowrap border-y-4 border-black ${
        accent ? "bg-[#ff0000] text-white" : "bg-black text-white"
      }`}
    >
      <div
        className={`inline-flex ${reverse ? "animate-marquee-reverse" : "animate-marquee"}`}
      >
        <span className="px-4 py-3 text-sm font-bold uppercase tracking-[0.3em] md:py-4 md:text-base">
          {repeated}
        </span>
        <span className="px-4 py-3 text-sm font-bold uppercase tracking-[0.3em] md:py-4 md:text-base">
          {repeated}
        </span>
      </div>
    </div>
  );
}

function FadeIn({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const { ref, isInView } = useInView(0.06);
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${
        isInView ? "translate-y-0 opacity-100" : "translate-y-16 opacity-0"
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

function SectionNum({ n }: { n: string }) {
  return (
    <span
      className="pointer-events-none absolute -left-2 -top-8 select-none text-[10rem] font-black leading-none text-[#ff0000]/15 md:-left-6 md:-top-14 md:text-[16rem]"
      aria-hidden
    >
      {n}
    </span>
  );
}

export default function BrutalistPortfolio() {
  const allSkillsFlat = Object.values(portfolio.skills).flat();

  const sizeMap: Record<number, string> = {
    0: "text-3xl md:text-5xl",
    1: "text-lg md:text-2xl",
    2: "text-2xl md:text-4xl",
    3: "text-xl md:text-3xl",
    4: "text-base md:text-xl",
    5: "text-4xl md:text-6xl",
  };

  return (
    <div
      className={`${spaceGrotesk.className} min-h-screen bg-white text-black selection:bg-[#ff0000] selection:text-white`}
    >
      <style jsx global>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        @keyframes marquee-reverse {
          0% {
            transform: translateX(-50%);
          }
          100% {
            transform: translateX(0);
          }
        }
        .animate-marquee {
          animation: marquee 20s linear infinite;
        }
        .animate-marquee-reverse {
          animation: marquee-reverse 25s linear infinite;
        }
      `}</style>

      {/* ═══════════ TOP MARQUEE ═══════════ */}
      <Marquee text={marqueeTop} />

      {/* ═══════════ HERO ═══════════ */}
      <FadeIn>
        <section className="relative overflow-hidden border-b-4 border-black px-4 pb-20 pt-16 md:px-8 md:pb-32 md:pt-24">
          {/* Decorative rotated side label */}
          <div className="absolute left-2 top-1/2 hidden -translate-y-1/2 -rotate-90 text-[10px] font-black uppercase tracking-[0.6em] text-black/20 lg:block">
            PORTFOLIO — 2024
          </div>

          {/* Decorative asterisk */}
          <div className="absolute right-6 top-8 text-[6rem] font-black leading-none text-[#ff0000]/10 md:right-12 md:top-12 md:text-[12rem]">
            ✳
          </div>

          <div className="relative z-10 ml-0 lg:ml-16">
            <h1 className="text-[16vw] font-black uppercase leading-[0.8] tracking-[-0.06em] text-black md:text-[12vw]">
              {portfolio.name.split(" ")[1]}
              <br />
              <span className="relative inline-block text-[#ff0000]">
                {portfolio.name.split(" ")[0]}
                {/* Underline accent */}
                <span className="absolute -bottom-2 left-0 h-[6px] w-full bg-black md:-bottom-4 md:h-2" />
              </span>
            </h1>

            <div className="mt-10 flex flex-wrap items-center gap-4 md:mt-14">
              <div className="border-4 border-black px-6 py-3 md:px-8 md:py-4">
                <span className="text-base font-black uppercase tracking-[0.2em] md:text-2xl">
                  {portfolio.title}
                </span>
              </div>
              <div className="h-1 w-[100px] bg-[#ff0000]" />
              <span className="hidden text-xs font-bold uppercase tracking-[0.3em] text-black/40 md:inline">
                BASED IN {portfolio.location.toUpperCase()}
              </span>
            </div>

            <p className="mt-8 text-base font-bold uppercase tracking-wide md:text-xl">
              <span className="mr-3 text-black/30 line-through decoration-[#ff0000] decoration-2">
                junior
              </span>
              7+ YEARS OF EXPERIENCE
            </p>
          </div>

          {/* Offset right-aligned rotated element */}
          <div className="absolute -right-4 bottom-20 hidden rotate-90 text-xs font-black uppercase tracking-[0.5em] text-black/10 lg:block">
            SCROLL ↓
          </div>
        </section>
      </FadeIn>

      {/* ═══════════ 01: ABOUT ═══════════ */}
      <FadeIn>
        <section className="relative border-b-4 border-black px-4 py-16 md:px-8 md:py-28">
          <SectionNum n="01" />

          <div className="relative z-10 ml-0 lg:ml-16">
            <div className="mb-10 flex items-end gap-4">
              <h2 className="text-6xl font-black uppercase tracking-[-0.04em] md:text-8xl">
                ABOUT
              </h2>
              <div className="mb-2 hidden h-1 w-20 bg-[#ff0000] md:block" />
            </div>

            <div className="grid grid-cols-1 gap-10 lg:grid-cols-[2fr_1fr]">
              <p className="max-w-2xl text-lg leading-[1.7] md:text-xl">
                {portfolio.bio}
              </p>

              <div className="space-y-4 border-l-0 border-black pl-0 lg:border-l-4 lg:pl-8">
                <div>
                  <span className="text-xs font-bold uppercase tracking-[0.3em] text-black/40">
                    Location
                  </span>
                  <p className="text-lg font-black uppercase">
                    {portfolio.location}
                  </p>
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-[0.3em] text-black/40">
                    Education
                  </span>
                  <p className="text-lg font-black uppercase">
                    {portfolio.education.degree}
                  </p>
                  <p className="text-sm text-black/60">
                    {portfolio.education.school}
                  </p>
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-[0.3em] text-black/40">
                    Certification
                  </span>
                  <p className="text-sm font-bold uppercase">
                    {portfolio.certifications[0].name}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </FadeIn>

      {/* ═══════════ 02: EXPERIENCE ═══════════ */}
      <FadeIn>
        <section className="relative border-b-4 border-black">
          <div className="relative px-4 py-16 md:px-8 md:py-24">
            <SectionNum n="02" />
            <div className="relative z-10 ml-0 flex items-end gap-6 lg:ml-16">
              <h2 className="text-6xl font-black uppercase tracking-[-0.04em] md:text-8xl">
                EXPERIENCE
              </h2>
              <span className="mb-2 hidden text-sm font-bold uppercase tracking-widest text-black/30 md:inline">
                {portfolio.experience.length} ROLES
              </span>
            </div>
          </div>

          {portfolio.experience.map((job, i) => {
            const inverted = i % 2 === 1;
            return (
              <FadeIn key={i} delay={i * 100}>
                <div
                  className={`border-t-4 border-black px-4 py-12 md:px-8 md:py-16 ${
                    inverted ? "bg-black text-white" : ""
                  }`}
                >
                  <div className="ml-0 lg:ml-16">
                    <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
                      <div>
                        <h3 className="text-5xl font-black uppercase tracking-[-0.03em] md:text-7xl">
                          {job.company}
                        </h3>
                        <p
                          className={`mt-2 text-base font-bold uppercase tracking-wide md:text-lg ${
                            inverted ? "text-[#ff0000]" : "text-black/60"
                          }`}
                        >
                          {job.role}
                          <span
                            className={`mx-3 ${inverted ? "text-white/30" : "text-black/20"}`}
                          >
                            {"//"}
                          </span>
                          {job.location}
                        </p>
                      </div>

                      <div
                        className={`border-2 px-4 py-2 text-xs font-black uppercase tracking-[0.2em] ${
                          inverted ? "border-white/40" : "border-black"
                        }`}
                      >
                        {job.period}
                      </div>
                    </div>

                    <ul className="mt-8 space-y-4">
                      {job.highlights.map((h, j) => (
                        <li key={j} className="flex items-start gap-4 text-base">
                          <span className="mt-[7px] block h-[10px] w-[10px] flex-shrink-0 bg-[#ff0000]" />
                          <span className="leading-relaxed">{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </FadeIn>
            );
          })}
        </section>
      </FadeIn>

      {/* ═══════════ 03: SKILLS ═══════════ */}
      <FadeIn>
        <section className="relative border-b-4 border-black px-4 py-16 md:px-8 md:py-28">
          <SectionNum n="03" />

          <div className="relative z-10 ml-0 lg:ml-16">
            <h2 className="mb-14 text-6xl font-black uppercase tracking-[-0.04em] md:text-8xl">
              SKILLS
            </h2>

            <div className="flex flex-wrap gap-3">
              {allSkillsFlat.map((skill, i) => {
                const isAccent = i % 5 === 0;
                const isLarge = i % 7 === 0;
                const isRotated = i % 11 === 0 && i !== 0;
                const sizeClass = isLarge
                  ? sizeMap[5]
                  : (sizeMap[i % 6] || "text-xl md:text-3xl");
                return (
                  <span
                    key={skill}
                    className={`inline-block cursor-default border-4 px-4 py-2 font-black uppercase transition-all duration-200 hover:scale-110 ${sizeClass} ${
                      isAccent
                        ? "border-[#ff0000] bg-[#ff0000] text-white hover:bg-white hover:text-[#ff0000]"
                        : "border-black text-black hover:bg-black hover:text-white"
                    } ${isRotated ? "-rotate-3" : ""}`}
                  >
                    {skill}
                  </span>
                );
              })}
            </div>

            {/* Decorative scattered asterisks */}
            <div className="mt-10 flex items-center gap-4 text-xs font-bold uppercase tracking-[0.3em] text-black/30">
              <span className="text-2xl text-[#ff0000]/30">✳</span>
              {Object.keys(portfolio.skills).length} CATEGORIES —{" "}
              {allSkillsFlat.length} TECHNOLOGIES
            </div>
          </div>
        </section>
      </FadeIn>

      {/* ═══════════ MID MARQUEE ═══════════ */}
      <Marquee text={marqueeMiddle} reverse accent />

      {/* ═══════════ 04: PROJECTS ═══════════ */}
      <FadeIn>
        <section className="relative border-b-4 border-black px-4 py-16 md:px-8 md:py-28">
          <SectionNum n="04" />

          <div className="relative z-10 ml-0 lg:ml-16">
            <div className="mb-14 flex items-end gap-6">
              <h2 className="text-6xl font-black uppercase tracking-[-0.04em] md:text-8xl">
                PROJECTS
              </h2>
              <span className="mb-2 hidden text-sm font-bold uppercase tracking-widest text-black/30 md:inline">
                SELECTED WORK
              </span>
            </div>

            <div className="grid grid-cols-1 gap-0 md:grid-cols-2">
              {portfolio.projects.map((project, i) => (
                <FadeIn key={i} delay={i * 80}>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group relative block border-4 border-black p-6 transition-colors duration-200 hover:bg-black hover:text-white md:p-10 ${
                      i % 3 === 0 ? "md:col-span-1" : ""
                    }`}
                  >
                    {/* Project index number */}
                    <span className="absolute right-4 top-4 text-xs font-black uppercase tracking-[0.2em] text-black/20 group-hover:text-white/20">
                      0{i + 1}
                    </span>

                    <h3 className="text-3xl font-black uppercase tracking-[-0.02em] md:text-5xl">
                      {project.name}
                    </h3>

                    <p className="mt-4 max-w-md text-base leading-relaxed opacity-70 group-hover:opacity-90">
                      {project.description}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="border-2 border-current px-3 py-1 text-[10px] font-bold uppercase tracking-[0.15em]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="mt-8 flex items-center gap-2 text-sm font-black uppercase tracking-widest">
                      <span className="border-b-2 border-current pb-0.5 transition-all group-hover:border-[#ff0000]">
                        VIEW PROJECT
                      </span>
                      <span className="text-xl transition-transform duration-200 group-hover:translate-x-2">
                        →
                      </span>
                    </div>
                  </a>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>
      </FadeIn>

      {/* ═══════════ 05: CONTACT ═══════════ */}
      <FadeIn>
        <section className="relative overflow-hidden border-4 border-black bg-[#ff0000] text-white">
          <span
            className="pointer-events-none absolute -right-10 -top-10 select-none text-[14rem] font-black leading-none text-white/5 md:-right-6 md:-top-16 md:text-[22rem]"
            aria-hidden
          >
            05
          </span>

          {/* Decorative asterisk */}
          <div className="absolute bottom-8 left-6 text-[5rem] font-black leading-none text-white/5 md:bottom-12 md:left-12 md:text-[10rem]">
            ✳
          </div>

          <div className="relative z-10 px-4 py-20 md:px-8 md:py-32">
            <div className="ml-0 lg:ml-16">
              <h2 className="text-[14vw] font-black uppercase leading-[0.85] tracking-[-0.06em] md:text-[10vw]">
                LET&apos;S
                <br />
                TALK.
              </h2>

              <div className="mt-10 h-1 w-20 bg-white md:mt-14" />

              <a
                href={`mailto:${portfolio.email}`}
                className="mt-8 inline-block text-xl font-bold underline decoration-white/50 decoration-4 underline-offset-8 transition-all hover:decoration-white md:mt-10 md:text-4xl"
              >
                {portfolio.email}
              </a>

              <div className="mt-10 flex flex-wrap gap-6 text-base font-black uppercase tracking-[0.2em] md:gap-10 md:text-lg">
                <a
                  href={portfolio.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-b-4 border-white/50 pb-1 transition-all hover:border-white"
                >
                  GITHUB ↗
                </a>
                <a
                  href={portfolio.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-b-4 border-white/50 pb-1 transition-all hover:border-white"
                >
                  LINKEDIN ↗
                </a>
              </div>

              <p className="mt-12 text-xs font-bold uppercase tracking-[0.3em] text-white/40">
                OPEN TO OPPORTUNITIES
              </p>
            </div>
          </div>

          {/* Rotated side label */}
          <div className="absolute bottom-10 right-2 hidden rotate-90 text-[10px] font-black uppercase tracking-[0.6em] text-white/15 lg:block">
            AVAILABLE FOR HIRE
          </div>
        </section>
      </FadeIn>

      {/* ═══════════ FOOTER ═══════════ */}
      <footer className="border-t-4 border-black px-4 py-6 md:px-8">
        <div className="ml-0 flex flex-col items-start justify-between gap-2 md:flex-row md:items-center lg:ml-16">
          <span className="text-sm font-bold uppercase tracking-[0.2em]">
            © 2024 {portfolio.name.toUpperCase()}
          </span>
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-black/30">
            BRUTALIST DESIGN — RAW • BOLD • INTENTIONAL
          </span>
        </div>
      </footer>
    </div>
  );
}
