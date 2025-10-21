'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';
import { useInView } from 'framer-motion';

interface Partner {
  name: string;
  logo: string;
  url: string;
  description: string;
}

const CommunityPartners = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const partners: Partner[] = [
    {
      name: 'Digital Nomad Asia',
      logo: '/partners/digital-nomad-asia.png',
      url: 'https://digitalnomadasia.com',
      description: 'Connecting digital nomads across Asia',
    },
    {
      name: 'Colive Fukuoka',
      logo: '/partners/colive-fukuoka.png',
      url: 'https://colivefukuoka.com',
      description: 'Nomads Meet Japan - Coliving space in Fukuoka',
    },
    {
      name: 'Remote Year',
      logo: '/partners/remote-year.png',
      url: '#',
      description: 'Work and travel programs worldwide',
    },
    {
      name: 'Nomad List',
      logo: '/partners/nomad-list.png',
      url: '#',
      description: 'Best places to live and work remotely',
    },
  ];

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
    }),
  };

  const swipeConfidenceThreshold = 10000;
  const swipePower = (offset: number, velocity: number) => {
    return Math.abs(offset) * velocity;
  };

  const paginate = (newDirection: number) => {
    setDirection(newDirection);
    setCurrentIndex((prevIndex) => {
      const nextIndex = prevIndex + newDirection;
      if (nextIndex < 0) return partners.length - 1;
      if (nextIndex >= partners.length) return 0;
      return nextIndex;
    });
  };

  // Auto-play carousel
  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setCurrentIndex((prevIndex) => {
        const nextIndex = prevIndex + 1;
        if (nextIndex >= partners.length) return 0;
        return nextIndex;
      });
    }, 5000);

    return () => clearInterval(timer);
  }, [partners.length]);

  return (
    <section ref={ref} className="py-20 px-4 sm:px-6 lg:px-8 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-red-600 mb-4">
            COMMUNITY PARTNER
          </h2>
          <p className="text-lg text-gray-700">
            Proud to collaborate with leading organizations in the digital nomad space
          </p>
        </motion.div>

        {/* Carousel Container */}
        <div className="relative h-[500px] flex items-center justify-center">
          {/* Navigation Buttons */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => paginate(-1)}
            className="absolute left-4 z-10 w-12 h-12 rounded-full bg-[#ff9900] text-white shadow-lg hover:bg-[#ff9900]/90 transition-colors flex items-center justify-center"
            aria-label="Previous partner"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={3}
              stroke="currentColor"
              className="w-6 h-6"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
            </svg>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => paginate(1)}
            className="absolute right-4 z-10 w-12 h-12 rounded-full bg-[#ff9900] text-white shadow-lg hover:bg-[#ff9900]/90 transition-colors flex items-center justify-center"
            aria-label="Next partner"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={3}
              stroke="currentColor"
              className="w-6 h-6"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
            </svg>
          </motion.button>

          {/* Carousel Content */}
          <div className="relative w-full max-w-4xl h-full flex items-center justify-center">
            <AnimatePresence initial={false} custom={direction}>
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: 'spring', stiffness: 300, damping: 30 },
                  opacity: { duration: 0.2 },
                }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={1}
                onDragEnd={(e, { offset, velocity }) => {
                  const swipe = swipePower(offset.x, velocity.x);

                  if (swipe < -swipeConfidenceThreshold) {
                    paginate(1);
                  } else if (swipe > swipeConfidenceThreshold) {
                    paginate(-1);
                  }
                }}
                className="absolute w-full cursor-grab active:cursor-grabbing"
              >
                <div className="bg-gradient-to-br from-[#fce5cd] to-white p-8 md:p-12 rounded-3xl shadow-2xl mx-auto max-w-2xl">
                  {/* Partner Logo */}
                  <div className="relative h-48 mb-8 flex items-center justify-center bg-white rounded-2xl shadow-inner p-6">
                    <div className="relative w-full h-full flex items-center justify-center">
                      {/* Placeholder - Replace with actual logos */}
                      <div className="text-6xl font-bold text-[#ff9900]">
                        {partners[currentIndex].name === 'Digital Nomad Asia' && '🌏'}
                        {partners[currentIndex].name === 'Colive Fukuoka' && '🏯'}
                        {partners[currentIndex].name === 'Remote Year' && '✈️'}
                        {partners[currentIndex].name === 'Nomad List' && '📍'}
                      </div>
                    </div>
                  </div>

                  {/* Partner Info */}
                  <div className="text-center">
                    <h3 className="text-3xl font-bold text-[#434343] mb-4">
                      {partners[currentIndex].name}
                    </h3>
                    <p className="text-lg text-gray-700 mb-6">
                      {partners[currentIndex].description}
                    </p>
                    <motion.a
                      href={partners[currentIndex].url}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="inline-block px-8 py-3 bg-[#ff9900] text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
                    >
                      Learn More
                    </motion.a>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center gap-3 mt-12">
          {partners.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setDirection(index > currentIndex ? 1 : -1);
                setCurrentIndex(index);
              }}
              className={`transition-all duration-300 rounded-full ${
                index === currentIndex
                  ? 'w-12 h-3 bg-[#ff9900]'
                  : 'w-3 h-3 bg-gray-300 hover:bg-gray-400'
              }`}
              aria-label={`Go to partner ${index + 1}`}
            />
          ))}
        </div>

        {/* All Partners Grid (Optional - Shows all at once on larger screens) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="hidden lg:grid grid-cols-2 md:grid-cols-4 gap-6 mt-20"
        >
          {partners.map((partner, index) => (
            <motion.a
              key={index}
              href={partner.url}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col items-center justify-center"
            >
              <div className="text-4xl mb-3">
                {partner.name === 'Digital Nomad Asia' && '🌏'}
                {partner.name === 'Colive Fukuoka' && '🏯'}
                {partner.name === 'Remote Year' && '✈️'}
                {partner.name === 'Nomad List' && '📍'}
              </div>
              <p className="text-sm font-semibold text-[#434343] text-center">
                {partner.name}
              </p>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default CommunityPartners;
