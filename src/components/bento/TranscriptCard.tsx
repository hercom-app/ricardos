import Image from "next/image";
import { Card } from "./Card";
import portrait from "@/assets/transcript-portrait.jpg";

export function TranscriptCard() {
  return (
    <Card area="tr" className="bg-[#7FB7E0]">
      <Image
        src={portrait}
        alt="Profesional mirando al cielo"
        fill
        priority
        sizes="(min-width: 1024px) 250px, (min-width: 640px) 50vw, 100vw"
        className="object-cover object-[50%_28%]"
      />
      <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#3A87C4]/35 to-transparent" />
      <span className="absolute top-4 left-5 text-[22px] font-light tracking-[-0.01em] text-white drop-shadow-sm">
        Consultoría
      </span>
    </Card>
  );
}