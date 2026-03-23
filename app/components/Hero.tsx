"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <div className="flex flex-col items-center text-center mt-20 px-6">

      {/* Badge */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="flex items-center gap-2 bg-white/60 backdrop-blur-md px-4 py-1 rounded-full shadow-sm mb-6"
      >
        <span className="bg-black text-white text-xs px-2 py-0.5 rounded-full">
          New
        </span>
        <span className="text-sm text-gray-700">
          Revolutionize your design workflow
        </span>
      </motion.div>

      {/* Heading */}
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="text-4xl md:text-6xl font-bold leading-tight max-w-4xl"
      >
        Bring ideas to life in <br /> just a few clicks.
      </motion.h1>

      {/* Description */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="mt-6 text-gray-700 max-w-2xl"
      >
        Design, prototype, and collaborate in real-time - all in one powerful platform.
        Elevate your creative process with seamless teamwork and limitless possibilities.
      </motion.p>

      {/* CTA */}
      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="mt-8 flex items-center gap-2 bg-gradient-to-r from-purple-500 to-indigo-500 text-white px-6 py-3 rounded-full shadow-lg hover:scale-105 transition"
      >
        Get Started • it's free
        <ArrowRight size={18} />
      </motion.button>
    </div>
  );
}