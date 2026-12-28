import { lazy, Suspense, useCallback, useEffect, useState } from "react";
import Box from "@mui/material/Box";
import { projects } from "./data.js";
import { world } from "./world/state.js";
import { useScrollSection } from "./world/useScrollSection.js";
import SceneBoundary from "./components/SceneBoundary.jsx";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Project from "./components/Project.jsx";
import Experience from "./components/Experience.jsx";
import Skills from "./components/Skills.jsx";
import Contact from "./components/Contact.jsx";

// Loaded separately, so the text is on screen before the 3D code arrives.
const World = lazy(() => import("./world/World.jsx"));

function openProject(name) {
  document.getElementById(name)?.scrollIntoView();
}

export default function App() {
  // Lives here because the chips in the page and the beads in the scene share it.
  const [activeSkill, setActiveSkill] = useState(null);
  const hoverSkill = useCallback((name) => setActiveSkill(name), []);
  const [showWorld, setShowWorld] = useState(false);
  useEffect(() => setShowWorld(true), []); // only in the browser, and after the text
  useScrollSection();

  // A link such as /#skills: the browser looks for the section before React has made it.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
  }, []);

  useEffect(() => {
    const track = (event) => {
      world.pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
      world.pointer.y = 1 - (event.clientY / window.innerHeight) * 2;
    };
    window.addEventListener("pointermove", track, { passive: true });
    return () => window.removeEventListener("pointermove", track);
  }, []);

  return (
    <>
      {showWorld && (
        <SceneBoundary>
          <Suspense fallback={null}>
            <World activeSkill={activeSkill} onHoverSkill={hoverSkill} onOpenProject={openProject} />
          </Suspense>
        </SceneBoundary>
      )}
      {/* The brass line from a planet to its title. PageLink.jsx draws it. */}
      <svg id="leader-line" aria-hidden="true">
        <path />
        <circle r="5" />
      </svg>
      {/* Real links that PageLink.jsx lays over each project's picture and planet.
          Hidden from keyboards and screen readers, which have the same link in the text. */}
      {projects.filter((project) => project.codeUrl).map(({ planet, codeUrl }) => (
        <a key={planet} id={`open-${planet}`} className="scene-link" href={codeUrl} target="_blank" rel="noopener" tabIndex={-1} aria-hidden="true" draggable={false} />
      ))}
      <Box className="page">
        <Header />
        <main>
          <Hero />
          {projects.map((project, i) => (
            <Project key={project.planet} {...project} side={i % 2 ? "right" : "left"} />
          ))}
          <Experience />
          <Skills activeSkill={activeSkill} onHoverSkill={hoverSkill} />
          <Contact />
        </main>
      </Box>
    </>
  );
}
