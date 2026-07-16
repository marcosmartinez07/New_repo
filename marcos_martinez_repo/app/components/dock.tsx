"use client"

import { useRef } from "react";
import gsap from "gsap";
import { Home, Briefcase, Code, Mail, FileText } from "lucide-react";

const DockItem = ({ 
  icon: Icon, 
  label, 
  onClick 
}: { 
  icon: React.ElementType; 
  label: string; 
  onClick?: () => void; 
}) => {
  const itemRef = useRef(null);

  const onMouseEnter = () => {
    gsap.to(itemRef.current, {
      scale: 1.5,
      y: -10,
      duration: 0.3,
      ease: "power2.out"
    });
  };

  const onMouseLeave = () => {
    gsap.to(itemRef.current, {
      scale: 1,
      y: 0,
      duration: 0.3,
      ease: "power2.out"
    });
  };

  return (
    <div className="relative flex flex-col items-center group">
      {/* Label estilo macOS */}
      <span className="absolute -top-12 px-3 py-1 bg-black/50 backdrop-blur-md border border-white/10 rounded-lg text-[11px] text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap">
        {label}
      </span>
      
      <button
        ref={itemRef}
        onClick={onClick}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
        className="w-12 h-12 flex items-center justify-center bg-white/5 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-xl transition-all hover:bg-white/15 text-white/80 hover:text-white"
      >
        <Icon size={22} strokeWidth={1.5} />
      </button>
    </div>
  );
};

const Dock = () => {
  // Función simple para scroll (puedes mejorarla con ScrollToPlugin de GSAP)
  const scrollTo = (id: any) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
      <div className="flex items-end gap-3 px-4 py-3 bg-black/30 backdrop-blur-3xl border border-white/10 rounded-[2.2rem] shadow-2xl">
        
        <DockItem icon={Home} label="Inicio" onClick={() => scrollTo("home")} />
        
        <DockItem icon={Briefcase} label="Experiencia" onClick={() => scrollTo("experience")} />
        
        <DockItem icon={Code} label="Proyectos" onClick={() => scrollTo("projects")} />
        
        <DockItem icon={Mail} label="Contacto" onClick={() => scrollTo("contact")} />
        
        {/* Separador */}
        <div className="w-px h-8 bg-white/10 mx-1 self-center" />
        
        <DockItem icon={FileText} label="Descargar CV" onClick={() => window.open('/cv.pdf')} />
        
      </div>
    </nav>
  );
};

export default Dock;