
import { Phone, MapPin } from "lucide-react";

/* =========================================
   SOCIAL MEDIA BRAND ICONS
========================================= */

function YouTubeIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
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
        d="M10 8.5L16 12L10 15.5Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <defs>
        <radialGradient
          id="topbar-instagram-gradient"
          cx="0.15"
          cy="1"
          r="1.2"
        >
          <stop offset="0%" stopColor="#FFDC80" />
          <stop offset="25%" stopColor="#FCAF45" />
          <stop offset="50%" stopColor="#F56040" />
          <stop offset="75%" stopColor="#C13584" />
          <stop offset="100%" stopColor="#833AB4" />
        </radialGradient>
      </defs>

      <rect
        x="1"
        y="1"
        width="22"
        height="22"
        rx="6"
        fill="url(#topbar-instagram-gradient)"
      />

      <rect
        x="5"
        y="5"
        width="14"
        height="14"
        rx="4"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="1.7"
      />

      <circle
        cx="12"
        cy="12"
        r="3.4"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="1.7"
      />

      <circle
        cx="16.5"
        cy="7.5"
        r="1"
        fill="#FFFFFF"
      />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <circle
        cx="12"
        cy="12"
        r="11"
        fill="#1877F2"
      />

      <path
        d="M13.7 23V14.5H16.5L17 11H13.7V9C13.7 7.9 14 7.4 15.4 7.4H17V4.3C16.3 4.1 15.3 4 14.4 4C11.5 4 9.7 5.7 9.7 8.8V11H7V14.5H9.7V23Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

/* =========================================
   SOCIAL MEDIA LINKS
========================================= */

const socialLinks = [
  {
    name: "YouTube",
    href: "https://www.youtube.com/watch?v=N_xWVxxQq0g",
    icon: YouTubeIcon,
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/fitsolclinic/",
    icon: InstagramIcon,
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/Fitsolclinic",
    icon: FacebookIcon,
  },
];

/* =========================================
   TOP HEADER
========================================= */

export default function TopBar() {
  return (
    <div
      className="
        relative w-full
        bg-[#10475D]
        text-white
      "
    >
      <div
        className="
          mx-auto flex
          min-h-[36px]
          w-full max-w-[1360px]

          items-center justify-between
          gap-3

          px-5 py-0.5
          sm:px-7
          lg:px-9
        "
      >
        {/* =================================
            LEFT: CONTACT INFORMATION
        ================================== */}

        <div
          className="
            flex min-w-0
            items-center gap-4

            text-[11px]
            font-medium
            text-white/90

            lg:gap-5
          "
        >
          {/* Clinic location */}

          <span
            className="
              hidden items-center gap-1.5
              md:flex
            "
          >
            <MapPin
              size={13}
              strokeWidth={1.8}
              aria-hidden="true"
              className="text-white/80"
            />

            Panchsheel Enclave, New Delhi
          </span>

          {/* Divider */}

          <span
            aria-hidden="true"
            className="
              hidden h-3 w-px
              bg-white/25
              md:block
            "
          />

          {/* Phone number */}

          <a
            href="tel:+919999454200"
            className="
              flex items-center gap-1.5
              whitespace-nowrap

              transition-colors duration-200
              hover:text-[#8EDAFF]
            "
          >
            <Phone
              size={12}
              strokeWidth={1.8}
              aria-hidden="true"
            />

            +91 99994 54200
          </a>
        </div>

        {/* =================================
            RIGHT: SOCIAL MEDIA
        ================================== */}

        <nav
          aria-label="FitSol social media"
          className="
            flex shrink-0
            items-center gap-1

            sm:gap-2
          "
        >
          <span
            className="
              mr-2 hidden

              text-[11px]
              font-medium
              text-white/75

              sm:block
            "
          >
            Follow us
          </span>

          {socialLinks.map((social) => {
            const Icon = social.icon;

            const iconClass = `
              flex size-8
              shrink-0
              items-center justify-center

              rounded-full

              transition-all duration-300

              hover:-translate-y-0.5
              hover:scale-110
              hover:bg-white/10

              focus-visible:outline-2
              focus-visible:outline-white

              motion-reduce:transform-none
            `;

            if (!social.href) {
              return (
                <span
                  key={social.name}
                  title={social.name}
                  role="img"
                  aria-label={social.name}
                  className={iconClass}
                >
                  <Icon />
                </span>
              );
            }

            return (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`FitSol on ${social.name}`}
                title={social.name}
                className={iconClass}
              >
                <Icon />
              </a>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
