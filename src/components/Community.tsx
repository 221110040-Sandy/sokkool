"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const Community = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-red-600 mb-8">
            Join Our Global Community
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left: Location Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <div className="bg-gradient-to-br from-[#fce5cd] to-[#ff9900]/20 p-8 rounded-2xl shadow-xl">
              <h3 className="text-2xl font-bold text-[#434343] mb-4">
                📍 Perfect Location in Canggu
              </h3>
              <ul className="space-y-3 text-gray-800">
                <li className="flex items-start gap-3">
                  <span className="text-[#ff9900] font-bold">🏄</span>
                  <span>500m to world-class surf spots</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#ff9900] font-bold">🍽️</span>
                  <span>Walking distance to cafes and restaurants</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#ff9900] font-bold">🌴</span>
                  <span>Nestled in the heart of Bali&apos;s paradise</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#ff9900] font-bold">🛍️</span>
                  <span>Shops and amenities within reach</span>
                </li>
              </ul>
            </div>
          </motion.div>

          {/* Right: Community Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-6"
          >
            <div className="bg-gradient-to-br from-white to-[#fce5cd] p-8 rounded-2xl shadow-xl border-2 border-[#ff9900]">
              <h3 className="text-2xl font-bold text-[#434343] mb-4">
                🤝 Vibrant Community
              </h3>
              <ul className="space-y-3 text-gray-800">
                <li className="flex items-start gap-3">
                  <span className="text-[#ff9900] font-bold">👥</span>
                  <span>Connect with digital nomads worldwide</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#ff9900] font-bold">🎉</span>
                  <span>Weekly events and activities</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#ff9900] font-bold">😊</span>
                  <span>Dedicated Chief Happiness Officer (Heron)</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#ff9900] font-bold">💼</span>
                  <span>Share values, passions, and lifestyle</span>
                </li>
              </ul>
            </div>
          </motion.div>
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-16"
        >
          <p className="text-xl text-gray-800 mb-8 font-semibold">
            Ready to experience paradise while staying productive?
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-12 py-4 bg-[#ff9900] text-white font-bold text-lg rounded-full shadow-lg hover:shadow-2xl transition-all duration-300"
          >
            Book Your Stay Now
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Community;
