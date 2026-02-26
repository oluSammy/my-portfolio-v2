import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Olumorin Samuel | Full Stack Engineer — Portfolio",
  description:
    "Full Stack Engineer with 7+ years of experience. React, Next.js, Node.js, AWS specialist.",
  keywords: [
    "Full Stack Engineer",
    "React",
    "Next.js",
    "Node.js",
    "AWS",
    "Portfolio",
  ],
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
