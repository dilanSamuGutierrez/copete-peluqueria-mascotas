import { ArrowRight, CornerDownRight } from "lucide-react";

const colores = {
  mandarina: "bg-mandarina text-tinta",
  lila: "bg-lila text-tinta",
  agua: "bg-agua text-tinta",
  mantequilla: "bg-mantequilla text-tinta",
  hueso: "bg-fondo text-tinta",
};

// Botón píldora con sombra sólida desplazada
export function BotonSticker({
  href,
  texto,
  color = "mandarina",
  flecha = false,
  onClick,
  className,
}: {
  href: string;
  texto: string;
  color?: keyof typeof colores;
  flecha?: boolean;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <a
      href={href}
      onClick={onClick}
      className={`sticker inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-display text-[19px] font-extrabold uppercase leading-none tracking-[.03em] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-tinta ${colores[color]} ${className ?? ""}`}
    >
      {texto}
      {flecha && <ArrowRight size={18} strokeWidth={2.5} />}
    </a>
  );
}

// Enlace subrayado con flecha en esquina (estilo editorial)
export function EnlaceFlecha({ href, texto, claro = false }: { href: string; texto: string; claro?: boolean }) {
  return (
    <a
      href={href}
      className={`group inline-flex items-center gap-2 border-b-2 pb-1 font-display text-[19px] font-extrabold uppercase tracking-[.03em] ${claro ? "border-fondo text-fondo" : "border-tinta"}`}
    >
      <CornerDownRight size={17} className="transition-transform group-hover:translate-x-1" />
      {texto}
    </a>
  );
}

// Etiqueta con información concreta (no se usa como eyebrow automático)
export function Dato({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 rounded-full border border-tinta/20 bg-papel/70 px-3.5 py-1.5 font-mono text-[12px] uppercase tracking-[.08em] ${className ?? ""}`}>
      {children}
    </span>
  );
}
