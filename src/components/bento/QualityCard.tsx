import Image from "next/image";
import { Card } from "./Card";
import avatar1 from "@/assets/avatar-1.jpg";
import avatar2 from "@/assets/avatar-2.jpg";
import avatar3 from "@/assets/avatar-3.jpg";
import avatar4 from "@/assets/avatar-4.jpg";

const avatars = [
  { src: avatar1, left: "58%", top: "34%" },
  { src: avatar3, left: "85%", top: "22%" },
  { src: avatar2, left: "68%", top: "77%" },
  { src: avatar4, left: "91%", top: "64%" },
];

export function QualityCard() {
  return (
    <Card
      area="q"
      className="bg-[linear-gradient(105deg,#B9DDF2_0%,#DCEBF3_38%,#F4ECDF_72%,#F6E2D3_100%)]"
    >
      <div
        aria-hidden
        className="absolute inset-0 opacity-60 [background-image:radial-gradient(rgba(82,88,102,0.22)_1px,transparent_1px)] [background-size:12px_12px] [mask-image:linear-gradient(90deg,transparent_25%,black_70%)]"
      />

      <svg aria-hidden className="absolute inset-0 size-full" preserveAspectRatio="none" viewBox="0 0 100 100">
        <path d="M58 34 C 70 10, 80 15, 85 22" fill="none" stroke="white" strokeOpacity=".8" strokeWidth=".4" strokeDasharray="1 1.5" vectorEffect="non-scaling-stroke" />
        <path d="M58 34 C 60 60, 62 70, 68 77" fill="none" stroke="white" strokeOpacity=".8" strokeWidth=".4" strokeDasharray="1 1.5" vectorEffect="non-scaling-stroke" />
        <path d="M68 77 C 80 85, 88 75, 91 64" fill="none" stroke="white" strokeOpacity=".8" strokeWidth=".4" strokeDasharray="1 1.5" vectorEffect="non-scaling-stroke" />
      </svg>

      <h3 className="relative max-w-[250px] p-5 text-[22px] leading-[1.15] font-normal tracking-[-0.02em] text-ink">
        Resultados que importan en cada proyecto
      </h3>

      {avatars.map(({ src, left, top }, i) => (
        <span
          key={i}
          className="absolute size-9 -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full ring-[3px] ring-white/90 shadow-[0_6px_14px_-4px_rgba(20,25,31,0.35)]"
          style={{ left, top }}
        >
          <Image src={src} alt="" fill sizes="36px" className="object-cover" />
        </span>
      ))}
    </Card>
  );
}