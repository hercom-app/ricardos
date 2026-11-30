"use client";

import Link from "next/link";
import { LegalLink } from "./LegalLink";

export function LegalFooterNav() {
  return (
    <nav className="flex flex-wrap justify-center gap-5" aria-label="Legal">
      <LegalLink docId="privacidad" className="hover:text-ink">
        Políticas de Privacidad
      </LegalLink>
      <LegalLink docId="terminos-uso" className="hover:text-ink">
        Términos de Uso
      </LegalLink>
      <LegalLink docId="terminos-condiciones" className="hover:text-ink">
        Términos y Condiciones
      </LegalLink>
      <Link href="/" className="hover:text-ink">
        Inicio
      </Link>
    </nav>
  );
}