import Image from "next/image";
import { imagenes } from "@/datos/imagenes";
import { Girar, Lineas } from "@/components/base/Movimiento";
import { Chispa } from "@/components/base/Doodles";

const fotos = [
  { imagen: imagenes.galeriaSchnauzer, pie: "Schnauzer · corte de raza", giro: [-7, -3] as const, alto: "md:mt-16" },
  { imagen: imagenes.galeriaGato, pie: "Persa · corte león", giro: [2, -1] as const, alto: "" },
  { imagen: imagenes.galeriaGolden, pie: "Golden · deslanado", giro: [5, 8] as const, alto: "md:mt-10" },
];

export function Galeria() {
  return (
    <section className="overflow-hidden bg-mantequilla/45 px-5 py-[clamp(80px,10vw,140px)] md:px-8">
      <div className="mx-auto max-w-[1240px]">
        <div className="relative mx-auto mb-12 w-max max-w-full">
          <Lineas className="text-center font-display text-[clamp(52px,6.4vw,96px)] font-black uppercase leading-[.9]">
            Recién salidos
          </Lineas>
          <Chispa className="absolute -right-10 -top-6 w-10 text-mandarina" />
        </div>
        <ul className="mx-auto grid max-w-[1000px] grid-cols-1 gap-10 sm:grid-cols-3 sm:gap-6">
          {fotos.map((f) => (
            <li key={f.pie} className={f.alto}>
              <Girar desde={f.giro[0]} hasta={f.giro[1]} className="mx-auto w-[min(100%,320px)]">
                <figure className="rounded-[12px] bg-papel p-3 pb-4 shadow-[0_24px_40px_-24px_rgb(20_53_44/.55)]">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-[6px]">
                    <Image src={f.imagen.src} alt={f.imagen.alt} fill sizes="(min-width: 640px) 30vw, 90vw" className="object-cover" />
                  </div>
                  <figcaption className="pt-3 text-center font-mono text-[12px] uppercase tracking-[.08em]">{f.pie}</figcaption>
                </figure>
              </Girar>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
