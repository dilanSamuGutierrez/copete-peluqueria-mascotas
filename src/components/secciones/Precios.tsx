"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import { Clock } from "lucide-react";
import { imagenes } from "@/datos/imagenes";
import { servicios, tamanos, pesos, type Tamano } from "@/datos/servicios";
import { Lineas, Subir } from "@/components/base/Movimiento";
import { BotonSticker } from "@/components/base/Piezas";
import { Mechon } from "@/components/base/Doodles";

export function Precios() {
  const [tamano, setTamano] = useState<Tamano>("pequeno");
  const pestanas = useRef<(HTMLButtonElement | null)[]>([]);

  const teclado = (e: React.KeyboardEvent, i: number) => {
    const total = tamanos.length;
    let siguiente = -1;
    if (e.key === "ArrowRight") siguiente = (i + 1) % total;
    if (e.key === "ArrowLeft") siguiente = (i - 1 + total) % total;
    if (e.key === "Home") siguiente = 0;
    if (e.key === "End") siguiente = total - 1;
    if (siguiente < 0) return;
    e.preventDefault();
    setTamano(tamanos[siguiente].id);
    pestanas.current[siguiente]?.focus();
  };

  const actual = tamanos.find((t) => t.id === tamano)!;

  return (
    <section id="precios" className="scroll-mt-20 bg-papel px-5 py-[clamp(80px,10vw,140px)] md:px-8">
      <div className="mx-auto max-w-[1240px]">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-8">
          <div className="relative">
            <Lineas className="font-display text-[clamp(52px,6.4vw,96px)] font-black uppercase leading-[.9]">
              Precios por
              <br />
              tamaño, sin sorpresas
            </Lineas>
            <Mechon className="absolute -right-12 -top-6 hidden w-14 rotate-12 text-mandarina md:block" />
          </div>
          <p className="max-w-[34ch] text-[17px] leading-relaxed text-suave">
            Si al llegar encontramos nudos fuertes o pulgas, te avisamos el valor antes de empezar. Nunca después.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <Subir className="relative min-h-[420px] overflow-hidden rounded-[28px] md:min-h-0">
            <Image src={imagenes.precios.src} alt={imagenes.precios.alt} fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" />
            <span className="absolute bottom-5 left-5 rounded-full border-2 border-tinta bg-mantequilla px-4 py-2 font-mono text-[12px] uppercase tracking-[.08em]">
              Champú hipoalergénico sin costo extra
            </span>
          </Subir>

          <Subir className="rounded-[22px] bg-fondo p-[clamp(22px,3.4vw,48px)]">
            <div role="tablist" aria-label="Tamaño de la mascota" className="mb-8 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {tamanos.map((t, i) => {
                const activo = t.id === tamano;
                return (
                  <button
                    key={t.id}
                    ref={(el) => {
                      pestanas.current[i] = el;
                    }}
                    role="tab"
                    id={`pestana-${t.id}`}
                    aria-selected={activo}
                    aria-controls="carta-precios"
                    tabIndex={activo ? 0 : -1}
                    onClick={() => setTamano(t.id)}
                    onKeyDown={(e) => teclado(e, i)}
                    className={`rounded-[14px] border-2 px-3 py-2.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tinta ${activo ? "border-tinta bg-tinta text-fondo" : "border-tinta/15 bg-papel hover:border-tinta/50"}`}
                  >
                    <span className="block font-display text-[22px] font-extrabold uppercase leading-none">{t.nombre}</span>
                    <span className={`mt-1 block font-mono text-[11px] uppercase tracking-[.06em] ${activo ? "text-fondo/70" : "text-suave"}`}>{t.detalle}</span>
                  </button>
                );
              })}
            </div>

            <div id="carta-precios" role="tabpanel" aria-labelledby={`pestana-${tamano}`} aria-live="polite" className="grid gap-7">
              {servicios.map((s) => (
                <article key={s.id} className="grid gap-2">
                  <div className="flex items-baseline gap-3">
                    <h3 className="font-display text-[clamp(26px,2.4vw,34px)] font-extrabold uppercase leading-none">{s.nombre}</h3>
                    <span aria-hidden className="puntos h-2 min-w-6 flex-1 self-center text-tinta" />
                    <span key={tamano} className="cambio whitespace-nowrap font-display text-[clamp(26px,2.4vw,34px)] font-extrabold tabular-nums leading-none">
                      {pesos(s.precios[tamano])}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-1">
                    <p className="max-w-[46ch] text-[15px] leading-relaxed text-suave">{s.incluye}</p>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[12px] uppercase tracking-[.06em] text-suave">
                      <Clock size={13} /> {s.duracion}
                    </span>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-linea pt-6">
              <p className="font-mono text-[12px] uppercase tracking-[.06em] text-suave">
                {actual.nombre} · {actual.detalle} · precios de ejemplo
              </p>
              <BotonSticker href="#reservar" texto="Reservar este tamaño" color="lila" onClick={() => dispatchEvent(new CustomEvent("copete:tamano", { detail: tamano }))} />
            </div>
          </Subir>
        </div>
      </div>
    </section>
  );
}
