import React, { useEffect, useState } from 'react';
import insuranceItems from './insuranceData';
import InsuranceItem from './InsuranceItem'; // ✅ Correct import for a single item card

const InsuranceWidget = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % insuranceItems.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full max-w-sm bg-gray-800 border border-gray-700 rounded-xl p-6 shadow-lg">
      <InsuranceItem item={insuranceItems[index]} index={index} />
      <button className="mt-5 text-sm text-blue-400 hover:underline hover:text-blue-300 transition duration-300">
        Learn More →
      </button>
    </div>
  );
};

export default InsuranceWidget;
