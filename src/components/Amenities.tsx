"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const Amenities = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const amenities = [
    {
      title: "Coworking Space",
      image: "/amenities/coworking.jpg",
      description: "High-speed Wi-Fi and modern workstations",
    },
    {
      title: "Pool & Rooftop",
      image: "/amenities/pool.jpg",
      description: "Relax and unwind in tropical paradise",
    },
    {
      title: "Community Events",
      image: "/amenities/events.jpg",
      description: "Weekly activities and networking",
    },
    {
      title: "Private Rooms",
      image: "/amenities/rooms.jpg",
      description: "Comfortable, modern accommodations",
    },
    {
      title: "Surf & Beach",
      image: "/amenities/surf.jpg",
      description: "500m to world-class surf spots",
    },
    {
      title: "Cafe & Dining",
      image: "/amenities/dining.jpg",
      description: "Restaurants within walking distance",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <section ref={ref} className="py-20 px-4 sm:px-6 lg:px-8 bg-[#fce5cd]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-red-600 mb-4">
            More Than Just a Room, It&apos;s a Lifestyle
          </h2>
          <p className="text-lg text-gray-800 font-semibold">
            Explore our exclusive amenities:
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {amenities.map((amenity, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ scale: 1.05, y: -10 }}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300"
            >
              <div className="relative h-64 bg-gray-200">
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#ff9900]/20 to-[#434343]/20">
                  <span className="text-6xl">🏝️</span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-[#ff9900] mb-2">
                  {amenity.title}
                </h3>
                <p className="text-gray-700">{amenity.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Amenities;
