import { Plus } from "lucide-react";
import { Lineas, Subir } from "@/components/base/Movimiento";

const preguntas = [
  {
    p: "¿Qué necesito llevar?",
    r: "El carné con la vacuna de rabia y la múltiple al día. Si tu mascota toma algún medicamento o tiene piel sensible, cuéntanos al reservar.",
  },
  {
    p: "Mi perro es nervioso o ya está viejito, ¿lo pueden atender?",
    r: "Sí. Te sugerimos el turno de las 8:00, cuando la sala está en silencio. Hacemos pausas, cortamos uñas al final y, si se estresa demasiado, paramos y te llamamos. Solo cobramos lo que alcanzamos a hacer.",
  },
  {
    p: "¿Atienden gatos?",
    r: "Sí, en una franja propia los martes y jueves en la mañana, sin perros en la sala. Hacemos baño, deslanado, corte león y corte higiénico.",
  },
  {
    p: "¿Usan sedantes?",
    r: "No. Si una mascota necesita sedación para arreglarse, eso le corresponde a su veterinario.",
  },
  {
    p: "¿Qué pasa si llego tarde?",
    r: "Esperamos 15 minutos. Después de eso intentamos moverte a otra hora del mismo día; si no hay cupo, reprogramamos sin costo una vez.",
  },
  {
    p: "¿Cómo puedo pagar?",
    r: "En efectivo, Nequi, Daviplata o tarjeta, al recoger a tu mascota.",
  },
];

export function Preguntas() {
  return (
    <section id="preguntas" className="scroll-mt-20 bg-papel px-5 py-[clamp(80px,10vw,140px)] md:px-8">
      <div className="mx-auto grid max-w-[1240px] gap-12 md:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)]">
        <Lineas className="font-display text-[clamp(52px,6.4vw,96px)] font-black uppercase leading-[.9] md:sticky md:top-28 md:self-start">
          Antes de tu primera visita
        </Lineas>
        <Subir grupo className="grid gap-3">
          {preguntas.map((q) => (
            <details key={q.p} className="group rounded-[20px] border-2 border-tinta/12 bg-fondo open:border-tinta">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-5 rounded-[18px] px-6 py-5 text-[18px] font-semibold leading-snug focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tinta">
                {q.p}
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-mantequilla transition-transform duration-300 group-open:rotate-45">
                  <Plus size={18} strokeWidth={2.5} />
                </span>
              </summary>
              <p className="max-w-[60ch] px-6 pb-6 text-[16px] leading-relaxed text-suave">{q.r}</p>
            </details>
          ))}
        </Subir>
      </div>
    </section>
  );
}
