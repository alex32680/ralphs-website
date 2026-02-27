'use client';

import Image from 'next/image';

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-gradient-to-b from-white to-gray-50 pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Contenido Texto */}
          <div className="space-y-6 animate-fade-in">
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 leading-tight">
              MODELO
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 font-light leading-relaxed">
              Portafolio Profesional
            </p>
            <p className="text-lg text-gray-500 leading-relaxed max-w-lg">
              Explorando el mundo a través del lente. Capturando momentos, creando historias únicas en cada sesión.
            </p>
            <div className="flex gap-4 pt-4">
              <a
                href="#portafolio"
                className="px-8 py-3 bg-gray-900 text-white rounded-lg font-medium hover:bg-gray-800 transition duration-300"
              >
                Ver Portafolio
              </a>
              <a
                href="#contacto"
                className="px-8 py-3 border-2 border-gray-900 text-gray-900 rounded-lg font-medium hover:bg-gray-50 transition duration-300"
              >
                Contactar
              </a>
            </div>
          </div>

          {/* Imagen Hero */}
          <div className="relative h-96 md:h-full min-h-96 rounded-xl overflow-hidden shadow-2xl">
            <Image
              src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&h=800&fit=crop"
              alt="Hero"
              fill
              className="object-cover w-full h-full"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
