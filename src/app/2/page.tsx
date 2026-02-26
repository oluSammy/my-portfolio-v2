"use client";

import { ReactNode } from "react";
import { Plus_Jakarta_Sans } from "next/font/google";
import { portfolio } from "@/data/portfolio";
import { useInView } from "@/hooks/useInView";
import {
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiAmazonwebservices,
  SiDocker,
  SiMongodb,
  SiRedis,
} from "react-icons/si";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaArrowRight,
} from "react-icons/fa";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"] });

const techStack = [
  { name: "TypeScript", icon: SiTypescript, color: "#3178c6" },
  { name: "React", icon: SiReact, color: "#61dafb" },
  { name: "Next.js", icon: SiNextdotjs, color: "#ffffff" },
  { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
  { name: "AWS", icon: SiAmazonwebservices, color: "#ff9900" },
  { name: "Docker", icon: SiDocker, color: "#2496ed" },
  { name: "MongoDB", icon: SiMongodb, color: "#47a248" },
  { name: "Redis", icon: SiRedis, color: "#dc382d" },
];

function Card({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const { ref, isInView } = useInView(0.1);
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: isInView ? 1 : 0,
        transform: isInView ? "translateY(0)" : "translateY(24px)",
        transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms`,
      }}
    >
      <div className="group h-full rounded-2xl border border-zinc-800 bg-[#18181b] p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-orange-500/5">
        {children}
      </div>
    </div>
  );
}

export default function BentoPortfolio() {
  const hero = useInView(0.1);

  return (
    <div
      className={`${jakarta.className} min-h-screen bg-[#09090b] text-[#fafafa] relative`}
    >
      <div
        className="fixed inset-0 z-[1] pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
          backgroundSize: "256px 256px",
        }}
      />

      <style>{`
        @keyframes border-spin {
          to { transform: rotate(360deg); }
        }
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>

      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 lg:px-16 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 [grid-auto-flow:dense]">
          {/* Hero / Name */}
          <div
            ref={hero.ref}
            className="sm:col-span-2 lg:row-span-2"
            style={{
              opacity: hero.isInView ? 1 : 0,
              transform: hero.isInView ? "translateY(0)" : "translateY(24px)",
              transition: "opacity 0.6s ease, transform 0.6s ease",
            }}
          >
            <div className="relative rounded-2xl p-[1px] overflow-hidden h-full group transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-orange-500/10">
              <div
                className="absolute inset-[-200%]"
                style={{
                  animation: "border-spin 6s linear infinite",
                  background:
                    "conic-gradient(from 0deg, #f97316, #eab308, #f97316, #eab308, #f97316)",
                }}
              />
              <div
                className="relative h-full rounded-[calc(1rem-1px)] p-8 sm:p-10 flex flex-col justify-center min-h-[320px]"
                style={{
                  background:
                    "radial-gradient(ellipse at 30% 50%, rgba(249,115,22,0.06) 0%, #18181b 70%)",
                }}
              >
                <div className="space-y-4">
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-sm font-medium">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500" />
                    </span>
                    {portfolio.title}
                  </div>

                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1]">
                    {portfolio.name}
                  </h1>

                  <p className="text-lg sm:text-xl text-[#a1a1aa] max-w-md leading-relaxed">
                    {portfolio.tagline}
                  </p>

                  <div className="flex gap-3 pt-2">
                    {[
                      {
                        href: portfolio.github,
                        icon: FaGithub,
                        label: "GitHub",
                      },
                      {
                        href: portfolio.linkedin,
                        icon: FaLinkedin,
                        label: "LinkedIn",
                      },
                      {
                        href: `mailto:${portfolio.email}`,
                        icon: FaEnvelope,
                        label: "Email",
                        local: true,
                      },
                    ].map((link) => (
                      <a
                        key={link.label}
                        href={link.href}
                        target={link.local ? undefined : "_blank"}
                        rel={link.local ? undefined : "noopener noreferrer"}
                        aria-label={link.label}
                        className="p-2.5 rounded-xl bg-zinc-800/80 border border-zinc-700/50 hover:bg-zinc-700 hover:border-zinc-600 transition-all duration-200"
                      >
                        <link.icon size={20} />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Status / Availability */}
          <Card delay={100}>
            <div className="h-full flex flex-col justify-between min-h-[120px]">
              <div className="flex items-center gap-2.5">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500" />
                </span>
                <span className="text-green-400 text-sm font-medium">
                  Available for work
                </span>
              </div>
              <div className="mt-auto pt-4">
                <p className="text-[#71717a] text-[10px] uppercase tracking-widest font-medium">
                  Based in
                </p>
                <p className="text-lg font-semibold mt-0.5">
                  {portfolio.location} 🇳🇬
                </p>
              </div>
            </div>
          </Card>

          {/* Tech Stack */}
          <Card delay={200}>
            <div>
              <h3 className="text-[10px] font-semibold text-[#71717a] uppercase tracking-widest mb-4">
                Tech Stack
              </h3>
              <div className="grid grid-cols-4 gap-2">
                {techStack.map((tech) => (
                  <div
                    key={tech.name}
                    className="flex flex-col items-center gap-1.5 p-2 rounded-xl bg-zinc-800/50 border border-zinc-700/30 hover:bg-zinc-800 hover:scale-110 hover:border-zinc-600 transition-all duration-200 cursor-default"
                    title={tech.name}
                  >
                    <tech.icon size={18} style={{ color: tech.color }} />
                    <span className="text-[9px] text-[#a1a1aa] font-medium truncate w-full text-center">
                      {tech.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Card>

          {/* About Me */}
          <Card className="sm:col-span-2" delay={300}>
            <div>
              <h3 className="text-[10px] font-semibold text-[#71717a] uppercase tracking-widest mb-3">
                About Me
              </h3>
              <p className="text-[#e4e4e7] leading-[1.8] text-sm sm:text-[15px]">
                {portfolio.bio}
              </p>
            </div>
          </Card>

          {/* Experience Timeline */}
          <Card className="sm:col-span-2 lg:row-span-2" delay={400}>
            <div>
              <h3 className="text-[10px] font-semibold text-[#71717a] uppercase tracking-widest mb-6">
                Experience
              </h3>
              <div className="relative pl-6">
                <div className="absolute left-[7px] top-2 bottom-2 w-[2px] rounded-full bg-gradient-to-b from-orange-500 to-yellow-500" />
                <div className="space-y-6">
                  {portfolio.experience.map((exp, i) => (
                    <div key={i} className="relative group/exp">
                      <div className="absolute -left-6 top-1.5 w-4 h-4 rounded-full border-2 border-orange-500 bg-[#18181b] group-hover/exp:bg-orange-500 transition-colors duration-200 z-10" />
                      <div>
                        <h4 className="font-semibold text-[15px]">
                          {exp.role}
                        </h4>
                        <p className="text-orange-400 text-sm font-medium">
                          {exp.company}
                        </p>
                        <div className="flex items-center gap-2 mt-1 text-xs text-[#71717a]">
                          <span>{exp.period}</span>
                          <span className="text-zinc-600">·</span>
                          <span>{exp.location}</span>
                        </div>
                        <div className="mt-2 space-y-1.5 max-h-0 opacity-0 group-hover/exp:max-h-40 group-hover/exp:opacity-100 transition-all duration-300 overflow-hidden">
                          {exp.highlights.slice(0, 2).map((h, j) => (
                            <p
                              key={j}
                              className="text-xs text-[#a1a1aa] leading-relaxed flex gap-1.5"
                            >
                              <span className="text-orange-500 mt-px shrink-0">
                                ›
                              </span>
                              <span>{h}</span>
                            </p>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Card>

          {/* Featured: Music Box */}
          <Card delay={500}>
            <a
              href={portfolio.projects[0].url}
              target="_blank"
              rel="noopener noreferrer"
              className="block h-full"
            >
              <div className="h-full flex flex-col justify-between min-h-[200px]">
                <div>
                  <span className="text-3xl block mb-3">🎵</span>
                  <h4 className="font-bold text-base mb-1.5">
                    {portfolio.projects[0].name}
                  </h4>
                  <p className="text-xs text-[#a1a1aa] leading-relaxed line-clamp-3">
                    {portfolio.projects[0].description}
                  </p>
                </div>
                <div className="mt-auto pt-3">
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {portfolio.projects[0].tech.map((t) => (
                      <span
                        key={t}
                        className="text-[10px] px-2 py-0.5 rounded-full bg-orange-500/10 text-orange-400 border border-orange-500/20 font-medium"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-sm text-orange-400 font-medium group-hover:gap-2.5 transition-all">
                    View Project <FaArrowRight size={11} />
                  </span>
                </div>
              </div>
            </a>
          </Card>

          {/* Featured: Vaultway */}
          <Card delay={600}>
            <a
              href={portfolio.projects[2].url}
              target="_blank"
              rel="noopener noreferrer"
              className="block h-full"
            >
              <div className="h-full flex flex-col justify-between min-h-[200px]">
                <div>
                  <span className="text-3xl block mb-3">💰</span>
                  <h4 className="font-bold text-base mb-1.5">
                    {portfolio.projects[2].name}
                  </h4>
                  <p className="text-xs text-[#a1a1aa] leading-relaxed line-clamp-3">
                    {portfolio.projects[2].description}
                  </p>
                </div>
                <div className="mt-auto pt-3">
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {portfolio.projects[2].tech.map((t) => (
                      <span
                        key={t}
                        className="text-[10px] px-2 py-0.5 rounded-full bg-violet-500/10 text-violet-400 border border-violet-500/20 font-medium"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-sm text-violet-400 font-medium group-hover:gap-2.5 transition-all">
                    View Project <FaArrowRight size={11} />
                  </span>
                </div>
              </div>
            </a>
          </Card>

          {/* GitHub */}
          <Card delay={700}>
            <a
              href={portfolio.github}
              target="_blank"
              rel="noopener noreferrer"
              className="block h-full"
            >
              <div className="h-full flex flex-col items-center justify-center text-center gap-4 min-h-[140px]">
                <div className="p-4 rounded-2xl bg-zinc-800/80 border border-zinc-700/50 group-hover:border-zinc-600 transition-colors">
                  <FaGithub size={32} />
                </div>
                <div>
                  <p className="font-semibold">@oluSammy</p>
                  <p className="text-sm text-orange-400 mt-1 font-medium">
                    View my code →
                  </p>
                </div>
              </div>
            </a>
          </Card>

          {/* Education & Certs */}
          <Card delay={800}>
            <div className="h-full flex flex-col">
              <span className="text-3xl block mb-3">🎓</span>
              <h4 className="font-semibold text-sm">
                {portfolio.education.school}
              </h4>
              <p className="text-xs text-[#a1a1aa] mt-1">
                {portfolio.education.degree}, {portfolio.education.period}
              </p>
              <div className="mt-auto pt-4 border-t border-zinc-800">
                <p className="text-xs text-orange-400 font-medium">
                  {portfolio.certifications[0].name}
                </p>
                <p className="text-[10px] text-[#71717a] mt-0.5">
                  {portfolio.certifications[0].issuer} ·{" "}
                  {portfolio.certifications[0].year}
                </p>
              </div>
            </div>
          </Card>

          {/* Contact CTA */}
          <Card className="sm:col-span-2" delay={900}>
            <div className="relative -m-6 p-6 rounded-2xl overflow-hidden">
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(249,115,22,0.07) 0%, rgba(234,179,8,0.04) 100%)",
                }}
              />
              <div className="relative">
                <h3 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-orange-400 to-yellow-400 bg-clip-text text-transparent">
                  Let&apos;s work together
                </h3>
                <p className="text-[#a1a1aa] text-sm mt-1.5 mb-3">
                  Got a project in mind? Let&apos;s build something great.
                </p>
                <a
                  href={`mailto:${portfolio.email}`}
                  className="text-orange-400 hover:text-orange-300 text-sm sm:text-base font-medium transition-colors underline underline-offset-4 decoration-orange-500/30 hover:decoration-orange-400"
                >
                  {portfolio.email}
                </a>
                <div className="flex gap-2 mt-4">
                  <a
                    href={portfolio.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="p-2.5 rounded-xl bg-zinc-800/80 border border-zinc-700/50 hover:bg-zinc-700 hover:border-zinc-600 transition-all duration-200"
                  >
                    <FaLinkedin size={16} />
                  </a>
                  <a
                    href={portfolio.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="p-2.5 rounded-xl bg-zinc-800/80 border border-zinc-700/50 hover:bg-zinc-700 hover:border-zinc-600 transition-all duration-200"
                  >
                    <FaGithub size={16} />
                  </a>
                </div>
              </div>
            </div>
          </Card>

          {/* More Projects */}
          <Card className="sm:col-span-2" delay={1000}>
            <div>
              <h3 className="text-[10px] font-semibold text-[#71717a] uppercase tracking-widest mb-3">
                More Projects
              </h3>
              <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-1">
                {portfolio.projects
                  .filter((_, i) => i === 1 || i === 3)
                  .map((project) => (
                    <a
                      key={project.name}
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-shrink-0 w-60 p-4 rounded-xl bg-zinc-800/40 border border-zinc-700/40 hover:border-zinc-600 hover:bg-zinc-800/70 transition-all duration-200"
                    >
                      <h4 className="font-semibold text-sm mb-1">
                        {project.name}
                      </h4>
                      <p className="text-[11px] text-[#a1a1aa] line-clamp-2 mb-3 leading-relaxed">
                        {project.description}
                      </p>
                      <div className="flex flex-wrap gap-1">
                        {project.tech.map((t) => (
                          <span
                            key={t}
                            className="text-[9px] px-1.5 py-0.5 rounded bg-zinc-700/80 text-[#a1a1aa] font-medium"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </a>
                  ))}
              </div>
            </div>
          </Card>
        </div>
      </main>
    </div>
  );
}
