# 👗 ELLA MODELO - Portafolio Professional NextJS

Portfolio profesional de modelo desarrollado con **Next.js 15**, **React 18**, **Tailwind CSS** y estilizado con **glassmorphism**.

## 🎯 Características

- ✅ **Next.js 15** con App Router
- ✅ **React Components** funcionales con hooks
- ✅ **Tailwind CSS** para estilos elegantes
- ✅ **Glassmorphism** en navbar y formulario
- ✅ **Navbar Sticky** con dropdown funcional
- ✅ **Galería Polaroid** con rotación aleatoria
- ✅ **Hover Effects** (scale, rotate, shadow)
- ✅ **Filtrado Dinámico** por categoría
- ✅ **Formulario de Contacto** con validación
- ✅ **100% Responsive** (1 a 4 columnas)
- ✅ **Image Optimization** con Next.js Image
- ✅ **SEO Optimizado** con metadata
- ✅ **Vercel Ready** para deploy inmediato

## 📁 Estructura de Carpetas

```
model-template/
├── app/
│   ├── layout.jsx              # Layout raíz con Google Fonts
│   ├── page.jsx                # Página principal con lógica
│   ├── globals.css             # Estilos globales + Tailwind
│   └── data.js                 # Datos de la galería (12 fotos)
├── components/
│   ├── Navbar.jsx              # Navbar sticky con dropdown
│   ├── Hero.jsx                # Hero section con CTA
│   ├── Gallery.jsx             # Galería con grid responsive
│   ├── PolaroidCard.jsx        # Tarjeta Polaroid estilo
│   └── ContactForm.jsx         # Formulario de contacto
├── package.json                # Dependencias
├── next.config.js              # Config de Next.js
├── tailwind.config.js          # Config de Tailwind
├── postcss.config.js           # Config de PostCSS
├── jsconfig.json               # Alias de rutas (@/*)
├── .eslintrc.json              # Configuración de ESLint
└── README.md                   # Este archivo
```

## 🚀 Instalación y Uso

### 1. Instalar dependencias
```bash
npm install
```

### 2. Ejecutar en desarrollo
```bash
npm run dev
```
Abre [http://localhost:3000](http://localhost:3000)

### 3. Builds para producción
```bash
npm run build
npm start
```

## 📱 Componentes

### **Navbar.jsx**
- Sticky positioning
- Dropdown funcional con `useState`
- Glassmorphism background
- Link suave a secciones
- Responsive design

### **PolaroidCard.jsx**
- Estilo de fotografía Polaroid
- Rotación aleatoria (±2 grados)
- Hover effects: scale-105, rotate-0
- Sombra hover mejorada
- Next.js Image optimization

### **Hero.jsx**
- Sección de bienvenida
- Grid layout (1 col mobile, 2 col desktop)
- Dos CTA buttons
- Imagen optimizada

### **Gallery.jsx**
- Grid responsive (1-4 columnas)
- Filtrado dinámico por categoría
- Animación de fadein
- Contador de fotos

### **ContactForm.jsx**
- Validación de campos
- Estado de confirmación
- Glassmorphism styling
- Links de contacto directo

## 🎨 Personalización

### Cambiar datos de galería
Editar `app/data.js`:
```javascript
export const galleryData = [
  {
    id: 1,
    image: 'URL_IMAGEN',
    category: 'test',  // test, street, beauty, backstage
    caption: 'Tu texto',
  },
];
```

### Cambiar información de contacto
En `components/ContactForm.jsx`:
```javascript
<p>
  <span className="font-medium">Email:</span>
  <a href="mailto:tu@email.com">tu@email.com</a>
</p>
```

### Cambiar nombre del modelo
En `components/Hero.jsx`:
```javascript
<h1>TU NOMBRE AQUÍ</h1>
```

## 🎯 Categorías de Galería

- **test** - Sesiones de prueba profesionales
- **street** - Fotografía urbana / callejera
- **beauty** - Fotografía de belleza / close-ups
- **backstage** - Behind the scenes / eventos

## 🌐 Deploy en Vercel

### Opción 1: Desde CLI
```bash
npm install -g vercel
vercel
```

### Opción 2: Desde GitHub
1. Push a GitHub: `git push origin main`
2. Conectar en [vercel.com](https://vercel.com)
3. Vercel detecta Next.js automáticamente
4. ¡Deploy en 1 click!

**URL de deploy:** `https://tu-proyecto.vercel.app`

## 📊 Responsive Breakpoints

| Device | Columnas | Tamaño |
|--------|----------|--------|
| Mobile | 1 | < 768px |
| Tablet | 2 | 768px - 1024px |
| Desktop | 3-4 | > 1024px |

## 🔧 Tecnologías

- **Next.js 15** - React framework
- **React 18** - Component library
- **Tailwind CSS 3.4** - Utility-first CSS
- **Next.js Image** - Image optimization
- **Google Fonts** - Tipografía elegante

## 📦 Dependencias Principales

```json
{
  "react": "^18.3.1",
  "react-dom": "^18.3.1",
  "next": "^15.1.0",
  "tailwindcss": "^3.4.14",
  "autoprefixer": "^10.4.20"
}
```

## 🎨 Colores y Tipografía

### Colores
- **Primary**: `#1a1a1a` (gris oscuro/negro)
- **Background**: `#ffffff` (blanco)
- **Accent**: `#f5f5f5` (gris claro)

### Tipografía
- **Display**: Playfair Display (títulos)
- **Body**: Poppins (texto)

## 🚀 Scripts Disponibles

| Script | Comando |
|--------|---------|
| Dev | `npm run dev` |
| Build | `npm run build` |
| Start | `npm start` |
| Lint | `npm run lint` |

## 📋 Checklist para Personalización

- [ ] Cambiar nombre en `Hero.jsx`
- [ ] Agregar fotos en `data.js`
- [ ] Actualizar info de contacto en `ContactForm.jsx`
- [ ] Cambiar redes sociales en `ContactForm.jsx`
- [ ] Ajustar colores en `globals.css` si es necesario
- [ ] Testear en mobile (responsiveness)
- [ ] Deploy a Vercel
- [ ] Configurar dominio personalizado

## 🐛 Troubleshooting

### Las imágenes no se ven
- Verificar URLs en `data.js`
- Comprobar que `next.config.js` tiene configurado Unsplash

### Dropdown no funciona
- Asegurar que Navbar es un Client Component (`'use client'`)

### Estilos no aplican
- Limpiar `.next` y reiniciar: `rm -rf .next && npm run dev`

## 📄 Licencia

Proyecto personal para portfolio profesional.

---

**Desarrollado con ❤️ usando Next.js + React + Tailwind CSS**
