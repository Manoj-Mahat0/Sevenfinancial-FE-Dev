import React from 'react';
import img1 from '../Assets/rightcorn.png'

const CallToAction = () => {
  return (
    <section
      className="relative bg-[#EEF9EE] py-16 flex items-center justify-center"
      style={{ backgroundColor: '#EEF9EE' }}
    >
      {/* Decorative Corners */}
      <img
        src={img1}
        alt="decor"
        className="absolute top-0 left-0 w-32 sm:w-40"
      />
      <img
        src="/assets/d7314324-30ff-4331-9c58-a05bcb54d5ba.png"
        alt="decor"
        className="absolute top-0 right-0 w-32 sm:w-40 transform scale-x-[-1]"
      />

      {/* Content */}
      <div className="text-center z-10">
        <h2 className="text-2xl md:text-3xl font-semibold text-green-800 mb-6 drop-shadow">
          Start Your Path to Success Now!
        </h2>
        <button className="bg-green-700 hover:bg-green-800 text-white px-6 py-2 rounded-md shadow-lg transition-all duration-300">
          Become Partner
        </button>
      </div>
    </section>
  );
};

export default CallToAction;
