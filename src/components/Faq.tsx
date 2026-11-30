"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const faqs = [
  {
    q: "¿Qué servicios ofrece Ricardos & Más SAC?",
    a: "Consultoría y auditoría, desarrollo de software y servicios generales de TI, infraestructura y ciberseguridad, y servicios digitales: marketing, analítica, automatización e inteligencia artificial generativa.",
  },
  {
    q: "¿Qué versión de ERP RHAFIS necesita mi empresa?",
    a: "RHAFIS Express está pensado para pymes y emprendedores; RHAFIS Plus integra las áreas administrativas y financieras con buenas prácticas; y RHAFIS Enterprise cubre operaciones diarias y decisiones de alta gerencia con trazabilidad completa.",
  },
  {
    q: "¿Pueden integrar un desarrollo con mis sistemas actuales?",
    a: "Sí. Creamos aplicaciones web y móviles que se conectan con tu ERP, contabilidad, RR. HH. y logística para automatizar procesos manuales y unificar datos en reportes en tiempo real.",
  },
  {
    q: "¿Me acompañan si recibo una fiscalización tributaria?",
    a: "Te acompañamos desde el inicio del procedimiento: preparamos la documentación requerida, contestamos observaciones y te representamos en reclamaciones y apelaciones ante la Administración Tributaria y el Tribunal Fiscal.",
  },
  {
    q: "¿Trabajan con empresas de mi sector?",
    a: "Tenemos soluciones y sub-sistemas implementados para farmacia, agricultura, acuicultura, restaurantes, transporte y control de flota, y cajas de préstamos, además de proyectos a medida para otros rubros.",
  },
  {
    q: "¿Cómo empezamos a trabajar juntos?",
    a: "Agenda una sesión de diagnóstico sin compromiso desde el formulario de contacto. Revisamos tu contexto y diseñamos juntos la hoja de ruta que mejor se adapte a tus metas.",
  },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="mx-auto mt-20 max-w-[1040px] px-5 lg:mt-28 lg:px-[38px]">
      <SectionHeading
        title="Preguntas frecuentes"
        subtitle="Resolvemos las dudas más comunes sobre nuestros servicios de consultoría, ERP RHAFIS, desarrollo de software y soporte de TI."
      />

      <ul className="mx-auto mt-8 max-w-[720px] space-y-2.5">
        {faqs.map((item, i) => {
          const expanded = open === i;
          return (
            <li
              key={item.q}
              className="rounded-xl border border-white/80 bg-white/70 shadow-[0_6px_20px_-14px_rgba(20,25,31,0.2)]"
            >
              <h3>
                <button
                  type="button"
                  id={`faq-q-${i}`}
                  aria-expanded={expanded}
                  aria-controls={`faq-a-${i}`}
                  onClick={() => setOpen(expanded ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-medium text-ink"
                >
                  {item.q}
                  <Plus
                    className={`size-4 shrink-0 text-muted transition-transform duration-300 ${expanded ? "rotate-45" : ""}`}
                  />
                </button>
              </h3>
              <div
                id={`faq-a-${i}`}
                role="region"
                aria-labelledby={`faq-q-${i}`}
                className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                  expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                }`}
              >
                <div className="overflow-hidden">
                  <p className="px-5 pb-4 text-sm leading-[1.65] text-muted sm:text-base">{item.a}</p>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}