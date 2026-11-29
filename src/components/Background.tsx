export function Background() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      <div className="absolute inset-0 bg-gradient-to-b from-[#F4F5F8] via-[#EEF0F3] to-[#E9ECEF]" />

      <div className="absolute left-1/2 top-[-10%] h-[620px] w-[1100px] -translate-x-1/2 rounded-full bg-white/80 blur-[120px]" />
      <div className="absolute -left-40 top-24 h-[520px] w-[420px] rounded-full bg-[#DCD9F5]/50 blur-[130px]" />
      <div className="absolute -right-40 top-40 h-[520px] w-[420px] rounded-full bg-[#D4E6F7]/60 blur-[130px]" />
      <div className="absolute bottom-0 left-1/2 h-[260px] w-full -translate-x-1/2 bg-gradient-to-t from-white/70 to-transparent" />

      {/* Faint frame lines framing the hero, as in the shot */}
      <div className="absolute inset-x-0 top-[58px] mx-auto hidden h-px max-w-[1040px] bg-white/70 lg:block" />
      <div className="absolute top-0 left-1/2 hidden h-[360px] w-full max-w-[1040px] -translate-x-1/2 border-x border-white/70 lg:block" />
    </div>
  );
}
