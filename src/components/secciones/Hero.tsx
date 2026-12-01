"use client";
import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP, reducido } from "@/lib/gsap";
import { imagenes } from "@/datos/imagenes";
import { contacto } from "@/datos/contacto";
import { Lineas } from "@/components/base/Movimiento";
import { BotonSticker, Dato } from "@/components/base/Piezas";
import { Chispa, Espuma } from "@/components/base/Doodles";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      if (reducido()) return;
      gsap.set([".perro", ".cepillo", ".resto"], { opacity: 1 });
      const tl = gsap.timeline({ delay: 0.25 });
      tl.from(".perro", { yPercent: 28, opacity: 0, duration: 1.3, ease: "power4.out" }, 0)
        .from(".cepillo", { rotation: -75, scale: 0.4, opacity: 0, duration: 1.1, ease: "back.out(1.6)" }, 0.45)
        .from(".resto > *", { y: 24, opacity: 0, duration: 0.8, ease: "power3.out", stagger: 0.08 }, 0.5)
        .from(".doodle", { scale: 0, duration: 0.6, ease: "back.out(2)", stagger: 0.1 }, 0.8);
      gsap.to(".cepillo-giro", {
        rotation: 22,
        y: 60,
        ease: "none",
        scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to(".perro-scroll", {
        yPercent: 10,
        ease: "none",
        scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom top", scrub: true },
      });
    },
    { scope: ref },
  );

  return (
    <section
      ref={ref}
      id="inicio"
      tabIndex={-1}
      className="relative isolate overflow-hidden bg-fondo pt-[96px] outline-none md:min-h-[min(100svh,880px)] md:pb-14 md:pt-[104px]"
    >
      <div className="relative mx-auto max-w-[1240px] px-5 md:px-8">
        <div className="relative z-10 md:max-w-[58%]">
          <div className="relative">
            <Lineas
              as="h1"
              alCargar
              className="font-display text-[clamp(84px,10.4vw,156px)] font-black uppercase leading-[.86] tracking-[-.005em]"
            >
              Sale con
              <br />
              copete
              <br />
              nuevo.
            </Lineas>
            {/* Cepillo inclinado que cruza la palabra "copete" */}
            <div className="cepillo pointer-events-none absolute left-[46%] top-[15%] w-[clamp(120px,15vw,220px)]" data-revelar>
              <div className="cepillo-giro -rotate-[18deg]">
                <Image src={imagenes.heroCepillo.src} alt="" width={900} height={900} preload sizes="220px" />
              </div>
            </div>
            <Espuma className="doodle absolute -left-3 -top-8 w-14 text-agua md:-left-10" />
          </div>

          <div className="resto mt-7 grid max-w-[480px] gap-6" data-revelar>
            <p className="text-[clamp(18px,1.5vw,21px)] font-medium leading-[1.45]">
              Baño, corte y deslanado para perros y gatos en {contacto.barrio}. Un mismo peluquero de principio a fin,
              secado a mano y sin jaulas de espera.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <BotonSticker href="#reservar" texto="Reservar turno" />
              <BotonSticker href="#precios" texto="Ver precios" color="hueso" />
            </div>
            <div className="flex flex-wrap gap-2">
              <Dato>Baño desde $55.000</Dato>
              <Dato>Lun–Sáb desde las 8:00</Dato>
            </div>
          </div>
        </div>
      </div>

      {/* Perro recortado que se sale por la esquina inferior derecha */}
      <div className="perro relative mx-auto -mt-6 w-[min(92%,520px)] md:absolute md:bottom-0 md:right-[-2%] md:mt-0 md:w-[min(46vw,680px)]" data-revelar>
        <div className="perro-scroll translate-y-[6%]">
          <Image
            src={imagenes.heroPerro.src}
            alt={imagenes.heroPerro.alt}
            width={1200}
            height={1500}
            preload
            sizes="(min-width: 768px) 46vw, 92vw"
            className="h-auto w-full"
          />
        </div>
        <Chispa className="doodle absolute left-[2%] top-[22%] w-10 text-mandarina md:w-12" />
        <Chispa className="doodle absolute left-[12%] top-[16%] w-5 text-lila" />
      </div>
    </section>
  );
}
