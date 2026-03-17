import React from "react";
import { ExternalLink, Shield } from "lucide-react";
import { motion } from "motion/react";
import Magnet from "./ui/Magnet";

const artifacts = [
  {
    id: 1001,
    src: "p1.jpg",
    name: "Shadow Ronin",
    type: "Stealth Unit",
    rarity: "Legendary",
  },
  {
    id: 1002,
    src: "p2.jpg",
    name: "Glitch Shogun",
    type: "Heavy Command",
    rarity: "Mythic",
  },
  {
    id: 1003,
    src: "p3.jpg",
    name: "Neon Assassin",
    type: "Infiltration",
    rarity: "Epic",
  },
  {
    id: 1004,
    src: "p4.jpg",
    name: "Cyber Monk",
    type: "Support Tech",
    rarity: "Rare",
  },
];

export const Collection = () => {
  return (
    <section
      id="collection"
      className="py-32 px-6 border-t border-white/5 bg-black"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <h2 className="text-4xl md:text-6xl font-black mb-4 italic uppercase tracking-tighter">
              The First Wave
            </h2>
            <p className="text-zinc-400 text-lg max-w-xl">
              Behold the Genesis warriors. From shadowy ronin with glitch blades
              to shogun overlords pulsing with red neon.
            </p>
          </div>
          <Magnet padding={30} magnetStrength={20}>
            <button className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-red-600 hover:text-red-500 transition-colors border-b border-red-600 pb-1">
              Explore Full Collection <ExternalLink className="w-4 h-4" />
            </button>
          </Magnet>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {artifacts.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="group relative aspect-[16/10] overflow-hidden rounded-3xl border border-white/10 bg-zinc-900/50"
            >
              <img
                src={item.src}
                alt={item.name}
                className="h-full w-full object-cover opacity-60 transition-all duration-700 group-hover:scale-110 group-hover:opacity-100"
                referrerPolicy="no-referrer"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-40" />

              {/* Content */}
              <div className="absolute inset-0 flex flex-col justify-end p-8">
                <div className="flex items-center gap-2 mb-2">
                  <Shield className="w-4 h-4 text-red-600" />
                  <span className="text-[10px] font-black uppercase tracking-widest text-red-500">
                    {item.rarity}
                  </span>
                </div>
                <h3 className="text-3xl font-black uppercase italic tracking-tighter text-white mb-1">
                  {item.name}
                </h3>
                <div className="flex justify-between items-center">
                  <p className="text-zinc-400 text-sm font-medium uppercase tracking-wider">
                    {item.type}
                  </p>
                  <span className="text-zinc-600 text-xs font-mono">
                    #{item.id}
                  </span>
                </div>
              </div>

              {/* Hover Border Glow */}
              <div className="absolute inset-0 border-2 border-red-600/0 transition-all duration-500 group-hover:border-red-600/50 rounded-3xl pointer-events-none" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
