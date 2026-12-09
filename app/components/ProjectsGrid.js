"use client";

import { useEffect } from "react";
import ProjectCard from "./ProjectCard";

export default function ProjectsGrid({ projects }) {
  useEffect(() => {
    let mounted = true;

    async function reveal() {
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReduced) return;

      const mod = await import("scrollreveal");
      if (!mounted) return;
      const ScrollReveal = mod.default;
      const sr = ScrollReveal({
        origin: "bottom",
        distance: "64px",
        duration: 800,
        delay: 0,
        scale: 1,
      });
      sr.reveal(".projects-list a");
    }

    reveal();
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <ul className="projects-list">
      {projects.map((project) => (
        <ProjectCard key={project.slug} project={project} />
      ))}
    </ul>
  );
}
