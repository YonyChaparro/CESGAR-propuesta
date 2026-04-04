/**
 * UTILITY FUNCTIONS
 * Funciones reutilizables de validación y formato
 */

export const Validators = {
  isValidSTL(filename) {
    return filename.toLowerCase().endsWith('.stl');
  },

  isFileSizeOk(fileSize, maxMB = 100) {
    return fileSize <= maxMB * 1024 * 1024;
  },

  isValidQuantity(quantity) {
    const num = parseInt(quantity);
    return !isNaN(num) && num > 0;
  },

  isValidLayerHeight(height) {
    const validHeights = ['0.3', '0.2', '0.15', '0.1', '0.05', '0.02'];
    return validHeights.includes(height.toString());
  },

  isValidInfill(infill) {
    const validInfills = [15, 20, 40, 60, 80, 100];
    return validInfills.includes(parseInt(infill));
  }
};

export const Formatters = {
  formatCOP(num) {
    return Math.round(num).toLocaleString('es-CO');
  },

  formatWeight(grams) {
    return Math.round(grams) + ' g';
  },

  formatTime(hours) {
    return hours.toFixed(1) + ' h';
  },

  formatDimension(mm) {
    return mm.toFixed(1) + ' mm';
  },

  formatFileSize(bytes) {
    const mb = bytes / (1024 * 1024);
    return mb.toFixed(1) + ' MB';
  }
};

export const Calculations = {
  calculateMaterialWeight(volume, density, infill = 40) {
    return volume * density * (infill / 100);
  },

  calculatePrintTime(volume, tech = 'fdm', layerHeight = 0.2) {
    const baseTimePerCm3 = tech === 'fdm' ? 0.15 : 0.08;
    let time = volume * baseTimePerCm3;

    if (layerHeight < 0.1) time *= 1.5;
    if (layerHeight < 0.05) time *= 2.0;

    return time;
  },

  calculateTotalCost(items) {
    return items.reduce((total, item) => total + (item.costos?.total || 0), 0);
  },

  calculateTotalWeight(items) {
    return items.reduce((total, item) => total + (item.costos?.pesoGramos || 0), 0);
  },

  calculateTotalTime(items) {
    return items.reduce((total, item) => total + (item.costos?.tiempoHoras || 0), 0);
  }
};
