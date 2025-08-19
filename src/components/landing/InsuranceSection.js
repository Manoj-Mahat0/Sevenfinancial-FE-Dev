import React, { useEffect, useState } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import {
  HeartIcon,
  ShieldExclamationIcon,
  GlobeAltIcon,
  BuildingOffice2Icon,
} from '@heroicons/react/24/solid';
import { AnimatePresence, motion } from 'framer-motion';

const insuranceCategories = [
  {
    title: 'Health',
    icon: <HeartIcon className="h-6 w-6 text-white" />,
    color: 'bg-blue-500',
    details: {
      heading: 'Health Insurance Plans',
      description: 'Comprehensive health coverage to secure you and your family.',
      points: [
        'Cashless hospitalization at top hospitals.',
        'Pre and post hospitalization expenses covered.',
        'No-claim bonus benefits.',
      ],
    },
  },
  {
    title: 'Accident',
    icon: <ShieldExclamationIcon className="h-6 w-6 text-white" />,
    color: 'bg-red-500',
    details: {
      heading: 'Accident Insurance Plans',
      description: 'Financial protection against accidental injuries.',
      points: [
        'Coverage for accidental hospitalization.',
        'Permanent disability compensation.',
        'Accidental death benefits.',
      ],
    },
  },
  {
    title: 'Travel',
    icon: <GlobeAltIcon className="h-6 w-6 text-white" />,
    color: 'bg-emerald-500',
    details: {
      heading: 'Travel Insurance Plans',
      description: 'Stay covered during your journeys worldwide.',
      points: [
        'Medical assistance while traveling.',
        'Trip cancellation coverage.',
        'Lost baggage protection.',
      ],
    },
  },
  {
    title: 'Corporate',
    icon: <BuildingOffice2Icon className="h-6 w-6 text-white" />,
    color: 'bg-purple-500',
    details: {
      heading: 'Corporate Insurance Plans',
      description: 'Group health insurance for employees and businesses.',
      points: [
        'Customizable group health policies.',
        'Employee wellness benefits.',
        'Tax saving advantages.',
      ],
    },
  },
];


const RADIUS = 160;

export default function InsuranceWheel() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  const rotationDeg = (360 / insuranceCategories.length) * activeIndex;

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % insuranceCategories.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + insuranceCategories.length) % insuranceCategories.length);
  };

  return (
    <section className="min-h-screen px-4 py-16 md:px-10 bg-gradient-to-br from-white to-gray-100 font-[Gilroy]">
      {/* <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16" style={{justifyContent:'space-around'}}> */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16" style={{ justifyContent: 'space-around' }}>

        {/* Circular Wheel Section */}
        <div className="relative w-[320px] h-[320px]">
          {/* Decorative Ring */}
          <div className="absolute inset-0 rounded-full border-[6px] border-transparent bg-gradient-to-tr from-blue-400 via-purple-400 to-emerald-400 animate-spin-slow opacity-20" />

          {/* Rotating icons container (your original block) */}
          <motion.div
            className="absolute top-1/2 left-1/2 w-full h-full origin-center"
            style={{ left: 'calc(50% - 160px)', top: 'calc(50% - 160px)', zIndex: 2 }}
            animate={{ rotate: -rotationDeg }}
            transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
          >
            {insuranceCategories.map((item, index) => {
              const angle = (360 / insuranceCategories.length) * index;
              const rad = (angle * Math.PI) / 180;
              const x = RADIUS * Math.cos(rad);
              const y = RADIUS * Math.sin(rad);
              const isActive = index === activeIndex;

              return (
                <div
                  key={index}
                  className="absolute"
                  style={{
                    left: `calc(50% + ${x}px)`,
                    top: `calc(50% + ${y}px)`,
                    transform: 'translate(-50%, -50%)',
                  }}
                >
                  <button
                    onClick={() => setActiveIndex(index)}
                    className={`w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 
                      ${isActive ? 'scale-125 ring-4 ring-white ring-offset-2 z-10' : 'opacity-80 hover:scale-110 z-0'}
                      ${item.color}`}
                    style={{ transform: `rotate(${rotationDeg}deg)` }}
                  >
                    <div style={{ transform: `rotate(-${rotationDeg}deg)` }}>
                      {item.icon}
                    </div>
                  </button>
                </div>
              );
            })}
          </motion.div>

          {/* Center Dot */}
          <div className="absolute left-1/2 top-1/2 w-16 h-16 bg-white border-2 border-gray-300 rounded-full shadow-xl -translate-x-1/2 -translate-y-1/2 z-20 flex items-center justify-center">
            <div className="w-3 h-3 rounded-full bg-blue-500 animate-ping" />
          </div>

          {/* Prev/Next Buttons */}
          <div className="absolute -bottom-16 right-20 flex gap-4 pr-2">
  <button
    onClick={handlePrev}
    className="px-4 py-2 bg-gray-800 text-white rounded hover:bg-gray-600 flex items-center gap-2"
  >
    ← Prev
  </button>
  <button
    onClick={handleNext}
    className="px-4 py-2 bg-gray-800 text-white rounded hover:bg-gray-600 flex items-center gap-2"
  >
    Next →
  </button>
</div>

        </div>

        {/* Detail Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
            className="w-full md:w-1/2 bg-white/90 backdrop-blur-xl shadow-2xl rounded-2xl p-8"
            data-aos="fade-left"
          >
            <h3 className="text-2xl font-semibold text-gray-800 mb-3">
              {insuranceCategories[activeIndex].details.heading}
            </h3>
            <p className="text-gray-600 mb-4">
              {insuranceCategories[activeIndex].details.description}
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
              {insuranceCategories[activeIndex].details.points.map((point, idx) => (
                <li key={idx}>{point}</li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
