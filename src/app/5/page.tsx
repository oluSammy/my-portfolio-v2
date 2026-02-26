"use client";

import { useEffect, useState } from "react";
import { Playfair_Display, Inter } from "next/font/google";
import { portfolio } from "@/data/portfolio";
import { useInView } from "@/hooks/useInView";

const playfair = Playfair_Display({ subsets: ["latin"] });
const inter = Inter({ subsets: ["latin"] });

const SKILL_CATEGORIES: { label: string; key: keyof typeof portfolio.skills }[] = [
  { label: "LANGUAGES", key: "languages" },
  { label: "FRAMEWORKS", key: "frameworks" },
  { label: "CLOUD & SERVERLESS", key: "cloud" },
  { label: "DATABASES", key: "databases" },
  { label: "TOOLS & PLATFORMS", key: "tools" },
  { label: "ORM", key: "orm" },
];

function FadeSection({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const { ref, isInView } = useInView(0.08);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: isInView ? 1 : 0,
        transform: isInView ? "translateY(0)" : "translateY(10px)",
        transition: "opacity 0.8s ease, transform 0.8s ease",
      }}
    >
      {children}
    </div>
  );
}

function SectionHeader({ children }: { children: React.ReactNode }) {
  return (
    <div className="my-10 md:my-14">
      <div className="border-t border-[#1a1a1a]" />
      <h2
        className={`${inter.className} text-xs md:text-sm font-medium tracking-[0.3em] text-center py-3 text-[#1a1a1a]`}
      >
        {children}
      </h2>
      <div className="border-t border-[#1a1a1a]" />
    </div>
  );
}

function DoubleRule() {
  return (
    <div className="flex flex-col gap-[3px]">
      <div className="border-t border-[#1a1a1a]" />
      <div className="border-t border-[#1a1a1a]" />
    </div>
  );
}

function CornerBox({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative p-8 md:p-12">
      <div className="absolute top-0 left-0 w-5 h-5 border-t-2 border-l-2 border-[#1a1a1a]" />
      <div className="absolute top-0 right-0 w-5 h-5 border-t-2 border-r-2 border-[#1a1a1a]" />
      <div className="absolute bottom-0 left-0 w-5 h-5 border-b-2 border-l-2 border-[#1a1a1a]" />
      <div className="absolute bottom-0 right-0 w-5 h-5 border-b-2 border-r-2 border-[#1a1a1a]" />
      {children}
    </div>
  );
}

export default function EditorialPortfolio() {
  const [mastheadReady, setMastheadReady] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setMastheadReady(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const bioFirstLetter = portfolio.bio.charAt(0);
  const bioPullQuote =
    "Passionate about creating seamless user experiences, scalable architectures, and clean, maintainable code.";
  const bioSentences = portfolio.bio.split(". ");
  const bioFirstHalf = bioSentences.slice(0, 2).join(". ") + ".";
  const bioSecondHalf = bioSentences.slice(2).join(". ");

  return (
    <div
      className={`${inter.className} min-h-screen`}
      style={{ backgroundColor: "#faf9f6", color: "#1a1a1a" }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Masthead */}
        <header className="pt-6 md:pt-10">
          <FadeSection>
            {/* Top bar */}
            <div className="flex items-center justify-between text-[10px] md:text-xs tracking-wider text-[#666666] mb-4 md:mb-6">
              <span>Vol. VII, No. I — February 2026</span>
              <span className="hidden sm:inline text-[#666666]">
                LAGOS, NIGERIA
              </span>
              <span>{portfolio.website}</span>
            </div>

            {/* Masthead title */}
            <div className="text-center py-4 md:py-6">
              <h1
                className={`${playfair.className} italic font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl tracking-tight`}
                style={{
                  letterSpacing: mastheadReady ? "0.02em" : "0.08em",
                  transition: "letter-spacing 1.2s cubic-bezier(0.25, 0.1, 0.25, 1)",
                }}
              >
                The Samuel Olumorin Chronicle
              </h1>
              <p className="text-[10px] md:text-xs tracking-[0.4em] text-[#666666] mt-2 uppercase">
                A Record of Engineering Excellence
              </p>
            </div>

            <DoubleRule />

            {/* Navigation */}
            <nav className="flex items-center justify-center gap-4 sm:gap-6 md:gap-10 py-3 text-[10px] md:text-xs tracking-[0.2em] uppercase">
              {["About", "Experience", "Expertise", "Projects", "Contact"].map(
                (item, i) => (
                  <span key={item} className="flex items-center gap-4 sm:gap-6 md:gap-10">
                    {i > 0 && (
                      <span className="text-[#d4d4d4]">|</span>
                    )}
                    <a
                      href={`#${item.toLowerCase()}`}
                      className="hover:text-[#c41e3a] transition-colors duration-300 relative group"
                    >
                      {item}
                      <span className="absolute left-0 -bottom-0.5 w-0 h-px bg-[#c41e3a] group-hover:w-full transition-all duration-300" />
                    </a>
                  </span>
                )
              )}
            </nav>

            <div className="border-t border-[#1a1a1a]" />
          </FadeSection>
        </header>

        {/* Hero / Front Page */}
        <FadeSection>
          <section className="pt-8 md:pt-14 pb-6 md:pb-10" id="about">
            <div className="max-w-4xl mx-auto text-center">
              <h2
                className={`${playfair.className} text-3xl sm:text-4xl md:text-5xl lg:text-[3.5rem] font-bold leading-tight md:leading-[1.15]`}
              >
                Full Stack Engineer Builds Exceptional Digital Experiences
                Across Frontend, Backend, and Cloud
              </h2>
              <p
                className={`${playfair.className} text-base sm:text-lg md:text-xl text-[#666666] mt-4 md:mt-6 italic leading-relaxed max-w-3xl mx-auto`}
              >
                From React interfaces to AWS infrastructure, {portfolio.name}{" "}
                brings 7+ years of expertise to every project
              </p>
              <p className="text-xs tracking-wider text-[#666666] mt-4 md:mt-6 uppercase">
                By{" "}
                <span className="text-[#1a1a1a] font-medium">
                  {portfolio.name}
                </span>{" "}
                &nbsp;|&nbsp; Lagos, {portfolio.location}
              </p>
            </div>
          </section>
          <div className="border-t border-[#d4d4d4]" />
        </FadeSection>

        {/* The Article (About Section) */}
        <FadeSection>
          <article className="py-8 md:py-12">
            <div className="md:columns-2 md:gap-10 lg:gap-14">
              {/* First column content with drop cap */}
              <p
                className="text-base md:text-[1.05rem] leading-relaxed md:leading-[1.85] text-justify mb-6"
                style={{ textIndent: 0 }}
              >
                <span
                  className={`${playfair.className} float-left text-5xl md:text-6xl font-bold leading-none mr-2 mt-1 text-[#c41e3a]`}
                  style={{ lineHeight: "0.8" }}
                >
                  {bioFirstLetter}
                </span>
                {bioFirstHalf.slice(1)}
              </p>

              {/* Pull Quote — break-inside-avoid keeps it intact within columns */}
              <blockquote
                className="border-l-[3px] border-[#c41e3a] pl-5 md:pl-6 py-4 my-6 break-inside-avoid"
                style={{ backgroundColor: "#f0ece4" }}
              >
                <p
                  className={`${playfair.className} text-lg md:text-xl italic leading-relaxed text-[#1a1a1a]`}
                >
                  &ldquo;{bioPullQuote}&rdquo;
                </p>
              </blockquote>

              <p className="text-base md:text-[1.05rem] leading-relaxed md:leading-[1.85] text-justify">
                {bioSecondHalf} With a degree in Computer Science from{" "}
                {portfolio.education.school} and a foundation in agile
                methodologies as a certified Scrum practitioner, every project
                benefits from structured thinking, iterative development, and a
                relentless pursuit of quality.
              </p>
            </div>
          </article>
          <div className="border-t border-[#d4d4d4]" />
        </FadeSection>

        {/* Experience Section */}
        <FadeSection>
          <section id="experience">
            <SectionHeader>PROFESSIONAL EXPERIENCE</SectionHeader>

            <div className="space-y-0">
              {portfolio.experience.map((job, idx) => (
                <div key={idx}>
                  <div
                    className={`pb-8 md:pb-10 ${
                      idx % 2 === 1
                        ? "md:grid md:grid-cols-2 md:gap-10 lg:gap-14"
                        : ""
                    }`}
                  >
                    <div className={idx % 2 === 1 ? "md:col-span-2" : ""}>
                      <h3
                        className={`${playfair.className} text-2xl md:text-3xl font-bold mb-1`}
                      >
                        {job.company}
                      </h3>
                      <p className="text-xs tracking-wider text-[#666666] uppercase mb-4">
                        {job.role} &nbsp;·&nbsp; {job.location} &nbsp;·&nbsp;{" "}
                        {job.period}
                      </p>
                    </div>

                    <div
                      className={
                        idx % 2 === 1
                          ? "md:columns-2 md:gap-10 lg:gap-14 md:col-span-2"
                          : ""
                      }
                    >
                      {job.highlights.map((highlight, hIdx) => (
                        <p
                          key={hIdx}
                          className="text-[0.95rem] leading-relaxed md:leading-[1.8] text-justify mb-3 break-inside-avoid"
                        >
                          {highlight}
                        </p>
                      ))}
                    </div>
                  </div>

                  {idx < portfolio.experience.length - 1 && (
                    <div className="border-t border-[#d4d4d4] mb-8 md:mb-10" />
                  )}
                </div>
              ))}
            </div>
          </section>
          <div className="border-t border-[#d4d4d4]" />
        </FadeSection>

        {/* Skills Section */}
        <FadeSection>
          <section id="expertise">
            <SectionHeader>AREAS OF EXPERTISE</SectionHeader>

            <div className="md:grid md:grid-cols-2 md:gap-x-10 lg:gap-x-14 md:gap-y-0">
              <div className="md:border-r md:border-[#d4d4d4] md:pr-10 lg:pr-14">
                {SKILL_CATEGORIES.slice(0, 3).map((cat) => (
                  <div key={cat.key} className="mb-4">
                    <span className="text-xs font-bold tracking-[0.2em]">
                      {cat.label}:
                    </span>{" "}
                    <span className="text-[0.95rem] leading-relaxed">
                      {portfolio.skills[cat.key].join(" • ")}
                    </span>
                  </div>
                ))}
              </div>
              <div className="md:pl-0">
                {SKILL_CATEGORIES.slice(3).map((cat) => (
                  <div key={cat.key} className="mb-4">
                    <span className="text-xs font-bold tracking-[0.2em]">
                      {cat.label}:
                    </span>{" "}
                    <span className="text-[0.95rem] leading-relaxed">
                      {portfolio.skills[cat.key].join(" • ")}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#d4d4d4]">
              <p className="text-xs tracking-wider text-[#666666] uppercase text-center">
                Certified:{" "}
                {portfolio.certifications.map((c) => c.name).join(", ")} —{" "}
                {portfolio.education.degree},{" "}
                {portfolio.education.school} ({portfolio.education.period})
              </p>
            </div>
          </section>

          <div className="border-t border-[#d4d4d4] mt-8 md:mt-10" />
        </FadeSection>

        {/* Projects Section */}
        <FadeSection>
          <section id="projects">
            <SectionHeader>FEATURED WORKS</SectionHeader>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
              {portfolio.projects.map((project, idx) => {
                const isTopRow = idx < 2;
                const isLeftCol = idx % 2 === 0;

                return (
                  <div
                    key={idx}
                    className={`p-5 md:p-8 ${
                      !isTopRow ? "border-t border-[#d4d4d4]" : ""
                    } ${
                      isLeftCol
                        ? "md:border-r md:border-[#d4d4d4]"
                        : ""
                    }`}
                  >
                    <h3
                      className={`${playfair.className} text-xl md:text-2xl font-bold mb-1`}
                    >
                      {project.name}
                    </h3>
                    <p className="text-[10px] md:text-xs tracking-wider text-[#666666] uppercase mb-3">
                      {project.tech.join(" · ")}
                    </p>
                    <p className="text-[0.95rem] leading-relaxed md:leading-[1.75] text-justify mb-3">
                      {project.description}
                    </p>
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-xs tracking-wider uppercase text-[#c41e3a] hover:underline transition-all duration-300 group"
                    >
                      Read more{" "}
                      <span className="ml-1 group-hover:ml-2 transition-all duration-300">
                        &rarr;
                      </span>
                    </a>
                  </div>
                );
              })}
            </div>
          </section>
          <div className="border-t border-[#d4d4d4] mt-2" />
        </FadeSection>

        {/* Contact / Correspondence Section */}
        <FadeSection>
          <section id="contact">
            <SectionHeader>CORRESPONDENCE</SectionHeader>

            <div className="max-w-2xl mx-auto">
              <div style={{ backgroundColor: "#f0ece4" }}>
                <CornerBox>
                  <div className="text-center">
                    <p
                      className={`${playfair.className} text-lg md:text-xl italic mb-6`}
                    >
                      For inquiries, collaborations, or opportunities:
                    </p>

                    <div className="space-y-3">
                      <a
                        href={`mailto:${portfolio.email}`}
                        className="block text-[0.95rem] tracking-wide hover:text-[#c41e3a] transition-colors duration-300 group"
                      >
                        <span className="text-xs font-bold tracking-[0.2em] text-[#666666]">
                          EMAIL
                        </span>
                        <br />
                        <span className="relative">
                          {portfolio.email}
                          <span className="absolute left-0 -bottom-0.5 w-0 h-px bg-[#c41e3a] group-hover:w-full transition-all duration-300" />
                        </span>
                      </a>

                      <a
                        href={portfolio.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block text-[0.95rem] tracking-wide hover:text-[#c41e3a] transition-colors duration-300 group"
                      >
                        <span className="text-xs font-bold tracking-[0.2em] text-[#666666]">
                          GITHUB
                        </span>
                        <br />
                        <span className="relative">
                          github.com/oluSammy
                          <span className="absolute left-0 -bottom-0.5 w-0 h-px bg-[#c41e3a] group-hover:w-full transition-all duration-300" />
                        </span>
                      </a>

                      <a
                        href={portfolio.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block text-[0.95rem] tracking-wide hover:text-[#c41e3a] transition-colors duration-300 group"
                      >
                        <span className="text-xs font-bold tracking-[0.2em] text-[#666666]">
                          LINKEDIN
                        </span>
                        <br />
                        <span className="relative">
                          linkedin.com/in/olumorin-samuel
                          <span className="absolute left-0 -bottom-0.5 w-0 h-px bg-[#c41e3a] group-hover:w-full transition-all duration-300" />
                        </span>
                      </a>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#d4d4d4]">
                      <p className="text-xs tracking-wider text-[#666666]">
                        {portfolio.phone}
                      </p>
                    </div>
                  </div>
                </CornerBox>
              </div>
            </div>
          </section>
        </FadeSection>

        {/* Footer / Colophon */}
        <footer className="mt-14 md:mt-20 pb-8 md:pb-12">
          <DoubleRule />
          <div className="pt-5 md:pt-6 text-center space-y-1">
            <p className="text-[10px] md:text-xs tracking-wider text-[#666666]">
              &copy; {new Date().getFullYear()} The Samuel Olumorin Chronicle.
              All rights reserved.
            </p>
            <p className="text-[10px] md:text-xs tracking-wider text-[#666666]">
              Built with Next.js, React, and TypeScript
            </p>
            <p
              className={`${playfair.className} text-[10px] md:text-xs italic text-[#999999] mt-2`}
            >
              Designed in the editorial tradition
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}
