import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView, animate } from 'motion/react';

const Counter = ({ value, suffix = "" }: { value: string, suffix?: string }) => {
  const [displayValue, setDisplayValue] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const numericValue = parseInt(value.replace(/[^0-9]/g, ''));

  useEffect(() => {
    if (isInView) {
      const controls = animate(0, numericValue, {
        duration: 2,
        ease: "easeOut",
        onUpdate: (latest) => setDisplayValue(Math.floor(latest)),
      });
      return () => controls.stop();
    }
  }, [isInView, numericValue]);

  return (
    <span ref={ref}>
      {displayValue}{value.includes('+') ? '+' : ''}{suffix}
    </span>
  );
};

export const Stats = () => {
  const stats = [
    { label: "Total Supply", value: "600" },
    { label: "Unique Owners", value: "200+" },
    { label: "Trade Volume", value: "180", suffix: " ETH" },
    { label: "Rarity Tiers", value: "3" },
    { label: "Blockchain", value: "Ethereum", isText: true },
    { label: "Status", value: "Live", isText: true }
  ];

  return (
    <section className="py-24 px-6 bg-red-600">
      <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-8 text-center">
        {stats.map((stat, i) => (
          <motion.div 
            key={i} 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="flex flex-col gap-1"
          >
            <div className="text-4xl md:text-5xl font-black italic tracking-tighter text-white">
              {stat.isText ? (
                stat.value
              ) : (
                <Counter value={stat.value} suffix={stat.suffix} />
              )}
            </div>
            <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/70">{stat.label}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
