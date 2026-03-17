import React from "react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Features } from "./components/Features";
import { Collection } from "./components/Collection";
import { Rarity } from "./components/Rarity";
import { Stats } from "./components/Stats";
import { Roadmap } from "./components/Roadmap";
import { Mint } from "./components/Mint";
import { Utility } from "./components/Utility";
import { Team } from "./components/Team";
import { Community } from "./components/Community";
import { Partners } from "./components/Partners";
import { Testimonials } from "./components/Testimonials";
import { FAQ } from "./components/FAQ";
import { Footer } from "./components/Footer";
import LenisProvider from "./lib/LenisProvider";

export default function App() {
  return (
    <>
      <div className="min-h-screen bg-black text-white font-sans selection:bg-red-600 selection:text-white overflow-x-hidden">
        <Navbar />
        <Hero />
        <About />
        <Features />
        <Collection />
        <Rarity />
        <Stats />
        <Roadmap />
        <Mint />
        <Utility />
        {/* <Team /> */}
        <Community />
        <Partners />
        <Testimonials />
        <FAQ />
        <Footer />
      </div>
      <LenisProvider />
    </>
  );
}
