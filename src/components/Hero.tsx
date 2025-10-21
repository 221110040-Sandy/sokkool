"use client";

import { motion } from "framer-motion";
import gsap from "gsap";
import Image from "next/image";
import { useEffect, useRef } from "react";

const Hero = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  //   const imageVariant: Variants = {
  //     hidden: { opacity: 0, scale: 0.8 },
  //     visible: {
  //       opacity: 1,
  //       scale: 1,
  //       transition: {
  //         duration: 0.8,
  //         ease: "easeOut",
  //       },
  //     },
  //   };

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate title with stagger effect
      gsap.fromTo(
        titleRef.current,
        {
          opacity: 0,
          y: 100,
        },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          delay: 0.3,
        }
      );

      // Animate subtitle
      gsap.fromTo(
        subtitleRef.current,
        {
          opacity: 0,
          y: 50,
        },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          delay: 0.6,
        }
      );

      // Animate CTA buttons
      gsap.fromTo(
        ctaRef.current?.children || [],
        {
          opacity: 0,
          y: 30,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          delay: 0.9,
          stagger: 0.2,
        }
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-16 overflow-hidden"
    >
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/60 via-transparent to-black/70 shadow-2xl">
        <motion.div initial="hidden" animate="visible">
          <Image
            src="/city.png"
            alt="Hero Background"
            fill
            className="shadow-2xl shadow-black/40"
          />
        </motion.div>
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute top-20 left-10 w-72 h-72 rounded-full opacity-20"
          style={{ backgroundColor: "var(--color-sokkool-primary)" }}
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            rotate: [0, -90, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute bottom-20 right-10 w-96 h-96 rounded-full opacity-10"
          style={{ backgroundColor: "var(--color-sokkool-secondary)" }}
        />
      </div>

      <div className="max-w-7xl mx-auto text-center">
        <motion.div>
          <Image
            src="/hero-bg.png"
            alt="Hero Background"
            width={1157}
            height={487}
          />
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-6 h-10 border-2 rounded-full flex items-start justify-center p-2"
            style={{ borderColor: "var(--color-sokkool-primary)" }}
          >
            <motion.div
              className="w-1.5 h-1.5 rounded-full"
              style={{ backgroundColor: "var(--color-sokkool-primary)" }}
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
