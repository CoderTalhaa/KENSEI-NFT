import React from 'react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

const roadmapSteps = [
  {
    phase: "Phase 1",
    title: "Genesis",
    status: "Completed",
    description: "The spark that ignited the Digital Kensei. We established our core community, finalized the 600 unique warrior designs, and successfully launched the public mint. The clan is born.",
    items: ["Public mint launch", "Community formation", "Initial trait reveals"]
  },
  {
    phase: "Phase 2",
    title: "Awakening",
    status: "Q2 2026",
    description: "The warriors begin to realize their true potential. Holders receive exclusive airdrops and access to the first rarity evolution mechanics. The metaverse starts to take shape.",
    items: ["Holder airdrops & exclusive drops", "Rarity evolution mechanics", "First metaverse teasers"]
  },
  {
    phase: "Phase 3",
    title: "Dominion",
    status: "Q3–Q4 2026",
    description: "Digital Kensei expand their reach. Full in-game integration allows you to play as your avatar. Elite tournaments and staking mechanisms go live for the most dedicated warriors.",
    items: ["In-game integration & playable avatars", "Elite tournaments & staking launch", "Major partner activations"]
  },
  {
    phase: "Phase 4",
    title: "Eternal",
    status: "2027+",
    description: "The legacy is cemented. DAO governance gives the clan control over the future. Continuous lore expansions and land ownership in the metaverse ensure the Kensei live forever.",
    items: ["Full metaverse land & DAO governance", "Continuous lore expansions", "Legacy holder rewards"]
  }
];

export const Roadmap = () => {
  return (
    <section id="roadmap" className="py-32 px-6 bg-black relative overflow-hidden">
      {/* Background Accents */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-red-600/5 blur-[120px]" />
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-red-600/5 blur-[120px]" />
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        <div className="text-center mb-24">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-black mb-4 italic uppercase tracking-tighter"
          >
            Path of Ascension
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-red-600 font-bold uppercase tracking-[0.3em] text-sm"
          >
            The Roadmap
          </motion.p>
        </div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-red-600/0 via-red-600/50 to-red-600/0 -translate-x-1/2 hidden md:block" />

          <div className="space-y-24">
            {roadmapSteps.map((step, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                className={cn(
                  "relative flex flex-col md:flex-row items-center gap-8 md:gap-0",
                  index % 2 === 0 ? "md:flex-row-reverse" : ""
                )}
              >
                {/* Timeline Dot */}
                <div className="absolute left-0 md:left-1/2 top-0 md:top-1/2 w-4 h-4 bg-red-600 rounded-full -translate-x-1/2 md:-translate-y-1/2 z-20 shadow-[0_0_15px_rgba(220,38,38,0.5)] hidden md:block" />

                {/* Content Card */}
                <div className="w-full md:w-[45%]">
                  <div className="bg-zinc-900/50 border border-white/5 p-8 rounded-2xl hover:border-red-600/30 transition-colors duration-500 group relative overflow-hidden">
                    {/* Hover Glow */}
                    <div className="absolute -inset-px bg-gradient-to-br from-red-600/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    
                    <div className="relative z-10">
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-red-600 font-black italic uppercase tracking-widest text-xs">{step.phase}</span>
                        <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-1 bg-white/5 rounded border border-white/5 text-zinc-400">
                          {step.status}
                        </span>
                      </div>
                      
                      <h3 className="text-2xl font-black uppercase italic tracking-tight mb-4 group-hover:text-red-500 transition-colors">
                        {step.title}
                      </h3>
                      
                      <p className="text-zinc-400 text-sm leading-relaxed mb-6">
                        {step.description}
                      </p>

                      <ul className="space-y-2">
                        {step.items.map((item, j) => (
                          <li key={j} className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-wider text-zinc-300">
                            <div className="w-1.5 h-1.5 bg-red-600 rotate-45" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Spacer for the other side */}
                <div className="hidden md:block w-[45%]" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
