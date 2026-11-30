const metrics = [
  { value: "–25%", label: "menos tiempo promedio en desarrollo de actividades" },
  { value: "100%", label: "confianza al término de tareas" },
  { value: "50%+", label: "ahorro potencial por optimización de procesos" },
];

export function ImpactSection() {
  return (
    <section id="impacto" className="mx-auto mt-12 max-w-[1040px] px-5 lg:mt-14 lg:px-[38px]">
      <div className="mb-6 text-center">
        <p className="text-xs font-medium tracking-[0.12em] text-muted uppercase">Impacto</p>
        <h2 className="mt-2 text-2xl font-medium tracking-[-0.02em] text-ink sm:text-3xl">
          Resultados que importan
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-sm text-muted">
          Menos tiempo, más precisión y control de costos con un modelo digital y agentes de IA.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {metrics.map((m) => (
          <div
            key={m.value}
            className="rounded-2xl border border-white/80 bg-white/60 p-8 text-center shadow-[0_12px_32px_-16px_rgba(20,25,31,0.14)]"
          >
            <p className="text-4xl font-medium tracking-[-0.03em] text-ink">{m.value}</p>
            <p className="mt-2 text-sm text-muted">{m.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}