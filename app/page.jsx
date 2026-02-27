'use client';

import { useState, useCallback } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import CategoriesShowcase from '@/components/CategoriesShowcase';
import Gallery from '@/components/Gallery';
import { galleryData } from './data';

export default function Home() {
  const [filteredData, setFilteredData] = useState(galleryData);

  const handleCategoryChange = useCallback((category) => {
    if (category === 'all') {
      setFilteredData(galleryData);
    } else {
      setFilteredData(galleryData.filter((item) => item.category === category));
    }
  }, []);

  return (
    <main>
      <Navbar onCategoryChange={handleCategoryChange} />
      <Hero />
      <CategoriesShowcase onCategorySelect={handleCategoryChange} />
      <Gallery data={filteredData} />
      
      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm text-gray-400">
            &copy; 2026 MODELO. Todos los derechos reservados.
          </p>
        </div>
      </footer>
    </main>
  );
}
