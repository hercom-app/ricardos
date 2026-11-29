import { Card } from "./Card";
import { serviceIcons } from "../icons/ServiceIcons";

export function IntegrationsCard() {
  return (
    <Card area="int" className="flex flex-col justify-between bg-card p-5">
      <ul className="flex gap-2.5">
        {serviceIcons.map(({ name, Icon, color }) => (
          <li
            key={name}
            title={name}
            className="grid size-10 place-items-center rounded-[10px] border border-white bg-gradient-to-b from-white to-[#F6F7F9] shadow-[0_4px_10px_-4px_rgba(20,25,31,0.18)]"
          >
            <Icon className="size-[18px]" style={{ color }} strokeWidth={2} />
          </li>
        ))}
      </ul>

      <div>
        <h3 className="text-[22px] leading-tight font-medium tracking-[-0.02em] text-ink">Servicios</h3>
        <p className="mt-1.5 max-w-[190px] text-xs leading-snug text-muted">
          Consultoría, software, infraestructura y transformación digital para tu empresa
        </p>
      </div>
    </Card>
  );
}