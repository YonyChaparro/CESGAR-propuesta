# 🚀 GUÍA RÁPIDA DE USO - MÓDULOS PRECISION3D

## Importar en HTML

### 1. Cargar variables y reset globales
```html
<head>
  <link rel="stylesheet" href="css/config/variables.css">
  <link rel="stylesheet" href="css/config/reset.css">
</head>
```

### 2. Cargar componentes según necesidad
```html
<!-- Solo carrusel -->
<link rel="stylesheet" href="css/components/carousel.css">

<!-- Solo cotizador -->
<link rel="stylesheet" href="css/components/quoter.css">

<!-- Ambos -->
<link rel="stylesheet" href="css/components/carousel.css">
<link rel="stylesheet" href="css/components/quoter.css">
```

### 3. Cargar módulo principal al final
```html
<script type="module" src="js/main.js"></script>
```

---

## Usar Carousel

### Opción A: Auto-inicializar con HTML
```html
<link rel="stylesheet" href="css/components/carousel.css">

<!-- Usar data-carousel para inicializar automáticamente -->
<div id="carousel-main" class="carousel" data-carousel>
  <div class="carousel__inner">
    <div class="carousel__slide">
      <!-- slide content -->
    </div>
  </div>
  <button class="carousel__nav carousel__nav--prev">...</button>
  <button class="carousel__nav carousel__nav--next">...</button>
  <div class="carousel__indicators">
    <button class="carousel__indicator active" data-index="0"></button>
  </div>
</div>

<script type="module" src="js/main.js"></script>
```

### Opción B: Inicializar manualmente
```javascript
import { Carousel } from './js/components/carousel.js';

const carousel = new Carousel('carousel-main');
// carousel.nextSlide()
// carousel.prevSlide()
// carousel.destroy()
```

---

## Usar Pricing (Materiales y Tarifas)

```javascript
import { MATERIALES, TARIFAS, COLORES_FDM, COLORES_RESINA } from './js/config/pricing.js';

// Acceder a materiales
console.log(MATERIALES.fdm); // Array de materiales FDM
console.log(MATERIALES.resina); // Array de materiales resina

// Encontrar material específico
const pla = MATERIALES.fdm.find(m => m.id === 'pla');
console.log(pla.nombre, pla.precioGramo); // "PLA", 420

// Colores disponibles
console.log(COLORES_FDM.pla); // Colores para PLA
console.log(COLORES_RESINA.standard); // Colores para resina Standard

// Tarifas
console.log(TARIFAS.costoSetup); // 1000
console.log(TARIFAS.precioHora); // 300
```

---

## Usar Three.js Viewer

```javascript
import { ThreeViewer } from './js/components/three-viewer.js';

// Crear escena, cámara y renderer
const scene = ThreeViewer.createScene();
const camera = ThreeViewer.createCamera(800, 600);
const renderer = ThreeViewer.createRenderer(800, 600);

// Cargar y mostrar geometría STL
const loader = new THREE.STLLoader();
const geometry = loader.parse(arrayBuffer);

// Calcular dimensiones
const dimensions = ThreeViewer.calculateDimensions(geometry);
console.log(`${dimensions.x}mm x ${dimensions.y}mm x ${dimensions.z}mm`);

// Calcular volumen
const volume = ThreeViewer.calculateVolume(geometry);
console.log(`Volumen: ${volume}cm³`);

// Detectar si es hueco
const isHollow = ThreeViewer.isHollow(geometry, dimensions);
console.log(`¿Hueco? ${isHollow}`);

// Crear material y mesh
const material = ThreeViewer.createDefaultMaterial();
const mesh = new THREE.Mesh(geometry, material);
scene.add(mesh);

// Ajustar cámara automáticamente
ThreeViewer.adjustCamera(camera, geometry, 800, 600);

// Agregar luces
ThreeViewer.createLights(scene);

// Renderizar
renderer.render(scene, camera);
```

---

## Usar Formatters, Validators y Calculations

```javascript
import { Formatters, Validators, Calculations } from './js/utils/formatters.js';

// ===== FORMATTERS =====
Formatters.formatCOP(50000);        // "$50.000"
Formatters.formatWeight(250);       // "250 g"
Formatters.formatTime(2.5);         // "2.5 h"
Formatters.formatDimension(123.45); // "123.5 mm"
Formatters.formatFileSize(1048576); // "1.0 MB"

// ===== VALIDATORS =====
Validators.isValidSTL("model.stl");           // true
Validators.isFileSizeOk(50*1024*1024, 100);  // true
Validators.isValidQuantity(5);                // true
Validators.isValidLayerHeight('0.2');         // true
Validators.isValidInfill(40);                 // true

// ===== CALCULATIONS =====
const weight = Calculations.calculateMaterialWeight(100, 1.0, 40); // 40 gramos
const time = Calculations.calculatePrintTime(100, 'fdm', 0.2);     // horas
const total = Calculations.calculateTotalCost(orderItems);
const totalWeight = Calculations.calculateTotalWeight(orderItems);
const totalTime = Calculations.calculateTotalTime(orderItems);
```

---

## Ejemplo Completo: Integrar en index.html

```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Precision3D</title>

  <!-- CSS Globales -->
  <link rel="stylesheet" href="css/config/variables.css">
  <link rel="stylesheet" href="css/config/reset.css">

  <!-- CSS Componentes -->
  <link rel="stylesheet" href="css/components/carousel.css">
  <link rel="stylesheet" href="css/components/quoter.css">
</head>
<body>
  <!-- CARRUSEL -->
  <div id="carousel-main" class="carousel" data-carousel>
    <!-- HTML del carrusel -->
  </div>

  <!-- COTIZADOR -->
  <div id="quoter-main" class="quoter">
    <!-- HTML del cotizador -->
  </div>

  <!-- Módulo Principal -->
  <script type="module" src="js/main.js"></script>
</body>
</html>
```

---

## Estructura de Variables CSS

```css
/* Colores */
--primary: #4dbdcc
--primary-dark: #006973
--surface: #faf8ff
--on-surface: #0a1842

/* Tipografía */
--font-headline: 'Space Grotesk', sans-serif
--font-body: 'Inter', sans-serif

/* Espaciado */
--spacing-md: 1rem
--spacing-lg: 1.5rem

/* Transiciones */
--transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1)

/* Sombras */
--shadow-soft: 0 10px 30px -10px rgba(0, 0, 0, 0.08)
--shadow-hover: 0 20px 40px -12px rgba(97, 197, 217, 0.25)
```

Usar en tus estilos:
```css
.my-button {
  background: var(--primary);
  font-family: var(--font-headline);
  padding: var(--spacing-lg);
  transition: var(--transition);
  box-shadow: var(--shadow-soft);
}
```

---

## Cambios Globales (1 LUGAR)

| Cambio | Archivo | Línea |
|--------|---------|-------|
| Color primario | `css/config/variables.css` | 4 |
| Tipografía | `css/config/variables.css` | 16-18 |
| Radio de bordes | `css/config/variables.css` | 24-27 |
| Nuevo material | `js/config/pricing.js` | 7-12 |
| Nuevo color | `js/config/pricing.js` | 34-40 |
| Lógica carrusel | `js/components/carousel.js` | 15-65 |

---

## 💡 Tips

✅ Siempre importar `variables.css` primero
✅ Usar `data-carousel` para auto-inicializar
✅ Módulos ES6: usar `import/export`
✅ Evitar variables globales (usar módulos)
✅ Reutilizar clases y utilidades

❌ No editar archivos de módulos directamente si es configuración
❌ No replicar HTML si existe en componentes
❌ No hardcodear valores (usar variables CSS)

---

## 📧 Soporte

- Documentación completa: `MODULARIZATION.md`
- Estructura de referencia: `STRUCTURE_REFERENCE.html`
- Cada módulo tiene comentarios de código

¡Disfruta la modularización! 🎉
