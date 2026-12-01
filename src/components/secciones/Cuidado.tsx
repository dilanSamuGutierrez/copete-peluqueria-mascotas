import Image from "next/image";
import { Check } from "lucide-react";
import { imagenes } from "@/datos/imagenes";
import { Girar, Lineas, Subir } from "@/components/base/Movimiento";
import { EnlaceFlecha } from "@/components/base/Piezas";
import { Espuma } from "@/components/base/Doodles";

const puntos = [
  "Un peluquero por mascota a la vez",
  "Secado a mano con aire tibio, nunca en jaula",
  "Máximo 8 mascotas al día entre todo el equipo",
  "Gatos en franja propia, sin perros en la sala",
];

export function Cuidado() {
  return (
    <section className="overflow-hidden bg-fondo px-5 py-[clamp(80px,10vw,140px)] md:px-8">
      <div className="mx-auto grid max-w-[1240px] items-center gap-16 md:grid-cols-2">
        <div className="relative order-2 md:order-1">
          <Lineas className="font-display text-[clamp(52px,6.4vw,96px)] font-black uppercase leading-[.9]">
            Sin jaulas
            <br />
            ni afanes
          </Lineas>
          <Subir className="mt-7 grid max-w-[44ch] gap-7">
            <p className="text-[18px] leading-relaxed">
              Muchos perros llegan nerviosos a la peluquería por el ruido y la espera. En Copete trabajamos con cupos cortos para
              que cada mascota tenga su tiempo y salga tranquila.
            </p>
            <ul className="grid gap-3">
              {puntos.map((p) => (
                <li key={p} className="flex items-start gap-3 text-[16px] font-semibold">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-tinta text-mantequilla">
                    <Check size={14} strokeWidth={3} />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
            <EnlaceFlecha href="#preguntas" texto="Si tu perro es nervioso, lee esto" />
          </Subir>
        </div>

        {/* Pila de fotos inclinadas con borde de tinta */}
        <div className="relative order-1 mx-auto aspect-[1/1.05] w-full max-w-[560px] md:order-2">
          <Girar desde={-10} hasta={-4} className="absolute left-0 top-[6%] w-[68%]">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[30px] border-[3px] border-tinta shadow-[6px_6px_0_var(--color-tinta)]">
              <Image src={imagenes.cuidadoSecado.src} alt={imagenes.cuidadoSecado.alt} fill sizes="(min-width: 768px) 28vw, 64vw" className="object-cover" />
            </div>
          </Girar>
          <Girar desde={3} hasta={8} className="absolute right-0 top-0 w-[70%]">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[30px] border-[3px] border-tinta shadow-[6px_6px_0_var(--color-tinta)]">
              <Image src={imagenes.cuidadoTijera.src} alt={imagenes.cuidadoTijera.alt} fill sizes="(min-width: 768px) 28vw, 66vw" className="object-cover" />
            </div>
          </Girar>
          <Espuma className="absolute -bottom-2 left-[8%] w-20 text-lila" />
        </div>
      </div>
    </section>
  );
}
