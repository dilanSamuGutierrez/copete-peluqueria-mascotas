import Image from "next/image";
import { MapPin } from "lucide-react";
import { imagenes } from "@/datos/imagenes";
import { contacto } from "@/datos/contacto";
import { Lineas, Subir } from "@/components/base/Movimiento";
import { BotonSticker } from "@/components/base/Piezas";

export function Visita() {
  return (
    <section id="visitanos" className="scroll-mt-20 bg-fondo px-5 pb-[clamp(80px,10vw,140px)] pt-[clamp(80px,10vw,140px)] md:px-8">
      <div className="mx-auto max-w-[1240px]">
        <Lineas className="mb-10 font-display text-[clamp(52px,6.4vw,96px)] font-black uppercase leading-[.9]">
          Un segundo piso en Chapinero Alto
        </Lineas>
        <div className="relative">
          <Subir className="relative aspect-[4/3] overflow-hidden rounded-[32px] md:aspect-[16/8]">
            <Image src={imagenes.localSala.src} alt={imagenes.localSala.alt} fill sizes="(min-width: 1240px) 1240px, 100vw" className="object-cover" />
          </Subir>
          <Subir className="relative z-10 -mt-16 mx-3 grid gap-6 rounded-[22px] border-2 border-tinta bg-papel p-6 shadow-[6px_6px_0_var(--color-tinta)] md:absolute md:bottom-8 md:right-8 md:mx-0 md:mt-0 md:w-[380px] md:p-8">
            <div className="flex items-start gap-3">
              <MapPin size={22} className="mt-0.5 shrink-0 text-mandarina" />
              <div>
                <p className="text-[18px] font-semibold leading-snug">{contacto.direccion}</p>
                <p className="mt-1 text-[14px] text-suave">Parqueo en la calle · a 2 cuadras de la Séptima</p>
              </div>
            </div>
            <dl className="grid gap-2 border-y border-linea py-4 text-[15px]">
              {contacto.horario.map((h) => (
                <div key={h.dias} className="flex justify-between gap-4">
                  <dt className="text-suave">{h.dias}</dt>
                  <dd className="font-semibold tabular-nums">{h.horas}</dd>
                </div>
              ))}
            </dl>
            <BotonSticker href={contacto.mapa} texto="Cómo llegar" color="agua" flecha />
            {contacto.esEjemplo && (
              <p className="font-mono text-[11px] uppercase tracking-[.06em] text-suave">Dirección y horarios de ejemplo</p>
            )}
          </Subir>
        </div>
      </div>
    </section>
  );
}
