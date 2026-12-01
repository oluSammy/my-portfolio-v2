import type { Metadata, Viewport } from "next";
import { Inter_Tight, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";
import "./v3.css";
import SmoothScroll from "./_components/SmoothScroll";
import Cursor from "./_components/Cursor";

const sans = Inter_Tight({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-v3-sans",
  display: "swap",
});

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  variable: "--font-v3-serif",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-v3-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Samuel Olumorin, Full Stack Engineer",
  description:
    "Full stack engineer in Lagos with 7+ years of experience. I build interfaces, APIs and distributed systems that keep working when things fail.",
  keywords: ["Full Stack Engineer", "React", "Next.js", "Node.js", "AWS", "Cloudflare Workers", "Portfolio"],
  openGraph: {
    title: "Samuel Olumorin, Full Stack Engineer",
    description:
      "Interfaces, APIs and distributed systems that keep working when things fail. Featured: a distributed webhook delivery system on Cloudflare and Postgres.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0D0D0C",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <div className={`v3 ${sans.variable} ${serif.variable} ${mono.variable} font-v3sans`}>
          {/* Runs before first paint: if the preloader already played in this tab (or motion is reduced),
              hide its server-rendered markup so it doesn't flash while the JS loads. */}
          <script
            dangerouslySetInnerHTML={{
              __html: `try{if(sessionStorage.getItem("v3-preloaded")==="1"||matchMedia("(prefers-reduced-motion: reduce)").matches){var s=document.createElement("style");s.textContent="[data-preloader]{display:none!important}";document.head.appendChild(s)}}catch(e){}`,
            }}
          />
          <SmoothScroll />
          <Cursor />
          <div className="v3-grain" aria-hidden />
          <div className="v3-gridlines" aria-hidden>
            {Array.from({ length: 6 }).map((_, i) => (
              <span key={i} />
            ))}
          </div>
          {children}
        </div>
      </body>
    </html>
  );
}
