'use client';

import Image from 'next/image';
import { useState } from 'react';

const rotations = [
  'rotate-1',
  '-rotate-2',
  'rotate-2',
  '-rotate-1',
  'rotate-0',
];

export default function PolaroidCard({ image, category, caption }) {
  const [randomRotation] = useState(
    rotations[Math.floor(Math.random() * rotations.length)]
  );

  return (
    <div
      className={`${randomRotation} transform transition-all duration-500 hover:scale-105 hover:rotate-0 hover:shadow-2xl cursor-pointer`}
    >
      {/* Polaroid Card */}
      <div className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-500">
        {/* Image Container */}
        <div className="relative w-full h-80 overflow-hidden">
          <Image
            src={image}
            alt={caption}
            fill
            className="object-cover w-full h-full"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>

        {/* Polaroid Footer */}
        <div className="bg-white px-4 py-6 pb-8">
          <p className="text-gray-900 font-medium text-sm mb-2 min-h-10">
            {caption}
          </p>
          <p className="text-gray-500 text-xs uppercase tracking-widest font-light">
            {category}
          </p>
        </div>
      </div>
    </div>
  );
}
