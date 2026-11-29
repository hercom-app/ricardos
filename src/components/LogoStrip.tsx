import Image from "next/image";

type Partner = { name: string; src?: string; label?: string };

const partners: Partner[] = [
  { name: "ERP RHAFIS", src: "/logo_rhafis.png" },
  { name: "AKKODIS", src: "/logo_akkodis.png" },
  { name: "HUAWEI", label: "HUAWEI" },
];

/** Duplicamos la lista para que el loop con pocos aliados se vea continuo en pantallas anchas. */
const strip = [...partners, ...partners];

function PartnerRow({ hidden = false, suffix = "" }: { hidden?: boolean; suffix?: string }) {
  return (
    <ul
      aria-hidden={hidden}
      className="flex shrink-0 items-center gap-x-16 pr-16 sm:gap-x-24 sm:pr-24"
    >
      {strip.map((p, i) => (
        <li
          key={`${p.name}-${suffix}-${i}`}
          className="flex h-10 min-w-[7.5rem] items-center justify-center opacity-60 grayscale transition hover:opacity-90"
        >
          {p.src ? (
            <Image src={p.src} alt={hidden ? "" : p.name} width={120} height={40} className="h-8 w-auto object-contain" />
          ) : (
            <span className="text-lg font-semibold tracking-[0.08em] text-[#8B9099]">{p.label}</span>
          )}
        </li>
      ))}
    </ul>
  );
}

export function LogoStrip() {
  return (
    <section aria-label="Aliados tecnológicos" className="mt-12 w-full lg:mt-14">
      <p className="mb-6 text-center text-xs tracking-[0.1em] text-muted uppercase">Aliados tecnológicos</p>
      <div className="flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_14%,black_86%,transparent)]">
        <div className="animate-marquee flex w-max items-center">
          <PartnerRow suffix="a" />
          <PartnerRow hidden suffix="b" />
        </div>
      </div>
    </section>
  );
}