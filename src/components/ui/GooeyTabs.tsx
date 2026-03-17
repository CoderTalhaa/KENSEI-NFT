import React, { useState, useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import GooeySvgFilter from "./GooeySvgFilter";

const TAB_CONTENT = [
  {
    title: "Artistry",
    items: [
      "Hand-crafted cyber-samurai detail",
      "Neon scars & glowing eyes",
      "Custom katana engravings",
      "Unique sakura patterns",
    ],
  },
  {
    title: "Rarity",
    items: [
      "3-tier scarcity system",
      "Rare → Epic → Mythic",
      "Provably fair distribution",
      "Long-term value appreciation",
    ],
  },
  {
    title: "Utility",
    items: [
      "Future in-game avatars",
      "Metaverse land integration",
      "Staking rewards (KENSEI tokens)",
      "Exclusive physical activations",
    ],
  },
  {
    title: "Clan",
    items: [
      "Private Discord channels",
      "Priority minting for drops",
      "Governance voting rights",
      "Inner circle networking",
    ],
  },
];

export default function GooeyTabs() {
  const [activeTab, setActiveTab] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [isSafari, setIsSafari] = useState(false);

  useEffect(() => {
    const checkScreen = () => setIsMobile(window.innerWidth < 768);
    const checkSafari = () =>
      setIsSafari(/^((?!chrome|android).)*safari/i.test(navigator.userAgent));

    checkScreen();
    checkSafari();
    window.addEventListener("resize", checkScreen);
    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  return (
    <div className="relative w-full flex flex-col items-center py-12 px-4 md:px-8 bg-black border border-white/5 rounded-sm overflow-hidden h-full">
      <GooeySvgFilter id="gooey-filter" strength={isMobile ? 8 : 15} />

      <div className="w-full flex justify-between items-center mb-12">
        <div className="flex flex-col">
          <span className="text-red-600 text-[10px] font-black uppercase tracking-[0.3em] mb-1">
            System Status
          </span>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-red-600 rounded-full animate-pulse" />
            <span className="text-white text-xs font-bold uppercase">
              Gooey Matrix Active
            </span>
          </div>
        </div>
      </div>

      <div className="w-full max-w-4xl relative">
        <div
          className="absolute inset-0"
          style={{ filter: "url(#gooey-filter)" }}
        >
          <div className="flex w-full">
            {TAB_CONTENT.map((_, index) => (
              <div key={index} className="relative flex-1 h-14 md:h-20">
                {activeTab === index && (
                  <motion.div
                    layoutId="active-tab"
                    className="absolute inset-0 bg-red-600"
                    transition={{
                      type: "spring",
                      bounce: 0.0,
                      duration: isSafari ? 0 : 0.4,
                    }}
                  />
                )}
              </div>
            ))}
          </div>
          {/* Content panel */}
          <div className="w-full min-h-[350px] md:min-h-[400px] bg-red-600 overflow-hidden">
            <AnimatePresence mode="popLayout">
              <motion.div
                key={activeTab}
                initial={{
                  opacity: 0,
                  y: 50,
                  filter: "blur(10px)",
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                  filter: "blur(0px)",
                }}
                exit={{
                  opacity: 0,
                  y: -50,
                  filter: "blur(10px)",
                }}
                transition={{
                  duration: 0.2,
                  ease: "easeOut",
                }}
                className="p-8 md:p-12"
              >
                <div className="space-y-4">
                  <h4 className="text-black font-black text-2xl uppercase italic tracking-tighter">
                    {TAB_CONTENT[activeTab].title} Protocol
                  </h4>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2">
                    {TAB_CONTENT[activeTab].items.map((item, index) => (
                      <li
                        key={index}
                        className="border-b border-black/20 py-2 text-black font-bold text-sm uppercase tracking-tight flex items-center gap-2"
                      >
                        <span className="w-1.5 h-1.5 bg-black rounded-full" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Interactive text overlay, no filter */}
        <div className="relative flex w-full">
          {TAB_CONTENT.map((tab, index) => (
            <button
              key={index}
              onClick={() => setActiveTab(index)}
              className="flex-1 h-14 md:h-20 group"
            >
              <span
                className={`
                w-full h-full flex items-center justify-center font-black uppercase italic tracking-tighter transition-colors
                ${activeTab === index ? "text-black" : "text-zinc-500 group-hover:text-white"}
              `}
              >
                {tab.title}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
