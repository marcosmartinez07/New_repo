"use client"

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ProjectCard from "./projectcard";


const ProjectsGrid = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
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
      title: "Auth Security Shield",
      category: "Backend / Security",
      description: "Módulo de NestJS para bloqueo de IPs y gestión avanzada de JWT con políticas de reintento.",
      tags: ["NestJS", "TypeScript", "PostgreSQL"],
      github: "#",
      size: "large" as "small" | "large",
      link: "https://github.com/marcosmartinez07/Secure-app-pay-Backend"
      

    },
    {
      title: "Portfolio Fotografía",
      category: "Design",
      description: "Plataforma personalizada construida con Next.js y Sanity.io, optimizada para SEO y carga rápida de imágenes.",
      tags: ["Next.js", "Sanity", "Tailwind"],
      github: "#",
      size: "small" as "small" | "large",
      link: "https://project-ky1ug.vercel.app"
    },
    {
    title: "Cloud Product Manager",
    category: "Web Development",
    description: "CRUD básico de productos con persistencia en tiempo real en la nube, utilizando Firebase SDK para la gestión de datos.",
    tags: ["Firebase", "Express", "Vercel"],
    github: "https://github.com/marcosmartinez07/Pre_Entrega_Node_JS.git", // Ajusta si este link o el de abajo corresponden a este proyecto
    size: "small" as "small" | "large",
    link: "https://github.com/marcosmartinez07/Pre_Entrega_Node_JS.git"
}
  ] ;

  return (
    <section id="projects" ref={sectionRef} className="py-24 px-6 max-w-[64rem] mx-auto">
      <div className="flex flex-col mb-12">
        <h2 className="text-4xl font-bold text-white mb-2 italic">Proyectos_</h2>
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