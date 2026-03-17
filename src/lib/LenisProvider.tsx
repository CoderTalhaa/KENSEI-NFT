"use client";

import { ReactLenis, type LenisRef } from "lenis/react";
import { JSX, useEffect, useRef } from "react";

export default function LenisProvider(): JSX.Element {
  // Use LenisRef type here
  const lenisRef = useRef<LenisRef | null>(null);

  useEffect(() => {
    let rafId: number | null = null;
    const lenis = lenisRef.current?.lenis ?? null;

    function update(time: number): void {
      lenis?.raf(time);
      rafId = requestAnimationFrame(update);
    }

    if (lenis) {
      lenis.start();
      lenis.scrollTo(0, {
        duration: 1.5,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });

      rafId = requestAnimationFrame(update);
    }

    return () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <ReactLenis
      root
      ref={lenisRef}
      options={{
        lerp: 0.1,
        wheelMultiplier: 0.8,
        smoothWheel: true,
      }}
    />
  );
}
