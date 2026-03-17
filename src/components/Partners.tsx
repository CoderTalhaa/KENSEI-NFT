import React from 'react';

export const Partners = () => {
  return (
    <section className="py-24 px-6 bg-zinc-950">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h3 className="text-xs font-bold uppercase tracking-[0.4em] text-zinc-500 mb-4 italic">Allies in the Shadows</h3>
        </div>
        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-40 grayscale hover:grayscale-0 transition-all">
          <div className="text-2xl font-black italic tracking-tighter uppercase">Polygon Labs</div>
          <div className="text-2xl font-black italic tracking-tighter uppercase">Nexon Games</div>
          <div className="text-2xl font-black italic tracking-tighter uppercase">Meta-Forge</div>
          <div className="text-2xl font-black italic tracking-tighter uppercase">Cyber-Grid</div>
        </div>
      </div>
    </section>
  );
};
