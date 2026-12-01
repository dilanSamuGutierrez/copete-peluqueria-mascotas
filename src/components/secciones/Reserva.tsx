"use client";
import { useEffect, useMemo, useState } from "react";
import { Clock, MessageCircle } from "lucide-react";
import { servicios, tamanos, franjas, pesos, type Tamano } from "@/datos/servicios";
import { contacto, enlaceWhatsApp, whatsappListo } from "@/datos/contacto";
import { Lineas, Subir } from "@/components/base/Movimiento";

type Dia = { valor: string; dia: string; fecha: string; sabado: boolean };

// Próximos 6 días hábiles (lunes a sábado). No descuenta festivos: se confirma por WhatsApp.
function proximosDias(): Dia[] {
  const dias: Dia[] = [];
  const d = new Date();
  d.setDate(d.getDate() + 1);
  while (dias.length < 6) {
    if (d.getDay() !== 0) {
      dias.push({
        valor: d.toLocaleDateString("es-CO", { weekday: "long", day: "numeric", month: "long" }),
        dia: d.toLocaleDateString("es-CO", { weekday: "short" }).replace(".", ""),
        fecha: d.toLocaleDateString("es-CO", { day: "numeric", month: "short" }).replace(".", ""),
        sabado: d.getDay() === 6,
      });
    }
    d.setDate(d.getDate() + 1);
  }
  return dias;
}

const opcion =
  "cursor-pointer rounded-[14px] border-2 border-tinta/15 bg-papel px-3.5 py-3 transition-colors hover:border-tinta/50 peer-checked:border-tinta peer-checked:bg-tinta peer-checked:text-fondo peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-tinta";
const leyenda = "mb-3 font-mono text-[12px] uppercase tracking-[.08em] text-suave";

export function Reserva() {
  const [tamano, setTamano] = useState<Tamano>("pequeno");
  const [servicio, setServicio] = useState(servicios[0].id);
  const [dias, setDias] = useState<Dia[]>([]);
  const [dia, setDia] = useState("");
  const [franja, setFranja] = useState(franjas[0]);
  const [nombre, setNombre] = useState("");

  useEffect(() => {
    const lista = proximosDias();
    setDias(lista);
    setDia(lista[0].valor);
    const desdePrecios = (e: Event) => setTamano((e as CustomEvent<Tamano>).detail);
    addEventListener("copete:tamano", desdePrecios);
    return () => removeEventListener("copete:tamano", desdePrecios);
  }, []);

  const diaActual = dias.find((d) => d.valor === dia);
  // Los sábados cerramos a las 14:00
  const franjasDia = diaActual?.sabado ? franjas.slice(0, 2) : franjas;
  useEffect(() => {
    if (!franjasDia.includes(franja)) setFranja(franjasDia[0]);
  }, [franjasDia, franja]);

  const elegido = servicios.find((s) => s.id === servicio)!;
  const tam = tamanos.find((t) => t.id === tamano)!;
  const mascota = nombre.trim() || "mi mascota";

  const mensaje = useMemo(
    () =>
      `Hola, Copete. Quiero reservar un turno:\n` +
      `• Mascota: ${mascota} (${tam.nombre.toLowerCase()}, ${tam.detalle})\n` +
      `• Servicio: ${elegido.nombre} (${pesos(elegido.precios[tamano])})\n` +
      `• Día: ${dia}\n` +
      `• Hora de llegada: ${franja}\n` +
      `¿Tienen cupo?`,
    [mascota, tam, elegido, tamano, dia, franja],
  );

  const listo = whatsappListo();

  return (
    <section id="reservar" className="scroll-mt-20 bg-fondo px-5 py-[clamp(80px,10vw,140px)] md:px-8">
      <div className="mx-auto grid max-w-[1240px] gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Lineas className="font-display text-[clamp(52px,6.4vw,96px)] font-black uppercase leading-[.9]">
            Arma tu reserva
          </Lineas>
          <p className="mt-6 max-w-[40ch] text-[18px] leading-relaxed">
            Elige tamaño, servicio, día y hora. Te abrimos WhatsApp con el mensaje listo; respondemos en horario de atención con la
            confirmación del cupo.
          </p>

          <Subir className="mt-10 grid gap-4 rounded-[24px] border-2 border-tinta bg-papel p-6 shadow-[6px_6px_0_var(--color-tinta)]">
            <span className="font-mono text-[12px] uppercase tracking-[.08em] text-suave">Tu turno</span>
            <div className="flex items-baseline justify-between gap-4 border-b border-linea pb-4">
              <span className="font-display text-[30px] font-extrabold uppercase leading-none">{elegido.nombre}</span>
              <span key={`${servicio}-${tamano}`} className="cambio font-display text-[34px] font-black tabular-nums leading-none">
                {pesos(elegido.precios[tamano])}
              </span>
            </div>
            <dl className="grid grid-cols-2 gap-3 text-[15px]">
              <div>
                <dt className="text-suave">Mascota</dt>
                <dd className="font-semibold">
                  {tam.nombre} · {tam.detalle}
                </dd>
              </div>
              <div>
                <dt className="text-suave">Duración</dt>
                <dd className="inline-flex items-center gap-1.5 font-semibold">
                  <Clock size={14} /> {elegido.duracion}
                </dd>
              </div>
              <div className="col-span-2">
                <dt className="text-suave">Llegada</dt>
                <dd className="font-semibold first-letter:uppercase">{dia ? `${dia}, ${franja}` : "—"}</dd>
              </div>
            </dl>
            {listo ? (
              <a
                href={enlaceWhatsApp(contacto.whatsapp.numero, mensaje)}
                target="_blank"
                rel="noopener noreferrer"
                className="sticker mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-mandarina px-6 py-3.5 font-display text-[20px] font-extrabold uppercase"
              >
                <MessageCircle size={19} /> Enviar por WhatsApp
              </a>
            ) : (
              <div className="mt-2 grid gap-2">
                <button
                  type="button"
                  disabled
                  aria-describedby="nota-whatsapp"
                  className="inline-flex cursor-not-allowed items-center justify-center gap-2 rounded-full border-2 border-dashed border-tinta/40 px-6 py-3.5 font-display text-[20px] font-extrabold uppercase text-tinta/50"
                >
                  <MessageCircle size={19} /> Enviar por WhatsApp
                </button>
                <p id="nota-whatsapp" className="text-center font-mono text-[11px] uppercase tracking-[.06em] text-suave">
                  Número de WhatsApp pendiente de configurar
                </p>
              </div>
            )}
          </Subir>
        </div>

        <form className="grid gap-9" onSubmit={(e) => e.preventDefault()} aria-label="Datos de la reserva">
          <fieldset>
            <legend className={leyenda}>1 · Tamaño</legend>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {tamanos.map((t) => (
                <label key={t.id} className="relative">
                  <input type="radio" name="tamano" value={t.id} checked={tamano === t.id} onChange={() => setTamano(t.id)} className="peer sr-only" />
                  <span className={`block ${opcion}`}>
                    <span className="block font-display text-[22px] font-extrabold uppercase leading-none">{t.nombre}</span>
                    <span className="mt-1 block text-[13px] opacity-70">{t.detalle}</span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className={leyenda}>2 · Servicio</legend>
            <div className="grid gap-2 sm:grid-cols-2">
              {servicios.map((s) => (
                <label key={s.id} className="relative">
                  <input type="radio" name="servicio" value={s.id} checked={servicio === s.id} onChange={() => setServicio(s.id)} className="peer sr-only" />
                  <span className={`flex items-baseline justify-between gap-3 ${opcion}`}>
                    <span className="font-display text-[22px] font-extrabold uppercase leading-none">{s.nombre}</span>
                    <span className="whitespace-nowrap text-[14px] font-semibold tabular-nums opacity-80">{pesos(s.precios[tamano])}</span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className={leyenda}>3 · Día</legend>
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
              {dias.length === 0
                ? Array.from({ length: 6 }, (_, i) => <span key={i} className="h-[62px] rounded-[14px] bg-papel" />)
                : dias.map((d) => (
                    <label key={d.valor} className="relative">
                      <input type="radio" name="dia" value={d.valor} checked={dia === d.valor} onChange={() => setDia(d.valor)} className="peer sr-only" />
                      <span className={`block text-center ${opcion}`}>
                        <span className="block font-mono text-[11px] uppercase tracking-[.06em] opacity-70">{d.dia}</span>
                        <span className="block font-display text-[20px] font-extrabold uppercase leading-tight">{d.fecha}</span>
                      </span>
                    </label>
                  ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className={leyenda}>4 · Hora de llegada{diaActual?.sabado ? " · sábado hasta las 14:00" : ""}</legend>
            <div className="grid grid-cols-4 gap-2">
              {franjasDia.map((f) => (
                <label key={f} className="relative">
                  <input type="radio" name="franja" value={f} checked={franja === f} onChange={() => setFranja(f)} className="peer sr-only" />
                  <span className={`block text-center font-display text-[22px] font-extrabold tabular-nums ${opcion}`}>{f}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <div>
            <label htmlFor="nombre-mascota" className={`block ${leyenda}`}>
              5 · Nombre de tu mascota (opcional)
            </label>
            <input
              id="nombre-mascota"
              type="text"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              maxLength={40}
              placeholder="Ej.: Lupe"
              autoComplete="off"
              className="w-full rounded-[14px] border-2 border-tinta/15 bg-papel px-4 py-3.5 text-[17px] outline-none transition-colors placeholder:text-suave/60 focus:border-tinta"
            />
          </div>
        </form>
      </div>
    </section>
  );
}
