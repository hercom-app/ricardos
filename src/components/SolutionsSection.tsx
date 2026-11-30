const solutions = [
  {
    title: "ERP RHAFIS",
    body: "Finanzas, logística, administración y RR. HH. en una sola plataforma integral. Diseñada para escalar con tu negocio y optimizar operaciones clave.",
  },
  {
    title: "AKKODIS",
    body: "Ingeniería digital e IA para acelerar resultados: automatización, analítica y consultoría especializada.",
  },
  {
    title: "HUAWEI",
    body: "Networking y Ciberseguridad para entornos empresariales modernos y resilientes.",
  },
];

export function SolutionsSection() {
  return (
    <section id="soluciones" className="mx-auto mt-12 max-w-[1040px] px-5 lg:mt-14 lg:px-[38px]">
      <div className="mb-6 text-center">
        <p className="text-xs font-medium tracking-[0.12em] text-muted uppercase">Soluciones</p>
        <h2 className="mt-2 text-2xl font-medium tracking-[-0.02em] text-ink sm:text-3xl">
          Evoluciona con nuestras soluciones
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-base text-muted">Despliega soluciones modernas.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {solutions.map((s) => (
          <article
            key={s.title}
            className="rounded-2xl border border-white/80 bg-card p-6 shadow-[0_12px_32px_-16px_rgba(20,25,31,0.14)]"
          >
            <h3 className="text-lg font-medium text-ink">{s.title}</h3>
            <p className="mt-2 text-base leading-relaxed text-muted">{s.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}