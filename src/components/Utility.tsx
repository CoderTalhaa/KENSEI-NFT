import React from 'react';

export const Utility = () => {
  return (
    <section className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-black mb-4 italic uppercase tracking-tighter">Utility of the Blade</h2>
          <div className="w-24 h-1 bg-red-600 mx-auto" />
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { title: "Playable Avatar", desc: "Use your Kensei in upcoming games & metaverse worlds." },
            { title: "Staking Rewards", desc: "Earn based on rarity tier. Your warrior fights for you offline." },
            { title: "Exclusive Drops", desc: "Early access to merch, extensions, and secret collaborations." },
            { title: "Clan Membership", desc: "Private Discord, voting power, and exclusive IRL events." },
            { title: "Metaverse Land", desc: "Priority claims on Digital Kensei territory in the future." },
            { title: "Tournaments", desc: "Enter elite battle arenas for massive prize pools." }
          ].map((perk, i) => (
            <div key={i} className="p-10 bg-zinc-900/20 border border-white/5 hover:bg-zinc-900/40 transition-all rounded-sm">
              <h3 className="text-xl font-black mb-4 uppercase italic tracking-tight text-red-600">{perk.title}</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">{perk.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
