import type { ComponentProps } from "react";

type CardProps = ComponentProps<"div"> & {
  area: "int" | "met" | "tr" | "st" | "ph" | "q";
};

export function Card({ area, className = "", children, ...props }: CardProps) {
  return (
    <div
      data-area={area}
      className={`relative overflow-hidden rounded-2xl border border-white/80
        shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_1px_2px_rgba(20,25,31,0.04),0_12px_32px_-16px_rgba(20,25,31,0.14)]
        transition-transform duration-300 hover:-translate-y-0.5
        ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
