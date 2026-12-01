// Rutas centralizadas. Para cambiar una foto, sobrescribe el archivo en public/imagenes/ con el mismo nombre.
// Prompts de cada imagen en IMAGENES.md
export const imagenes = {
  heroPerro: { src: "/imagenes/hero-perro.png", alt: "Perro mestizo recién peinado, con el copete recogido, mirando hacia arriba" },
  heroCepillo: { src: "/imagenes/hero-cepillo.png", alt: "" },
  precios: { src: "/imagenes/precios-mesa.jpg", alt: "Peluquera secando con cepillo a un caniche sobre la mesa de trabajo" },
  pasoLlegada: { src: "/imagenes/paso-llegada.jpg", alt: "Peluquero revisando las orejas de un perro antes del baño" },
  pasoBano: { src: "/imagenes/paso-bano.jpg", alt: "Perro con espuma en la cabeza dentro de la tina de baño" },
  pasoEntrega: { src: "/imagenes/paso-entrega.jpg", alt: "Perro recién arreglado saliendo con su dueña por la puerta del local" },
  cuidadoSecado: { src: "/imagenes/cuidado-secado.jpg", alt: "Secado a mano de un perro envuelto en toalla" },
  cuidadoTijera: { src: "/imagenes/cuidado-tijera.jpg", alt: "Peluquera cortando a tijera el pelo de la cara de un perro" },
  galeriaSchnauzer: { src: "/imagenes/galeria-schnauzer.jpg", alt: "Schnauzer gris con corte de raza recién terminado" },
  galeriaGato: { src: "/imagenes/galeria-gato.jpg", alt: "Gato persa con corte león, sentado sobre una manta" },
  galeriaGolden: { src: "/imagenes/galeria-golden.jpg", alt: "Golden retriever después del deslanado, con el pelo suelto y brillante" },
  bandaToalla: { src: "/imagenes/banda-toalla.jpg", alt: "Perro pequeño envuelto en una toalla lila después del baño" },
  bandaLazo: { src: "/imagenes/banda-lazo.jpg", alt: "Perro con pañoleta mandarina mirando a la cámara" },
  localSala: { src: "/imagenes/local-sala.jpg", alt: "Sala de peluquería con dos mesas de trabajo y tina de baño" },
} as const;

export type ClaveImagen = keyof typeof imagenes;
