type MetricTileProps = {
  value: string;
  accent?: string;
  label: string;
  tone: "sky" | "neutral" | "lavender";
};

const tones = {
  sky: "bg-[#CFE8F7] border-white/70",
  lavender: "bg-[#E4DDF7] border-white/70",
  neutral: "bg-white/70 border-[#E3E6EB]",
};

export function MetricTile({ value, accent, label, tone }: MetricTileProps) {
  return (
    <div
      className={`flex aspect-square w-full flex-col justify-between rounded-2xl border p-4 shadow-[0_12px_32px_-18px_rgba(20,25,31,0.18)] sm:p-5 ${tones[tone]}`}
    >
      <p className="text-[40px] leading-none font-normal tracking-[-0.04em] text-ink sm:text-[46px]">
        {value}
        {accent && <span className="ml-1.5 text-[0.42em] tracking-[-0.01em] text-[#A3A8B1]">{accent}</span>}
      </p>
      <p className="max-w-[150px] text-xs leading-snug text-muted">{label}</p>
    </div>
  );
}