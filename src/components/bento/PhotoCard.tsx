import Image from "next/image";
import { Card } from "./Card";
import portrait from "@/assets/headphones-portrait.jpg";

export function PhotoCard() {
  return (
    <Card area="ph" className="bg-[#F3A88B]">
      <Image
        src={portrait}
        alt="Especialista con auriculares brindando atención"
        fill
        sizes="(min-width: 1024px) 240px, 50vw"
        className="object-cover object-[48%_42%]"
      />
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#9FD3EE]/60 to-transparent" />
    </Card>
  );
}