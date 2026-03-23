"use client";

import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="flex items-center justify-between px-10 py-6"
    >
      {/* Logo */}
      <div className="flex items-center gap-2 font-semibold text-lg">
        <div className="w-6 h-6 bg-gradient-to-tr from-purple-500 to-indigo-500 rounded-md"></div>
        {/* Draftr */}
      </div>

      {/* Links */}
      <div className="hidden md:flex gap-8 text-gray-700 font-medium">
        <a href="#" className="hover:text-black transition">About</a>
        <a href="#" className="hover:text-black transition">Blog</a>
        <a href="#" className="hover:text-black transition">Changelog</a>
        <a href="#" className="hover:text-black transition">Contact</a>
        <a href="#" className="hover:text-black transition">Power-Ups</a>
      </div>

      {/* Button */}
      <button className="bg-black text-white px-5 py-2 rounded-full shadow-md hover:scale-105 transition">
        Login now
      </button>
    </motion.nav>
  );
}