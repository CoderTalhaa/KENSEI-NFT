import React from 'react';
import Magnet from './ui/Magnet';

export const Mint = () => {
  return (
    <section id="mint" className="py-32 px-6 bg-zinc-950 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/cyber-bg/1920/1080')] opacity-10 bg-cover bg-center grayscale" />
      <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black" />
      
      <div className="max-w-4xl mx-auto relative z-10 text-center">
        <h2 className="text-6xl md:text-8xl font-black mb-8 italic uppercase tracking-tighter leading-none">
          MINT YOUR<br />
          <span className="text-red-600">KENSEI</span>
        </h2>
        <p className="text-xl md:text-2xl font-bold mb-12 italic text-zinc-300">Only 600 will ever exist. First come. First forged.</p>
        
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="p-8 bg-black/60 border border-white/10 rounded-sm">
            <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-500 mb-2">Public Price</div>
            <div className="text-3xl font-black italic tracking-tight">0.12 ETH</div>
          </div>
          <div className="p-8 bg-black/60 border border-red-600/20 rounded-sm">
            <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-red-500 mb-2">Whitelist Price</div>
            <div className="text-3xl font-black italic tracking-tight text-red-600">0.09 ETH</div>
          </div>
        </div>
        
        <div className="mb-12 space-y-4">
          <div className="flex justify-between text-xs font-bold uppercase tracking-widest mb-2">
            <span>Supply Remaining</span>
            <span className="text-red-600">412 / 600</span>
          </div>
          <div className="w-full h-4 bg-zinc-900 rounded-full overflow-hidden border border-white/5 p-1">
            <div className="h-full bg-red-600 rounded-full shadow-[0_0_15px_rgba(220,38,38,0.6)]" style={{ width: '68%' }} />
          </div>
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500">Mint Window: Live until sold out.</p>
        </div>
        
        <div className="flex flex-col items-center gap-8">
          <Magnet padding={50} magnetStrength={40}>
            <button className="group relative w-full max-w-md bg-red-600 hover:bg-red-700 text-white py-6 rounded-sm text-2xl font-black uppercase tracking-[0.3em] transition-all shadow-[0_0_40px_rgba(220,38,38,0.4)] active:scale-95">
              MINT NOW
              <div className="absolute -inset-2 border-2 border-red-600/30 scale-105 opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>
          </Magnet>
          <div className="flex flex-wrap justify-center gap-4">
            <Magnet padding={20} magnetStrength={15}>
              <button className="text-xs font-bold uppercase tracking-widest text-zinc-400 hover:text-white transition-colors border border-white/10 px-6 py-3 rounded-sm">MINT NOW</button>
            </Magnet>
            <Magnet padding={20} magnetStrength={15}>
              <button className="text-xs font-bold uppercase tracking-widest text-zinc-400 hover:text-white transition-colors border border-white/10 px-6 py-3 rounded-sm">MINT NOW</button>
            </Magnet>
          </div>
          <p className="text-sm font-bold italic text-zinc-400">Whitelist spots still available — join Discord for priority.</p>
        </div>
      </div>
    </section>
  );
};
