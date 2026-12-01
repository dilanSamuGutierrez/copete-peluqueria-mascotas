// Negocio conceptual: dirección y horarios son de EJEMPLO.
// WhatsApp: número en formato internacional, solo dígitos (Colombia: 57 + 10 dígitos).
// Mientras esté vacío, el botón flotante no se muestra y la reserva queda marcada como pendiente.
export const contacto = {
  whatsapp: {
    numero: "",
    mensaje: "Hola, quiero agendar un turno de peluquería para mi mascota.",
  },
  direccion: "Calle 57 # 4-21, Chapinero Alto, Bogotá",
  barrio: "Chapinero Alto",
  horario: [
    { dias: "Lunes a viernes", horas: "8:00 a 18:00" },
    { dias: "Sábados", horas: "8:00 a 14:00" },
    { dias: "Domingos y festivos", horas: "Cerrado" },
  ],
  instagram: "https://www.instagram.com/",
  mapa: "https://www.google.com/maps/search/?api=1&query=Calle+57+%234-21+Chapinero+Alto+Bogot%C3%A1",
  esEjemplo: true,
};

export const enlaceWhatsApp = (numero: string, mensaje: string) =>
  `https://wa.me/${numero.replace(/\D/g, "")}?text=${encodeURIComponent(mensaje)}`;

export const whatsappListo = () => contacto.whatsapp.numero.replace(/\D/g, "").length >= 11;
