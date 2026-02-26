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
        @keyframes cursor-blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>

      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 lg:px-16 py-12 sm:py-16 lg:py-20">
        {/* Hero — Terminal CLI */}
        <div
          className="rounded-xl border border-[#2a2a2a] overflow-hidden mb-8"
          style={{ background: "#0c0c0c" }}
        >
          <div className="flex items-center justify-between px-4 py-2.5 bg-[#1a1a1a] border-b border-[#2a2a2a]">
            <div className="flex items-center gap-3">
              <div className="flex gap-2">
                <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
                <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
                <span className="w-3 h-3 rounded-full bg-[#28c840]" />
              </div>
              <span className="text-[11px] text-zinc-500 font-mono">
                samuel@dev: ~
              </span>
            </div>
            <span className="text-[10px] text-zinc-600 font-mono">zsh</span>
          </div>
          <div
            className="p-6 sm:p-8 font-mono text-sm sm:text-[15px] space-y-1"
            style={{ lineHeight: "1.9" }}
          >
            <div>
              <span className="text-emerald-400">~</span>
              <span className="text-zinc-600"> $ </span>
              <span className="text-white">whoami</span>
            </div>
            <p className="text-cyan-300 text-3xl sm:text-4xl font-bold py-1">
              {portfolio.name}
            </p>
            <div className="pt-3">
              <span className="text-emerald-400">~</span>
              <span className="text-zinc-600"> $ </span>
              <span className="text-white">cat role.txt</span>
            </div>
            <p className="text-amber-300">{portfolio.title}</p>
            <div className="pt-3">
              <span className="text-emerald-400">~</span>
              <span className="text-zinc-600"> $ </span>
              <span className="text-white">echo $MISSION</span>
            </div>
            <p className="text-zinc-400">{portfolio.tagline}</p>
            <div className="pt-3">
              <span className="text-emerald-400">~</span>
              <span className="text-zinc-600"> $ </span>
              <span className="text-white">ls ~/links/</span>
            </div>
            <div className="flex gap-6 py-1">
              <a
                href={portfolio.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 hover:text-blue-300 hover:underline underline-offset-2 transition-colors"
              >
                github/
              </a>
              <a
                href={portfolio.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 hover:text-blue-300 hover:underline underline-offset-2 transition-colors"
              >
                linkedin/
              </a>
              <a
                href={`mailto:${portfolio.email}`}
                className="text-blue-400 hover:text-blue-300 hover:underline underline-offset-2 transition-colors"
              >
                email
              </a>
            </div>
            <div className="pt-3">
              <span className="text-emerald-400">~</span>
              <span className="text-zinc-600"> $ </span>
              <span
                className="inline-block w-2.5 h-5 bg-emerald-400 align-middle"
                style={{
                  animation: "cursor-blink 1s step-end infinite",
                }}
              />
            </div>
          </div>
        </div>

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
            <div
              className="h-full rounded-2xl border border-[#21252b] overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-violet-500/5"
              style={{ background: "#282c34" }}
            >
              {/* Title bar */}
              <div className="flex items-center px-4 py-3 bg-[#21252b]">
                <div className="flex gap-2">
                  <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
                  <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
                  <span className="w-3 h-3 rounded-full bg-[#28c840]" />
                </div>
                <div className="flex items-center gap-1.5 ml-4 text-[11px] text-[#9da5b4] font-mono">
                  <SiTypescript size={12} className="text-[#3178c6]" />
                  <span>samuel.ts</span>
                </div>
              </div>

              {/* Code */}
              <div
                className="flex-1 py-4 sm:py-5 font-mono text-[13px] sm:text-sm overflow-x-auto scrollbar-hide"
                style={{ lineHeight: "2", whiteSpace: "pre" }}
              >
                <div className="flex px-4 sm:px-5 hover:bg-[#2c313a] transition-colors">
                  <span className="select-none text-[#495162] w-7 text-right shrink-0 mr-6">{" 1"}</span>
                  <span className="text-[#7f848e]">{`// ${portfolio.tagline}`}</span>
                </div>
                <div className="flex px-4 sm:px-5 hover:bg-[#2c313a] transition-colors">
                  <span className="select-none text-[#495162] w-7 text-right shrink-0 mr-6">{" 2"}</span>
                  <span />
                </div>
                <div className="flex px-4 sm:px-5 hover:bg-[#2c313a] transition-colors">
                  <span className="select-none text-[#495162] w-7 text-right shrink-0 mr-6">{" 3"}</span>
                  <span>
                    <span className="text-[#c678dd]">export</span>
                    <span className="text-[#abb2bf]">{" "}</span>
                    <span className="text-[#c678dd]">const</span>
                    <span className="text-[#abb2bf]">{" "}</span>
                    <span className="text-[#e5c07b]">samuel</span>
                    <span className="text-[#abb2bf]">{" = {"}</span>
                  </span>
                </div>
                <div className="flex px-4 sm:px-5 hover:bg-[#2c313a] transition-colors">
                  <span className="select-none text-[#495162] w-7 text-right shrink-0 mr-6">{" 4"}</span>
                  <span>
                    <span className="text-[#e06c75]">{"  name"}</span>
                    <span className="text-[#abb2bf]">{": "}</span>
                    <span className="text-[#98c379]">{`"${portfolio.name}"`}</span>
                    <span className="text-[#abb2bf]">{","}</span>
                  </span>
                </div>
                <div className="flex px-4 sm:px-5 hover:bg-[#2c313a] transition-colors">
                  <span className="select-none text-[#495162] w-7 text-right shrink-0 mr-6">{" 5"}</span>
                  <span>
                    <span className="text-[#e06c75]">{"  title"}</span>
                    <span className="text-[#abb2bf]">{": "}</span>
                    <span className="text-[#98c379]">{`"${portfolio.title}"`}</span>
                    <span className="text-[#abb2bf]">{","}</span>
                  </span>
                </div>
                <div className="flex px-4 sm:px-5 hover:bg-[#2c313a] transition-colors">
                  <span className="select-none text-[#495162] w-7 text-right shrink-0 mr-6">{" 6"}</span>
                  <span>
                    <span className="text-[#e06c75]">{"  location"}</span>
                    <span className="text-[#abb2bf]">{": "}</span>
                    <span className="text-[#98c379]">{`"${portfolio.location}"`}</span>
                    <span className="text-[#abb2bf]">{","}</span>
                  </span>
                </div>
                <div className="flex px-4 sm:px-5 hover:bg-[#2c313a] transition-colors">
                  <span className="select-none text-[#495162] w-7 text-right shrink-0 mr-6">{" 7"}</span>
                  <span>
                    <span className="text-[#e06c75]">{"  available"}</span>
                    <span className="text-[#abb2bf]">{": "}</span>
                    <span className="text-[#d19a66]">true</span>
                    <span className="text-[#abb2bf]">{","}</span>
                  </span>
                </div>
                <div className="flex px-4 sm:px-5 hover:bg-[#2c313a] transition-colors">
                  <span className="select-none text-[#495162] w-7 text-right shrink-0 mr-6">{" 8"}</span>
                  <span />
                </div>
                <div className="flex px-4 sm:px-5 hover:bg-[#2c313a] transition-colors">
                  <span className="select-none text-[#495162] w-7 text-right shrink-0 mr-6">{" 9"}</span>
                  <span>
                    <span className="text-[#e06c75]">{"  links"}</span>
                    <span className="text-[#abb2bf]">{": {"}</span>
                  </span>
                </div>
                <div className="flex px-4 sm:px-5 hover:bg-[#2c313a] transition-colors">
                  <span className="select-none text-[#495162] w-7 text-right shrink-0 mr-6">10</span>
                  <span>
                    <span className="text-[#e06c75]">{"    github"}</span>
                    <span className="text-[#abb2bf]">{": "}</span>
                    <a href={portfolio.github} target="_blank" rel="noopener noreferrer" className="text-[#98c379] hover:text-[#b5e8a3] hover:underline underline-offset-2 transition-colors">{'"oluSammy"'}</a>
                    <span className="text-[#abb2bf]">{","}</span>
                  </span>
                </div>
                <div className="flex px-4 sm:px-5 hover:bg-[#2c313a] transition-colors">
                  <span className="select-none text-[#495162] w-7 text-right shrink-0 mr-6">11</span>
                  <span>
                    <span className="text-[#e06c75]">{"    linkedin"}</span>
                    <span className="text-[#abb2bf]">{": "}</span>
                    <a href={portfolio.linkedin} target="_blank" rel="noopener noreferrer" className="text-[#98c379] hover:text-[#b5e8a3] hover:underline underline-offset-2 transition-colors">{'"olumorin-samuel"'}</a>
                    <span className="text-[#abb2bf]">{","}</span>
                  </span>
                </div>
                <div className="flex px-4 sm:px-5 hover:bg-[#2c313a] transition-colors">
                  <span className="select-none text-[#495162] w-7 text-right shrink-0 mr-6">12</span>
                  <span>
                    <span className="text-[#e06c75]">{"    email"}</span>
                    <span className="text-[#abb2bf]">{": "}</span>
                    <a href={`mailto:${portfolio.email}`} className="text-[#98c379] hover:text-[#b5e8a3] hover:underline underline-offset-2 transition-colors">{`"${portfolio.email}"`}</a>
                    <span className="text-[#abb2bf]">{","}</span>
                  </span>
                </div>
                <div className="flex px-4 sm:px-5 hover:bg-[#2c313a] transition-colors">
                  <span className="select-none text-[#495162] w-7 text-right shrink-0 mr-6">13</span>
                  <span className="text-[#abb2bf]">{"  },"}</span>
                </div>
                <div className="flex px-4 sm:px-5 hover:bg-[#2c313a] transition-colors">
                  <span className="select-none text-[#495162] w-7 text-right shrink-0 mr-6">14</span>
                  <span>
                    <span className="text-[#abb2bf]">{"}"}</span>
                    <span className="text-[#abb2bf]">{";"}</span>
                    <span
                      className="inline-block w-[2px] h-[1.1em] bg-[#528bff] ml-px align-middle"
                      style={{ animation: "cursor-blink 1s step-end infinite" }}
                    />
                  </span>
                </div>
              </div>

              {/* Status bar */}
              <div className="flex items-center justify-between px-4 py-1.5 bg-[#21252b] border-t border-[#181a1f] text-[10px] font-mono">
                <div className="flex items-center gap-3">
                  <span className="text-[#9da5b4]">TypeScript</span>
                  <span className="text-[#636d83]">UTF-8</span>
                </div>
                <span className="text-[#636d83]">Ln 14, Col 3</span>
              </div>
            </div>
          </div>

          {/* Architecture */}
          <Card delay={100}>
            <div className="h-full flex flex-col min-h-[120px]">
              <h3 className="text-[10px] font-semibold text-[#71717a] uppercase tracking-widest mb-4">
                System Design
              </h3>
              <div className="flex-1 flex flex-col justify-center gap-[3px]">
                {[
                  { label: "Frontend", tech: "React · Next.js", color: "#61dafb" },
                  { label: "API", tech: "Node · Express · Nest", color: "#339933" },
                  { label: "Services", tech: "Lambda · SQS · Step Fn", color: "#ff9900" },
                  { label: "Infra", tech: "Docker · AWS SAM · CI/CD", color: "#2496ed" },
                  { label: "Data", tech: "MongoDB · Redis · SQL", color: "#dc382d" },
                ].map((layer) => (
                  <div
                    key={layer.label}
                    className="flex items-center gap-2.5 px-2.5 py-1 rounded-md transition-all duration-200 hover:bg-zinc-800/80 group/layer cursor-default"
                  >
                    <span
                      className="w-1 h-4 rounded-full shrink-0 opacity-60 group-hover/layer:opacity-100 transition-opacity"
                      style={{ background: layer.color }}
                    />
                    <span className="text-[11px] text-zinc-300 font-semibold w-[52px] shrink-0">
                      {layer.label}
                    </span>
                    <span className="text-[10px] text-[#71717a] group-hover/layer:text-[#a1a1aa] transition-colors truncate">
                      {layer.tech}
                    </span>
                  </div>
                ))}
              </div>
              <p className="text-[10px] text-[#52525b] mt-3 italic">
                End-to-end, frontend → cloud
              </p>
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
