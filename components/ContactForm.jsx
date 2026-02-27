'use client';

import { useState } from 'react';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    nombre: '',
    apellido: '',
    agencia: '',
    numero: '',
    correo: '',
    propuesta: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Formulario enviado:', formData);
    setSubmitted(true);
    setFormData({ nombre: '', apellido: '', agencia: '', numero: '', correo: '', propuesta: '' });
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="contacto" className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            CONTACTO
          </h2>
          <div className="flex justify-center">
            <div className="w-16 h-1 bg-gray-900"></div>
          </div>
        </div>

        {/* Formulario */}
        <div className="glass rounded-xl p-8 md:p-12">
          {submitted && (
            <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
              <p className="text-green-700 font-medium">
                ¡Mensaje enviado correctamente! Te contactaremos pronto.
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Nombre */}
            <div>
              <label htmlFor="nombre" className="block text-sm font-medium text-gray-900 mb-2">
                Nombre <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="nombre"
                name="nombre"
                value={formData.nombre}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-gray-900 focus:ring-1 focus:ring-gray-900 transition"
                placeholder="Tu nombre"
              />
            </div>

            {/* Apellido */}
            <div>
              <label htmlFor="apellido" className="block text-sm font-medium text-gray-900 mb-2">
                Apellido <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="apellido"
                name="apellido"
                value={formData.apellido}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-gray-900 focus:ring-1 focus:ring-gray-900 transition"
                placeholder="Tu apellido"
              />
            </div>

            {/* Agencia */}
            <div>
              <label htmlFor="agencia" className="block text-sm font-medium text-gray-900 mb-2">
                Agencia
              </label>
              <input
                type="text"
                id="agencia"
                name="agencia"
                value={formData.agencia}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-gray-900 focus:ring-1 focus:ring-gray-900 transition"
                placeholder="Nombre de la agencia (opcional)"
              />
            </div>

            {/* Número */}
            <div>
              <label htmlFor="numero" className="block text-sm font-medium text-gray-900 mb-2">
                Número <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                id="numero"
                name="numero"
                value={formData.numero}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-gray-900 focus:ring-1 focus:ring-gray-900 transition"
                placeholder="Tu número de teléfono"
              />
            </div>

            {/* Correo */}
            <div>
              <label htmlFor="correo" className="block text-sm font-medium text-gray-900 mb-2">
                Correo <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                id="correo"
                name="correo"
                value={formData.correo}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-gray-900 focus:ring-1 focus:ring-gray-900 transition"
                placeholder="tu@email.com"
              />
            </div>

            {/* Propuesta */}
            <div>
              <label htmlFor="propuesta" className="block text-sm font-medium text-gray-900 mb-2">
                Propuesta
              </label>
              <textarea
                id="propuesta"
                name="propuesta"
                value={formData.propuesta}
                onChange={handleChange}
                rows="5"
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-gray-900 focus:ring-1 focus:ring-gray-900 transition resize-none"
                placeholder="Cuéntanos sobre tu propuesta (opcional)..."
              />
            </div>

            {/* Botón */}
            <button
              type="submit"
              className="w-full px-6 py-3 bg-gray-900 text-white font-medium rounded-lg hover:bg-gray-800 transition duration-300"
            >
              Enviar Solicitud
            </button>
          </form>

          <p className="mt-4 text-xs text-gray-500 text-center">
            <span className="text-red-500">*</span> Campos obligatorios
          </p>
        </div>
      </div>
    </section>
  );
}
