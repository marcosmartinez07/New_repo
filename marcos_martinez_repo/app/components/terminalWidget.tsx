"use client"

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { TextPlugin } from "gsap/TextPlugin";

if (typeof window !== "undefined") {
  gsap.registerPlugin(TextPlugin);
}

const TerminalWidget = ({ commands = ["initializing_core_v3...", "connecting...", "status: online"] }) => {
  const widgetRef = useRef(null);
  const textRef = useRef(null);
  const [donutFrame, setDonutFrame] = useState("");

  useEffect(() => {
    const tl = gsap.timeline();

    tl.fromTo(widgetRef.current,
      { scale: 0.95, opacity: 0, y: 20 },
      { scale: 1, opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }
    );

    tl.to(textRef.current, {
      duration: 2,
      text: { value: `> ${commands.join('\n> ')}`, delimiter: "" },
      ease: "none",
    });

    // Motor de la Dona optimizado
    let A = 0, B = 0;
    
    // 1. Inicializamos frameId en 0 para que infiera tipo 'number'
    let frameId = 0;

    const renderFrame = () => {
      // 2. Tipamos los arrays b (string) y z (number) para que TS no chille
      const b: string[] = []; 
      const z: number[] = [];
      
      A += 0.05; B += 0.02;
      const cA = Math.cos(A), sA = Math.sin(A), cB = Math.cos(B), sB = Math.sin(B);
      
      for (let k = 0; k < 1760; k++) { 
        b[k] = k % 80 === 79 ? "\n" : " "; 
        z[k] = 0; 
      }
      
      for (let j = 0; j < 6.28; j += 0.07) {
        const ct = Math.cos(j), st = Math.sin(j);
        for (let i = 0; i < 6.28; i += 0.02) {
          const sp = Math.sin(i), cp = Math.cos(i), h = ct + 2, 
                D = 1 / (sp * h * sA + st * cA + 5), t = sp * h * cA - st * sA;
          const x = Math.floor(40 + 30 * D * (cp * h * cB - t * sB)), 
                y = Math.floor(12 + 15 * D * (cp * h * sB + t * cB)), 
                o = x + 80 * y,
                N = Math.floor(8 * ((st * sA - sp * ct * cA) * cB - sp * ct * sA - st * cA - cp * ct * sB));
          if (y < 22 && y >= 0 && x >= 0 && x < 79 && D > z[o]) { 
            z[o] = D; 
            b[o] = ".,-~:;=!*#$@"[N > 0 ? N : 0]; 
          }
        }
      }
      setDonutFrame(b.join(""));
      frameId = requestAnimationFrame(renderFrame);
    };

    frameId = requestAnimationFrame(renderFrame);
    return () => cancelAnimationFrame(frameId);
  }, [commands]);

  return (
    
    <div ref={widgetRef} className="relative opacity-0 w-full max-w-4xl mx-auto px-4">
      <div className="bg-[#0c0c0c]/98 backdrop-blur-3xl rounded-2xl border border-white/10 shadow-2xl overflow-hidden font-mono">
        
        {/* Header macOS */}
        <div className="flex items-center justify-between px-5 py-3 bg-white/5 border-b border-white/5">
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-[#ff5f56]" />
            <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
            <div className="w-3 h-3 rounded-full bg-[#27c93f]" />
          </div>
          <span className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">session — zsh</span>
          <div className="w-10"></div>
        </div>

        {/* Contenido: Alineado arriba (items-start) y con menos padding vertical */}
        <div className="flex flex-col md:flex-row p-6 md:p-8 gap-6 md:gap-10 items-start justify-center">
          
          <div className="flex-1 w-full pt-2">
            <span ref={textRef} className="text-emerald-400 text-sm md:text-base leading-relaxed whitespace-pre-line"></span>
            <span className="inline-block w-2 h-5 ml-1 bg-emerald-400 animate-pulse align-middle" />
          </div>

          <div className="flex-shrink-0 flex flex-col items-center">
            {/* Limitamos la altura del pre para que no empuje el layout hacia abajo */}
            <pre className="text-[7px] sm:text-[8px] leading-[8px] text-blue-500 font-bold bg-black/40 p-2 rounded-xl border border-white/5 shadow-inner overflow-hidden max-h-[160px] md:max-h-[180px]">
              {donutFrame}
            </pre>
            
            <div className="flex items-center justify-center gap-3 mt-3">
               <div className="flex gap-1">
                 {[1,2,3].map(i => (
                    <div key={i} className="w-1 h-1 rounded-full animate-bounce" style={{animationDelay: `${i*0.2}s`}} />
                 ))}
               </div>
               <span className="text-[9px] text-gray-600 font-bold tracking-widest uppercase">3D_Engine</span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default TerminalWidget;