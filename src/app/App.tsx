import { useMemo } from "react";
import { AmbientCanvas } from "@/components/layout/AmbientCanvas";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { NAV_ITEMS } from "@/config/site";
import { About } from "@/features/about";
import { Contact } from "@/features/contact";
import { Credentials } from "@/features/credentials";
import { Experience } from "@/features/experience";
import { Expertise } from "@/features/expertise";
import { Hero } from "@/features/hero";
import { Projects } from "@/features/projects";
import { useScrollSpy } from "@/hooks/useScrollSpy";
import { useTheme } from "@/hooks/useTheme";

export function App() {
  const { theme, toggleTheme } = useTheme();
  const sectionIds = useMemo(() => NAV_ITEMS.map((item) => item.id), []);
  const activeId = useScrollSpy(sectionIds);

  return (
    <>
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <div className="canvas-grid absolute inset-0" />
        <AmbientCanvas theme={theme} />
        <div className="hero-spotlight absolute -top-40 left-1/2 h-[560px] w-[min(1100px,100vw)] -translate-x-1/2" />
      </div>

      <Navbar activeId={activeId} theme={theme} onToggleTheme={toggleTheme} />

      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Expertise />
        <Credentials />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
