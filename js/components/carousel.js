/**
 * CAROUSEL COMPONENT
 * Módulo para gestionar carruseles en la página
 */

export class Carousel {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    if (!this.container) return;

    this.inner = this.container.querySelector('.carousel__inner');
    this.prevBtn = this.container.querySelector('.carousel__nav--prev');
    this.nextBtn = this.container.querySelector('.carousel__nav--next');
    this.indicators = this.container.querySelectorAll('.carousel__indicator');
    this.slides = this.inner.children;

    this.totalSlides = this.slides.length;
    this.currentIndex = 0;
    this.autoPlayInterval = null;

    this.init();
  }

  init() {
    this.attachEventListeners();
    this.updateCarousel();
    this.startAutoPlay();
  }

  attachEventListeners() {
    if (this.nextBtn) {
      this.nextBtn.addEventListener('click', () => {
        this.nextSlide();
        this.resetAutoPlay();
      });
    }

    if (this.prevBtn) {
      this.prevBtn.addEventListener('click', () => {
        this.prevSlide();
        this.resetAutoPlay();
      });
    }

    this.indicators.forEach((indicator) => {
      indicator.addEventListener('click', (e) => {
        this.currentIndex = parseInt(e.target.getAttribute('data-index'));
        this.updateCarousel();
        this.resetAutoPlay();
      });
    });

    this.container.addEventListener('mouseenter', () => {
      clearInterval(this.autoPlayInterval);
    });

    this.container.addEventListener('mouseleave', () => {
      this.startAutoPlay();
    });
  }

  updateCarousel() {
    const offset = this.currentIndex * 100;
    this.inner.style.transform = `translateX(-${offset}%)`;

    this.indicators.forEach((indicator, index) => {
      if (index === this.currentIndex) {
        indicator.classList.add('active');
      } else {
        indicator.classList.remove('active');
      }
    });
  }

  nextSlide() {
    this.currentIndex = (this.currentIndex + 1) % this.totalSlides;
    this.updateCarousel();
  }

  prevSlide() {
    this.currentIndex = (this.currentIndex - 1 + this.totalSlides) % this.totalSlides;
    this.updateCarousel();
  }

  startAutoPlay() {
    this.autoPlayInterval = setInterval(() => this.nextSlide(), 2500);
  }

  resetAutoPlay() {
    clearInterval(this.autoPlayInterval);
    this.startAutoPlay();
  }

  destroy() {
    clearInterval(this.autoPlayInterval);
    this.container = null;
  }
}

// Auto-init carousels on page load
document.addEventListener('DOMContentLoaded', () => {
  const carousels = document.querySelectorAll('[data-carousel]');
  carousels.forEach(el => {
    new Carousel(el.id);
  });
});
