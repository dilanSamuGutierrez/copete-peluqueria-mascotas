import { contacto } from "@/datos/contacto";
import { PalabraGigante } from "@/components/base/Movimiento";
import { Chispa } from "@/components/base/Doodles";

export function Pie() {
  return (
    <footer className="relative overflow-hidden bg-tinta px-5 pb-24 pt-20 text-fondo md:px-8 md:pb-6">
      <div className="mx-auto max-w-[1240px]">
        <div className="grid gap-10 border-b border-fondo/15 pb-14 sm:grid-cols-2 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <p className="max-w-[30ch] text-[18px] leading-relaxed text-fondo/80">
            Peluquería para perros y gatos en {contacto.barrio}, Bogotá. Turnos de lunes a sábado.
          </p>
          <nav aria-label="Secciones">
            <p className="mb-3 font-mono text-[12px] uppercase tracking-[.08em] text-fondo/50">La página</p>
            <ul className="grid gap-2">
              <li><a href="#precios" className="hover:text-mantequilla">Precios</a></li>
              <li><a href="#turno" className="hover:text-mantequilla">Cómo es un turno</a></li>
              <li><a href="#reservar" className="hover:text-mantequilla">Reservar</a></li>
              <li><a href="#preguntas" className="hover:text-mantequilla">Preguntas</a></li>
            </ul>
          </nav>
          <div>
            <p className="mb-3 font-mono text-[12px] uppercase tracking-[.08em] text-fondo/50">Horario</p>
            <ul className="grid gap-2 text-fondo/85">
              {contacto.horario.map((h) => (
                <li key={h.dias}>
                  {h.dias}: {h.horas}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-3 font-mono text-[12px] uppercase tracking-[.08em] text-fondo/50">Síguenos</p>
            <ul className="grid gap-2">
              <li>
                <a href={contacto.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-mantequilla">
                  Instagram
                </a>
              </li>
              <li>
                <a href={contacto.mapa} target="_blank" rel="noopener noreferrer" className="hover:text-mantequilla">
                  Google Maps
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="relative pt-10">
          <PalabraGigante texto="COPETE" className="font-display font-black text-mantequilla" />
          <Chispa className="absolute right-[3%] top-[16%] w-[5vw] min-w-8 text-mandarina" />
        </div>
        <div className="mt-6 flex flex-wrap justify-between gap-3 font-mono text-[11px] uppercase tracking-[.06em] text-fondo/50">
          <span>© 2026 Copete · Marca conceptual</span>
          <span>Demo de DILNIC Studio</span>
        </div>
      </div>
    </footer>
  );
}
