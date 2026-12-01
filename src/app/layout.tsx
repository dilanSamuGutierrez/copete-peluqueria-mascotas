import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

// Fuentes autoalojadas (copiadas de @fontsource) para no depender de Google Fonts en el build
const display = localFont({
  src: [
    { path: "../fuentes/big-shoulders-latin-800-normal.woff2", weight: "800" },
    { path: "../fuentes/big-shoulders-latin-900-normal.woff2", weight: "900" },
  ],
  variable: "--fuente-display",
  display: "swap",
});
const sans = localFont({
  src: [
    { path: "../fuentes/bricolage-grotesque-latin-400-normal.woff2", weight: "400" },
    { path: "../fuentes/bricolage-grotesque-latin-500-normal.woff2", weight: "500" },
    { path: "../fuentes/bricolage-grotesque-latin-600-normal.woff2", weight: "600" },
    { path: "../fuentes/bricolage-grotesque-latin-700-normal.woff2", weight: "700" },
  ],
  variable: "--fuente-sans",
  display: "swap",
});
const mono = localFont({
  src: [
    { path: "../fuentes/dm-mono-latin-400-normal.woff2", weight: "400" },
    { path: "../fuentes/dm-mono-latin-500-normal.woff2", weight: "500" },
  ],
  variable: "--fuente-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Copete · Peluquería para perros y gatos en Chapinero Alto",
  description:
    "Baño, corte y deslanado para perros y gatos en Chapinero Alto, Bogotá. Un peluquero por mascota, secado a mano y precios por tamaño. Reserva tu turno por WhatsApp.",
  openGraph: {
    title: "Copete · Peluquería para mascotas",
    description: "Baño, corte y deslanado para perros y gatos en Chapinero Alto, Bogotá.",
    locale: "es_CO",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#f5f2ea" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-CO" className={`${display.variable} ${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('js')`,
          }}
        />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
