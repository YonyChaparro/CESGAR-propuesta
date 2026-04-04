/**
 * MAIN.JS - Punto de entrada del proyecto
 * Inicializa todos los módulos y componentes
 */

import { Carousel } from './components/carousel.js';
import { TARIFAS, MATERIALES } from './config/pricing.js';
import { Formatters, Validators, Calculations } from './utils/formatters.js';

// Exportar globalmente si es necesario (compatibilidad)
window.Carousel = Carousel;
window.TARIFAS = TARIFAS;
window.MATERIALES = MATERIALES;
window.Formatters = Formatters;
window.Validators = Validators;
window.Calculations = Calculations;

// Inicializar componentes en el DOM
document.addEventListener('DOMContentLoaded', () => {
  console.log('✅ Precision3D - Módulos cargados');

  // Auto-inicializar carruseles
  const carousels = document.querySelectorAll('[data-carousel]');
  carousels.forEach((el, index) => {
    if (!el.id) el.id = `carousel-${index}`;
    new Carousel(el.id);
  });

  console.log(`✅ ${carousels.length} carrusel(es) inicializado(s)`);
});

// Exportar para uso en otros módulos
export { Carousel, TARIFAS, MATERIALES, Formatters, Validators, Calculations };
