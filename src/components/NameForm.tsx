'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface NameFormProps {
  onNameSubmit: (name: string) => void;
}

const NameForm: React.FC<NameFormProps> = ({ onNameSubmit }) => {
  const [name, setName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      onNameSubmit(name);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-md p-8 bg-white rounded-lg shadow-xl"
    >
      <h1 className="text-3xl font-bold text-center text-pink-600 mb-6">
        Birthday Card
      </h1>
      <p className="text-gray-600 mb-6 text-center">
        Enter the name of the birthday person to create a special card
      </p>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
            Name
          </label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500"
            placeholder="Enter name here"
            required
          />
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          type="submit"
          className="w-full btn-primary"
        >
          Create Birthday Card
        </motion.button>
      </form>
    </motion.div>
  );
};

export default NameForm; 