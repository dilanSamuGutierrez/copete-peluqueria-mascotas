"use client";
import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { contacto, enlaceWhatsApp, whatsappListo } from "@/datos/contacto";

function IconoWhatsApp() {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden fill="currentColor">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.9-4.45 9.9-9.91A9.85 9.85 0 0 0 12.04 2Zm0 18.15h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24a8.24 8.24 0 0 1 8.24 8.25c0 4.54-3.7 8.23-8.24 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.24-.64.8-.78.97-.15.16-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.5.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.16.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.42h-.48a.92.92 0 0 0-.67.31c-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.6.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.22-.16-.47-.29Z" />
    </svg>
  );
}

const base =
  "pointer-events-auto grid place-items-center rounded-full border-2 border-tinta shadow-[3px_3px_0_var(--color-tinta)] transition-[opacity,visibility,transform] duration-300 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-tinta";

// Solo lo elegido en el briefing: WhatsApp (si hay número) y volver arriba
export function Flotantes() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const revisar = () => setVisible(scrollY > innerHeight * 1.2);
    revisar();
    addEventListener("scroll", revisar, { passive: true });
    return () => removeEventListener("scroll", revisar);
  }, []);

  const subir = () => {
    const reducido = matchMedia("(prefers-reduced-motion: reduce)").matches;
    scrollTo({ top: 0, behavior: reducido ? "auto" : "smooth" });
    document.getElementById("inicio")?.focus({ preventScroll: true });
  };

  return (
    <div className="flotantes pointer-events-none fixed bottom-[max(18px,env(safe-area-inset-bottom))] right-4 z-30 flex flex-col items-end gap-3 transition-opacity md:right-6">
      <button
        type="button"
        onClick={subir}
        aria-label="Volver arriba"
        className={`${base} size-12 bg-papel text-tinta hover:-translate-y-0.5 ${visible ? "opacity-100" : "invisible translate-y-2 opacity-0"}`}
      >
        <ArrowUp size={20} strokeWidth={2.4} />
      </button>
      {whatsappListo() && (
        <a
          href={enlaceWhatsApp(contacto.whatsapp.numero, contacto.whatsapp.mensaje)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Escribir a Copete por WhatsApp (abre en otra pestaña)"
          className={`${base} size-14 bg-mandarina text-tinta hover:scale-105`}
        >
          <IconoWhatsApp />
        </a>
      )}
    </div>
  );
}
