
interface SocialIconProps {
  platform: string;
  className?: string;
}

export default function SocialIcon({
  platform,
  className = "size-6",
}: SocialIconProps) {
  const name = platform.toLowerCase().trim();

  if (name === "youtube") {
    return (
      <svg
        viewBox="0 0 24 24"
        className={className}
        aria-hidden="true"
      >
        <rect
          x="1"
          y="4"
          width="22"
          height="16"
          rx="5"
          fill="#FF0000"
        />
        <path
          d="M10 8L16 12L10 16Z"
          fill="white"
        />
      </svg>
    );
  }

  if (name === "instagram") {
    return (
      <span
        aria-hidden="true"
        className={`inline-flex shrink-0 items-center justify-center rounded-[28%] bg-[radial-gradient(circle_at_25%_100%,#FFDC80_0%,#F77737_30%,#E1306C_55%,#833AB4_80%,#405DE6_100%)] ${className}`}
      >
        <svg
          viewBox="0 0 24 24"
          className="size-[80%]"
          fill="none"
          stroke="white"
          strokeWidth="1.8"
        >
          <rect
            x="3"
            y="3"
            width="18"
            height="18"
            rx="5"
          />
          <circle cx="12" cy="12" r="4" />
          <circle
            cx="17.5"
            cy="6.5"
            r="1"
            fill="white"
            stroke="none"
          />
        </svg>
      </span>
    );
  }

  if (name === "facebook") {
    return (
      <svg
        viewBox="0 0 24 24"
        className={className}
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="12" fill="#1877F2" />

        <path
          fill="white"
          d="M13.8 24V14.7H17L17.5 11H13.8V8.6C13.8 7.5 14.1 6.8 15.7 6.8H17.7V3.5C17.3 3.4 16.1 3.3 14.8 3.3C11.9 3.3 9.9 5.1 9.9 8.3V11H6.7V14.7H9.9V24Z"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="#087F91"
      strokeWidth="1.8"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
      <ellipse cx="12" cy="12" rx="4" ry="10" />
      <path d="M2 12H22" />
    </svg>
  );
}
