import { Nav } from "@/components/secciones/Nav";
import { Hero } from "@/components/secciones/Hero";
import { FranjaPalabras } from "@/components/secciones/FranjaPalabras";
import { Precios } from "@/components/secciones/Precios";
import { Turno } from "@/components/secciones/Turno";
import { Cuidado } from "@/components/secciones/Cuidado";
import { Galeria } from "@/components/secciones/Galeria";
import { Banda } from "@/components/secciones/Banda";
import { Reserva } from "@/components/secciones/Reserva";
import { Preguntas } from "@/components/secciones/Preguntas";
import { Visita } from "@/components/secciones/Visita";
import { Pie } from "@/components/secciones/Pie";
import { Flotantes } from "@/components/base/Flotantes";

export default function Inicio() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <FranjaPalabras />
        <Precios />
        <Turno />
        <Cuidado />
        <Galeria />
        <Banda />
        <Reserva />
        <Preguntas />
        <Visita />
      </main>
      <Pie />
      <Flotantes />
    </>
  );
}
