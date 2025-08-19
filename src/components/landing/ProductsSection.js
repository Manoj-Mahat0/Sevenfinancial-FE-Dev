import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import {
  HomeIcon,
  BriefcaseIcon,
  AcademicCapIcon,
  TruckIcon,
  ArrowRightIcon,
} from '@heroicons/react/24/solid';

const products = [
  {
    title: 'Loan for Home',
    description: 'Get a hassle-free home loan at low interest rates.',
    icon: HomeIcon,
    gradient: 'bg-gradient-to-br from-blue-700 via-blue-500 to-blue-300',
    delay: '0',
  },
  {
    title: 'Business Growth',
    description: 'Expand your business with our flexible loan options.',
    icon: BriefcaseIcon,
    gradient: 'bg-gradient-to-br from-emerald-700 via-emerald-500 to-emerald-300',
    delay: '100',
  },
  {
    title: 'Car Loan',
    description: 'Drive your dream car with easy EMI options.',
    icon: TruckIcon,
    gradient: 'bg-gradient-to-br from-rose-700 via-rose-500 to-rose-300',
    delay: '200',
  },
  {
    title: 'Education Loan',
    description: 'Invest in your future with our affordable education loans.',
    icon: AcademicCapIcon,
    gradient: 'bg-gradient-to-br from-purple-700 via-purple-500 to-purple-300',
    delay: '300',
  },
];

function ProductsSection() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true, easing: 'ease-in-out' });
  }, []);

  return (
    <section className="bg-gradient-to-br from-gray-50 via-white to-blue-50 py-20 px-4 md:px-8 font-[Gilroy]">
      <div className="max-w-7xl mx-auto">
        <h2
          className="text-4xl md:text-5xl font-extrabold text-center mb-16 text-gray-900 tracking-tight"
          data-aos="fade-up"
        >
          Our Products For Your Goals
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {products.map((product, index) => {
            const Icon = product.icon;
            return (
              <div
                key={index}
                data-aos="zoom-in"
                data-aos-delay={product.delay}
                className={`relative group rounded-3xl ${product.gradient} shadow-xl p-8 cursor-pointer border border-gray-200 overflow-hidden
                  transition-transform duration-1000 ease-in-out hover:scale-[1.06] hover:shadow-2xl`}
                style={{ minHeight: 340 }}
              >
                {/* Overlay */}
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/5 transition-colors duration-1000 ease-in-out rounded-3xl z-0" />
                
                {/* Icon */}
                <div className="relative z-10 w-16 h-16 flex items-center justify-center rounded-full bg-white shadow-lg mb-6 mx-auto
                  transition-transform duration-1000 ease-in-out group-hover:scale-110">
                  <Icon className="h-8 w-8 text-gray-800 transition-colors duration-700 group-hover:text-blue-700" />
                </div>

                {/* Title */}
                <h3 className="relative z-10 text-2xl font-bold mb-3 text-white text-center drop-shadow">
                  {product.title}
                </h3>

                {/* Know More Button */}
                <div className="mt-2 relative z-10 opacity-100 group-hover:opacity-0 transition-opacity duration-700 ease-in-out text-center">
                  <a
                    href="/services"
                    className="inline-flex items-center gap-1 px-4 py-2 rounded-full bg-white/80 text-gray-900 text-sm font-semibold shadow hover:bg-white transition-all duration-500"
                  >
                    Know More
                    <ArrowRightIcon className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
                  </a>
                </div>

                {/* Description Reveal */}
                <div
                  className="absolute bottom-0 left-0 right-0 translate-y-10 opacity-0
                    group-hover:translate-y-0 group-hover:opacity-100
                    bg-white/95 backdrop-blur-lg rounded-b-3xl p-6 text-center
                    transition-all duration-1000 ease-out z-20 shadow-xl"
                >
                  <p className="text-base text-gray-700 leading-relaxed">
                    {product.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default ProductsSection;
