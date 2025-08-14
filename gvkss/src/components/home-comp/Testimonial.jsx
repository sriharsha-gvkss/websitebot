import React, { useEffect, useState } from 'react';
import { motion, useAnimation } from 'framer-motion';

const testimonials = [
  {
    label: 'US Client, AI Solutions',
    text: 'GVKSS delivered our project on time with exceptional quality. Their professionalism and expertise are unmatched.',
  },
  {
    label: 'SV Builders India, Construction Management',
    text: 'The team at GVKSS transformed our business processes with their innovative solutions. Highly recommended!',
  },
  {
    label: 'US Client, Mobile Development',
    text: 'Working with GVKSS was a seamless experience. Their attention to detail and support were outstanding.',
  },
  {
    label: 'Abroad clientele, IT Solutions',
    text: 'GVKSS exceeded our expectations in every way. Their commitment to excellence is evident in their work.',
  },
];

const CARD_WIDTH = 420; // Responsive width
const TOTAL_WIDTH = CARD_WIDTH * testimonials.length * 2;
const ANIMATION_DURATION = 28;

const Testimonial = () => {
  const controls = useAnimation();
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (!isPaused) {
      controls.start({
        x: [-0, -TOTAL_WIDTH / 2],
        transition: {
          x: {
            repeat: Infinity,
            repeatType: 'loop',
            duration: ANIMATION_DURATION,
            ease: 'linear',
          },
        },
      });
    } else {
      controls.stop();
    }
    if (!isPaused) {
      controls.set({ x: 0 });
    }
  }, [isPaused, controls]);

  return (
    <section className="w-full py-10 bg-gradient-to-r from-[#fbc2eb] via-[#a6c1ee] to-[#fbc2eb] animate-gradient-x">
<h1 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-3 leading-tight text-gray-800 tracking-wider uppercase text-center">
              Testimonials
</h1>      <div
        className="overflow-x-hidden overflow-y-hidden relative"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        style={{ scrollbarWidth: 'none' }}
      >
        <motion.div
          className="flex gap-8 w-max no-scrollbar"
          style={{ minWidth: '100%', overflowY: 'hidden' }}
          animate={controls}
        >
          {[...testimonials, ...testimonials].map((t, idx) => (
            <div
              key={idx}
              className="min-w-[220px] sm:min-w-[280px] md:min-w-[340px] lg:min-w-[400px] max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg bg-white border border-gray-200 hover:border-[#1462dd] rounded-2xl shadow-md hover:shadow-xl px-4 sm:px-6 md:px-8 py-4 sm:py-6 flex flex-col justify-between transition-all duration-300 group relative"
            >
              <p className="text-gray-900 text-base sm:text-lg md:text-xl font-medium mb-4 sm:mb-6 mt-2 sm:mt-4 italic text-left leading-relaxed">{t.text}</p>
              <div className="text-gray-500 text-xs sm:text-sm italic text-right mt-2">{t.label}</div>
            </div>
          ))}
        </motion.div>
        <style>{`
          .no-scrollbar::-webkit-scrollbar { display: none; }
          .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        `}</style>
      </div>
    </section>
  );
};

export default Testimonial; 