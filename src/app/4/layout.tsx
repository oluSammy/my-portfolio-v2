import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Olumorin Samuel — Full Stack Engineer Portfolio",
  description:
    "Explore the work and experience of Olumorin Samuel, a Full Stack Engineer specializing in React, Next.js, Node.js, and AWS.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
