'use client';

import Image from 'next/image';

export default function CategoriesShowcase() {
  const measurements = [
    { label: 'Altura', value: '5\'9"', description: '175 cm' },
    { label: 'Peso', value: '52 kg', description: '114 lbs' },
    { label: 'Busto', value: '85 cm', description: '33"' },
    { label: 'Cintura', value: '60 cm', description: '23"' },
    { label: 'Cadera', value: '90 cm', description: '35"' },
    { label: 'Talla', value: 'XS/S', description: 'Ropa' },
    { label: 'Zapato', value: '37', description: 'Talla EU' },
    { label: 'Ojos', value: 'Verdes', description: 'Color' },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            About Me
          </h2>
          <div className="flex justify-center">
            <div className="w-16 h-1 bg-gray-900"></div>
          </div>
          <p className="text-lg text-gray-600 mt-6">
            Información profesional y medidas
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Foto */}
          <div className="relative w-full h-96 rounded-xl overflow-hidden shadow-2xl">
            <Image
              src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800&h=900&fit=crop"
              alt="About"
              fill
              className="object-cover w-full h-full"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>

          {/* Medidas */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-gray-900 mb-8">Medidas Profesionales</h3>
            
            <div className="grid grid-cols-2 gap-6">
              {measurements.map((item, index) => (
                <div
                  key={index}
                  className="bg-white rounded-lg p-5 shadow-sm border border-gray-200 hover:shadow-md transition-shadow"
                >
                  <p className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-2">
                    {item.label}
                  </p>
                  <p className="text-2xl font-bold text-gray-900">
                    {item.value}
                  </p>
                  <p className="text-xs text-gray-400 mt-1">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Información adicional */}
            <div className="mt-8 pt-8 border-t border-gray-200 space-y-3">
              <div>
                <p className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-1">Idiomas</p>
                <p className="text-gray-700">Español, Inglés, Francés</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-1">Experiencia</p>
                <p className="text-gray-700">5+ años en la industria de moda</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
