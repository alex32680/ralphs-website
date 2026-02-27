import { Playfair_Display, Poppins } from 'next/font/google';
import './globals.css';

const playfair = Playfair_Display({ 
  subsets: ['latin'], 
  weight: ['400', '500', '600'],
  variable: '--font-playfair',
});

const poppins = Poppins({ 
  subsets: ['latin'], 
  weight: ['300', '400', '500', '600'],
  variable: '--font-poppins',
});

export const metadata = {
  title: 'MODELO - Portafolio Profesional',
  description: 'Portafolio profesional con galería estilo Polaroid',
  keywords: 'modelo, moda, portafolio, fotografia',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" className={`${playfair.variable} ${poppins.variable}`}>
      <body className="bg-white text-gray-900 font-poppins">
        {children}
      </body>
    </html>
  );
}
