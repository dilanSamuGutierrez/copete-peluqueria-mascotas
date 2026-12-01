import Image from "next/image";
import { imagenes } from "@/datos/imagenes";
import { Flotar, Lineas } from "@/components/base/Movimiento";
import { BotonSticker } from "@/components/base/Piezas";
import { Bucle } from "@/components/base/Doodles";

// Banda oscura con dos fotos que se salen: una por arriba a la izquierda y otra por abajo a la derecha
export function Banda() {
  return (
    <section className="relative bg-tinta px-5 md:my-[clamp(90px,9vw,130px)] md:px-8">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <Bucle className="absolute -right-10 -top-16 hidden w-[420px] text-lila/80 md:block" />
      </div>
      <Flotar velocidad={0.2} className="absolute left-[max(20px,calc((100%-1240px)/2+32px))] top-[-90px] hidden w-[clamp(200px,20vw,280px)] md:block">
        <div className="relative aspect-square -rotate-3 overflow-hidden rounded-[26px] border-[3px] border-fondo">
          <Image src={imagenes.bandaToalla.src} alt={imagenes.bandaToalla.alt} fill sizes="280px" className="object-cover" />
        </div>
      </Flotar>
      <Flotar velocidad={0.35} className="absolute bottom-[-110px] right-[max(20px,calc((100%-1240px)/2+32px))] hidden w-[clamp(200px,20vw,280px)] md:block">
        <div className="relative aspect-square rotate-3 overflow-hidden rounded-[26px] border-[3px] border-fondo">
          <Image src={imagenes.bandaLazo.src} alt={imagenes.bandaLazo.alt} fill sizes="280px" className="object-cover" />
        </div>
      </Flotar>
      <div className="relative mx-auto grid max-w-[620px] justify-items-center gap-6 py-24 text-center text-fondo md:py-32">
        <Lineas className="font-display text-[clamp(48px,5.4vw,84px)] font-black uppercase leading-[.9]">
          Reserva con un día de anticipación
        </Lineas>
        <p className="max-w-[40ch] text-[17px] leading-relaxed text-fondo/80">
          Los cupos de las 8:00 y de los sábados son los primeros que se llenan. Si tu perro es grande o de pelo doble, cuenta con
          toda la mañana.
        </p>
        <BotonSticker href="#reservar" texto="Armar mi reserva" color="mantequilla" flecha className="!shadow-[4px_4px_0_var(--color-fondo)]" />
      </div>
    </section>
  );
}
