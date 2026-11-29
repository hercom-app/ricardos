import { Card } from "./Card";

export function StatCard() {
  return (
    <Card area="st" className="flex flex-col justify-end bg-lime p-5">
      <p className="text-[48px] leading-none font-normal tracking-[-0.04em] text-ink">98%</p>
      <p className="mt-3 max-w-[180px] text-xs leading-snug text-ink/70">
        confianza al término de tareas con nuestros equipos
      </p>
    </Card>
  );
}