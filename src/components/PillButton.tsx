import type { ComponentProps } from "react";

type PillButtonProps = ComponentProps<"a"> & {
  size?: "sm" | "md";
};

const sizes = {
  sm: "h-10 px-6 text-sm",
  md: "h-11 px-6 text-[15px]",
};

export function PillButton({ size = "md", className = "", children, ...props }: PillButtonProps) {
  return (
    <a
      className={`group inline-flex items-center justify-center gap-2 rounded-full bg-pill font-medium text-white
        bg-gradient-to-b from-[#2C3037] to-pill
        shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_8px_20px_-6px_rgba(20,25,31,0.45),0_2px_4px_rgba(20,25,31,0.2)]
        transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_14px_28px_-8px_rgba(20,25,31,0.5),0_3px_6px_rgba(20,25,31,0.2)]
        active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pill
        ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </a>
  );
}
