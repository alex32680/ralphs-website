'use client';

import { useState } from 'react';
import Link from 'next/link';

const categories = [
  { name: 'Polaroid', value: 'all' },
  { name: 'Test', value: 'test' },
  { name: 'Street', value: 'street' },
  { name: 'Beauty', value: 'beauty' },
  { name: 'Backstage', value: 'backstage' },
];

export default function Navbar({ onCategoryChange }) {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const handleCategorySelect = (category) => {
    onCategoryChange(category);
    setIsDropdownOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 glass border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="text-2xl font-bold tracking-wider text-gray-900 hover:opacity-75 transition">
            MODELO
          </Link>

          {/* Menu Desktop */}
          <div className="hidden md:flex gap-8 items-center">
            {/* Home */}
            <Link
              href="/"
              className="text-sm font-medium text-gray-900 hover:text-gray-600 transition uppercase tracking-wider"
            >
              Home
            </Link>

            {/* Portafolio Dropdown */}
            <div className="relative group">
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="text-sm font-medium text-gray-900 hover:text-gray-600 transition uppercase tracking-wider flex items-center gap-1"
              >
                Portafolio
                <span className="text-xs">▼</span>
              </button>

              {/* Dropdown Menu */}
              <div
                className={`absolute top-full left-0 mt-0 w-40 glass border border-gray-200 rounded-lg shadow-lg transform transition-all duration-300 ${
                  isDropdownOpen
                    ? 'opacity-100 visible translate-y-0'
                    : 'opacity-0 invisible -translate-y-2'
                }`}
              >
                <div className="py-2">
                  {categories.map((category) => (
                    <button
                      key={category.value}
                      onClick={() => handleCategorySelect(category.value)}
                      className="w-full text-left px-4 py-2 text-sm text-gray-900 hover:bg-gray-100 transition"
                    >
                      {category.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Contacto */}
            <Link
              href="/contacto"
              className="text-sm font-medium text-gray-900 hover:text-gray-600 transition uppercase tracking-wider"
            >
              Contacto
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden text-gray-900 hover:text-gray-600 transition">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
}
