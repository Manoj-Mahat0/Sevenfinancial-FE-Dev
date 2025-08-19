import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import {
  ShieldCheckIcon,
  GlobeAltIcon,
  UserGroupIcon,
  BoltIcon,
  BuildingLibraryIcon,
  WalletIcon,
} from '@heroicons/react/24/solid';

const features = [
  {
    title: 'Trusted',
    subtitle: 'Trusted Since Years',
    description: 'Providing reliable insurance solutions for decades.',
    icon: <ShieldCheckIcon className="h-6 w-6 text-white" />,
    color: 'bg-blue-600',
  },
  {
    title: 'Coverage',
    subtitle: 'Wide Coverage',
    description: 'Comprehensive policies covering all aspects of your needs.',
    icon: <GlobeAltIcon className="h-6 w-6 text-white" />,
    color: 'bg-emerald-600',
  },
  {
    title: 'Support',
    subtitle: 'Customer Support',
    description: '24/7 customer support to assist you anytime.',
    icon: <UserGroupIcon className="h-6 w-6 text-white" />,
    color: 'bg-yellow-500',
  },
  {
    title: 'Easy Process',
    subtitle: 'Easy Claim Process',
    description: 'Hassle-free and quick claim settlement procedures.',
    icon: <BoltIcon className="h-6 w-6 text-white" />,
    color: 'bg-red-500',
  },
  {
    title: 'Network',
    subtitle: 'Vast Network',
    description: 'Extensive network of branches and agents nationwide.',
    icon: <BuildingLibraryIcon className="h-6 w-6 text-white" />,
    color: 'bg-purple-600',
  },
  {
    title: 'Affordable',
    subtitle: 'Affordable Plans',
    description: 'Insurance policies designed to be budget-friendly.',
    icon: <WalletIcon className="h-6 w-6 text-white" />,
    color: 'bg-green-600',
  },
];

const WhyChooseSeven = () => {
  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  return (
    <section className="bg-white py-20 px-6 md:px-10 font-gilroy">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4" data-aos="fade-up">
          WHY CHOOSE <span className="text-blue-600">SEVEN FINANCE</span>
        </h2>
        <p
          className="text-gray-600 max-w-2xl mx-auto mb-14 text-base md:text-lg"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          Seven Services is one of the leading insurance providers in the country, offering a wide
          range of insurance products to cater to diverse needs.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((item, index) => (
            <div
              key={index}
              data-aos="fade-up"
              data-aos-delay={index * 100}
              className="group relative bg-white p-6 rounded-2xl shadow-md border border-gray-100 hover:shadow-2xl transition duration-300 ease-in-out hover:border-blue-100"
            >
              <div
                className={`w-14 h-14 rounded-full flex items-center justify-center ${item.color} shadow-lg group-hover:scale-110 transition transform duration-300 mb-4`}
              >
                {item.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-1">{item.subtitle}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{item.description}</p>
              <div className="mt-5">
                <button className="text-sm text-blue-600 font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                  Know More
                  <svg
                    className="w-4 h-4 transform transition-transform duration-200"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseSeven;
