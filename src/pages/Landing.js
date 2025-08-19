import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css'; // Import AOS CSS

import ProductsSection from '../components/landing/ProductsSection';
import InsuranceSection from '../components/landing/InsuranceSection';
import PartnershipTimelines from '../components/landing/PartnershipSteps';
import CallToAction from '../components/landing/CallToAction';
import WhyChooseSeven from '../components/landing/WhyChooseSeven';
import HomeDescription from '../components/landing/HomeDescription';
import BlogPage from '../components/landing/BlogPage';

function Landing() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // Animation duration
      once: true, // Whether animation should happen only once - default
    });
  }, []);

  return (
    <div className="bg-darkbg text-white min-h-screen">
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center px-6 py-24 md:py-32">
        <h1
          className="text-4xl md:text-6xl font-extrabold leading-tight mb-6"
          data-aos="fade-up" // AOS animation for the heading
          data-aos-duration="1000"
        >
          Better Future to <span className="text-primary">Learn</span> and <span className="text-primary">Earn</span>
        </h1>
        <p
          className="text-lg md:text-xl text-gray-300 max-w-2xl"
          data-aos="fade-up" // AOS animation for the paragraph
          data-aos-delay="200" // Delay animation by 200ms
          data-aos-duration="1000"
        >
          We offer comprehensive life and health insurance plans to protect you and your loved ones.
        </p>
        <a
          href="/contact"
          className="mt-8 px-8 py-3 bg-primary text-white rounded hover:bg-indigo-600 transition font-medium text-lg"
          data-aos="fade-up" // AOS animation for the button
          data-aos-delay="400" // Delay animation by 400ms
          data-aos-duration="1000"
        >
          Get Started
        </a>
      </section>

      <ProductsSection />
      <BlogPage />
      <InsuranceSection />
      <PartnershipTimelines />
      {/* <CallToAction /> */}
      <HomeDescription />
      {/* <WhyChooseSeven /> */}
    </div>
  );
}

export default Landing;