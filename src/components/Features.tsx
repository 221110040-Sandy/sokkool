"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const Features = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const features = [
    {
      title: "Live, Connect, and Thrive",
      items: [
        {
          text: "At Sokkool, you&apos;ll experience more than just a place to stay.",
        },
        {
          text: "Join a global community of like-minded digital nomads who share your values, passions, and lifestyle.",
        },
        {
          text: "Our dedicated Chief Happiness Officer, Heron, ensures that your experience is smooth and enjoyable, organizing exciting weekly events that will create lasting memories.",
        },
      ],
    },
    {
      title: "Work Without Boundaries",
      items: [
        {
          text: "No need to commute.",
        },
        {
          text: "Sokkool offers a fully equipped coworking space right on-site, featuring high-speed, secure, dual-operator Wi-Fi to keep you connected around the clock.",
        },
        {
          text: "Whether you prefer to work from your room, the rooftop, or by the pool, Sokkool is designed for ultimate flexibility and productivity.",
        },
      ],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1] as any,
      },
    },
  };

  return (
    <section ref={ref} className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-5xl mx-auto space-y-16">
        {features.map((feature, featureIndex) => (
          <motion.div
            key={featureIndex}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={containerVariants}
            className="space-y-6"
          >
            <motion.h2
              variants={itemVariants}
              className="text-3xl sm:text-4xl md:text-5xl font-bold text-red-600 mb-8"
            >
              {feature.title}
            </motion.h2>

            <div className="space-y-6">
              {feature.items.map((item, itemIndex) => (
                <motion.div
                  key={itemIndex}
                  variants={itemVariants}
                  className="flex gap-4"
                >
                  <div className="flex-shrink-0 w-2 h-2 rounded-full bg-[#ff9900] mt-2" />
                  <p className="text-gray-800 text-base sm:text-lg leading-relaxed">
                    {item.text}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Features;
