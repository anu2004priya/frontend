'use client';
import React, { useState } from 'react';
import { Menu, HeartHandshake } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: 'Home' },
    { name: 'Sign-up', href: 'signup' },
    { name: 'Login', href: 'login' },
    { name: 'About Us', href: 'About' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white shadow-lg">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <a
            href="#"
            className="flex items-center space-x-2 text-2xl font-bold text-indigo-600"
          >
            <HeartHandshake className="w-8 h-8" />
            <span>CareConnect</span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-gray-600 hover:text-indigo-600 transition duration-150 font-medium"
              >
                {link.name}
              </a>
            ))}
            <button className="px-5 py-2 bg-green-500 text-white font-medium rounded-full hover:bg-green-600 transition duration-150 shadow-md">
              Log In
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-600 hover:text-indigo-600 p-2 rounded-md transition"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle Menu"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden overflow-hidden transition-max-height duration-500 ease-in-out ${
            isMenuOpen ? 'max-h-96 mt-4' : 'max-h-0'
          }`}
        >
          <div className="flex flex-col space-y-2 py-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="block px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-md transition"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <button className="w-full mt-2 px-3 py-2 bg-green-500 text-white font-medium rounded-md hover:bg-green-600 transition shadow-md">
              Log In
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
