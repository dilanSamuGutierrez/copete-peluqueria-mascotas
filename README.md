# Copete · Peluquería para mascotas (demo DILNIC Studio)

Landing conceptual de una peluquería para perros y gatos en Chapinero Alto, Bogotá. Objetivo: reservas por WhatsApp.
Referencias de dirección de arte: Petique (hero, botones sticker, franja de palabras, fotos inclinadas) y Pawcare v3 (carta de precios, checklist, banda CTA, polaroids).

## Ejecutar

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Dónde se cambia cada cosa

| Qué | Archivo |
|---|---|
| Número y mensaje de WhatsApp | `src/datos/contacto.ts` → `whatsapp.numero` (57 + 10 dígitos, solo números) |
| Dirección, horario, mapa, Instagram (de ejemplo) | `src/datos/contacto.ts` |
| Servicios, precios por tamaño, duraciones, franjas | `src/datos/servicios.ts` |
| Rutas y textos alternativos de imágenes | `src/datos/imagenes.ts` |
| Prompts de cada imagen | `IMAGENES.md` |
| Colores y tipografías | `src/app/globals.css` (`@theme`) y `src/app/layout.tsx` |

Para poner una foto real, sobrescribe el archivo de `public/imagenes/` con el mismo nombre y la misma proporción.

## Estructura

- `src/components/secciones/`: Nav, Hero, FranjaPalabras, Precios, Turno, Cuidado, Galeria, Banda, Reserva, Preguntas, Visita, Pie
- `src/components/base/`: Movimiento (GSAP: Lineas, Subir, Flotar, Girar, Marquee, PalabraGigante), Doodles, Piezas (BotonSticker, EnlaceFlecha, Dato), Flotantes
- `src/fuentes/`: Big Shoulders, Bricolage Grotesque y DM Mono autoalojadas (woff2 de @fontsource)

## Notas

- Mientras `whatsapp.numero` esté vacío, el botón flotante de WhatsApp no aparece y el botón de la reserva queda deshabilitado con el aviso "pendiente".
- El armador de reserva no guarda nada: solo arma el mensaje y abre WhatsApp. No descuenta festivos; se confirma por chat.
- Precios, dirección y horarios son de ejemplo.
