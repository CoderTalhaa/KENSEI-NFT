import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { Highlighter } from './Highlighter';

export const About = () => {
  return (
    <section id="about" className="py-32 px-6 relative border-y border-white/5">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-20 items-center">
        <div className="relative aspect-square bg-zinc-900/50 border border-white/10 rounded-2xl overflow-hidden group">
          <img 
            src="https://picsum.photos/seed/cyber-samurai-1/800/800" 
            alt="Cyber Samurai Silhouette" 
            className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
          <div className="absolute bottom-8 left-8">
            <span className="text-red-600 font-bold text-4xl italic">武士道</span>
          </div>
        </div>
        
        <div className="text-center md:text-left">
          <h2 className="text-4xl md:text-6xl font-black mb-8 italic uppercase tracking-tighter">
            Digital <Highlighter color="rgba(220, 38, 38, 0.4)" action="underline" isView={true}>Kensei</Highlighter>
          </h2>
          <p className="text-2xl text-red-600 font-bold mb-6 italic">武士道 meets the metaverse.</p>
          <div className="space-y-6 text-zinc-400 text-lg leading-relaxed">
            <p>
              Digital Kensei fuses ancient Japanese samurai aesthetics with <Highlighter color="rgba(220, 38, 38, 0.2)" action="highlight" isView={true}>bleeding-edge</Highlighter> cyberpunk technology.
            </p>
            <p>
              Each NFT is a battle-ready digital soul — generated from AI-driven code, layered with honor, discipline, and futuristic power.
            </p>
            <p className="text-white font-bold">
              In a world drowning in copies, these <Highlighter color="rgba(220, 38, 38, 0.4)" action="circle" isView={true} padding={10}>600 warriors</Highlighter> stand eternal.
            </p>
          </div>
          
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              "Limited supply: 600 total",
              "Every piece unique",
              "Cyber Bushido philosophy",
              "Fixed forever"
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-zinc-300">
                <CheckCircle2 className="text-red-600 w-5 h-5" />
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
