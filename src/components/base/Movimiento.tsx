"use client";
import { useLayoutEffect, useRef, useState } from "react";
import { gsap, SplitText, useGSAP, reducido } from "@/lib/gsap";

// Titular que entra por líneas o palabras desde una máscara
export function Lineas({
  as = "h2",
  tipo = "lines",
  alCargar = false,
  id,
  className,
  children,
}: {
  as?: React.ElementType;
  tipo?: "lines" | "words";
  alCargar?: boolean;
  id?: string;
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const Tag = as as React.ElementType;
  useGSAP(
    () => {
      if (!ref.current) return;
      if (reducido()) return;
      SplitText.create(ref.current, {
        type: tipo,
        mask: tipo,
        linesClass: "linea",
        wordsClass: "palabra",
        autoSplit: true,
        onSplit: (s) => {
          gsap.set(ref.current, { opacity: 1 });
          return gsap.from(tipo === "lines" ? s.lines : s.words, {
            yPercent: 110,
            duration: 1.1,
            ease: "power4.out",
            stagger: tipo === "lines" ? 0.09 : 0.05,
            delay: alCargar ? 0.15 : 0,
            scrollTrigger: alCargar ? undefined : { trigger: ref.current, start: "top 88%", once: true },
          });
        },
      });
    },
    { scope: ref },
  );
  return (
    <Tag ref={ref} id={id} data-revelar className={className}>
      {children}
    </Tag>
  );
}

// Aparece subiendo; con grupo anima a los hijos en cascada
export function Subir({
  grupo = false,
  as = "div",
  className,
  children,
}: {
  grupo?: boolean;
  as?: React.ElementType;
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const Tag = as as React.ElementType;
  useGSAP(
    () => {
      if (!ref.current || reducido()) return;
      const objetivo = grupo ? ref.current.children : ref.current;
      gsap.set(ref.current, { opacity: 1 });
      gsap.fromTo(
        objetivo,
        { y: 46, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          stagger: grupo ? 0.1 : 0,
          scrollTrigger: { trigger: ref.current, start: "top 90%", once: true },
        },
      );
    },
    { scope: ref },
  );
  return (
    <Tag ref={ref} data-revelar className={className}>
      {children}
    </Tag>
  );
}

// Capa que se mueve a otra velocidad que el scroll
export function Flotar({
  velocidad = 0.3,
  className,
  children,
}: {
  velocidad?: number;
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    if (reducido()) return;
    gsap.to(ref.current, {
      y: () => -velocidad * innerHeight * 0.5,
      ease: "none",
      scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true, invalidateOnRefresh: true },
    });
  });
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

// Gira un poco mientras se cruza la pantalla (fotos inclinadas)
export function Girar({
  desde = -2,
  hasta = 4,
  className,
  children,
}: {
  desde?: number;
  hasta?: number;
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    if (reducido()) {
      gsap.set(ref.current, { rotation: (desde + hasta) / 2 });
      return;
    }
    gsap.fromTo(
      ref.current,
      { rotation: desde },
      { rotation: hasta, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true } },
    );
  });
  return (
    <div ref={ref} className={className} style={{ transform: `rotate(${(desde + hasta) / 2}deg)` }}>
      {children}
    </div>
  );
}

// Franja infinita. El contenido se duplica para cubrir el ancho
export function Marquee({
  segundos = 30,
  reversa = false,
  className,
  children,
}: {
  segundos?: number;
  reversa?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const pista = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    if (reducido()) return;
    gsap.fromTo(
      pista.current,
      { xPercent: reversa ? -50 : 0 },
      { xPercent: reversa ? 0 : -50, duration: segundos, ease: "none", repeat: -1 },
    );
  });
  const copia = (oculta: boolean) => (
    <div aria-hidden={oculta || undefined} className="flex shrink-0 items-center gap-[inherit] pr-[inherit]">
      {children}
    </div>
  );
  return (
    <div className={`flex overflow-hidden py-[.12em] ${className ?? ""}`}>
      <div ref={pista} className="flex w-max shrink-0 gap-[inherit]">
        {copia(false)}
        {copia(true)}
      </div>
    </div>
  );
}

// Palabra que llena exactamente el ancho de su contenedor
export function PalabraGigante({ texto, className }: { texto: string; className?: string }) {
  const caja = useRef<HTMLDivElement>(null);
  const palabra = useRef<HTMLSpanElement>(null);
  const [tam, setTam] = useState(100);
  useLayoutEffect(() => {
    const medir = () => {
      if (!caja.current || !palabra.current) return;
      palabra.current.style.fontSize = "100px";
      const nuevo = Math.floor(((100 * caja.current.clientWidth) / palabra.current.scrollWidth) * 0.995);
      palabra.current.style.fontSize = `${nuevo}px`;
      setTam(nuevo);
    };
    medir();
    document.fonts?.ready.then(medir);
    const ro = new ResizeObserver(medir);
    ro.observe(caja.current!);
    return () => ro.disconnect();
  }, [texto]);
  return (
    <div ref={caja} className="w-full" aria-hidden>
      <span ref={palabra} style={{ fontSize: tam }} className={`block w-max whitespace-nowrap leading-[.8] ${className ?? ""}`}>
        {texto}
      </span>
    </div>
  );
}
