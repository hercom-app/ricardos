import { Card } from "./Card";

export function StatCard() {
  return (
    <Card area="st" className="flex flex-col justify-end bg-lime p-5">
      <p className="text-[48px] leading-none font-normal tracking-[-0.04em] text-ink">100%</p>
      <p className="mt-3 max-w-[200px] text-sm leading-snug text-ink/80">
        confianza al término de tareas con nuestros equipos
      </p>
    </Card>
  );
}