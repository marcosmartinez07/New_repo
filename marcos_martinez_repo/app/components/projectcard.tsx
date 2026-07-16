"use client"

import { useRef } from "react";
import gsap from "gsap";
import { ExternalLink, Layers } from "lucide-react";
import { 
  SiTypescript, 
  SiPostgresql, 
  SiNextdotjs, 
  SiNestjs, 
  SiDocker, 
  SiTailwindcss, 
  SiGithub 
} from "react-icons/si";

const TECH_ICONS: Record<string, React.ReactNode> = {
  "Next.js": <SiNextdotjs className="text-white" />,
  "TypeScript": <SiTypescript className="text-[#3178C6]" />,
  "PostgreSQL": <SiPostgresql className="text-[#4169E1]" />,
  "NestJS": <SiNestjs className="text-[#E0234E]" />,
  "Docker": <SiDocker className="text-[#2496ED]" />,
  "Tailwind": <SiTailwindcss className="text-[#06B6D4]" />,
};

interface ProjectCardProps {
  title: string;
  category: string;
  description: string;
  tags: string[];
  link?: string;
  github?: string;
  size?: "small" | "large";
}

const ProjectCard = ({ title, category, description, tags, link, github, size = "small" }: ProjectCardProps) => {
  const cardRef = useRef(null);
  const imageRef = useRef(null);

  const onMouseEnter = () => {
    // Elevamos la card completa y le damos brillo al borde
    gsap.to(cardRef.current, { 
      y: -12, 
      duration: 0.4, 
      ease: "power2.out",
      borderColor: "rgba(16, 185, 129, 0.4)", // Color esmeralda sutil
      boxShadow: "0 20px 40px -20px rgba(0, 0, 0, 0.5)" 
    });
    
    // Zoom a la imagen interna
    gsap.to(imageRef.current, { 
      scale: 1.15, 
      duration: 0.5, 
      ease: "power2.out" 
    });
  };

  const onMouseLeave = () => {
    // Volvemos a la posición original
    gsap.to(cardRef.current, { 
      y: 0, 
      duration: 0.4, 
      ease: "power2.out",
      borderColor: "rgba(255, 255, 255, 0.1)",
      boxShadow: "0 0px 0px 0px rgba(0, 0, 0, 0)" 
    });
    
    gsap.to(imageRef.current, { 
      scale: 1, 
      duration: 0.5, 
      ease: "power2.out" 
    });
  };

  const colSpan = size === "large" ? "md:col-span-2" : "col-span-1";

  return (
    <div 
      ref={cardRef}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className={`
        ${colSpan}
        relative group overflow-hidden
        bg-[#0f0f0f]/80 backdrop-blur-2xl
        rounded-[2.5rem] border border-white/10
        min-h-[420px] flex flex-col
        transition-colors duration-500
      `}
    >
      {/* Contenedor de Imagen con gradiente */}
      <div className="h-52 m-4 rounded-[1.8rem] bg-gradient-to-br from-emerald-500/10 via-transparent to-blue-500/10 relative overflow-hidden border border-white/5">
        <div 
          ref={imageRef}
          className="absolute inset-0 flex items-center justify-center text-white/10"
        >
          <Layers size={100} strokeWidth={0.5} />
        </div>
        
        <div className="absolute top-4 left-4 px-3 py-1 bg-black/60 backdrop-blur-md rounded-full text-[10px] text-emerald-400 font-mono border border-white/10 tracking-widest uppercase">
          {category}
        </div>
      </div>

      {/* Contenido principal */}
      <div className="p-8 pt-4 flex-1 flex flex-col justify-between">
        <div>
          <a href={link} target="_blank" className="text-2xl font-bold text-white mb-3 group-hover:text-emerald-400 transition-colors duration-300">
            {title}
          </a>
          <p className="text-gray-400 text-sm leading-relaxed mb-6 line-clamp-3 font-medium">
            {description}
          </p>
        </div>

        <div>
          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-8">
            {tags.map(tag => (
              <span key={tag} className="flex items-center gap-2 text-[9px] font-bold text-gray-400 bg-white/5 px-3 py-1.5 rounded-full border border-white/5 group-hover:border-emerald-500/30 transition-all duration-500 uppercase tracking-tighter">
                {TECH_ICONS[tag] || null}
                {tag}
              </span>
            ))}
          </div>

          {/* Footer de la Card con links */}
          <div className="flex items-center justify-between border-t border-white/5 pt-6">
            <div className="flex gap-5">
              {link && (
                <a href={link} target="_blank" className="text-gray-500 hover:text-emerald-400 transition-all duration-300 hover:scale-110">
                  <ExternalLink size={18} />
                </a>
              )}
              {github && (
                <a href={github} target="_blank" className="text-gray-500 hover:text-white transition-all duration-300 flex items-center gap-2 group/git">
                  <SiGithub size={18} />
                  <span className="text-[9px] font-bold tracking-widest opacity-0 group-hover/git:opacity-100 -translate-x-2 group-hover/git:translate-x-0 transition-all">CODE</span>
                </a>
              )}
            </div>
            
            <div className="h-1 w-12 bg-white/10 rounded-full group-hover:bg-emerald-500/50 transition-colors" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;