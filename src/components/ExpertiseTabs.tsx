"use client";

import Image, { type StaticImageData } from "next/image";
import { useState } from "react";
import { Play, X } from "lucide-react";
import consultoria from "@/assets/tab-consultoria.jpg";
import desarrollo from "@/assets/tab-desarrollo.jpg";
import ti from "@/assets/tab-ti.jpg";
import { SectionHeading } from "./SectionHeading";

type Tab = {
  id: string;
  label: string;
  shortLabel: string;
  title: string;
  body: string;
  owner: string;
  role: string;
  progressLabel: string;
  progress: number;
  image: StaticImageData;
  alt: string;
};

const tabs: Tab[] = [
  {
    id: "consultoria",
    label: "Consultoría y Auditoría",
    shortLabel: "Consultoría",
    title: "Consultoría, Auditoría y Outsourcing Contable",
    body: "Acompañamos tus decisiones críticas integrando procesos, protegiendo activos y llevando tu contabilidad, tributación y finanzas con especialistas para que te concentres en el core del negocio.",
    owner: "Equipo de Consultoría",
    role: "Auditoría · Tributaria · Financiera",
    progressLabel: "Diagnóstico → Implementación",
    progress: 72,
    image: consultoria,
    alt: "Equipo de consultoría en reunión de trabajo",
  },
  {
    id: "desarrollo",
    label: "Desarrollo de Software",
    shortLabel: "Software",
    title: "ERP RHAFIS y aplicaciones a medida",
    body: "Desarrollamos aplicaciones web y móviles que se integran con tu ERP, contabilidad, RR. HH. y logística. RHAFIS une finanzas, comercial y administración en una sola plataforma.",
    owner: "Equipo de Desarrollo",
    role: "ERP RHAFIS · App HERCOM",
    progressLabel: "MVP → Plataforma empresarial",
    progress: 84,
    image: desarrollo,
    alt: "Desarrolladores trabajando frente a sus monitores",
  },
  {
    id: "ti",
    label: "Servicios de TI",
    shortLabel: "Servicios TI",
    title: "Infraestructura, Cloud y Soporte especializado",
    body: "Diseñamos infraestructura robusta y segura, co-ubicación en centros de datos, PMO para proyectos tecnológicos, arquitecturas cloud y mesa de ayuda preventiva y correctiva.",
    owner: "Equipo de TI",
    role: "Infraestructura · Cloud · PMO",
    progressLabel: "Disponibilidad y continuidad",
    progress: 90,
    image: ti,
    alt: "Equipo de TI colaborando en computadoras",
  },
];

export function ExpertiseTabs() {
  const [active, setActive] = useState(tabs[0].id);
  const [playing, setPlaying] = useState(false);
  const tab = tabs.find((t) => t.id === active) ?? tabs[0];

  function select(id: string) {
    setActive(id);
    setPlaying(false);
  }

  return (
    <section id="experiencia" className="mx-auto mt-20 max-w-[1040px] px-5 lg:mt-24 lg:px-[38px]">
      <SectionHeading title="Experiencia y Especialidades" />

      <div
        role="tablist"
        aria-label="Especialidades"
        className="mx-auto mt-6 flex w-full max-w-[720px] overflow-x-auto border-b border-[#DADDE3] [scrollbar-width:none]"
      >
        {tabs.map((t) => {
          const selected = t.id === active;
          return (
            <button
              key={t.id}
              role="tab"
              id={`tab-${t.id}`}
              aria-selected={selected}
              aria-controls={`panel-${t.id}`}
              onClick={() => select(t.id)}
              className={`relative flex-1 shrink-0 px-2 pb-3 sm:px-4 pt-1 text-[13px] whitespace-nowrap transition-colors ${
                selected ? "font-medium text-ink" : "text-muted hover:text-ink"
              }`}
            >
              <span className="sm:hidden">{t.shortLabel}</span>
              <span className="hidden sm:inline">{t.label}</span>
              <span
                className={`absolute inset-x-4 -bottom-px h-[2px] rounded-full bg-ink transition-opacity ${
                  selected ? "opacity-100" : "opacity-0"
                }`}
              />
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`panel-${tab.id}`}
        aria-labelledby={`tab-${tab.id}`}
        className="mx-auto mt-8 grid max-w-[880px] gap-6 rounded-[20px] border border-white/80 bg-card p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_12px_32px_-16px_rgba(20,25,31,0.14)] sm:p-7 md:grid-cols-[1fr_1.05fr] md:items-stretch"
      >
        <div key={tab.id} className="flex flex-col animate-[fadeIn_.35s_ease-out]">
          <p className="text-[15px] font-medium text-ink">{tab.title}</p>
          <p className="mt-3 text-[13px] leading-[1.6] text-muted">{tab.body}</p>

          <div className="mt-6 md:mt-auto">
            <p className="text-[13px] font-medium text-ink">{tab.owner}</p>
            <p className="text-xs text-muted">{tab.role}</p>

            <div className="mt-5">
              <div className="mb-1.5 flex justify-between text-[11px] text-muted">
                <span>{tab.progressLabel}</span>
              </div>
              <div className="h-1 w-full overflow-hidden rounded-full bg-white">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#9CC9EE] to-[#C5E58E] transition-[width] duration-700"
                  style={{ width: `${tab.progress}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#DCE3EA]">
          {playing ? (
            <>
              <video
                src="/video_apps.mp4"
                autoPlay
                controls
                playsInline
                className="absolute inset-0 size-full bg-black object-contain"
              />
              <button
                type="button"
                onClick={() => setPlaying(false)}
                aria-label="Cerrar video"
                className="absolute top-3 right-3 grid size-8 place-items-center rounded-full bg-white/90 text-ink shadow"
              >
                <X className="size-4" />
              </button>
            </>
          ) : (
            <>
              <Image
                key={tab.id}
                src={tab.image}
                alt={tab.alt}
                fill
                sizes="(min-width: 768px) 440px, 100vw"
                className="object-cover animate-[fadeIn_.35s_ease-out]"
              />
              <button
                type="button"
                onClick={() => setPlaying(true)}
                aria-label="Ver video de cómo trabajamos"
                className="absolute top-1/2 left-1/2 grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/85 text-ink shadow-[0_10px_30px_-8px_rgba(20,25,31,0.45)] backdrop-blur transition hover:scale-105 hover:bg-white"
              >
                <Play className="ml-0.5 size-5 fill-current" />
              </button>
            </>
          )}
        </div>
      </div>
    </section>
  );
}