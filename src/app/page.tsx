import Preloader from "./_components/Preloader";
import Header from "./_components/Header";
import Hero from "./_components/Hero";
import Marquee from "./_components/Marquee";
import About from "./_components/About";
import CaseStudy from "./_components/case/CaseStudy";
import Experience from "./_components/Experience";
import Capabilities from "./_components/Capabilities";
import Contact from "./_components/Contact";

export default function V3Page() {
  return (
    <>
      <Preloader />
      <Header />
      <main>
        <Hero />
        <Marquee />
        <About />
        <CaseStudy />
        <Experience />
        <Capabilities />
        <Contact />
      </main>
    </>
  );
}
