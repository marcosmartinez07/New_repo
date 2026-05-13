"use client"

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ProjectCard from "./projectcard";



const ProjectsGrid = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const cards = sectionRef.current.querySelectorAll(".group");
    gsap.fromTo(cards, 
      { opacity: 0, y: 30 },
      { 
        opacity: 1, y: 0, 
        duration: 0.8, 
        stagger: 0.2, 
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        }
      }
    );
  }, []);

  const projects = [
    {
      title: "Portfolio Fotografía",
      category: "Full Stack / Design",
      description: "Plataforma personalizada construida con Next.js y Sanity.io, optimizada para SEO y carga rápida de imágenes.",
      tags: ["Next.js", "Sanity", "Tailwind", "Framer"],
      github: "#",
      size: "large"
    },
    {
      title: "Auth Security Shield",
      category: "Backend / Security",
      description: "Módulo de NestJS para bloqueo de IPs y gestión avanzada de JWT con políticas de reintento.",
      tags: ["NestJS", "TypeScript", "PostgreSQL"],
      github: "#",
      size: "small"
    },
    {
      title: "Calculus Engine",
      category: "Mathematics / Web",
      description: "Visualizador interactivo de polinomios de Taylor y derivadas parciales usando Three.js.",
      tags: ["Three.js", "React", "Math.js"],
      github: "#",
      size: "small"
    }
  ];

  return (
    <section id="projects" ref={sectionRef} className="py-24 px-6 max-w-[64rem] mx-auto">
      <div className="flex flex-col mb-12">
        <h2 className="text-4xl font-bold text-white mb-2 italic">Proyectos_</h2>
        <p className="text-gray-500 font-mono text-sm">// Seleccionados cuidadosamente</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((project, index) => (
          <ProjectCard key={index} {...project} />
        ))}
      </div>
    </section>
  );
};

export default ProjectsGrid;