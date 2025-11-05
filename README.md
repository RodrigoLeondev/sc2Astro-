````markdown
# � Service Center Solutions (SC2)

**Versión 1.0.0** | Landing page profesional para centro de reparación de equipos electrónicos

## 🎯 Descripción del Proyecto

Landing page moderna y responsive que presenta los servicios de reparación y mantenimiento de equipos electrónicos (smartphones, tablets, laptops, consolas, etc.), diseñada para transmitir profesionalismo, confianza y experiencia técnica a los clientes.

## ✨ Características Principales

### 🖥️ **Diseño Responsive**

- **Desktop, Tablet y Mobile** completamente optimizados
- **Menú hamburguesa** funcional para dispositivos móviles
- **Navegación suave** entre secciones con smooth scroll
- **Botones flotantes** WhatsApp y Back-to-top con animaciones

### 🏠 **Secciones Implementadas**

#### **Hero Section**

- Presentación impactante con imagen de fondo translúcida
- Call-to-action destacado
- Tarjetas informativas (100% garantía, 24-48h, 5 estrellas, etc.)
- Badge premium "⭐ Centro Autorizado"

#### **About / Quién Somos**

- Presentación de la empresa
- Tarjetas estadísticas con iconos (Lucide Icons)
- Contenido dinámico desde Markdown
- Iconografía con estilo stroke personalizado

#### **Servicios**

- **Servicios principales** de reparación electrónica en cards organizadas
- Grid responsive (3 columnas → 1 columna móvil)
- Iconos representativos para cada tipo de reparación
- Hover effects profesionales

#### **Partners / Marcas Aliadas**

- Grid de 6 marcas o partners principales
- Componente reutilizable `InsuranceCard`
- Layout responsive (6 → 3 → 2 → 1 columnas)
- Integrado con `SectionTitle` component

#### **Testimonios (Carousel Swiper)**

- **Swiper.js** integrado para navegación fluida
- 4 testimonios reales de clientes
- Sistema de estrellas (5★)
- Navegación con flechas fuera de las cards
- Autoplay configurado (5 segundos)
- Responsive: 1 → 2 → 3 slides según viewport

#### **Contacto / Ubicación**

- **Mapa interactivo Leaflet** con marcador personalizado
- Link directo a Google Maps desde el popup
- Tarjetas de información (Dirección, Teléfono, Email, Horario)
- Layout 2 columnas (mapa + info) responsive
- Componente `ContactCard` reutilizable

#### **Footer Completo**

- Información de contacto
- Enlaces a redes sociales
- Aviso de privacidad
- Branding consistente

### 🎨 **Sistema de Design**

#### **Paleta de Colores**

- **Azul principal**: `#3c83f6` (moderno y confiable)
- **Azul oscuro**: `#2563eb` (hover states)
- **Gris texto**: `#6b7280` / `#1a1a1a` (jerarquía tipográfica)
- **Fondo claro**: `#f0f4f8` / `#f8f9fa` (backgrounds suaves)
- **Verde WhatsApp**: `#25d366` (botón flotante)

#### **Iconografía**

- **Lucide Icons** para consistencia visual
- Iconos con strokeWidth personalizado (0.5 - 1)
- Diseño minimalista y profesional

## 🛠️ Stack Tecnológico

### **Frontend Framework**

- **[Astro.js](https://astro.build)** - Framework web moderno
- **TypeScript** - Tipado estático
- **CSS Modules** - Estilos encapsulados

### **Bibliotecas y Herramientas**

- **[Lucide Icons](https://lucide.dev)** - Iconografía
- **[Swiper.js](https://swiperjs.com/)** v11 - Carousel de testimonios
- **[Leaflet](https://leafletjs.com/)** v1.9.4 - Mapa interactivo
- **CSS Grid & Flexbox** - Layout responsive
- **OpenStreetMap** - Tiles para el mapa

### **Arquitectura de Componentes**

```
src/
├── components/
│   ├── Header.astro              # Navegación principal + menú hamburguesa
│   ├── HeroSection.astro         # Hero con imagen de fondo
│   ├── Services.astro            # Servicios de reparación electrónica
│   ├── Partners.astro            # Marcas y partners aliados
│   ├── Testimonials.astro        # Carousel de reseñas de clientes
│   ├── Contact.astro             # Mapa + información de contacto
│   ├── Footer.astro              # Footer completo
│   ├── ui/
│   │   ├── ButtonSection.astro       # Botones reutilizables
│   │   ├── ButtonTop.astro           # Scroll to top
│   │   ├── ButtonWhatsApp.astro      # Botón flotante WhatsApp
│   │   ├── CardAbout.astro           # Tarjetas estadísticas
│   │   ├── CardServices.astro        # Tarjetas de servicios de reparación
│   │   ├── InsuranceCard.astro       # Cards de marcas/partners
│   │   ├── TestimonialsCard.astro    # Cards de testimonios
│   │   ├── ContactCard.astro         # Items de contacto
│   │   ├── SectionTitle.astro        # Títulos de sección reutilizables
│   │   └── MapLeaflet.astro          # Componente de mapa interactivo
│   └── styles/
│       ├── Header.module.css
│       ├── HeroSection.module.css
│       ├── Services.module.css
│       ├── Partners.module.css
│       ├── Testimonials.module.css
│       ├── Contact.module.css
│       └── Footer.module.css
├── content/
│   ├── about.md                  # Contenido About
│   └── hero.md                   # Contenido Hero
├── layouts/
│   └── Layout.astro              # Layout principal + estilos globales
├── assets/
│   ├── logo.webp                 # Logo de la empresa
│   └── repair.webp               # Imagen de fondo Hero
└── pages/
    └── index.astro               # Página principal
```

## 🚀 Instalación y Desarrollo

### **Prerrequisitos**

- Node.js 18+
- npm o yarn

### **Comandos Disponibles**

```bash
# Instalar dependencias
npm install

# Instalar Swiper y Leaflet (ya incluidos)
npm install swiper leaflet

# Servidor de desarrollo
npm run dev
# ➜ Local: http://localhost:4321

# Build de producción
npm run build

# Preview del build
npm run preview
```

### **Desarrollo Local**

```bash
git clone https://github.com/RodrigoLeondev/astroLandingLawyer.git
cd sc2
npm install
npm run dev
```

## 📱 Responsive Breakpoints

```css
/* Mobile pequeño */
@media (max-width: 480px) {
  /* Diseño ultra compacto */
}

/* Mobile */
@media (max-width: 768px) {
  /* Grids a 1 columna */
}

/* Tablet */
@media (max-width: 1024px) {
  /* Grids a 2 columnas */
}

/* Desktop */
@media (min-width: 1025px) {
  /* Grids a 3-6 columnas */
}

/* Desktop grande */
@media (min-width: 1600px) {
  /* Tamaños de fuente aumentados */
}
```

## 🌐 Funcionalidades Avanzadas

### **Swiper Carousel**

```javascript
// Configuración del carousel
const swiper = new Swiper(".testimonials-swiper", {
  modules: [Navigation, Pagination, Autoplay],
  slidesPerView: 1,
  spaceBetween: 30,
  loop: true,
  autoplay: { delay: 5000 },
  breakpoints: {
    640: { slidesPerView: 2 },
    1024: { slidesPerView: 3 },
  },
});
```

### **Mapa Leaflet Interactivo**

- Marcador personalizado con estilo azul
- Popup con link a Google Maps
- Coordenadas configurables por props
- Responsivo y optimizado

### **Botones Flotantes**

- **WhatsApp**: Abre chat con mensaje predefinido
- **Back to Top**: Scroll suave al inicio
- Aparecen después de 300px de scroll
- Separación responsiva entre botones

### **Component System**

- `SectionTitle`: Headers reutilizables con icono circular
- `ContactCard`: Items de contacto con iconos
- `InsuranceCard`: Cards de partners
- `TestimonialsCard`: Reseñas con estrellas

## 🎨 Componentes Reutilizables

### **SectionTitle**

```astro
<SectionTitle
  icon={MapPin}
  badge="UBICACIÓN"
  title="Visítanos en nuestro "
  highlight="Centro de Servicio"
  subtitle="Estamos en una zona céntrica de fácil acceso"
  alignment="center"
/>
```

### **MapLeaflet**

```astro
<MapLeaflet
  latitude={19.3618678}
  longitude={-99.1215521}
  zoom={16}
  markerText="Service Center Solutions"
  googleMapsUrl="https://maps.google.com/..."
/>
```

### **ButtonWhatsApp**

```astro
<ButtonWhatsApp
  phoneNumber="+525555551234"
  message="¡Hola! Quisiera información sobre reparación de equipos electrónicos"
/>
```

## 📋 Roadmap - Futuras Versiones

### **v1.1.0 (Próxima)**

- [ ] Formulario de contacto funcional
- [ ] Galería de reparaciones realizadas (antes/después)
- [ ] Optimizaciones SEO avanzadas
- [ ] Blog de consejos de mantenimiento de equipos

### **v1.2.0**

- [ ] Sistema de citas online para reparaciones
- [ ] Cotizador automático de reparaciones
- [ ] Panel de administración
- [ ] Seguimiento de órdenes de servicio

## 🚢 Deployment

### **Build para Producción**

```bash
npm run build
# Genera carpeta dist/ lista para deploy
```

### **Opciones de Deploy**

- **Netlify** (recomendado)
- **Vercel**
- **GitHub Pages**
- **Servidor propio**

---

## 📄 Licencia

© 2025 Service Center Solutions. Todos los derechos reservados.

---

### 🏷️ Versión Actual: v1.0.0

**Estado**: Producción  
**Última actualización**: 4 de noviembre de 2025  
**Repositorio**: [astroLandingLawyer](https://github.com/RodrigoLeondev/astroLandingLawyer)
````
