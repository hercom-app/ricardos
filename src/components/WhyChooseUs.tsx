import { MetricTile } from "./MetricTile";

export function WhyChooseUs() {
  return (
    <section id="impacto" className="mx-auto mt-20 max-w-[1040px] px-5 lg:mt-24 lg:px-[38px]">
      <div className="grid gap-6 lg:grid-cols-12">
        <h2 className="text-[26px] leading-[1.15] font-medium tracking-[-0.03em] text-ink sm:text-[32px] lg:col-span-3">
          ¿Por qué
          <br />
          elegirnos?
        </h2>

        <div className="grid grid-cols-2 gap-3 sm:max-w-[420px] lg:col-span-5 lg:col-start-5 lg:mt-10">
          <MetricTile tone="sky" value="50%+" label="ahorro potencial por optimización de procesos" />
          <MetricTile tone="neutral" value="6" accent="sectores" label="con soluciones y sub-sistemas especializados" />
        </div>
      </div>
    </section>
  );
}