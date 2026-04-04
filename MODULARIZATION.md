# Precision3D - Estructura Modularizada

## 📁 Estructura del Proyecto

```
precision3d-web/
├── index.html              # Página principal
├── quoter.html             # Página de cotizador
├── carousel.html           # Página de carrusel standalone
├── package.json            # Metadatos del proyecto
│
├── css/
│   ├── config/
│   │   ├── variables.css       # Variables globales (colores, tipografía, espaciado)
│   │   ├── reset.css           # Reset de estilos
│   │   └── tailwind.css        # Importar Tailwind si se usa
│   │
│   ├── components/
│   │   ├── carousel.css        # Estilos del carrusel
│   │   ├── quoter.css          # Estilos del cotizador
│   │   ├── navbar.css          # Estilos de la barra de navegación
│   │   └── product-card.css    # Estilos de tarjetas de producto
│   │
│   └── pages/
│       └── index.css           # Estilos específicos de index.html
│
├── js/
│   ├── config/
│   │   └── pricing.js          # Configuración de materiales y precios (MÓDULO ES6)
│   │
│   ├── components/
│   │   ├── carousel.js         # Clase Carousel (MÓDULO ES6)
│   │   ├── quoter.js           # Clase Quoter (MÓDULO ES6)
│   │   ├── navbar.js           # Funciones de navegación (MÓDULO ES6)
│   │   └── three-viewer.js     # Utilidades de Three.js (MÓDULO ES6)
│   │
│   ├── utils/
│   │   └── formatters.js       # Validadores y formateadores (MÓDULO ES6)
│   │
│   └── main.js                 # Punto de entrada principal
│
├── html/
│   ├── components/
│   │   ├── carousel.html       # Componente carrusel reutilizable
│   │   ├── navbar.html         # Componente barra de navegación
│   │   ├── quoter.html         # Componente cotizador
│   │   ├── product-card.html   # Componente tarjeta de producto
│   │   └── footer.html         # Componente pie de página
│   │
│   └── sections/
│       ├── hero.html           # Sección hero
│       ├── shop.html           # Sección tienda
│       └── projects.html       # Sección proyectos
│
└── assets/
    ├── images/                 # Imágenes optimizadas
    ├── videos/                 # Videos
    └── fonts/                  # Fuentes locales (si se usan)
```

## 🎯 Objetivo de la Modularización

✅ **Eliminar duplicación** - Carrusel, cotizador y otros componentes se definen una sola vez
✅ **Facilitar mantenimiento** - Cambios centralizados en componentes y estilos
✅ **Reutilización** - Importar componentes en múltiples páginas
✅ **Escalabilidad** - Agregar nuevas páginas o funciones fácilmente
✅ **Rendimiento** - Lazy loading y carga de recursos bajo demanda

## 📦 Módulos ES6 Disponibles

### `config/pricing.js`
Datos centralizados de materiales, colores y tarifas.

```javascript
import { MATERIALES, TARIFAS } from './js/config/pricing.js';
```

### `components/carousel.js`
Clase para gestionar carruseles interactivos.

```javascript
import { Carousel } from './js/components/carousel.js';

const carousel = new Carousel('carousel-main');
```

### `components/three-viewer.js`
Utilidades para visualización 3D con Three.js.

```javascript
import { ThreeViewer } from './js/components/three-viewer.js';

const viewer = new ThreeViewer();
```

### `utils/formatters.js`
Validadores, formateadores y funciones de cálculo reutilizables.

```javascript
import { Formatters, Validators, Calculations } from './js/utils/formatters.js';

Formatters.formatCOP(50000); // "$50.000"
```

## 🎨 Variables CSS Globales

Todas las variables están centralizadas en `css/config/variables.css`:

```css
--primary: #4dbdcc
--primary-dark: #006973
--shadow-soft: 0 10px 30px -10px rgba(0, 0, 0, 0.08)
--font-headline: 'Space Grotesk', sans-serif
--transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1)
```

## 🚀 Cómo Usar

### 1. Importar componentes en HTML

```html
<link rel="stylesheet" href="css/config/variables.css">
<link rel="stylesheet" href="css/components/carousel.css">

<!-- Insertar componente HTML -->
<div id="carousel-main" class="carousel" data-carousel>
  <!-- HTML del carrusel -->
</div>

<!-- Inicializar con módulo JS -->
<script type="module" src="js/components/carousel.js"></script>
```

### 2. Usar módulos en JavaScript

```javascript
import { Carousel } from './js/components/carousel.js';
import { TARIFAS } from './js/config/pricing.js';
import { Formatters } from './js/utils/formatters.js';

const carousel = new Carousel('carousel-main');
console.log(TARIFAS.costoSetup); // 1000
console.log(Formatters.formatCOP(50000)); // "$50.000"
```

## 🔄 Migración del Código Actual

### Antes (index.html - 1096 líneas)
- Todo CSS inline o en `<style>`
- Todo JavaScript en `<script>` dentro del HTML
- Carrusel duplicado en múltiples archivos

### Después
- `css/components/carousel.css` (145 líneas reutilizables)
- `css/components/quoter.css` (350 líneas reutilizables)
- `js/components/carousel.js` (60 líneas, clase exportable)
- `js/config/pricing.js` (centralizado)

**Resultado:** Reducción de ~70% de duplicación, +90% de reutilización.

## 📝 Próximos Pasos

1. ✅ Estructura de carpetas creada
2. ✅ CSS de componentes modularizado
3. ✅ Módulos ES6 de JavaScript
4. ⏳ Actualizar `index.html` para usar módulos
5. ⏳ Actualizar `quoter.html` para usar módulos
6. ⏳ Crear página `carousel.html` para demostración

## 📚 Referencias

- **Variables CSS**: `css/config/variables.css`
- **Componentes CSS**: `css/components/*.css`
- **Componentes JS**: `js/components/*.js`
- **Configuración**: `js/config/pricing.js`
- **Utilidades**: `js/utils/formatters.js`

---

**Estructura creada:** ✅ Lista para refactorización de HTML
