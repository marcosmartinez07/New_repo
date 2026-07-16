"use client"

import { useRef } from "react";
import gsap from "gsap";
import { Briefcase, Calendar } from "lucide-react";

interface ExperienceWidgetProps {
  title: string;
  company: string;
  period: string;
  description: string;
  techs: string[]; // Un array de strings para las tecnologías
}

const ExperienceWidget = ({ title, company, period, description, techs } : ExperienceWidgetProps) => {
  const widgetRef = useRef(null);
  const iconRef = useRef(null);

  const onMouseEnter = () => {
    // Elevación del widget y cambio de borde
    gsap.to(widgetRef.current, {
      y: -10,
      duration: 0.4,
      ease: "power2.out",
      borderColor: "rgba(16, 185, 129, 0.4)", // Emerald sutil
      boxShadow: "0 20px 40px -20px rgba(16, 185, 129, 0.15)"
    });

    // Pequeño pop en el icono
    gsap.to(iconRef.current, {
      scale: 1.2,
      rotate: 5,
      duration: 0.4,
      ease: "back.out(1.7)"
    });
  };

  const onMouseLeave = () => {
    // Retorno a posición original
    gsap.to(widgetRef.current, {
      y: 0,
      duration: 0.4,
      ease: "power2.out",
      borderColor: "rgba(255, 255, 255, 0.1)",
      boxShadow: "0 0px 0px 0px rgba(0, 0, 0, 0)"
    });

    gsap.to(iconRef.current, {
      scale: 1,
      rotate: 0,
      duration: 0.4,
      ease: "power2.out"
    });
  };

  return (
    <div 
      ref={widgetRef}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className={`
        relative group
        bg-[#0f0f0f]/80 dark:bg-black/40 
        backdrop-blur-xl 
        rounded-[2.5rem] 
        border border-white/10 
        p-8 
        flex flex-col justify-between
        transition-colors duration-500
        h-full
      `}
    >
      <div>
        <div className="flex justify-between items-start mb-6">
          <div 
            ref={iconRef}
            className="p-3 bg-emerald-500/10 rounded-2xl text-emerald-500 border border-emerald-500/20"
          >
            <Briefcase size={22} />
          </div>
          <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest flex items-center gap-2 bg-white/5 px-3 py-1 rounded-full border border-white/5">
            <Calendar size={12} /> {period}
          </span>
        </div>

        <h3 className="text-xl font-bold text-white mb-1 group-hover:text-emerald-400 transition-colors duration-300">
          {title}
        </h3>
        <p className="text-emerald-500 font-mono text-sm mb-4 font-semibold tracking-tight">
          {company}
        </p>
        <p className="text-gray-400 text-sm leading-relaxed mb-8">
          {description}
        </p>
      </div>

      <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
        {techs.map((tech) => (
          <span 
            key={tech} 
            className="text-[9px] px-3 py-1 bg-white/5 border border-white/10 rounded-full text-gray-300 font-bold uppercase tracking-tighter group-hover:border-emerald-500/30 transition-all duration-500"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
};

export default ExperienceWidget;