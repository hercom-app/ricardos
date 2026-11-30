import { Card } from "./Card";

export function MetricCard() {
  return (
    <Card area="met" className="flex flex-col justify-end bg-card p-5">
      <p className="text-[48px] leading-none font-normal tracking-[-0.04em] text-ink">–25%</p>
      <p className="mt-3 max-w-[190px] text-sm leading-snug text-muted">
        menos tiempo promedio en desarrollo de actividades
      </p>
    </Card>
  );
}