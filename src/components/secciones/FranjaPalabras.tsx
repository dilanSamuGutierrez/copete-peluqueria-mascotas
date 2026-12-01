import { Marquee } from "@/components/base/Movimiento";
import { Chispa, Espuma, Gota, Mechon } from "@/components/base/Doodles";

const palabras = [
  { texto: "Baño", forma: <Espuma className="w-[.9em] text-agua" /> },
  { texto: "Corte", forma: <Chispa className="w-[.7em] text-mandarina" /> },
  { texto: "Deslanado", forma: <Mechon className="w-[.75em] text-lila" /> },
  { texto: "Uñas", forma: <Gota className="w-[.55em] text-mantequilla" /> },
  { texto: "Gatos también", forma: <Chispa className="w-[.7em] text-agua" /> },
];

export function FranjaPalabras() {
  return (
    <section aria-label="Servicios: baño, corte, deslanado, uñas y gatos" className="relative z-10 border-y-2 border-tinta bg-tinta py-6 text-fondo md:py-8">
      <Marquee segundos={32} className="gap-[.35em] pr-[.35em] font-display text-[clamp(58px,8vw,116px)] font-black uppercase leading-[.9]">
        {palabras.map((p) => (
          <span key={p.texto} className="flex items-center gap-[.35em]">
            <span>{p.texto}</span>
            {p.forma}
          </span>
        ))}
      </Marquee>
    </section>
  );
}
