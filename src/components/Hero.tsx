import { ChevronRight } from "lucide-react";
import { PillButton } from "./PillButton";

export function Hero() {
  return (
    <section className="mx-auto max-w-[1040px] px-5 pt-12 pb-14 text-center sm:pt-[60px] lg:pb-[68px]">
      <h1 className="mx-auto max-w-[860px] text-[40px] leading-[1.08] font-medium tracking-[-0.035em] text-ink sm:text-[52px] lg:text-[60px]">
        Impulsamos tu crecimiento <br className="hidden sm:block" />
        con Tecnología.
      </h1>

      <p className="mx-auto mt-6 max-w-[640px] text-[16px] leading-[1.6] text-muted sm:text-[18px]">
        Nos apasiona ayudar a las empresas a alcanzar todo su potencial. Ofrecemos Consultoría
        Empresarial y Transformación Digital para acelerar tu crecimiento y cosechar grandes éxitos.
      </p>

      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        <PillButton href="#contacto">
          Contáctanos
          <ChevronRight className="size-4 transition-transform group-hover:translate-x-0.5" strokeWidth={2.25} />
        </PillButton>
        <a
          href="#servicios"
          className="inline-flex h-11 items-center rounded-full border border-white/80 bg-white/70 px-6 text-[15px] font-medium text-ink shadow-sm transition hover:bg-white"
        >
          Explora nuestras Soluciones
        </a>
      </div>
    </section>
  );
}