'use client';

import Navbar from '@/components/Navbar';
import ContactForm from '@/components/ContactForm';

export default function ContactoPage() {
  return (
    <main>
      <Navbar onCategoryChange={() => {}} />
      <ContactForm />
      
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
