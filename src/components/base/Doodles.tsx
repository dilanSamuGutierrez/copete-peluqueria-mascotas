// Doodles propios de Copete: espuma, mechón, chispa y bucle de cinta
type Props = { className?: string };

export function Espuma({ className }: Props) {
  return (
    <svg viewBox="0 0 80 64" className={className} aria-hidden fill="none">
      <circle cx="26" cy="36" r="20" fill="currentColor" />
      <circle cx="56" cy="22" r="13" fill="currentColor" opacity=".75" />
      <circle cx="64" cy="50" r="7" fill="currentColor" opacity=".5" />
      <circle cx="19" cy="29" r="5" fill="#fff" opacity=".7" />
    </svg>
  );
}

export function Mechon({ className }: Props) {
  return (
    <svg viewBox="0 0 70 70" className={className} aria-hidden fill="none" stroke="currentColor" strokeWidth="7" strokeLinecap="round">
      <path d="M12 60c4-22 14-36 34-44" />
      <path d="M28 62c2-14 9-25 22-31" />
      <path d="M44 63c1-8 5-15 14-19" />
    </svg>
  );
}

export function Chispa({ className }: Props) {
  return (
    <svg viewBox="0 0 60 60" className={className} aria-hidden>
      <path
        d="M30 2c2 15 6 22 28 28-22 6-26 13-28 28-2-15-6-22-28-28C24 24 28 17 30 2Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function Gota({ className }: Props) {
  return (
    <svg viewBox="0 0 60 70" className={className} aria-hidden>
      <path d="M30 2C20 22 6 33 6 46a24 24 0 0 0 48 0C54 33 40 22 30 2Z" fill="currentColor" />
    </svg>
  );
}

export function Bucle({ className }: Props) {
  return (
    <svg viewBox="0 0 420 300" className={className} aria-hidden fill="none">
      <path
        d="M-10 40C120 30 230 60 270 150c30 70-10 130-70 110-55-18-40-110 40-130 70-18 140 20 200 90"
        stroke="currentColor"
        strokeWidth="34"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Logo({ className }: Props) {
  return (
    <span className={`relative inline-block font-display text-[30px] font-black uppercase leading-none tracking-[.01em] ${className ?? ""}`}>
      Copete
      <svg viewBox="0 0 40 26" aria-hidden className="absolute -top-[13px] left-[19px] w-[26px] text-mandarina" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round">
        <path d="M6 22C8 10 18 4 32 5" />
        <path d="M18 23c2-6 7-10 14-11" />
      </svg>
    </span>
  );
}
