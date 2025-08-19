import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import {
  UserPlusIcon,
  ClipboardDocumentIcon,
  CheckCircleIcon,
  RocketLaunchIcon,
} from '@heroicons/react/24/solid';

const steps = [
  {
    title: 'Sign Up',
    description: 'Be a part of our family',
    icon: <UserPlusIcon className="h-7 w-7 text-white" />,
    color: 'bg-gradient-to-br from-blue-600 to-blue-400',
  },
  {
    title: 'Documentation',
    description: "Let's make it official",
    icon: <ClipboardDocumentIcon className="h-7 w-7 text-white" />,
    color: 'bg-gradient-to-br from-green-600 to-green-400',
  },
  {
    title: 'Confirmation',
    description: 'Almost there',
    icon: <CheckCircleIcon className="h-7 w-7 text-white" />,
    color: 'bg-gradient-to-br from-yellow-500 to-yellow-300',
  },
  {
    title: 'Game On',
    description: "Became proud partner, let's bang!!",
    icon: <RocketLaunchIcon className="h-7 w-7 text-white" />,
    color: 'bg-gradient-to-br from-red-500 to-pink-400',
  },
];

function PartnershipTimeline() {
  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  return (
    <section className="bg-gradient-to-br from-white via-blue-50 to-blue-100 py-20 px-4 md:px-10 font-[Gilroy]">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-800 mb-2" data-aos="fade-up">
          Opportunities don’t happen.{' '}
          <span className="text-blue-600">You create them</span>
        </h2>
        <p
          className="text-lg text-gray-500 mb-14"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          Quick Steps to Partnership
        </p>

        {/* Timeline */}
        <div className="relative flex flex-col lg:flex-row items-center justify-between gap-16">
          {/* Timeline line */}
          <div className="absolute left-1/2 top-16 lg:top-1/2 lg:left-0 lg:right-0 lg:mx-auto w-1 h-[calc(100%-4rem)] lg:w-[calc(100%-4rem)] lg:h-1 bg-gradient-to-r from-blue-400 via-green-400 to-pink-400 z-0 transition-all duration-700" />

          {steps.map((step, index) => (
            <div
              key={index}
              data-aos="zoom-in-up"
              data-aos-delay={`${index * 150}`}
              className="relative z-10 bg-white/70 backdrop-blur-lg rounded-2xl shadow-xl w-full lg:w-1/4 flex flex-col items-center text-center px-4 py-8 transition-all duration-500 hover:scale-105"
            >
              {/* Step icon */}
              <div
                className={`w-16 h-16 flex items-center justify-center rounded-full ${step.color} shadow-lg mb-4 border-4 border-white transition-transform duration-300 hover:scale-110`}
              >
                {step.icon}
              </div>
              {/* Connector dot (desktop only, except last) */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute right-0 top-1/2 transform translate-x-1/2 -translate-y-1/2">
                  <span className="w-4 h-4 rounded-full bg-gradient-to-br from-blue-400 to-pink-400 shadow-md border-2 border-white block"></span>
                </div>
              )}
              <h3 className="text-lg font-bold text-gray-800">{step.title}</h3>
              <p className="text-sm text-gray-500 mt-2">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default PartnershipTimeline;