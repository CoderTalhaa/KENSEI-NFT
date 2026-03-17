import React from 'react';
import { MessageSquare, Twitter, Instagram } from 'lucide-react';
import Magnet from './ui/Magnet';

export const Community = () => {
  return (
    <section className="py-32 px-6 border-y border-white/5 text-center">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-5xl md:text-7xl font-black mb-8 italic uppercase tracking-tighter">Join the Clan</h2>
        <p className="text-xl text-zinc-400 mb-12 max-w-2xl mx-auto">
          Share your warrior. Forge alliances. The metaverse needs its guardians.
        </p>
        
        <div className="flex flex-wrap justify-center gap-6 mb-16">
          <Magnet padding={30} magnetStrength={20}>
            <a href="#" className="flex items-center gap-3 bg-zinc-900 hover:bg-zinc-800 border border-white/10 px-8 py-4 rounded-sm transition-all group">
              <MessageSquare className="w-5 h-5 text-red-600 group-hover:scale-110 transition-transform" />
              <div className="text-left">
                <div className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Discord</div>
                <div className="text-sm font-black uppercase italic tracking-tight">2,500+ Samurai</div>
              </div>
            </a>
          </Magnet>
          <Magnet padding={30} magnetStrength={20}>
            <a href="#" className="flex items-center gap-3 bg-zinc-900 hover:bg-zinc-800 border border-white/10 px-8 py-4 rounded-sm transition-all group">
              <Twitter className="w-5 h-5 text-red-600 group-hover:scale-110 transition-transform" />
              <div className="text-left">
                <div className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">X / Twitter</div>
                <div className="text-sm font-black uppercase italic tracking-tight">@DigitalKensei</div>
              </div>
            </a>
          </Magnet>
          <Magnet padding={30} magnetStrength={20}>
            <a href="#" className="flex items-center gap-3 bg-zinc-900 hover:bg-zinc-800 border border-white/10 px-8 py-4 rounded-sm transition-all group">
              <Instagram className="w-5 h-5 text-red-600 group-hover:scale-110 transition-transform" />
              <div className="text-left">
                <div className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Instagram</div>
                <div className="text-sm font-black uppercase italic tracking-tight">@nexon_kensei</div>
              </div>
            </a>
          </Magnet>
        </div>
      </div>
    </section>
  );
};
