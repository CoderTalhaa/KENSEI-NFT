import React from "react";
import { ChevronDown } from "lucide-react";
import Magnet from "./ui/Magnet";
import FloatingLines from "./FloatingLines";
import { Highlighter } from "./Highlighter";

export const Hero = () => {
  return (
    <section className="relative h-screen flex items-center justify-center pt-20 bg-zinc-950">
      <div className="absolute inset-0 z-0 opacity-60">
        <FloatingLines
          enabledWaves={["top", "middle", "bottom"]}
          lineCount={8}
          lineDistance={8}
          bendRadius={8}
          bendStrength={-0.5}
          interactive={true}
          // parallax={true}
          linesGradient={["#dc2626", "#ef4444", "#991b1b"]}
        />
      </div>

      <div className="relative z-10 text-center px-6 max-w-6xl mx-auto">
        <div className="mb-4 inline-block px-3 py-1 border border-red-600/30 bg-red-600/10 rounded-full">
          <span className="text-red-500 text-[10px] font-bold tracking-[0.3em] uppercase">
            サムライ • サイバー時代の剣聖
          </span>
        </div>
        <h1 className="text-7xl md:text-9xl font-black tracking-tighter leading-none mb-6 italic">
          DIGITAL
          <br />
          <span className="bg-gradient-to-r from-red-600 via-red-500 to-red-900 bg-clip-text p-8 text-transparent ">
            KENSEI
          </span>
        </h1>
        <div className="flex flex-col items-center gap-6">
          <div className="text-xs font-bold tracking-[0.2em] text-zinc-500 uppercase">
            Exclusivity Level:{" "}
            <Highlighter
              color="rgba(220, 38, 38, 0.3)"
              action="highlight"
              isView={true}
            >
              <span className="text-white">Absolute</span>
            </Highlighter>{" "}
            | Only 600 exist
          </div>
          <Magnet padding={50} magnetStrength={30}>
            <a
              href="#mint"
              className="group relative bg-red-600 hover:bg-red-700 text-white px-12 py-5 rounded-sm text-lg font-black uppercase tracking-[0.2em] transition-all shadow-[0_0_30px_rgba(220,38,38,0.5)] active:scale-95 block"
            >
              MINT NOW
              <div className="absolute -inset-1 border border-red-600/50 scale-105 opacity-0 group-hover:opacity-100 transition-opacity" />
            </a>
          </Magnet>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-50">
        <ChevronDown className="w-6 h-6" />
      </div>
    </section>
  );
};
