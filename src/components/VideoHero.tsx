"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";

const VideoHero = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const subheadRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headlineRef.current,
        { opacity: 0, y: 60 },
        { opacity: 1, y: 0, duration: 1.2, ease: "power3.out", delay: 0.3 }
      );

      gsap.fromTo(
        subheadRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 1, ease: "power3.out", delay: 0.6 }
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 pt-20 pb-16 bg-gradient-to-b from-[#fce5cd] to-white"
    >
      <div className="max-w-6xl mx-auto w-full">
        <motion.div ref={headlineRef} className="text-center mb-8">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold uppercase tracking-tight mb-6">
            <span className="text-[#ff9900]">SURF, CONNECT & CREATE</span>
            <br />
            <span className="text-[#434343]">IN BALI</span>
          </h1>
        </motion.div>
        <motion.div ref={subheadRef} className="max-w-4xl mx-auto mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-red-600 mb-6 text-center">
            Welcome to Sokkool: Your Dream, Now a Reality
          </h2>

          <div className="space-y-4 text-gray-800 text-base sm:text-lg">
            <p className="font-semibold">
              Have you ever imagined living in paradise?
            </p>
            <p>
              Welcome to Bali, one of the most breathtaking places on earth,
              home to a vibrant culture and people who strive for harmony every
              day.
            </p>
            <p>
              Nestled in the heart of Canggu, Sokkool offers a prime location
              with surf spots just 500 meters away and an array of shops and
              restaurants within walking distance.
            </p>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-2xl mb-16"
        >
          <iframe
            className="w-full h-full"
            src="https://www.youtube.com/embed/fgXS3SuioIY"
            title="Sokkool Video"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </motion.div>
      </div>
    </section>
  );
};

export default VideoHero;
