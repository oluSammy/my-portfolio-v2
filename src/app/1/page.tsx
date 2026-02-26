"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { JetBrains_Mono } from "next/font/google";
import { portfolio } from "@/data/portfolio";
import { useInView } from "@/hooks/useInView";

const jetbrains = JetBrains_Mono({ subsets: ["latin"] });

const ASCII_ART = ` ███████╗ █████╗ ███╗   ███╗██╗   ██╗███████╗██╗     
 ██╔════╝██╔══██╗████╗ ████║██║   ██║██╔════╝██║     
 ███████╗███████║██╔████╔██║██║   ██║█████╗  ██║     
 ╚════██║██╔══██║██║╚██╔╝██║██║   ██║██╔══╝  ██║     
 ███████║██║  ██║██║ ╚═╝ ██║╚██████╔╝███████╗███████╗
 ╚══════╝╚═╝  ╚═╝╚═╝     ╚═╝ ╚═════╝ ╚══════╝╚══════╝`;

const TAGLINES = [
  "Building exceptional digital experiences",
  "From frontend to cloud infrastructure",
  "Clean code. Scalable systems. Pixel-perfect UI.",
];

const COMMIT_HASHES = ["a1b2c3d", "e4f5g6h", "i7j8k9l", "m0n1o2p"];

const PROMPT = "visitor@samuel:~$";

const BOOT_LINES = [
  "[  OK  ] Starting GNU/Linux...",
  "[  OK  ] Reached target Basic System.",
  "[  OK  ] Loading portfolio kernel modules...",
  "[  OK  ] Mounting /dev/skills...",
  "[  OK  ] Mounting /dev/experience...",
  "[  OK  ] Starting network manager...",
  "[  OK  ] Connection established: portfolio.olumorin.dev",
  "[  OK  ] All systems operational. Welcome, visitor.",
];

function TerminalSection({
  children,
  command,
  delay = 0,
}: {
  children: React.ReactNode;
  command: string;
  delay?: number;
}) {
  const { ref, isInView } = useInView(0.1);

  return (
    <section
      ref={ref}
      className={`mb-10 transition-all duration-700 ${
        isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <p className="mb-2">
        <span className="text-[#00ff41] crt-glow">{PROMPT} </span>
        <span className="text-[#cccccc]">{command}</span>
      </p>
      <div className="mt-1">{children}</div>
    </section>
  );
}

function BootSequence({ onComplete }: { onComplete: () => void }) {
  const [visibleLines, setVisibleLines] = useState(0);

  useEffect(() => {
    if (visibleLines < BOOT_LINES.length) {
      const timer = setTimeout(
        () => setVisibleLines((p) => p + 1),
        120 + Math.random() * 100
      );
      return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(onComplete, 400);
      return () => clearTimeout(timer);
    }
  }, [visibleLines, onComplete]);

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        <pre className="text-[#00ff41] text-xs sm:text-sm crt-glow space-y-1">
          {BOOT_LINES.slice(0, visibleLines).map((line, i) => (
            <div
              key={i}
              className="boot-line"
              style={{ animationDelay: `${i * 50}ms` }}
            >
              <span className="text-[#39ff14]">{line.slice(0, 8)}</span>
              <span className="text-[#00cc33]">{line.slice(8)}</span>
            </div>
          ))}
          {visibleLines < BOOT_LINES.length && (
            <span className="cursor-blink text-[#39ff14]">█</span>
          )}
        </pre>
      </div>
    </div>
  );
}

function SkillBar({ label, level }: { label: string; level: number }) {
  const { ref, isInView } = useInView(0.2);
  const filled = Math.round(level / 5);
  const empty = 20 - filled;

  return (
    <div ref={ref} className="flex items-center gap-2 text-xs sm:text-sm">
      <span className="text-[#39ff14] w-10 text-right shrink-0">{level}%</span>
      <span className="text-[#0a5f1c]">[</span>
      <span
        className={`text-[#00ff41] transition-all duration-1000 ${
          isInView ? "opacity-100" : "opacity-0"
        }`}
      >
        {"█".repeat(isInView ? filled : 0)}
      </span>
      <span className="text-[#1a3a1a]">{"░".repeat(isInView ? empty : 20)}</span>
      <span className="text-[#0a5f1c]">]</span>
      <span className="text-[#00cc33] ml-1">{label}</span>
    </div>
  );
}

export default function TerminalPortfolio() {
  const [typedText, setTypedText] = useState("");
  const [taglineIndex, setTaglineIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [expandedJobs, setExpandedJobs] = useState<number[]>([]);
  const [expandedProjects, setExpandedProjects] = useState<number[]>([]);
  const [booted, setBooted] = useState(false);
  const [showContent, setShowContent] = useState(false);
  const [uptime, setUptime] = useState(0);
  const pauseRef = useRef(false);

  const currentTagline = TAGLINES[taglineIndex];

  const handleTyping = useCallback(() => {
    if (pauseRef.current) return;

    if (!isDeleting) {
      if (typedText.length < currentTagline.length) {
        setTypedText(currentTagline.slice(0, typedText.length + 1));
      } else {
        pauseRef.current = true;
        setTimeout(() => {
          pauseRef.current = false;
          setIsDeleting(true);
        }, 2200);
      }
    } else {
      if (typedText.length > 0) {
        setTypedText(currentTagline.slice(0, typedText.length - 1));
      } else {
        setIsDeleting(false);
        setTaglineIndex((prev) => (prev + 1) % TAGLINES.length);
      }
    }
  }, [typedText, isDeleting, currentTagline]);

  useEffect(() => {
    const speed = isDeleting ? 25 : 55;
    const timer = setTimeout(handleTyping, speed);
    return () => clearTimeout(timer);
  }, [handleTyping, isDeleting]);

  useEffect(() => {
    if (!booted) return;
    const timer = setTimeout(() => setShowContent(true), 200);
    return () => clearTimeout(timer);
  }, [booted]);

  useEffect(() => {
    const interval = setInterval(() => setUptime((p) => p + 1), 1000);
    return () => clearInterval(interval);
  }, []);

  const toggleJob = (index: number) => {
    setExpandedJobs((prev) =>
      prev.includes(index)
        ? prev.filter((i) => i !== index)
        : [...prev, index]
    );
  };

  const toggleProject = (index: number) => {
    setExpandedProjects((prev) =>
      prev.includes(index)
        ? prev.filter((i) => i !== index)
        : [...prev, index]
    );
  };

  const formatUptime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m}m ${sec}s`;
  };

  const handleBootComplete = useCallback(() => setBooted(true), []);

  if (!booted) {
    return (
      <div className={jetbrains.className}>
        <style jsx global>{`
          .crt-glow {
            text-shadow: 0 0 5px rgba(0, 255, 65, 0.4),
              0 0 10px rgba(0, 255, 65, 0.2);
          }
          .cursor-blink {
            animation: blink 1.06s step-end infinite;
          }
          @keyframes blink {
            0%, 49% { opacity: 1; }
            50%, 100% { opacity: 0; }
          }
          .boot-line {
            animation: boot-fade 0.3s ease-out forwards;
            opacity: 0;
          }
          @keyframes boot-fade {
            from { opacity: 0; transform: translateY(4px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}</style>
        <BootSequence onComplete={handleBootComplete} />
      </div>
    );
  }

  return (
    <div
      className={`${jetbrains.className} min-h-screen bg-[#0a0a0a] text-[#00ff41] overflow-x-hidden relative`}
      style={{ scrollBehavior: "smooth" }}
    >
      <style jsx global>{`
        .scanlines {
          pointer-events: none;
          position: fixed;
          inset: 0;
          z-index: 50;
          background: repeating-linear-gradient(
            0deg,
            rgba(0, 0, 0, 0.12) 0px,
            rgba(0, 0, 0, 0.12) 1px,
            transparent 1px,
            transparent 3px
          );
          animation: scanline-scroll 10s linear infinite;
        }
        .scanlines::after {
          content: "";
          position: absolute;
          inset: 0;
          background: radial-gradient(
            ellipse at center,
            transparent 55%,
            rgba(0, 0, 0, 0.5) 100%
          );
        }
        @keyframes scanline-scroll {
          0% { background-position: 0 0; }
          100% { background-position: 0 100vh; }
        }
        @keyframes blink {
          0%, 49% { opacity: 1; }
          50%, 100% { opacity: 0; }
        }
        .cursor-blink {
          animation: blink 1.06s step-end infinite;
        }
        .crt-glow {
          text-shadow: 0 0 5px rgba(0, 255, 65, 0.4),
            0 0 10px rgba(0, 255, 65, 0.2);
        }
        .crt-glow-bright {
          text-shadow: 0 0 8px rgba(0, 255, 65, 0.6),
            0 0 16px rgba(0, 255, 65, 0.3),
            0 0 24px rgba(0, 255, 65, 0.1);
        }
        .hover-brighten {
          transition: color 0.2s ease, text-shadow 0.2s ease;
        }
        .hover-brighten:hover {
          color: #39ff14 !important;
          text-shadow: 0 0 8px rgba(57, 255, 20, 0.5);
        }
        .link-underline {
          position: relative;
        }
        .link-underline::after {
          content: "";
          position: absolute;
          bottom: -1px;
          left: 0;
          width: 0;
          height: 1px;
          background: #39ff14;
          transition: width 0.3s ease;
        }
        .link-underline:hover::after {
          width: 100%;
        }
        @keyframes flicker {
          0%, 97%, 100% { opacity: 1; }
          98% { opacity: 0.85; }
          99% { opacity: 0.95; }
        }
        .crt-flicker {
          animation: flicker 4s infinite;
        }
        @keyframes content-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .content-fade {
          animation: content-in 0.8s ease-out forwards;
        }
      `}</style>

      <div className="scanlines" />

      {/* Terminal Title Bar */}
      <div className="sticky top-0 z-40 bg-[#1a1a1a]/95 backdrop-blur-sm border-b border-[#1a3a1a] px-4 py-2 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5">
            <span className="w-3 h-3 rounded-full bg-[#ff5f56] inline-block hover:brightness-125 transition-all" />
            <span className="w-3 h-3 rounded-full bg-[#ffbd2e] inline-block hover:brightness-125 transition-all" />
            <span className="w-3 h-3 rounded-full bg-[#27c93f] inline-block hover:brightness-125 transition-all" />
          </div>
          <span className="text-[#666666] text-[10px] sm:text-xs ml-1 truncate">
            samuel@portfolio &mdash; bash &mdash; 80&times;24
          </span>
        </div>
        <span className="text-[#333333] text-[10px] hidden sm:inline">
          uptime: {formatUptime(uptime)}
        </span>
      </div>

      {/* Main Content */}
      <main
        className={`max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 relative z-10 crt-flicker ${
          showContent ? "content-fade" : "opacity-0"
        }`}
      >
        {/* Hero Section */}
        <section className="mb-14 pt-2">
          <div className="text-[#333333] text-[10px] sm:text-xs mb-4">
            GNU bash, version 5.2.0 &mdash; Last login:{" "}
            {new Date().toLocaleDateString("en-US", {
              weekday: "short",
              month: "short",
              day: "numeric",
              hour: "2-digit",
              minute: "2-digit",
            })}{" "}
            on ttys001
          </div>

          <pre
            className="hidden md:block text-[#00ff41] leading-none crt-glow-bright mb-6 select-none"
            style={{ fontSize: "clamp(0.45rem, 1.1vw, 0.8rem)" }}
            aria-label="Samuel - ASCII art"
          >
            {ASCII_ART}
          </pre>

          <h1 className="md:hidden text-3xl sm:text-4xl font-bold text-[#39ff14] crt-glow-bright mb-6 tracking-widest uppercase">
            Samuel
          </h1>

          <p className="text-[#00cc33] text-sm sm:text-base mb-3">
            <span className="text-[#555]">&gt; </span>
            {portfolio.title} | 7+ years of experience
          </p>

          <div className="text-sm sm:text-base h-7 crt-glow flex items-center">
            <span className="text-[#555]">&gt; </span>
            <span className="text-[#39ff14] ml-1">{typedText}</span>
            <span className="cursor-blink text-[#39ff14] -ml-px">█</span>
          </div>
        </section>

        {/* Neofetch-style About */}
        <TerminalSection command="neofetch">
          <div className="flex flex-col md:flex-row gap-4 md:gap-8">
            <pre
              className="text-[#39ff14] text-[0.5rem] leading-tight crt-glow shrink-0 hidden sm:block select-none"
              aria-hidden="true"
            >
              {`    .--.
   |o_o |
   |:_/ |
  //   \\ \\
 (|     | )
/'\\_   _/\`\\
\\___)=(___/`}
            </pre>
            <div className="text-xs sm:text-sm space-y-1 min-w-0">
              <div>
                <span className="text-[#39ff14] font-bold">visitor</span>
                <span className="text-[#666]">@</span>
                <span className="text-[#39ff14] font-bold">samuel</span>
              </div>
              <div className="text-[#333] mb-1">──────────────────</div>
              <div>
                <span className="text-[#39ff14]">OS</span>
                <span className="text-[#666]">: </span>
                <span className="text-[#00cc33]">Full Stack Engineer v7.0</span>
              </div>
              <div>
                <span className="text-[#39ff14]">Host</span>
                <span className="text-[#666]">: </span>
                <span className="text-[#00cc33]">{portfolio.location}</span>
              </div>
              <div>
                <span className="text-[#39ff14]">Kernel</span>
                <span className="text-[#666]">: </span>
                <span className="text-[#00cc33]">
                  {portfolio.education.degree} ({portfolio.education.school})
                </span>
              </div>
              <div>
                <span className="text-[#39ff14]">Uptime</span>
                <span className="text-[#666]">: </span>
                <span className="text-[#00cc33]">7+ years</span>
              </div>
              <div>
                <span className="text-[#39ff14]">Shell</span>
                <span className="text-[#666]">: </span>
                <span className="text-[#00cc33]">TypeScript 5.x</span>
              </div>
              <div>
                <span className="text-[#39ff14]">DE</span>
                <span className="text-[#666]">: </span>
                <span className="text-[#00cc33]">React + Next.js</span>
              </div>
              <div>
                <span className="text-[#39ff14]">Cloud</span>
                <span className="text-[#666]">: </span>
                <span className="text-[#00cc33]">AWS (Lambda, SQS, SAM)</span>
              </div>
              <div className="pt-2">
                <span className="inline-block w-3 h-3 bg-[#0a0a0a] border border-[#333] mr-1" />
                <span className="inline-block w-3 h-3 bg-[#ff5f56] mr-1" />
                <span className="inline-block w-3 h-3 bg-[#ffbd2e] mr-1" />
                <span className="inline-block w-3 h-3 bg-[#27c93f] mr-1" />
                <span className="inline-block w-3 h-3 bg-[#00ff41] mr-1" />
                <span className="inline-block w-3 h-3 bg-[#39ff14] mr-1" />
                <span className="inline-block w-3 h-3 bg-[#00cc33] mr-1" />
                <span className="inline-block w-3 h-3 bg-[#ffffff] mr-1" />
              </div>
            </div>
          </div>
        </TerminalSection>

        {/* About Section */}
        <TerminalSection command="cat about.txt" delay={50}>
          <div className="text-[#00cc33] text-xs sm:text-sm leading-relaxed crt-glow border-l-2 border-[#1a3a1a] pl-4">
            {portfolio.bio}
          </div>
        </TerminalSection>

        {/* Skills Directory Listing */}
        <TerminalSection command="ls -la skills/" delay={100}>
          <div className="text-xs sm:text-sm space-y-1">
            <div className="text-[#555] mb-2">
              total {Object.keys(portfolio.skills).length * 4}K
            </div>
            {Object.entries(portfolio.skills).map(([category, items]) => (
              <div
                key={category}
                className="flex flex-col sm:flex-row sm:items-start group"
              >
                <span className="text-[#555] shrink-0 hidden sm:inline">
                  drwxr-xr-x&nbsp;&nbsp;
                </span>
                <span className="text-[#39ff14] shrink-0 sm:w-28 inline-block hover-brighten cursor-default">
                  {category}/
                </span>
                <span className="text-[#00cc33] pl-4 sm:pl-2">
                  {items.join(", ")}
                </span>
              </div>
            ))}
          </div>
        </TerminalSection>

        {/* Skill Proficiency Bars */}
        <TerminalSection command="cat /proc/proficiency" delay={150}>
          <div className="space-y-1.5">
            <SkillBar label="JavaScript / TypeScript" level={95} />
            <SkillBar label="React / Next.js" level={95} />
            <SkillBar label="Node.js / Express / Nest.js" level={90} />
            <SkillBar label="AWS Cloud Services" level={80} />
            <SkillBar label="Databases (SQL, MongoDB, Redis)" level={85} />
            <SkillBar label="DevOps (Docker, CI/CD)" level={75} />
          </div>
        </TerminalSection>

        {/* Experience Section */}
        <TerminalSection command="git log --oneline --graph" delay={200}>
          <div className="space-y-1 text-xs sm:text-sm">
            {portfolio.experience.map((job, i) => (
              <div key={i}>
                <button
                  onClick={() => toggleJob(i)}
                  className="text-left w-full hover-brighten group flex items-start gap-1"
                >
                  <span className="text-[#333] shrink-0 hidden sm:inline">
                    {i === 0 ? "* " : "| "}
                  </span>
                  <span className="text-[#ffbd2e] shrink-0">
                    {COMMIT_HASHES[i]}
                  </span>
                  {i === 0 && (
                    <span className="text-[#ff5f56] shrink-0">
                      {" "}
                      (HEAD -&gt; main)
                    </span>
                  )}
                  <span className="text-[#00cc33]">
                    {" "}
                    {job.role} @ {job.company}
                  </span>
                  <span className="text-[#555] shrink-0"> ({job.period})</span>
                  <span className="text-[#333] ml-auto shrink-0 text-[10px] sm:text-xs pl-2">
                    {expandedJobs.includes(i) ? "[-]" : "[+]"}
                  </span>
                </button>

                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    expandedJobs.includes(i)
                      ? "max-h-96 opacity-100"
                      : "max-h-0 opacity-0"
                  }`}
                >
                  <div className="ml-4 sm:ml-10 mt-2 mb-3 border-l border-[#1a3a1a] pl-4 space-y-1.5">
                    <div className="text-[#555] text-[10px] sm:text-xs">
                      {job.location}
                    </div>
                    {job.highlights.map((h, j) => (
                      <div
                        key={j}
                        className="text-[#00cc33] text-[11px] sm:text-sm flex gap-2"
                      >
                        <span className="text-[#39ff14] shrink-0">+</span>
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </TerminalSection>

        {/* Projects Section */}
        <TerminalSection command="find ~/projects -type d -maxdepth 1" delay={300}>
          <div className="space-y-2 text-xs sm:text-sm">
            <div className="text-[#555] mb-1">
              {portfolio.projects.length} directories found
            </div>
            {portfolio.projects.map((project, i) => (
              <div key={i}>
                <button
                  onClick={() => toggleProject(i)}
                  className="text-left w-full hover-brighten group flex items-center"
                >
                  <span className="text-[#555]">~/projects/</span>
                  <span className="text-[#39ff14] link-underline">
                    {project.name.toLowerCase().replace(/\s+/g, "-")}
                  </span>
                  <span className="text-[#333] ml-2 text-[10px] sm:text-xs">
                    {expandedProjects.includes(i) ? "[-]" : "[+]"}
                  </span>
                </button>

                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    expandedProjects.includes(i)
                      ? "max-h-60 opacity-100"
                      : "max-h-0 opacity-0"
                  }`}
                >
                  <div className="ml-4 sm:ml-8 mt-1.5 mb-2 border-l border-[#1a3a1a] pl-4">
                    <p className="text-[#00cc33] text-[11px] sm:text-sm mb-1.5">
                      {project.description}
                    </p>
                    <div className="text-[#555] text-[10px] sm:text-xs mb-1">
                      stack: [{project.tech.join(", ")}]
                    </div>
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#39ff14] text-[10px] sm:text-xs hover-brighten link-underline inline-block"
                    >
                      &rarr; {project.url}
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </TerminalSection>

        {/* Certifications */}
        <TerminalSection command="cat certifications.txt" delay={350}>
          <div className="text-xs sm:text-sm space-y-1">
            {portfolio.certifications.map((cert, i) => (
              <div key={i} className="text-[#00cc33]">
                <span className="text-[#ffbd2e]">[{cert.year}]</span>{" "}
                {cert.name}
                <span className="text-[#555]"> &mdash; {cert.issuer}</span>
              </div>
            ))}
          </div>
        </TerminalSection>

        {/* Contact Section */}
        <TerminalSection command="cat .env" delay={400}>
          <div className="text-xs sm:text-sm space-y-1.5 crt-glow">
            <div className="text-[#555] mb-2">
              # Contact &amp; social configuration
            </div>
            <div>
              <span className="text-[#39ff14]">EMAIL</span>
              <span className="text-[#666]">=</span>
              <a
                href={`mailto:${portfolio.email}`}
                className="text-[#00cc33] hover-brighten link-underline"
              >
                {portfolio.email}
              </a>
            </div>
            <div>
              <span className="text-[#39ff14]">GITHUB</span>
              <span className="text-[#666]">=</span>
              <a
                href={portfolio.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#00cc33] hover-brighten link-underline"
              >
                github.com/oluSammy
              </a>
            </div>
            <div>
              <span className="text-[#39ff14]">LINKEDIN</span>
              <span className="text-[#666]">=</span>
              <a
                href={portfolio.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#00cc33] hover-brighten link-underline"
              >
                linkedin.com/in/olumorin-samuel
              </a>
            </div>
            <div>
              <span className="text-[#39ff14]">WEBSITE</span>
              <span className="text-[#666]">=</span>
              <a
                href={`https://${portfolio.website}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#00cc33] hover-brighten link-underline"
              >
                {portfolio.website}
              </a>
            </div>
            <div>
              <span className="text-[#39ff14]">PHONE</span>
              <span className="text-[#666]">=</span>
              <span className="text-[#00cc33]">{portfolio.phone}</span>
            </div>
          </div>
        </TerminalSection>

        {/* Footer */}
        <footer className="mt-20 mb-8 border-t border-[#1a3a1a] pt-8">
          <div className="text-center space-y-2">
            <p className="text-[#555] text-xs">
              {PROMPT}{" "}
              <span className="text-[#666]">
                echo &quot;Thanks for visiting!&quot;
              </span>
            </p>
            <p className="text-[#00cc33] text-xs sm:text-sm crt-glow">
              Thanks for visiting!
            </p>
            <p className="text-xs mt-3">
              {PROMPT}{" "}
              <span className="cursor-blink text-[#00ff41]">█</span>
            </p>
          </div>
          <p className="text-[#1a3a1a] text-[10px] text-center mt-8">
            &copy; {new Date().getFullYear()} {portfolio.name}. All rights
            reserved.
          </p>
        </footer>
      </main>

      {/* Status Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-[#1a3a1a]/90 backdrop-blur-sm border-t border-[#1a3a1a] px-4 py-1 flex items-center justify-between text-[10px] text-[#00cc33]">
        <span>NORMAL</span>
        <span className="hidden sm:inline">portfolio.tsx</span>
        <span className="hidden sm:inline">utf-8</span>
        <span>
          {portfolio.allSkills.length} skills | {portfolio.experience.length}{" "}
          roles | {portfolio.projects.length} projects
        </span>
      </div>
    </div>
  );
}
