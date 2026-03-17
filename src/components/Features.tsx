import React from "react";
import TiltedCard from "./ui/TiltedCard";
import GooeyTabs from "./ui/GooeyTabs";

export const Features = () => {
  return (
    <section className="py-32 px-6 bg-zinc-950/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-black mb-4 italic uppercase tracking-tighter">
            Why Own a Kensei?
          </h2>
          <div className="w-24 h-1 bg-red-600 mx-auto" />
        </div>

        <div className="mb-6 h-[85vh]">
          <GooeyTabs />
        </div>

        {/* Featured Artifact Section */}
        <div className="flex flex-col lg:flex-row items-center justify-center gap-16 py-20 border-y border-white/5">
          <div className="lg:w-1/2 text-center lg:text-left">
            <h3 className="text-3xl md:text-5xl font-black mb-6 italic uppercase tracking-tighter">
              Featured <span className="text-red-600">Artifact</span>
            </h3>
            <p className="text-zinc-400 text-lg mb-8 max-w-xl">
              Beyond the samurai, we curate legendary digital artifacts from the
              cyber-era. These rare items grant unique bonuses to their holders.
            </p>
            <div className="inline-flex items-center gap-4 px-4 py-2 bg-red-600/10 border border-red-600/30 rounded-full">
              <span className="w-2 h-2 bg-red-600 rounded-full animate-pulse" />
              <span className="text-red-500 text-xs font-bold uppercase tracking-widest">
                Active Drop: GNX Legacy
              </span>
            </div>
          </div>

          <div className="lg:w-1/2 flex justify-center">
            <TiltedCard
              imageSrc="/frame.png"
              altText="M Talha - Creative Developer"
              captionText="pixelKarat"
              containerHeight="300px"
              containerWidth="300px"
              imageHeight="300px"
              imageWidth="300px"
              rotateAmplitude={12}
              scaleOnHover={1.05}
              showMobileWarning={false}
              showTooltip
              displayOverlayContent
              overlayContent={
                <p className="text-white font-black text-xs bg-black/80 px-4 py-2 rounded-full backdrop-blur-sm border border-white/10 uppercase tracking-tighter">
                  Talha - PixelKarat
                </p>
              }
            />
          </div>
        </div>

        <div className="mt-20 text-center">
          <p className="text-xl font-bold italic text-zinc-300">
            Your Kensei isn’t just art.{" "}
            <span className="text-red-600 underline underline-offset-8">
              It’s your blade in the coming digital age.
            </span>
          </p>
        </div>
      </div>
    </section>
  );
};
