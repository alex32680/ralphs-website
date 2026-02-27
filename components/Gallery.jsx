
import Card from './Card';

export default function Gallery() {
  const items = [
    { id: 1, title: 'Lake View', description: 'Una perspectiva única del paisaje con montañas y lago cristalino.' },
    { id: 2, title: 'Mountain Peak', description: 'Capturando la majestuosidad de las montañas al atardecer.' },
    { id: 3, title: 'Forest Trail', description: 'Explorando los senderos más hermosos de la naturaleza.' },
    { id: 4, title: 'Sunset Dreams', description: 'Un momento mágico donde el sol se despide del día.' },
    { id: 5, title: 'Nature Paradise', description: 'La belleza pura de la naturaleza sin filtros.' },
  ];

  return (
    <section id="portafolio" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            PORTAFOLIO
          </h2>
          <div className="flex justify-center">
            <div className="w-16 h-1 bg-gray-900"></div>
          </div>
          <p className="text-lg text-gray-600 mt-6">
            Explora el estilo polaroid en una sola pieza
          </p>
        </div>

        {/* Galería Alternada */}
        <div className="space-y-20">
          {items.map((item, index) => (
            <div
              key={item.id}
              className={`flex items-center gap-12 ${
                index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
              }`}
            >
              {/* Polaroid */}
              <div className="flex-shrink-0 w-full md:w-1/3 flex justify-center">
                <div className="transform hover:scale-105 transition-transform duration-300">
                  <Card />
                </div>
              </div>

              {/* Texto */}
              <div className="flex-1 space-y-4">
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-lg leading-relaxed">
                  {item.description}
                </p>
                <button className="inline-block px-6 py-2 bg-gray-900 text-white font-medium rounded-lg hover:bg-gray-800 transition duration-300">
                  Ver más
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
