import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "OLUMORIN SAMUEL — FULL STACK ENGINEER",
  description:
    "Full Stack Engineer. 7+ years. React, Next.js, Node.js, AWS. Building exceptional digital experiences.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
