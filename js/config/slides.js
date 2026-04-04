/**
 * SLIDES CONFIGURATION
 * Datos centralizados de los slides del carrusel
 */

export const slides = [
  {
    id: 1,
    title: "Impresión 3D",
    description: "Optimiza tu producción con nuestro servicio especializado de impresión 3D bajo demanda. Ofrecemos soluciones para piezas industriales, repuestos, prototipos y tirajes cortos, garantizando resultados eficientes y rentables.",
    image: "https://www.allprintheads.com/cdn/shop/articles/3D_PRINTING_f99f1122-8730-4f8f-b257-d804a9e270ad.jpg?v=1756124588",
    altText: "Impresión 3D",
    buttonColor: "blue",
    buttons: [
      {
        text: "Conocer más",
        url: "https://cesgar.com.co/soluciones/#impresion",
        variant: "primary"
      },
      {
        text: "Cotiza al instante",
        url: "https://cesgar.com.co/plantillacot/",
        variant: "outline"
      }
    ]
  },
  {
    id: 2,
    title: "Modelado 3D",
    description: "Nuestro servicio de modelado 3D ofrece la creación de modelos digitales precisos y detallados, optimizados específicamente para la impresión 3D. Transformamos ideas en diseños tridimensionales listos para la producción.",
    image: "https://images.unsplash.com/photo-1616344787023-a1829b69beea?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    altText: "Modelado 3D",
    buttonColor: "purple",
    buttons: [
      {
        text: "Conocer más",
        url: "https://cesgar.com.co/soluciones/#modelado",
        variant: "primary"
      },
      {
        text: "Cotiza al instante",
        url: "https://cesgar.com.co/plantillacot/",
        variant: "outline"
      }
    ]
  },
  {
    id: 3,
    title: "Escaneo 3D",
    description: "Capturamos objetos físicos con precisión y los convertimos en modelos digitales. Esto permite realizar ingeniería inversa, replicar piezas o realizar modificaciones con alta fidelidad y eficiencia.",
    image: "https://cesgar.com.co/wp-content/uploads/2024/09/vehiculo-siendo-escaneado-en-3d-con-un-escaner-de-mano-o-laser-mostrando-la-nube-de-puntos-o-malla-generada-en-tiempo-real.png",
    altText: "Escaneo 3D",
    buttonColor: "teal",
    buttons: [
      {
        text: "Conocer más",
        url: "https://cesgar.com.co/soluciones/#escaner",
        variant: "primary"
      },
      {
        text: "Cotiza al instante",
        url: "https://cesgar.com.co/plantillacot/",
        variant: "outline"
      }
    ]
  },
  {
    id: 4,
    title: "Mantenimiento",
    description: "Servicio técnico especializado para impresoras 3D. Realizamos diagnósticos, reparaciones y mantenimiento preventivo para garantizar el máximo rendimiento y vida útil de tus equipos.",
    image: "https://cesgar.com.co/wp-content/uploads/2024/04/ingeniero-control-automatizacion-arreglando-impresora-3d-ender-3.webp",
    altText: "Mantenimiento",
    buttonColor: "orange",
    buttons: [
      {
        text: "Conocer más",
        url: "https://cesgar.com.co/soluciones/#mantenimiento",
        variant: "primary"
      },
      {
        text: "Cotiza al instante",
        url: "https://cesgar.com.co/plantillacot/",
        variant: "outline"
      }
    ]
  }
];

export const carouselConfig = {
  autoPlayInterval: 2500,
  transitionDuration: 0.4, // segundos
  containerClass: 'cesgar-carousel',
  containerSelector: '#cesgar-carousel'
};
