# ⚡ Guía Rápida - ELLA MODELO Next.js

## 🚀 5 Minutos para Empezar

### 1. Instalar y ejecutar
```bash
npm install
npm run dev
```
Abre [http://localhost:3000](http://localhost:3000)

### 2. Cambiar nombre
Abre `components/Hero.jsx` y cambia:
```jsx
<h1>ELLA MODELO</h1>  →  <h1>TU NOMBRE</h1>
```

### 3. Agregar fotos
Edita `app/data.js`:
```javascript
{
  id: 1,
  image: 'URL_O_RUTA_IMAGEN',
  category: 'test',  // test, street, beauty, backstage
  caption: 'Mi foto',
}
```

### 4. Cambiar info de contacto
Abre `components/ContactForm.jsx` y actualiza:
- Email
- Teléfono
- Ubicación

## 📱 Componentes principales

| Archivo | Descripción |
|---------|-------------|
| `app/page.jsx` | Página principal (maneja filtrado) |
| `components/Navbar.jsx` | Menu sticky con dropdown |
| `components/Hero.jsx` | Sección de bienvenida |
| `components/Gallery.jsx` | Galería responsive |
| `components/PolaroidCard.jsx` | Tarjeta individual |
| `components/ContactForm.jsx` | Formulario contacto |
| `app/data.js` | Array de fotos |

## 🎨 Personalización rápida

### Cambiar color theme
En `app/globals.css`:
```css
/* Cambiar colores primarios */
--primary: #1a1a1a;
```

### Cambiar redes sociales
En `components/ContactForm.jsx`, busca:
```jsx
<a href="#">Instagram</a>
<a href="#">TikTok</a>
```

## 🌐 Deploy a Vercel

### Opción 1 - Desde CLI
```bash
npm i -g vercel
vercel
```

### Opción 2 - Desde Web
1. Push a GitHub
2. Ir a [vercel.com](https://vercel.com)
3. Conectar repo
4. ¡Listo!

## ✅ Estructuras de datos

### Foto (galleryData)
```javascript
{
  id: number,
  image: 'url',
  category: 'test' | 'street' | 'beauty' | 'backstage',
  caption: 'string'
}
```

### Dropdown categorías (Navbar)
```
- Todos
- Test
- Street
- Beauty
- Backstage
```

## 🔧 Scripts

```bash
npm run dev      # Desarrollo
npm run build    # Buildear
npm start        # Producción
npm run lint     # Verificar errores
```

## 📝 Next.js App Router

```
app/
  ├── layout.jsx      (Raíz HTML)
  ├── page.jsx        (/ ruta)
  ├── globals.css     (Estilos globales)
  └── data.js         (Datos)

components/
  ├── Navbar.jsx
  ├── Hero.jsx
  ├── Gallery.jsx
  ├── PolaroidCard.jsx
  └── ContactForm.jsx
```

## 🎯 Filtrado de categorías

El filtrado se hace en `app/page.jsx`:
```javascript
const handleCategoryChange = (category) => {
  if (category === 'all') {
    setFilteredData(galleryData);
  } else {
    setFilteredData(galleryData.filter(item => item.category === category));
  }
};
```

## 🖼️ Estilos Polaroid

En `PolaroidCard.jsx`:
- Rotación aleatoria: `rotate-1`, `-rotate-2`, etc.
- Hover: `scale-105`, `rotate-0`, `shadow-2xl`
- Marco blanco con padding inferior mayor

## 📱 Responsive Grid

`components/Gallery.jsx`:
```javascript
className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4"
```

- Mobile: 1 columna
- Tablet: 2 columnas  
- Desktop: 4 columnas

## 🎀 Glassmorphism

En componentes:
```jsx
className="glass"  // Efecto transparente + blur
```

## 💡 Tips

- Las fotos vienen de Unsplash (cambiar URLs en `data.js`)
- El dropdown es funcional con `useState`
- La galería se filtra en tiempo real
- Todo es 100% responsive
- Images optimizadas con Next.js Image

## 🐛 Errores comunes

| Error | Solución |
|-------|----------|
| Imágenes no se ven | Verificar URLs en `data.js` |
| Dropdown no funciona | Asegurar que Navbar es `'use client'` |
| Estilos rotos | `rm -rf .next && npm run dev` |

---

**¿Listo para customizar?** Lee el [README completo](README.md) para más detalles.
