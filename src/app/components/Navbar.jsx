'use client';
import React from 'react';
import { useState } from "react";
import { Menu, X } from "lucide-react"; // Optional icons from lucide-react

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="w-full border-b bg-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="text-2xl font-bold">
          <span className="text-orange-500">Voice-Ai</span><span className="text-black">.Agent</span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex space-x-8 text-sm font-medium text-gray-700">
          <a href="#how-it-works" className="hover:text-black">How It Works</a>
          <a href="#testomonials" className="hover:text-black">Testimonials</a>
          <a href="#contact" className="hover:text-black">Contact</a>
        </nav>

        {/* Desktop Buttons */}
        <div className="hidden md:flex items-center gap-4">
          <button className="border border-gray-300 text-sm px-4 py-1.5 rounded-md hover:border-black hover:text-black">
            Login
          </button>
          <button className="bg-black text-white text-sm px-4 py-1.5 rounded-md hover:bg-gray-900">
            Get Started
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden px-6 pb-4 space-y-4">
          <nav className="flex flex-col space-y-2 text-sm font-medium text-gray-700">
            <a href="#how-it-works" className="hover:text-black">How It Works</a>
            <a href="#testomonials" className="hover:text-black">Testimonials</a>
            <a href="#contact" className="hover:text-black">Contact</a>
          </nav>
          <div className="flex flex-col space-y-2">
            <button className="border border-gray-300 text-sm px-4 py-2 rounded-md hover:border-black hover:text-black">
              Login
            </button>
            <button className="bg-black text-white text-sm px-4 py-2 rounded-md hover:bg-gray-900">
              Get Started
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

