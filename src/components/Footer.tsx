import React from 'react';
import { Sword } from 'lucide-react';
import Magnet from './ui/Magnet';

export const Footer = () => {
  return (
    <footer className="py-12 px-6 bg-black border-t border-white/10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex flex-col items-center md:items-start gap-2">
          <div className="flex items-center gap-2">
            <Sword className="text-red-600 w-5 h-5" />
            <span className="font-black tracking-tighter text-lg uppercase italic">NEXON | Digital Kensei</span>
          </div>
          <p className="text-zinc-600 text-[10px] font-bold uppercase tracking-[0.2em]">© 2026 Honor. Code. Future.</p>
        </div>
        
        <div className="flex flex-wrap justify-center gap-8 text-[10px] font-bold uppercase tracking-widest text-zinc-500">
          <Magnet padding={10} magnetStrength={5} wrapperClassName="inline-block">
            <a href="#" className="hover:text-red-600 transition-colors">Explore Collection</a>
          </Magnet>
          <Magnet padding={10} magnetStrength={5} wrapperClassName="inline-block">
            <a href="#" className="hover:text-red-600 transition-colors">Join Discord</a>
          </Magnet>
          <Magnet padding={10} magnetStrength={5} wrapperClassName="inline-block">
            <a href="#" className="hover:text-red-600 transition-colors">Follow on X</a>
          </Magnet>
          <Magnet padding={10} magnetStrength={5} wrapperClassName="inline-block">
            <a href="#" className="hover:text-red-600 transition-colors">Terms</a>
          </Magnet>
          <Magnet padding={10} magnetStrength={5} wrapperClassName="inline-block">
            <a href="#" className="hover:text-red-600 transition-colors">Privacy</a>
          </Magnet>
        </div>
        
        <div className="text-red-600 font-black text-2xl italic">サムライ</div>
      </div>
    </footer>
  );
};
