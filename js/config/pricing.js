/**
 * CONFIGURACIÓN DE MATERIALES Y PRECIOS
 * Datos centralizados para cálculos de cotización
 */

export const MATERIALES = {
  fdm: [
    { id: 'pla', nombre: 'PLA', precioGramo: 420, densidad: 1.00, desc: 'Ideal para prototipos, biodegradable' },
    { id: 'abs', nombre: 'ABS', precioGramo: 490, densidad: 1.04, desc: 'Resistente al calor (100°C), durable' },
    { id: 'petg', nombre: 'PETG', precioGramo: 430, densidad: 1.27, desc: 'Resistente, ligeramente flexible' },
    { id: 'nylon', nombre: 'Nylon', precioGramo: 800, densidad: 1.27, desc: 'Resistente, flexible, alta temperatura' },
    { id: 'tpu', nombre: 'TPU', precioGramo: 900, densidad: 1.27, desc: 'Resistente, flexible y elástico' },
    { id: 'pp', nombre: 'Polipropileno', precioGramo: 900, densidad: 1.27, desc: 'Resistente, flexible' }
  ],
  resina: [
    { id: 'standard', nombre: 'Standard', precioGramo: 700, densidad: 1.12, desc: 'Resina estándar para impresión SLA' },
    { id: 'abs_like', nombre: 'ABS-Like', precioGramo: 800, densidad: 1.15, desc: 'Resina con propiedades similares al ABS' },
    { id: 'ultra_transparente', nombre: 'Ultra Transparente', precioGramo: 900, densidad: 1.12, desc: 'Resina ultra transparente' },
    { id: 'tough', nombre: 'Tough', precioGramo: 1200, densidad: 1.15, desc: 'Resina resistente para piezas mecánicas' },
    { id: 'nylon', nombre: 'Nylon Anti-impact', precioGramo: 2400, densidad: 1.15, desc: 'Resina tipo nylon anti impactos' },
    { id: 'f80', nombre: 'F-80', precioGramo: 2400, densidad: 1.15, desc: 'Resina flexible y elástica' }
  ]
};

export const COLORES_FDM = {
  pla: [
    { id: 'white', nombre: 'Blanco' },
    { id: 'black', nombre: 'Negro' },
    { id: 'grey', nombre: 'Gris' },
    { id: 'blue', nombre: 'Azul' }
  ],
  abs: [
    { id: 'white', nombre: 'Blanco' },
    { id: 'black', nombre: 'Negro' },
    { id: 'grey', nombre: 'Gris' },
    { id: 'silver', nombre: 'Plata' }
  ],
  petg: [
    { id: 'white', nombre: 'Blanco' },
    { id: 'black', nombre: 'Negro' },
    { id: 'translucent', nombre: 'Translúcido' },
    { id: 'silver', nombre: 'Plata' }
  ],
  nylon: [
    { id: 'black', nombre: 'Negro' },
    { id: 'white', nombre: 'Blanco' },
    { id: 'silver', nombre: 'Plata' }
  ],
  tpu: [
    { id: 'black', nombre: 'Negro' },
    { id: 'yellow', nombre: 'Amarillo' },
    { id: 'orange', nombre: 'Naranja' },
    { id: 'white', nombre: 'Blanco' }
  ],
  pp: [
    { id: 'black', nombre: 'Negro' },
    { id: 'white', nombre: 'Blanco' },
    { id: 'grey', nombre: 'Gris' }
  ]
};

export const COLORES_RESINA = {
  standard: [
    { id: 'white', nombre: 'Blanco' },
    { id: 'black', nombre: 'Negro' },
    { id: 'translucent', nombre: 'Translúcido' },
    { id: 'grey', nombre: 'Gris' },
    { id: 'blue', nombre: 'Azul' }
  ],
  abs_like: [
    { id: 'white', nombre: 'Blanco' },
    { id: 'black', nombre: 'Negro' },
    { id: 'beige', nombre: 'Beige' }
  ],
  ultra_transparente: [
    { id: 'ultra_transparent', nombre: 'Ultra Transparente' }
  ],
  tough: [
    { id: 'black', nombre: 'Negro' },
    { id: 'grey', nombre: 'Gris' }
  ],
  nylon: [
    { id: 'white', nombre: 'Blanco' }
  ],
  f80: [
    { id: 'black', nombre: 'Negro' }
  ]
};

export const TARIFAS = {
  costoSetup: 1000,
  precioHora: 300,
  postProcesado: 2000,

  multiplicadorCalidad: {
    0.3: 0.9, 0.2: 1.0, 0.15: 1.2, 0.1: 1.5, 0.05: 2.0,
    0.02: 1.8
  },

  multiplicadorRelleno: {
    15: 0.8, 20: 0.9, 40: 1.0, 60: 1.3, 80: 1.7, 100: 2.0
  },

  multiplicadorCantidad: {
    1: 1.0, 2: 0.95, 3: 0.9, 5: 0.85, 10: 0.8, 20: 0.75, 50: 0.7
  }
};
