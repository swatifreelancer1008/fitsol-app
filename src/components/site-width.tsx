import type { ReactNode } from "react";

type SiteWidthProps = {
  children: ReactNode;
  className?: string;
};

const widthClasses =
  "mx-auto w-[calc(100%_-_64px)] max-w-[1180px] max-[680px]:w-[calc(100%_-_36px)]";

export default function SiteWidth({ children, className = "" }: SiteWidthProps) {
  return <div className={`${widthClasses} ${className}`}>{children}</div>;
}
