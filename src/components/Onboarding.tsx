import Image from "next/image";
import { Check } from "lucide-react";
import benefitsPhoto from "@/assets/benefits.jpg";
import { SectionHeading } from "./SectionHeading";

const benefits = [
  {
    title: "Integración con tus sistemas",
    body: "Aplicativos a medida conectados a tu ERP, contabilidad, RR. HH. y logística, con datos unificados en tiempo real.",
  },
  {
    title: "Control interno y transparencia",
    body: "Hacemos más eficiente tu control interno, protegemos tus activos y reducimos riesgos operativos y financieros.",
  },
  {
    title: "Soporte especializado",
    body: "Mesa de ayuda, soporte de segundo nivel y acompañamiento preventivo y correctivo para tus plataformas críticas.",
  },
];

const modules = [
  { name: "Logística", value: 92 },
  { name: "Finanzas", value: 78 },
  { name: "Comercial", value: 64 },
  { name: "RR. HH.", value: 55 },
  { name: "Contabilidad", value: 86 },
];

export function Onboarding() {
  return (
    <section id="implementacion" className="mx-auto mt-20 max-w-[1040px] px-5 lg:mt-28 lg:px-[38px]">
      <SectionHeading
        title={
          <>
            Implementación ágil y <br className="hidden sm:block" />
            acompañamiento en cada etapa
          </>
        }
        subtitle="Diagnóstico sin compromiso, hoja de ruta a tu medida y soporte continuo combinando ERP RHAFIS, desarrollos propios y servicios de TI."
      />

      <div className="mx-auto mt-12 grid max-w-[880px] items-center gap-10 md:grid-cols-2">
        <div>
          <h3 className="text-[22px] leading-[1.25] font-medium tracking-[-0.02em] text-ink sm:text-[24px]">
            Transforma tu gestión con una solución integral y fácil de mantener.
          </h3>
          <p className="mt-3 text-sm leading-[1.6] text-muted">
            Integramos tus procesos operativos con consultores expertos enfocados en tu sector y tecnología
            amigable, de fácil mantenimiento y actualización continua.
          </p>

          <ul className="mt-7 space-y-5">
            {benefits.map((b) => (
              <li key={b.title} className="flex gap-3">
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-ink text-white">
                  <Check className="size-3" strokeWidth={3} />
                </span>
                <div>
                  <p className="text-sm font-semibold text-ink">{b.title}</p>
                  <p className="mt-1 text-sm leading-[1.6] text-muted sm:text-base">{b.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative pb-6 md:pb-0">
          <div className="relative aspect-[10/9]">
            <div className="absolute inset-0 overflow-hidden rounded-[20px] bg-[#DCE3EA] shadow-[0_20px_40px_-24px_rgba(20,25,31,0.35)]">
              <Image
                src={benefitsPhoto}
                alt="Consultor de Ricardos y Más en la oficina"
                fill
                sizes="(min-width: 768px) 440px, 100vw"
                className="object-cover object-[50%_30%]"
              />
            </div>

          <div className="absolute top-1/2 left-1/2 z-10 w-[252px] rounded-2xl border border-white bg-white/95 p-4 shadow-[0_18px_40px_-14px_rgba(20,25,31,0.35)] backdrop-blur">
            <p className="text-xs font-semibold text-ink">Módulos RHAFIS</p>
            <p className="text-xs text-muted">Adopción por área</p>
            <ul className="mt-3 space-y-2">
              {modules.map((m) => (
                <li key={m.name} className="grid grid-cols-[5.75rem_1fr] items-center gap-2.5">
                  <span className="text-xs whitespace-nowrap text-muted">{m.name}</span>
                  <span className="h-1.5 overflow-hidden rounded-full bg-[#EEF0F3]">
                    <span className="block h-full rounded-full bg-ink" style={{ width: `${m.value}%` }} />
                  </span>
                </li>
              ))}
            </ul>
          </div>
          </div>
        </div>
      </div>
    </section>
  );
}