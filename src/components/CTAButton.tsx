
import Link from "next/link";
import {
  ArrowUpRight,
  CalendarDays,
  type LucideIcon,
} from "lucide-react";

interface CTAButtonProps {
  href: string;
  text: string;

  // Icon
  icon?: LucideIcon;
  iconColor?: string;
  iconSize?: number;

  // Text
  textColor?: string;

  // Background
  bgColor?: string;
  gradientFrom?: string;
  gradientTo?: string;
  gradientDirection?: string;

  // Arrow
  showArrow?: boolean;
  arrowColor?: string;
  arrowSize?: number;

  // Appearance
  variant?: "gradient" | "solid" | "outline";
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
  rounded?: string;
  className?: string;

  // Behaviour
  onClick?: () => void;
  target?: "_blank" | "_self";
  ariaLabel?: string;
}

export default function CTAButton({
  href,
  text,

  icon: Icon = CalendarDays,
  iconColor = "#FFFFFF",
  iconSize = 18,

  textColor = "#FFFFFF",

  bgColor,
  gradientFrom = "#EE135B",
  gradientTo = "#C8104F",
  gradientDirection = "135deg",

  showArrow = true,
  arrowColor,
  arrowSize = 17,

  variant = "gradient",
  size = "md",
  fullWidth = false,
  rounded = "rounded-xl",
  className = "",

  onClick,
  target,
  ariaLabel,
}: CTAButtonProps) {
  const backgroundStyle =
    variant === "outline"
      ? { backgroundColor: "transparent" }
      : variant === "solid"
        ? { backgroundColor: bgColor || gradientFrom }
        : {
            backgroundImage: `linear-gradient(${gradientDirection}, ${gradientFrom}, ${gradientTo})`,
          };

  const sizes = {
    sm: "px-4 py-2.5 text-xs gap-2",
    md: "px-6 py-3.5 text-sm gap-2.5",
    lg: "px-7 py-4 text-base gap-3",
  };

  const variantStyles = {
    gradient:
      "border border-transparent shadow-lg hover:shadow-xl hover:brightness-110",
    solid:
      "border border-transparent shadow-md hover:shadow-lg hover:brightness-110",
    outline:
      "border-2 hover:bg-black/[0.04]",
  };

  return (
    <Link
      href={href}
      onClick={onClick}
      target={target}
      aria-label={ariaLabel || text}
      style={{
        ...backgroundStyle,
        color: textColor,
        borderColor: variant === "outline"
          ? bgColor || gradientFrom
          : undefined,
      }}
      className={`
        group relative inline-flex items-center justify-center
        overflow-hidden whitespace-nowrap font-bold
        transition-all duration-300 ease-out
        hover:-translate-y-1
        active:translate-y-0 active:scale-[0.98]
        focus-visible:outline-none focus-visible:ring-4
        focus-visible:ring-[#EE135B]/25
        ${rounded}
        ${sizes[size]}
        ${variantStyles[variant]}
        ${fullWidth ? "w-full" : ""}
        ${className}
      `}
    >
      {/* Shine animation */}
      <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />

      {/* Icon */}
      {Icon && (
        <Icon
          size={iconSize}
          color={iconColor}
          strokeWidth={2.2}
          className="relative shrink-0 transition-transform duration-300 group-hover:scale-110"
        />
      )}

      {/* Text */}
      <span className="relative">{text}</span>

      {/* Arrow */}
      {showArrow && (
        <ArrowUpRight
          size={arrowSize}
          color={arrowColor || iconColor}
          strokeWidth={2.2}
          className="relative shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
        />
      )}
    </Link>
  );
}
