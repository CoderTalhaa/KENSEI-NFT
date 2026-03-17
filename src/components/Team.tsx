import React from 'react';

export const Team = () => {
  return (
    <section className="py-32 px-6 bg-zinc-950 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-black mb-4 italic uppercase tracking-tighter">The Forgers</h2>
          <p className="text-red-600 font-bold uppercase tracking-[0.3em] text-sm">Honor guides us. Code binds us.</p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { name: "Akira Neo", role: "Creative Director", desc: "Traditional Japanese ink + cyberpunk visionary", seed: "team-1" },
            { name: "Satoshi Code", role: "Lead Developer", desc: "Smart contract & blockchain architect", seed: "team-2" },
            { name: "Hana Shadow", role: "Community & Ops", desc: "Building the clan since day zero", seed: "team-3" },
            { name: "Ronin Council", role: "Strategic Advisors", desc: "Web3 gaming & NFT veterans", seed: "team-4" }
          ].map((member, i) => (
            <div key={i} className="text-center group">
              <div className="aspect-square bg-zinc-900 rounded-sm mb-6 overflow-hidden border border-white/5 group-hover:border-red-600/50 transition-all">
                <img 
                  src={`https://picsum.photos/seed/${member.seed}/400/400`} 
                  alt={member.name} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
              <h3 className="text-xl font-black uppercase italic tracking-tight mb-1">{member.name}</h3>
              <div className="text-red-600 text-[10px] font-bold uppercase tracking-widest mb-4">{member.role}</div>
              <p className="text-zinc-500 text-xs leading-relaxed max-w-[200px] mx-auto">{member.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
