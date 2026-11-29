"use client";

import Image from "next/image";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { PillButton } from "./PillButton";

const links = [
  { label: "Servicios", href: "#servicios" },
  { label: "Experiencia", href: "#experiencia" },
  { label: "Soluciones", href: "#soluciones" },
  { label: "FAQ", href: "#faq" },
  { label: "Contacto", href: "#contacto" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="relative z-20">
      <nav className="mx-auto flex h-[58px] max-w-[1040px] items-center justify-between px-5 lg:px-[38px]">
        <a href="#" className="flex items-center gap-2">
          <Image src="/logo-mark.png" alt="" width={42} height={44} className="h-11 w-auto" priority />
          <span className="flex flex-col leading-none">
            <span className="text-[15px] font-bold tracking-[-0.04em]" style={{ color: "#2562ED" }}>
              RICARDOS
            </span>
            <span className="mt-[3px] text-[11px] font-semibold tracking-[0.16em]" style={{ color: "#2562ED" }}>
              &amp; MAS SAC
            </span>
          </span>
        </a>

        <ul className="hidden items-center gap-1 rounded-b-xl border-x border-b border-white/70 bg-white/25 px-6 py-[19px] md:flex">
          {links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="rounded-full px-4 py-1.5 text-[13px] text-muted transition-colors hover:bg-white/70 hover:text-ink"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <PillButton href="#contacto" size="sm" className="!h-9 !px-5 sm:!h-10 sm:!px-6">
            Contáctanos
          </PillButton>
          <button
            type="button"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="grid size-10 place-items-center rounded-full bg-white/70 text-ink md:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="absolute inset-x-4 top-[62px] rounded-2xl border border-white bg-white/90 p-3 shadow-lg backdrop-blur md:hidden">
          <ul className="flex flex-col">
            {links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-4 py-3 text-sm text-muted hover:bg-pearl hover:text-ink"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}