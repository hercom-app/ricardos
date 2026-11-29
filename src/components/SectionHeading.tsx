type SectionHeadingProps = {
  title: React.ReactNode;
  subtitle?: string;
  className?: string;
};

export function SectionHeading({ title, subtitle, className = "" }: SectionHeadingProps) {
  return (
    <div className={`text-center ${className}`}>
      <h2 className="mx-auto max-w-[620px] text-[28px] leading-[1.15] font-medium tracking-[-0.03em] text-ink sm:text-[36px]">
        {title}
      </h2>
      {subtitle && <p className="mx-auto mt-3 max-w-[520px] text-[13px] leading-[1.55] text-muted">{subtitle}</p>}
    </div>
  );
}