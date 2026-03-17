import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const SQRT_5000 = Math.sqrt(5000);

const testimonials = [
  {
    tempId: 0,
    testimonial:
      "The detail is insane — got a Mythic and already feel the power of the blade.",
    by: "@CyberRonin87, Elite Holder",
    imgSrc: "https://picsum.photos/seed/samurai-1/150/150",
  },
  {
    tempId: 1,
    testimonial:
      "The community is elite. The utility roadmap looks massive and well-executed.",
    by: "Holder #042, Early Adopter",
    imgSrc: "https://picsum.photos/seed/samurai-2/150/150",
  },
  {
    tempId: 2,
    testimonial:
      "Best cyber-samurai art I’ve seen. Every pixel pulses with neon energy.",
    by: "@SakuraBladeX, Collector",
    imgSrc: "https://picsum.photos/seed/samurai-3/150/150",
  },
  {
    tempId: 3,
    testimonial:
      "Got in on whitelist — already up 4x. The Kensei clan respects its own.",
    by: "@NeonShogun, Alpha Member",
    imgSrc: "https://picsum.photos/seed/samurai-4/150/150",
  },
  {
    tempId: 4,
    testimonial:
      "This isn't just an NFT; it's a digital artifact from a future we're building.",
    by: "@GlitchMaster, Tech Lead",
    imgSrc: "https://picsum.photos/seed/samurai-5/150/150",
  },
  {
    tempId: 5,
    testimonial:
      "The staking rewards are the real deal. KENSEI tokens are the future currency.",
    by: "@VoidWalker, Strategist",
    imgSrc: "https://picsum.photos/seed/samurai-6/150/150",
  },
];

interface TestimonialCardProps {
  position: number;
  testimonial: (typeof testimonials)[0];
  handleMove: (steps: number) => void;
  cardSize: number;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({
  position,
  testimonial,
  handleMove,
  cardSize,
}) => {
  const isCenter = position === 0;

  return (
    <div
      onClick={() => handleMove(position)}
      className={`absolute left-1/2 top-1/2 cursor-pointer border-2 p-8 transition-all duration-500 ease-in-out ${
        isCenter
          ? "z-10 bg-red-600 text-black border-red-600"
          : "z-0 bg-zinc-900 text-zinc-400 border-white/5 hover:border-red-600/50"
      }`}
      style={{
        width: cardSize,
        height: cardSize,
        clipPath: `polygon(50px 0%, calc(100% - 50px) 0%, 100% 50px, 100% 100%, calc(100% - 50px) 100%, 50px 100%, 0 100%, 0 0)`,
        transform: `
          translate(-50%, -50%) 
          translateX(${(cardSize / 1.5) * position}px)
          translateY(${isCenter ? -40 : position % 2 ? 15 : -15}px)
          rotate(${isCenter ? 0 : position % 2 ? 2.5 : -2.5}deg)
        `,
        boxShadow: isCenter
          ? "0px 8px 0px 4px rgba(220, 38, 38, 0.2)"
          : "0px 0px 0px 0px transparent",
      }}
    >
      <span
        className="absolute block origin-top-right rotate-45 bg-black/20"
        style={{
          right: -2,
          top: 48,
          width: SQRT_5000,
          height: 2,
        }}
      />
      <img
        src={testimonial.imgSrc}
        alt={`${testimonial.by.split(",")[0]}`}
        className="mb-4 h-14 w-12 bg-zinc-800 object-cover object-top grayscale hover:grayscale-0 transition-all"
        style={{
          boxShadow: isCenter
            ? "3px 3px 0px black"
            : "3px 3px 0px rgba(255,255,255,0.1)",
        }}
        referrerPolicy="no-referrer"
      />
      <h3
        className={`text-base sm:text-xl font-black uppercase italic tracking-tighter leading-tight ${
          isCenter ? "text-black" : "text-white"
        }`}
      >
        "{testimonial.testimonial}"
      </h3>
      <p
        className={`absolute bottom-8 left-8 right-8 mt-2 text-[10px] font-bold uppercase tracking-widest ${
          isCenter ? "text-black/70" : "text-red-600"
        }`}
      >
        — {testimonial.by}
      </p>
    </div>
  );
};

export const Testimonials = () => {
  const [cardSize, setCardSize] = useState(365);
  const [testimonialsList, setTestimonialsList] = useState(testimonials);

  const handleMove = (steps: number) => {
    const newList = [...testimonialsList];
    if (steps > 0) {
      for (let i = steps; i > 0; i--) {
        const item = newList.shift();
        if (!item) return;
        newList.push({ ...item, tempId: Math.random() });
      }
    } else {
      for (let i = steps; i < 0; i++) {
        const item = newList.pop();
        if (!item) return;
        newList.unshift({ ...item, tempId: Math.random() });
      }
    }
    setTestimonialsList(newList);
  };

  useEffect(() => {
    const updateSize = () => {
      const { matches } = window.matchMedia("(min-width: 640px)");
      setCardSize(matches ? 365 : 290);
    };

    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  return (
    <section className="py-32 bg-black overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6 mb-12 text-center">
        <h2 className="text-4xl md:text-6xl font-black mb-4 italic uppercase tracking-tighter">
          Voices from the Clan
        </h2>
        <p className="text-red-600 font-bold uppercase tracking-[0.3em] text-sm">
          Real warriors. Real words.
        </p>
      </div>

      <div className="relative w-full" style={{ height: 500 }}>
        {testimonialsList.map((testimonial, index) => {
          const position =
            testimonialsList.length % 2
              ? index - (testimonialsList.length - 1) / 2
              : index - testimonialsList.length / 2;
          return (
            <TestimonialCard
              key={testimonial.tempId}
              testimonial={testimonial}
              handleMove={handleMove}
              position={position}
              cardSize={cardSize}
            />
          );
        })}

        <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-4 z-20">
          <button
            onClick={() => handleMove(-1)}
            className="flex h-12 w-12 items-center justify-center bg-zinc-900 border border-white/10 text-white hover:bg-red-600 hover:text-black transition-all"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={() => handleMove(1)}
            className="flex h-12 w-12 items-center justify-center bg-zinc-900 border border-white/10 text-white hover:bg-red-600 hover:text-black transition-all"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      </div>
    </section>
  );
};
