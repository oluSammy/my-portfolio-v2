import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Olumorin Samuel | Full Stack Engineer",
  description:
    "Full Stack Engineer with 7+ years of experience building high-performance web applications, cloud systems, and developer tools.",
  keywords: [
    "Full Stack Engineer",
    "React",
    "Next.js",
    "Node.js",
    "AWS",
    "TypeScript",
  ],
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
