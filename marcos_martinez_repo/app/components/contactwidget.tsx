"use client"

import { useRef, useState } from "react";
import gsap from "gsap";
import { Send, Terminal } from "lucide-react";

// Definimos los SVGs como constantes para que el código sea limpio y 100% funcional
const IconLinkedin = () => (
  <svg role="img" viewBox="0 0 24 24" className="w-5 h-5 fill-current" xmlns="http://www.w3.org/2000/svg">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

const IconGithub = () => (
  <svg role="img" viewBox="0 0 24 24" className="w-5 h-5 fill-current" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
  </svg>
);

const ContactWidget = () => {
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [isSending, setIsSending] = useState(false);
  const buttonRef = useRef(null);

  const handleSubmit = async (e:any) => {
    e.preventDefault();
    setIsSending(true);
    
    gsap.to(buttonRef.current, { scale: 0.95, duration: 0.1, yoyo: true, repeat: 1 });
    
    // Simulación de envío
    setTimeout(() => {
      alert("¡Mensaje enviado con éxito!");
      setIsSending(false);
      setFormState({ name: "", email: "", message: "" });
    }, 2000);
  };

  return (
    <section id="contact" className="py-24 px-6 max-w-[60rem] mx-auto">
      <div className="flex items-center gap-4 mb-12">
        <h2 className="text-3xl font-bold text-white italic tracking-tight">Contacto</h2>
        <div className="h-[1px] flex-1 bg-white/10" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Info lateral (Social Nodes) */}
        <div className="space-y-6">
          <div className="bg-white/5 backdrop-blur-2xl p-8 rounded-[2.5rem] border border-white/10 shadow-2xl">
            <h3 className="text-emerald-500 font-mono text-[10px] mb-8 uppercase tracking-[0.2em] font-bold opacity-70">
              social_nodes
            </h3>
            
            <div className="flex flex-col gap-6">
              <a href="https://github.com/marcosmartinez07" target="_blank" className="flex items-center gap-4 text-gray-400 hover:text-white transition-all group">
                <div className="p-3 bg-white/5 rounded-2xl group-hover:bg-emerald-500/10 group-hover:text-emerald-500 transition-all duration-300">
                  <IconGithub />
                </div>
                <span className="font-mono text-sm tracking-tight">marcosmartinez07</span>
              </a>

              <a href="https://linkedin.com/in/marcos-paul-martinez-del-franco-9ba8b3395/" target="_blank" className="flex items-center gap-4 text-gray-400 hover:text-white transition-all group">
                <div className="p-3 bg-white/5 rounded-2xl group-hover:bg-[#0A66C2]/20 group-hover:text-[#0A66C2] transition-all duration-300">
                  <IconLinkedin />
                </div>
                <span className="font-mono text-sm tracking-tight">Marcos Martinez</span>
              </a>
            </div>
          </div>

          {/* Estado de disponibilidad */}
          <div className="bg-emerald-500/5 backdrop-blur-2xl p-8 rounded-[2.5rem] border border-emerald-500/10 text-center group">
             <Terminal size={32} className="mx-auto text-emerald-500 mb-4 group-hover:scale-110 transition-transform" />
             <p className="text-emerald-200/60 text-[11px] font-mono leading-relaxed">
               "Sistemas listos para recibir nuevas colaboraciones técnicas."
             </p>
          </div>
        </div>

        {/* Formulario */}
        <div className="md:col-span-2 bg-white/5 backdrop-blur-3xl p-10 rounded-[3rem] border border-white/10 shadow-2xl">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <label className="text-[10px] uppercase font-mono text-gray-500 ml-4 font-bold tracking-widest">Nombre_</label>
                <input 
                  required
                  type="text"
                  placeholder="John Doe"
                  className="w-full bg-black/20 border border-white/5 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-emerald-500/40 focus:bg-black/40 transition-all placeholder:text-gray-700"
                  value={formState.name}
                  onChange={(e) => setFormState({...formState, name: e.target.value})}
                />
              </div>
              <div className="space-y-3">
                <label className="text-[10px] uppercase font-mono text-gray-500 ml-4 font-bold tracking-widest">Email_</label>
                <input 
                  required
                  type="email"
                  placeholder="john@example.com"
                  className="w-full bg-black/20 border border-white/5 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-emerald-500/40 focus:bg-black/40 transition-all placeholder:text-gray-700"
                  value={formState.email}
                  onChange={(e) => setFormState({...formState, email: e.target.value})}
                />
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-[10px] uppercase font-mono text-gray-500 ml-4 font-bold tracking-widest">Mensaje_</label>
              <textarea 
                required
                rows={4}
                placeholder="Describí tu proyecto o propuesta..."
                className="w-full bg-black/20 border border-white/5 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-emerald-500/40 focus:bg-black/40 transition-all resize-none placeholder:text-gray-700"
                value={formState.message}
                onChange={(e) => setFormState({...formState, message: e.target.value})}
              />
            </div>

            <button 
              ref={buttonRef}
              disabled={isSending}
              className="group relative w-full overflow-hidden rounded-[1.5rem] bg-emerald-500 py-5 font-black text-[12px] text-black tracking-[0.2em] transition-all hover:bg-emerald-400 active:scale-95 disabled:opacity-50"
            >
              <div className="flex items-center justify-center gap-3">
                {isSending ? (
                  <div className="h-5 w-5 animate-spin rounded-full border-2 border-black border-t-transparent" />
                ) : (
                  <>
                    <span>ENVIAR SOLICITUD</span>
                    <Send size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </>
                )}
              </div>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactWidget;