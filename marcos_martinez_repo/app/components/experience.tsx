"use client"

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { Briefcase, Calendar, Code2 } from "lucide-react";
import ExperienceWidget from "./experienceWidget";



const ExperienceGrid = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    // Animación de entrada para los widgets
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
          trigger: containerRef.current,
          start: "top 80%",
        }
      }
    );
  }, []);

  const experiences = [
    {
      title: "Full Stack Developer",
      company: "@Tech_Startup",
      period: "2024 - PRESENT",
      description: "Liderazgo en el desarrollo de microservicios utilizando NestJS y optimización de bases de datos PostgreSQL bajo demanda.",
      techs: ["NestJS", "Next.js", "Docker", "PostgreSQL"],
      size: "large" // Este widget será más ancho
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
      title: "Freelance Dev",
      company: "@Self_Employed",
      period: "2022 - 2023",
      description: "Desarrollo de landing pages optimizadas y portfolios integrando APIs de terceros como Brevo.",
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