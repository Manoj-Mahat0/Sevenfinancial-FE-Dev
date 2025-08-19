import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const InsuranceItem = ({ item, index }) => (
  <AnimatePresence mode="wait">
    <motion.div
      key={index}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.4 }}
    >
      <div className="flex items-center space-x-4 mb-4">
        <div className={`w-12 h-12 rounded-full flex items-center justify-center ${item.color} shadow-md`}>
          {item.icon}
        </div>
        <h3 className="text-xl font-semibold text-white">{item.title}</h3>
      </div>
      <p className="text-gray-300 text-sm">{item.details.description}</p>
    </motion.div>
  </AnimatePresence>
);

export default InsuranceItem;
