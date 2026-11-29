import { MetricTile } from "./MetricTile";

export function EditorialMetrics() {
  return (
    <section className="mx-auto mt-16 max-w-[1040px] px-5 lg:mt-20 lg:px-[38px]">
      <div className="grid items-center gap-8 lg:grid-cols-12">
        <h2 className="text-[26px] leading-[1.2] font-normal tracking-[-0.03em] text-ink sm:text-[30px] lg:col-span-6">
          Integramos procesos, cultura y tecnología{" "}
          <span className="text-[#A3A8B1]">alrededor de tu negocio para acelerar resultados.</span>
        </h2>

        <div className="grid grid-cols-2 gap-3 sm:max-w-[420px] lg:col-span-5 lg:col-start-8">
          <MetricTile tone="lavender" value="5" label="módulos integrados en ERP RHAFIS" />
          <MetricTile tone="neutral" value="3" accent="versiones" label="de RHAFIS: Express, Plus y Enterprise" />
        </div>
      </div>
    </section>
  );
}