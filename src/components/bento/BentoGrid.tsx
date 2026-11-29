import { IntegrationsCard } from "./IntegrationsCard";
import { MetricCard } from "./MetricCard";
import { TranscriptCard } from "./TranscriptCard";
import { StatCard } from "./StatCard";
import { PhotoCard } from "./PhotoCard";
import { QualityCard } from "./QualityCard";

export function BentoGrid() {
  return (
    <section id="servicios" className="mx-auto max-w-[1040px] px-5 lg:px-[38px]">
      <div className="bento">
        <IntegrationsCard />
        <MetricCard />
        <TranscriptCard />
        <StatCard />
        <PhotoCard />
        <QualityCard />
      </div>
    </section>
  );
}