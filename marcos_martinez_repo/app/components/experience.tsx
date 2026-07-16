"use client"

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { Briefcase, Calendar, Code2 } from "lucide-react";
import ExperienceWidget from "./experienceWidget";



const ExperienceGrid = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
  // 1. Cláusula de guarda: si por alguna razón la ref es null, salimos temprano
  if (!containerRef.current) return;

  // 2. Ahora TypeScript sabe con 100% de certeza que containerRef.current existe
  const widgets = containerRef.current.children;

  gsap.fromTo(widgets, 
    { y: 50, opacity: 0 }, 
    { 
      y: 0, 
      opacity: 1, 
      duration: 0.8, 
      stagger: 0.2, 
      ease: "power3.out",
      scrollTrigger: {
        trigger: containerRef.current, // También seguro acá
        start: "top 80%",
      }
    }
  );
}, []);

  const experiences = [
    {
      title: "Full Stack Developer",
      company: "ORT Argentina",
      period: " 8/03 - 12/11",
      description: "Liderazgo en el desarrollo Padel club  utilizando NestJS y optimización de bases de datos PostgreSQL bajo demanda.",
      techs: ["NestJS", "Next.js", "Docker", "PostgreSQL"],
      size: "large"
    },
    {
      title: "Backend Intern",
      company: "RockinDev",
      period: " 08/24- 11/24",
      description: "Manejo de las APIS Google calendar y Calendly para agendar meets con futuros clientes, independientemente de la zona horaria que se maneje.",
      techs: ["TypeScript", "NestJS", "Google Calendar API", "Calendly API"],
      size: "small"
    },
    {
      title: "Ux/UI Developer",
      company: "Maimonides",
      period: "2022 - 2023",
      description: "Competencia donde desarrolle prototipos en figma, mediante relevamientos de encuestas y entrevistas a usuarios, para luego presentar un prototipo funcional de elegida.",
      techs: ["React", "GSAP", "Tailwind"],
      size: "small"
    }
  ];

  return (
    <section id="experience" className="py-24 px-6 max-w-[64rem] mx-auto">
      <div className="flex gap-4 mb-12">
        <h2 className="text-3xl font-bold text-white">Experiencia</h2>
        <div className="h-[1px] flex-1 bg-white/10" />
      </div>
      <div 
        ref={containerRef}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {experiences.map((exp, index) => (
          <ExperienceWidget key={index} {...exp} />
        ))}
      </div>
    </section>
  );
};

export default ExperienceGrid;