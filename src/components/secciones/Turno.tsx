import Image from "next/image";
import { imagenes } from "@/datos/imagenes";
import { Lineas, Subir } from "@/components/base/Movimiento";

const pasos = [
  {
    hora: "Llegada",
    titulo: "Revisamos antes de mojar",
    texto: "Piel, nudos, oídos y uñas. Si vemos algo que merece veterinario, te lo decimos antes de empezar.",
    imagen: imagenes.pasoLlegada,
    color: "bg-mantequilla",
  },
  {
    hora: "1 a 2 horas",
    titulo: "La misma persona de principio a fin",
    texto: "Baña, seca y corta el mismo peluquero. Tu mascota no pasa de mano en mano ni espera en una jaula.",
    imagen: imagenes.pasoBano,
    color: "bg-agua",
  },
  {
    hora: "Salida",
    titulo: "Te avisamos cuando está seco",
    texto: "Te mandamos una foto del resultado por WhatsApp y pasas a recoger sin hacer fila.",
    imagen: imagenes.pasoEntrega,
    color: "bg-mandarina",
  },
];

export function Turno() {
  return (
    <section id="turno" className="scroll-mt-20 bg-tinta px-5 py-[clamp(80px,10vw,140px)] text-fondo md:px-8">
      <div className="mx-auto max-w-[1240px]">
        <Lineas className="mx-auto mb-14 max-w-[14ch] text-center font-display text-[clamp(52px,6.4vw,96px)] font-black uppercase leading-[.9]">
          Así es un turno en Copete
        </Lineas>
        <Subir grupo as="ol" className="grid gap-5 md:grid-cols-3">
          {pasos.map((p, i) => (
            <li key={p.titulo} className="flex flex-col overflow-hidden rounded-[26px] bg-fondo p-3 text-tinta">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[18px]">
                <Image src={p.imagen.src} alt={p.imagen.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover transition-transform duration-700 hover:scale-105" />
                <span className={`sticker absolute left-3 top-3 grid size-12 place-items-center rounded-full font-display text-[26px] font-black ${p.color}`}>
                  {i + 1}
                </span>
              </div>
              <div className="grid gap-3 px-3 pb-4 pt-6">
                <span className="font-mono text-[12px] uppercase tracking-[.08em] text-suave">{p.hora}</span>
                <h3 className="font-display text-[30px] font-extrabold uppercase leading-[.95]">{p.titulo}</h3>
                <p className="text-[16px] leading-relaxed text-suave">{p.texto}</p>
              </div>
            </li>
          ))}
        </Subir>
      </div>
    </section>
  );
}
