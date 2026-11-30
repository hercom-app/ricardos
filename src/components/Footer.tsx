import { LegalFooterNav } from "@/components/legal/LegalFooterNav";

export function Footer() {
  return (
    <footer className="border-t border-white/70 py-10">
      <div className="mx-auto flex max-w-[1040px] flex-col items-center justify-between gap-4 px-5 text-base text-muted sm:flex-row lg:px-[38px]">
        <p>© RICARDOS Y MÁS SAC</p>
        <LegalFooterNav />
      </div>
    </footer>
  );
}