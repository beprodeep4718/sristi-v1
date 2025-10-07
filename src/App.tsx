import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import Loader from "./components/Loader";
import MatrixRainLetters from "./components/MatrixRainLetters";
import Navbar from "./components/Navbar";

export default function App() {
  const [loading, setLoading] = useState(true);
  const loaderRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // Fake loading to simulate data fetching
    const timer = setTimeout(() => {
      if (loaderRef.current) {
        gsap.to(loaderRef.current, {
          y: "-100%",
          duration: 1,
          ease: "power4.inOut",
          onComplete: () => setLoading(false),
          // Using autoAlpha is better for performance and accessibility
          autoAlpha: 0,
        });
      }
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* Loader */}
      {loading && (
        <div
          ref={loaderRef}
          className="bg-black fixed top-0 left-0 w-full h-full z-50 flex items-center justify-center"
        >
          <Loader />
        </div>
      )}

      {/* Background Component */}
      <MatrixRainLetters />
      <Navbar />
      {/* Landing Content - Overlays the background */}
      <main className="absolute top-0 left-0 w-full h-screen flex items-center justify-center">
        {/* Responsive container:
          - Mobile: Flex column with padding, content is centered.
          - Medium screens (md): Switches to a 2-row grid with more padding.
          - Large screens (lg): Increases padding further.
        */}
        <div className="flex flex-col justify-around md:justify-normal h-full w-full max-w-6xl px-6 py-8 md:grid md:grid-rows-2 md:px-10 lg:px-20">
          {/* Top Section: Title and College Name */}
          <div className="flex flex-col justify-center items-center text-center md:items-start md:text-left">
            {/* Responsive Typography:
              - Mobile: text-6xl
              - Medium: text-7xl
              - Large: text-8xl
            */}
            <h1 className="text-green-500 text-7xl md:text-7xl lg:text-9xl font-bold uppercase font-[matrix] tracking-widest">
              Sristi
              <span className="text-white text-3xl md:text-4xl font-[sharetechmono]">2k25</span>
            </h1>
            <p className="text-white text-sm md:text-lg font-bold uppercase font-[sharetechmono] tracking-wider mt-2">
              Jalpaiguri Government Engineering College
            </p>
          </div>

          {/* Bottom Section: "Coming Soon" */}
          <div className="flex justify-center items-center md:justify-end">
            {/*
              Responsive Typography & Alignment:
              - Mobile: text-4xl, centered
              - Medium: text-5xl, right-aligned
            */}
            <h1 className="text-green-500 text-4xl text-center md:text-5xl md:text-right font-bold uppercase font-[orbitron] tracking-wider">
              Coming <span className="block text-white">Soon</span>
            </h1>
          </div>
        </div>
      </main>
    </div>
  );
}