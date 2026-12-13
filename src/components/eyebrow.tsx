import type { ReactNode } from "react";

type EyebrowProps = {
  children: ReactNode;
  tone?: "green" | "lime";
  className?: string;
};

export default function Eyebrow({
  children,
  tone = "green",
  className = "",
}: EyebrowProps) {
  const toneClass = tone === "lime" ? "text-lime" : "text-green";

  return (
    <p
      className={`inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.08em] ${toneClass} ${className}`}
    >
      <span className="h-0.5 w-[22px] shrink-0 bg-coral" aria-hidden="true" />
      {children}
    </p>
  );
}
