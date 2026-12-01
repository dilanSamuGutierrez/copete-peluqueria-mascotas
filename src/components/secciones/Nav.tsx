"use client";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/base/Doodles";
import { BotonSticker } from "@/components/base/Piezas";

const enlaces = [
  { texto: "Precios", href: "#precios" },
  { texto: "Cómo es un turno", href: "#turno" },
  { texto: "Preguntas", href: "#preguntas" },
  { texto: "Dónde estamos", href: "#visitanos" },
];

export function Nav() {
  const [abierto, setAbierto] = useState(false);
  const [solida, setSolida] = useState(false);
  const boton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const revisar = () => setSolida(scrollY > 40);
    revisar();
    addEventListener("scroll", revisar, { passive: true });
    return () => removeEventListener("scroll", revisar);
  }, []);

  useEffect(() => {
    document.body.dataset.menu = abierto ? "abierto" : "";
    document.body.style.overflow = abierto ? "hidden" : "";
    if (!abierto) return;
    const tecla = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setAbierto(false);
        boton.current?.focus();
      }
    };
    addEventListener("keydown", tecla);
    return () => removeEventListener("keydown", tecla);
  }, [abierto]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-[background,box-shadow] duration-300 ${solida || abierto ? "bg-fondo/95 shadow-[0_1px_0_var(--color-linea)] backdrop-blur" : ""}`}
      >
        <div className="mx-auto flex h-[72px] max-w-[1240px] items-center justify-between gap-6 px-5 md:px-8">
          <a href="#inicio" aria-label="Copete, ir al inicio" className="pt-2">
            <Logo />
          </a>
          <nav
            aria-label="Principal"
            className="hidden items-center gap-8 text-[15px] font-medium lg:flex"
          >
            {enlaces.map((e) => (
              <a
                key={e.href}
                href={e.href}
                className="relative py-1 after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:origin-left after:scale-x-0 after:bg-mandarina after:transition-transform hover:after:scale-x-100"
              >
                {e.texto}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <BotonSticker
              href="#reservar"
              texto="Reservar turno"
              className="hidden !px-5 !py-2.5 !text-[17px] sm:inline-flex"
            />
            <button
              ref={boton}
              type="button"
              aria-expanded={abierto}
              aria-controls="menu-movil"
              aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
              onClick={() => setAbierto((v) => !v)}
              className="grid size-11 place-items-center rounded-full border-2 border-tinta bg-papel lg:hidden"
            >
              {abierto ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>
      <div
        id="menu-movil"
        className={`fixed inset-x-0 bottom-0 top-[72px] z-40 flex flex-col gap-2 bg-fondo px-5 pb-10 pt-6 transition-[opacity,visibility] duration-300 lg:hidden ${abierto ? "visible opacity-100" : "invisible opacity-0"}`}
      >
        {enlaces.map((e) => (
          <a
            key={e.href}
            href={e.href}
            onClick={() => setAbierto(false)}
            className="border-b border-linea py-4 font-display text-[44px] font-black uppercase leading-none"
          >
            {e.texto}
          </a>
        ))}
        <div className="mt-auto" onClick={() => setAbierto(false)}>
          <BotonSticker
            href="#reservar"
            texto="Reservar turno"
            flecha
            className="w-full"
          />
        </div>
      </div>
    </>
  );
}
