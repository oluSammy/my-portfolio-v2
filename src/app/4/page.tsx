"use client";

import { Syne } from "next/font/google";
import { portfolio } from "@/data/portfolio";
import { useInView } from "@/hooks/useInView";
import { FaGithub, FaLinkedin, FaExternalLinkAlt } from "react-icons/fa";
import { HiOutlineMail, HiOutlineGlobeAlt } from "react-icons/hi";
import { HiChevronDown } from "react-icons/hi2";

const syne = Syne({ subsets: ["latin"] });

function FadeSection({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const { ref, isInView } = useInView(0.08);
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        isInView ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

function SectionLabel({ label }: { label: string }) {
  return (
    <div className="mb-12 flex items-center gap-4 md:mb-16">
      <span className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">
        {label}
      </span>
      <div className="h-px flex-1 bg-gradient-to-r from-violet-500/40 to-transparent" />
    </div>
  );
}

function GlassCard({
  children,
  className = "",
  hover = false,
}: {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}) {
  return (
    <div
      className={`rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-xl ${
        hover
          ? "transition-all duration-500 hover:border-white/20 hover:bg-white/[0.06] hover:shadow-lg hover:shadow-violet-500/5"
          : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}

const stats = [
  { value: "7+", label: "Years Experience" },
  { value: "4+", label: "Companies" },
  { value: "16+", label: "Technologies" },
];

const gradientAccents = [
  "from-violet-500 via-blue-500 to-cyan-400",
  "from-pink-500 via-violet-500 to-blue-500",
  "from-cyan-400 via-blue-500 to-violet-500",
  "from-violet-500 via-pink-500 to-rose-400",
];

export default function CosmicAuroraPortfolio() {
  const heroRef = useInView(0.1);
  const aboutRef = useInView(0.08);
  const expRef = useInView(0.05);
  const skillsRef = useInView(0.08);
  const projectsRef = useInView(0.05);
  const contactRef = useInView(0.08);

  return (
    <div
      className={`${syne.className} relative min-h-screen overflow-x-hidden`}
      style={{ background: "#030014" }}
    >
      <style jsx global>{`
        @keyframes float {
          0%,
          100% {
            transform: translate(0px, 0px) scale(1);
          }
          25% {
            transform: translate(30px, -50px) scale(1.1);
          }
          50% {
            transform: translate(-20px, 20px) scale(0.9);
          }
          75% {
            transform: translate(40px, 30px) scale(1.05);
          }
        }
        @keyframes bounce-slow {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(10px);
          }
        }
        @keyframes pulse-glow {
          0%,
          100% {
            opacity: 0.4;
          }
          50% {
            opacity: 0.6;
          }
        }
        @keyframes shimmer {
          0% {
            background-position: -200% center;
          }
          100% {
            background-position: 200% center;
          }
        }
      `}</style>

      {/* Noise texture overlay */}
      <div
        className="pointer-events-none fixed inset-0 z-50 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
          backgroundSize: "128px 128px",
        }}
      />

      {/* Star field */}
      <div
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          backgroundImage: `
            radial-gradient(1px 1px at 10% 20%, rgba(255,255,255,0.4) 50%, transparent 50%),
            radial-gradient(1px 1px at 30% 65%, rgba(255,255,255,0.3) 50%, transparent 50%),
            radial-gradient(1px 1px at 55% 15%, rgba(255,255,255,0.5) 50%, transparent 50%),
            radial-gradient(1px 1px at 70% 80%, rgba(255,255,255,0.3) 50%, transparent 50%),
            radial-gradient(1px 1px at 85% 35%, rgba(255,255,255,0.4) 50%, transparent 50%),
            radial-gradient(1px 1px at 20% 90%, rgba(255,255,255,0.2) 50%, transparent 50%),
            radial-gradient(1px 1px at 45% 45%, rgba(255,255,255,0.3) 50%, transparent 50%),
            radial-gradient(1.5px 1.5px at 92% 60%, rgba(255,255,255,0.5) 50%, transparent 50%),
            radial-gradient(1px 1px at 5% 50%, rgba(255,255,255,0.3) 50%, transparent 50%),
            radial-gradient(1px 1px at 60% 95%, rgba(255,255,255,0.2) 50%, transparent 50%),
            radial-gradient(1.5px 1.5px at 38% 5%, rgba(255,255,255,0.6) 50%, transparent 50%),
            radial-gradient(1px 1px at 75% 50%, rgba(255,255,255,0.3) 50%, transparent 50%),
            radial-gradient(1px 1px at 15% 75%, rgba(255,255,255,0.2) 50%, transparent 50%),
            radial-gradient(1px 1px at 50% 30%, rgba(255,255,255,0.4) 50%, transparent 50%),
            radial-gradient(1px 1px at 95% 10%, rgba(255,255,255,0.3) 50%, transparent 50%)
          `,
        }}
      />

      {/* Floating gradient orbs */}
      <div
        className="pointer-events-none fixed left-[-10%] top-[-10%] z-0 h-[400px] w-[400px] rounded-full opacity-40 md:h-[500px] md:w-[500px]"
        style={{
          background: "linear-gradient(135deg, #7c3aed, #2563eb)",
          filter: "blur(80px)",
          animation: "float 20s ease-in-out infinite",
        }}
      />
      <div
        className="pointer-events-none fixed right-[-5%] top-[10%] z-0 h-[250px] w-[250px] rounded-full opacity-40 md:h-[350px] md:w-[350px]"
        style={{
          background: "linear-gradient(135deg, #ec4899, #8b5cf6)",
          filter: "blur(80px)",
          animation: "float 25s ease-in-out infinite reverse",
        }}
      />
      <div
        className="pointer-events-none fixed bottom-[5%] left-[5%] z-0 h-[300px] w-[300px] rounded-full opacity-40 md:h-[400px] md:w-[400px]"
        style={{
          background: "linear-gradient(135deg, #2563eb, #06b6d4)",
          filter: "blur(80px)",
          animation: "float 30s ease-in-out infinite",
        }}
      />
      <div
        className="pointer-events-none fixed left-[40%] top-[40%] z-0 h-[200px] w-[200px] rounded-full opacity-30 md:h-[300px] md:w-[300px]"
        style={{
          background: "linear-gradient(135deg, #7c3aed, #a855f7)",
          filter: "blur(80px)",
          animation: "float 22s ease-in-out infinite reverse",
        }}
      />

      {/* Main content */}
      <div className="relative z-10">
        {/* ──── HERO ──── */}
        <section
          ref={heroRef.ref}
          className="relative flex min-h-screen flex-col items-center justify-center px-4 text-center"
        >
          <div
            className={`transition-all duration-1000 ease-out ${
              heroRef.isInView
                ? "translate-y-0 opacity-100"
                : "translate-y-8 opacity-0"
            }`}
          >
            {/* Pill badge */}
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-5 py-2 backdrop-blur-xl">
              <span className="text-sm">✨</span>
              <span className="text-sm font-medium tracking-wide text-slate-300">
                Full Stack Engineer
              </span>
            </div>

            {/* Name */}
            <h1 className="text-7xl font-bold leading-[0.9] tracking-tight sm:text-8xl md:text-9xl">
              <span className="block bg-gradient-to-r from-violet-500 via-blue-500 to-cyan-400 bg-clip-text text-transparent">
                {portfolio.lastName}
              </span>
              <span className="mt-2 block bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
                {portfolio.firstName}
              </span>
            </h1>

            {/* Tagline */}
            <p className="mx-auto mt-8 max-w-lg text-base text-slate-400 md:text-lg">
              {portfolio.tagline}
            </p>

            {/* CTA buttons */}
            <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 via-blue-600 to-cyan-500 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-500/25 transition-all duration-500 hover:shadow-xl hover:shadow-violet-500/30"
              >
                View Projects
                <span className="transition-transform duration-300 group-hover:translate-y-0.5">
                  ↓
                </span>
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-7 py-3.5 text-sm font-semibold text-slate-200 backdrop-blur-xl transition-all duration-500 hover:border-white/25 hover:bg-white/[0.06]"
              >
                Get in Touch
              </a>
            </div>
          </div>

          {/* Scroll indicator */}
          <div
            className="absolute bottom-10 left-1/2 -translate-x-1/2 text-slate-500"
            style={{ animation: "bounce-slow 2s ease-in-out infinite" }}
          >
            <HiChevronDown className="h-6 w-6" />
          </div>
        </section>

        {/* ──── ABOUT ──── */}
        <section ref={aboutRef.ref} className="px-4 py-20 md:px-8 md:py-32">
          <div className="mx-auto max-w-5xl">
            <FadeSection>
              <SectionLabel label="About" />
            </FadeSection>

            <div className="grid gap-8 md:grid-cols-3">
              <FadeSection className="md:col-span-2" delay={100}>
                <GlassCard className="p-8 md:p-10">
                  <p className="text-base leading-relaxed text-slate-300 md:text-lg">
                    {portfolio.bio}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3 text-sm text-slate-500">
                    <span className="flex items-center gap-1.5">
                      📍 {portfolio.location}
                    </span>
                    <span className="text-slate-700">•</span>
                    <span className="flex items-center gap-1.5">
                      🎓 {portfolio.education.degree}
                    </span>
                  </div>
                </GlassCard>
              </FadeSection>

              <FadeSection delay={250}>
                <div className="flex h-full flex-row gap-4 md:flex-col md:gap-4">
                  {stats.map((stat) => (
                    <GlassCard key={stat.label} className="flex-1 p-6 text-center">
                      <div className="bg-gradient-to-r from-violet-400 via-blue-400 to-cyan-400 bg-clip-text text-4xl font-bold text-transparent md:text-5xl">
                        {stat.value}
                      </div>
                      <div className="mt-2 text-xs font-medium uppercase tracking-wider text-slate-500">
                        {stat.label}
                      </div>
                    </GlassCard>
                  ))}
                </div>
              </FadeSection>
            </div>
          </div>
        </section>

        {/* ──── EXPERIENCE ──── */}
        <section
          ref={expRef.ref}
          id="experience"
          className="px-4 py-20 md:px-8 md:py-32"
        >
          <div className="mx-auto max-w-5xl">
            <FadeSection>
              <SectionLabel label="Experience" />
            </FadeSection>

            <div className="relative">
              {/* Timeline line */}
              <div className="absolute bottom-0 left-[11px] top-0 hidden w-px bg-gradient-to-b from-violet-500/60 via-blue-500/40 to-cyan-500/20 md:block" />

              <div className="space-y-8 md:space-y-12">
                {portfolio.experience.map((job, i) => (
                  <FadeSection key={i} delay={i * 150}>
                    <div className="relative flex gap-6 md:gap-10">
                      {/* Timeline dot */}
                      <div className="relative z-10 mt-2 hidden flex-shrink-0 md:block">
                        <div className="h-[23px] w-[23px] rounded-full border-2 border-violet-400/50 bg-gradient-to-br from-violet-500 to-blue-500 shadow-lg shadow-violet-500/30" />
                      </div>

                      <GlassCard hover className="flex-1 p-6 md:p-8">
                        <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
                          <div>
                            <h3 className="text-xl font-bold text-white md:text-2xl">
                              {job.role}
                            </h3>
                            <p className="mt-1 text-sm text-slate-400">
                              {job.company} &middot; {job.location}
                            </p>
                          </div>
                          <span className="mt-1 shrink-0 text-xs font-medium uppercase tracking-wider text-violet-400 sm:mt-0">
                            {job.period}
                          </span>
                        </div>

                        <ul className="mt-5 space-y-3">
                          {job.highlights.map((h, j) => (
                            <li
                              key={j}
                              className="flex items-start gap-3 text-sm leading-relaxed text-slate-300"
                            >
                              <span className="mt-1.5 block h-1.5 w-1.5 flex-shrink-0 rounded-full bg-gradient-to-r from-violet-400 to-cyan-400" />
                              {h}
                            </li>
                          ))}
                        </ul>
                      </GlassCard>
                    </div>
                  </FadeSection>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ──── SKILLS ──── */}
        <section
          ref={skillsRef.ref}
          id="skills"
          className="px-4 py-20 md:px-8 md:py-32"
        >
          <div className="mx-auto max-w-5xl">
            <FadeSection>
              <SectionLabel label="Skills" />
            </FadeSection>

            <FadeSection delay={100}>
              <div className="flex flex-wrap gap-3">
                {portfolio.allSkills.map((skill, i) => (
                  <span
                    key={skill}
                    className="cursor-default rounded-full border border-white/10 bg-white/[0.03] px-5 py-2.5 text-sm font-medium text-slate-300 backdrop-blur-xl transition-all duration-500 hover:border-violet-400/40 hover:bg-violet-500/10 hover:text-white hover:shadow-lg hover:shadow-violet-500/10"
                    style={{ transitionDelay: `${i * 30}ms` }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </FadeSection>

            {/* Category breakdown */}
            <FadeSection delay={250}>
              <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {Object.entries(portfolio.skills).map(
                  ([category, skills]) => (
                    <GlassCard key={category} hover className="p-6">
                      <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                        {category}
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {skills.map((s) => (
                          <span
                            key={s}
                            className="rounded-md bg-white/[0.05] px-3 py-1 text-xs text-slate-400"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </GlassCard>
                  )
                )}
              </div>
            </FadeSection>
          </div>
        </section>

        {/* ──── PROJECTS ──── */}
        <section
          ref={projectsRef.ref}
          id="projects"
          className="px-4 py-20 md:px-8 md:py-32"
        >
          <div className="mx-auto max-w-5xl">
            <FadeSection>
              <SectionLabel label="Projects" />
            </FadeSection>

            <div className="grid gap-6 sm:grid-cols-2">
              {portfolio.projects.map((project, i) => (
                <FadeSection key={i} delay={i * 120}>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block h-full"
                  >
                    <GlassCard hover className="relative h-full overflow-hidden p-7 md:p-8">
                      {/* Gradient accent line */}
                      <div
                        className={`absolute left-0 right-0 top-0 h-[2px] bg-gradient-to-r ${gradientAccents[i % gradientAccents.length]}`}
                      />

                      <div className="flex items-start justify-between">
                        <h3 className="text-xl font-bold text-white">
                          {project.name}
                        </h3>
                        <FaExternalLinkAlt className="h-3.5 w-3.5 flex-shrink-0 text-slate-500 transition-all duration-300 group-hover:text-violet-400" />
                      </div>

                      <p className="mt-3 text-sm leading-relaxed text-slate-400">
                        {project.description}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-2">
                        {project.tech.map((t) => (
                          <span
                            key={t}
                            className="rounded-full bg-white/[0.06] px-3 py-1 text-xs font-medium text-slate-400"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </GlassCard>
                  </a>
                </FadeSection>
              ))}
            </div>
          </div>
        </section>

        {/* ──── CONTACT ──── */}
        <section
          ref={contactRef.ref}
          id="contact"
          className="relative px-4 py-20 md:px-8 md:py-32"
        >
          {/* Decorative orb behind contact */}
          <div
            className="pointer-events-none absolute left-1/2 top-1/2 z-0 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-30 md:h-[500px] md:w-[500px]"
            style={{
              background:
                "linear-gradient(135deg, #7c3aed, #2563eb, #06b6d4)",
              filter: "blur(100px)",
              animation: "pulse-glow 6s ease-in-out infinite",
            }}
          />

          <div className="relative z-10 mx-auto max-w-5xl">
            <FadeSection>
              <SectionLabel label="Get in Touch" />
            </FadeSection>

            <FadeSection delay={100}>
              <h2 className="text-center text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">
                <span className="bg-gradient-to-r from-violet-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  Let&apos;s create something
                </span>
                <br />
                <span className="text-white">amazing together</span>
              </h2>
            </FadeSection>

            <FadeSection delay={250}>
              <GlassCard className="mx-auto mt-12 max-w-xl p-8 md:p-10">
                <div className="space-y-4">
                  {[
                    {
                      icon: HiOutlineMail,
                      label: portfolio.email,
                      href: `mailto:${portfolio.email}`,
                    },
                    {
                      icon: FaGithub,
                      label: "GitHub",
                      href: portfolio.github,
                    },
                    {
                      icon: FaLinkedin,
                      label: "LinkedIn",
                      href: portfolio.linkedin,
                    },
                    {
                      icon: HiOutlineGlobeAlt,
                      label: portfolio.website,
                      href: `https://${portfolio.website}`,
                    },
                  ].map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-4 rounded-xl border border-transparent px-5 py-4 text-slate-300 transition-all duration-500 hover:border-white/10 hover:bg-white/[0.03] hover:text-white hover:shadow-lg hover:shadow-violet-500/5"
                    >
                      <link.icon className="h-5 w-5 flex-shrink-0 text-slate-500 transition-colors duration-500 group-hover:text-violet-400" />
                      <span className="text-sm font-medium">{link.label}</span>
                    </a>
                  ))}
                </div>
              </GlassCard>
            </FadeSection>
          </div>
        </section>

        {/* ──── FOOTER ──── */}
        <footer className="relative border-t border-white/[0.06] px-4 py-8 text-center">
          <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-500/30 to-transparent" />
          <p className="text-sm text-slate-600">
            © 2024 {portfolio.name}
          </p>
        </footer>
      </div>
    </div>
  );
}
