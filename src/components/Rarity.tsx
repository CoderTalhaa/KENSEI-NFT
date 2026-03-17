import React from 'react';
import { motion } from 'motion/react';
import { Highlighter } from './Highlighter';

export const Rarity = () => {
  const rarityItems = [
    { tier: "Mythic", color: "bg-red-600", shadow: "shadow-[0_0_20px_rgba(220,38,38,0.5)]", percent: "5%", desc: "Ultra-rare traits, maximum perks, legendary status." },
    { tier: "Epic", color: "bg-purple-600", shadow: "shadow-[0_0_20px_rgba(147,51,234,0.5)]", percent: "20%", desc: "Powerful attributes, strong utility boost." },
    { tier: "Rare", color: "bg-blue-600", shadow: "shadow-[0_0_20px_rgba(37,99,235,0.5)]", percent: "75%", desc: "Still unique — entry to the clan with solid value." }
  ];

  return (
    <section className="py-32 px-6 bg-zinc-950 border-y border-white/5">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-black mb-4 italic uppercase tracking-tighter"
          >
            Rarity Hierarchy
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-red-600 font-bold uppercase tracking-[0.3em] text-sm"
          >
            <Highlighter color="rgba(220, 38, 38, 0.3)" action="box" isView={true}>3 Tiers of Power</Highlighter>
          </motion.p>
        </div>
        
        <div className="space-y-12">
          {rarityItems.map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col md:flex-row items-center gap-8 p-8 bg-zinc-900/30 border border-white/5 rounded-sm group hover:border-white/10 transition-colors"
            >
              <motion.div 
                whileHover={{ scale: 1.1, rotate: 5 }}
                className={`w-24 h-24 flex-shrink-0 flex items-center justify-center rounded-full border-2 border-white/10 ${item.shadow}`}
              >
                <span className="text-xl font-black italic uppercase tracking-tighter">{item.tier[0]}</span>
              </motion.div>
              <div className="flex-grow text-center md:text-left">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
                  <h3 className="text-2xl font-black uppercase italic tracking-tight group-hover:text-white transition-colors">{item.tier}</h3>
                  <span className="text-zinc-500 font-bold tracking-widest">{item.percent}</span>
                </div>
                <p className="text-zinc-400 leading-relaxed mb-6">{item.desc}</p>
                <div className="w-full h-2 bg-zinc-800 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: item.percent }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.5 + (i * 0.1) }}
                    className={`h-full ${item.color}`} 
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-20 text-center space-y-4"
        >
          <p className="text-zinc-500 text-xs font-bold uppercase tracking-[0.2em]">Traits locked at mint. Evolution mechanics incoming.</p>
          <p className="text-2xl font-black italic uppercase tracking-tighter text-white">Rarity = Power. Power = Legacy.</p>
        </motion.div>
      </div>
    </section>
  );
};
