import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "The Samuel Olumorin Chronicle — Full Stack Engineer",
  description:
    "The portfolio of Olumorin Samuel, a Full Stack Engineer with 7+ years of experience in React, Next.js, Node.js, and AWS.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
