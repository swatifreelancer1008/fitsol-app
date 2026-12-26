import Image from "next/image";
import Link from "next/link";
import {
  ArrowUp,
  ArrowUpRight,
  CalendarDays,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";

/* =========================================
   FOOTER CONFIGURATION
========================================= */

const COPYRIGHT_YEAR = 2026;

const footerGroups = [
  {
    title: "Quick links",
    links: [
      { href: "/about", label: "About us" },
      { href: "/services", label: "Our services" },
      { href: "/wellness-program", label: "Wellness programs" },
      { href: "/testimonials", label: "Patient stories" },
      { href: "/fitsol-talk", label: "FitSol Talks" },
    ],
  },
  {
    title: "Our expertise",
    links: [
      { href: "/services", label: "Physiotherapy" },
      { href: "/services", label: "Pain management" },
      { href: "/services", label: "Sports rehabilitation" },
      { href: "/wellness-program", label: "Wellness programs" },
    ],
  },
];

const socialLinks = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/Fitsolclinic",
    background: "bg-[#1877F2]",
    shadow: "hover:shadow-[#1877F2]/40",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/fitsolclinic/",
    background:
      "bg-[radial-gradient(circle_at_30%_100%,#feda75_0%,#fa7e1e_25%,#d62976_50%,#962fbf_75%,#4f5bd5_100%)]",
    shadow: "hover:shadow-[#E1306C]/40",
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/channel/UCa042noHEPeF7Gvgrbuxs6Q/videos",
    background: "bg-[#FF0033]",
    shadow: "hover:shadow-[#FF0033]/40",
  },
] as const;

const directionsUrl =
  "https://www.google.com/maps/search/?api=1&query=FitSol+Clinic+A1-84A+Panchsheel+Enclave+New+Delhi+110017";

const focusStyles = `
  focus-visible:outline
  focus-visible:outline-2
  focus-visible:outline-offset-4
  focus-visible:outline-[#c6e4b5]
`;

const linkStyles = `
  text-[14px] leading-relaxed
  text-[#b8cfc0]
  transition-colors duration-200
  hover:text-white
  ${focusStyles}
`;

/* =========================================
   REUSABLE SECTION HEADING
========================================= */

function FooterHeading({
  title,
  centerOnMobile = false,
}: {
  title: string;
  centerOnMobile?: boolean;
}) {
  return (
    <div className="mb-4 sm:mb-5">
      <h3
        className={`
          ${centerOnMobile ? "text-center md:text-left" : ""}
          text-[12px] font-bold
          uppercase tracking-[0.13em]
          leading-relaxed text-[#f5f8f3]
          xl:text-[13px]
        `}
      >
        {title}
      </h3>

      <span
        aria-hidden="true"
        className={`
          ${centerOnMobile ? "mx-auto md:mx-0" : ""}
          mt-2.5 block h-[2px] w-6
          rounded-full
          bg-[linear-gradient(90deg,#b9df9e,#6aa98a)]
        `}
      />
    </div>
  );
}

/* =========================================
   SOCIAL MEDIA BRAND ICONS
========================================= */

type SocialName = (typeof socialLinks)[number]["name"];

function SocialIcon({ name }: { name: SocialName }) {
  switch (name) {
    case "Facebook":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className="h-5 w-5"
          aria-hidden="true"
        >
          <path d="M13.5 22v-9h3l.5-3.5h-3.5V7.3c0-1 .3-1.8 1.8-1.8H17V2.3a23 23 0 0 0-2.8-.3c-2.9 0-4.9 1.8-4.9 5v2.5H6V13h3.3v9h4.2Z" />
        </svg>
      );

    case "Instagram":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          className="h-5 w-5"
          aria-hidden="true"
        >
          <rect x="3" y="3" width="18" height="18" rx="5" />

          <circle cx="12" cy="12" r="4" />

          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );

    case "YouTube":
      return (
        <svg
          viewBox="0 0 24 24"
          className="h-[22px] w-[22px]"
          aria-hidden="true"
        >
          <rect x="2" y="5" width="20" height="14" rx="4" fill="white" />

          <path d="m10 9 5 3-5 3V9Z" fill="#FF0033" />
        </svg>
      );
  }
}

/* =========================================
   AURORA GRID BANNER PATTERN
========================================= */

function BannerPattern() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div
        className="
          absolute inset-0
          bg-[radial-gradient(ellipse_at_78%_20%,rgba(215,237,133,0.18),transparent_38%),radial-gradient(ellipse_at_100%_100%,rgba(88,184,177,0.18),transparent_42%)]
          opacity-50 sm:opacity-100
        "
      />

      <div
        className="
          absolute inset-y-0 right-0 hidden w-[72%] sm:block
          bg-[linear-gradient(rgba(222,246,220,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(222,246,220,0.04)_1px,transparent_1px)]
          bg-[size:36px_36px]
          opacity-50
          [mask-image:linear-gradient(90deg,transparent,black_45%)]
        "
      />

      <svg
        viewBox="0 0 420 420"
        fill="none"
        className="
          absolute -right-16 top-1/2 hidden
          h-[420px] w-[420px]
          -translate-y-1/2
          opacity-25
          sm:block
          md:opacity-40
        "
      >
        <circle cx="210" cy="210" r="82" stroke="#d5f0c7" />
        <circle cx="210" cy="210" r="122" stroke="#d5f0c7" />
        <circle cx="210" cy="210" r="162" stroke="#d5f0c7" />
        <circle cx="326" cy="104" r="4" fill="#d7ed85" />
      </svg>

      <div
        className="
          absolute inset-x-0 top-0 h-px
          bg-[linear-gradient(90deg,transparent,rgba(214,240,199,0.45),transparent)]
        "
      />
    </div>
  );
}

/* =========================================
   PREMIUM GRADIENT CONSULTATION BANNER
========================================= */

function ConsultationBanner() {
  return (
    <section
      aria-labelledby="footer-cta-heading"
      className="
        relative isolate overflow-hidden
        rounded-[18px]
        border border-white/[0.12]
        bg-[linear-gradient(115deg,#0f392b_0%,#1a6148_48%,#10474b_100%)]
        sm:bg-[linear-gradient(115deg,#174c39_0%,#247b60_48%,#15575c_100%)]
        px-5 py-5
        shadow-[0_8px_32px_rgba(0,0,0,0.12)]
        sm:px-7 sm:py-6
        lg:px-8 lg:py-6
        xl:px-10
      "
    >
      <BannerPattern />

      <div
        className="
          relative z-10
          flex flex-col items-start
          gap-5

          md:flex-row md:items-center
          md:justify-between
          lg:gap-8
        "
      >
        <div className="min-w-0">
          {/* Eyebrow label */}

          <div className="mb-2.5 flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="
                h-[2px] w-5 shrink-0
                rounded-full bg-[#c6e4b5]
              "
            />

            <span
              className="
                text-[10px] font-semibold
                uppercase tracking-[0.16em]
                text-[#d3edc4]
                sm:text-[11px]
              "
            >
              Your recovery starts here
            </span>
          </div>

          {/* CTA heading */}

          <h2
            id="footer-cta-heading"
            className="
              text-[clamp(1.65rem,2.7vw,2.4rem)]
              font-[700]
              leading-[1.15]
              tracking-[-0.035em]
              text-white
            "
          >
            Better movement.{" "}
            <span className="text-[#d1eebc]">Better living.</span>
          </h2>

          <p
            className="
              mt-2 max-w-[500px]
              text-[13px] leading-relaxed
              text-[#d3e5db]
              sm:text-sm
            "
          >
            Personalised care for every step of your recovery.
          </p>
        </div>

        {/* Consultation button */}

        <Link
          href="/contact"
          className={`
            group inline-flex
            min-h-[48px] w-full shrink-0
            items-center justify-center gap-2.5

            rounded-full
            border border-[#d7ed85]/30
            bg-[#123a32]
            px-6 py-3

            text-sm font-semibold text-[#eff6c2]

            shadow-[0_6px_22px_rgba(4,28,23,0.28)]

            transition-all duration-300
            hover:-translate-y-0.5
            hover:bg-[#1b5045]
            hover:text-white
            hover:shadow-[0_8px_26px_rgba(4,28,23,0.36)]

            motion-reduce:transform-none
            motion-reduce:transition-none

            sm:w-fit
            lg:px-7

            ${focusStyles}
          `}
        >
          <CalendarDays aria-hidden="true" className="h-4 w-4 shrink-0" />
          Book a consultation
          <ArrowUpRight
            aria-hidden="true"
            className="
              ml-1 h-4 w-4 shrink-0
              transition-transform duration-300
              group-hover:-translate-y-0.5
              group-hover:translate-x-0.5
              motion-reduce:transform-none
            "
          />
        </Link>
      </div>
    </section>
  );
}

/* =========================================
   BRAND INFORMATION AND SOCIAL LINKS
========================================= */

function FooterBrand() {
  return (
    <div
      className="
        col-span-full flex min-w-0 flex-col items-center text-center

        md:col-span-1
        md:items-start
        md:pr-4
        md:text-left

        lg:pr-6
        xl:pr-8
      "
    >
      {/* Original FitSol logo */}

      <Link
        href="/"
        aria-label="FitSol home"
        className={`
          mx-auto flex w-fit max-w-full
          items-center justify-center gap-3 text-center
          rounded-lg
          md:mx-0 md:justify-start md:text-left
          ${focusStyles}
        `}
      >
        <div
          className="
            flex h-[60px] w-[60px]
            shrink-0 items-center justify-center

            rounded-full bg-white p-1
            ring-4 ring-white/[0.07]

            sm:h-[64px] sm:w-[64px]
          "
        >
          <Image
            src="/fitsol-logo.png"
            alt="FitSol Clinic logo"
            width={56}
            height={56}
            className="
              h-full w-full object-contain
            "
          />
        </div>

        <div className="min-w-0 text-left">
          <p
            className="
              text-lg font-semibold
              leading-tight
              tracking-[-0.025em]
              text-white
            "
          >
            Dr. Tarun
          </p>

          <p
            className="
              mt-1 max-w-[230px]
              text-xs leading-[1.65]
              text-[#b8cfc0]
            "
          >
            Sports Medicine &amp; Rehabilitation Specialist
          </p>
        </div>
      </Link>

      {/* Brand description */}

      <p
        className="
          mt-4 w-full
          mx-auto text-center
          text-[14px]
          leading-[1.75]
          text-[#b8cfc0]
          md:mx-0 md:text-left
        "
      >
        Personalised physiotherapy and rehabilitation for a life in motion.
      </p>

      {/* Colourful circular social media icons */}

      <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5 md:justify-start">
        {socialLinks.map((social) => (
          <a
            key={social.name}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`FitSol on ${social.name} (opens in a new tab)`}
            title={social.name}
            className={`
              group flex h-8 w-8
              shrink-0 items-center justify-center
              rounded-full
              border border-white/10
              text-white
              shadow-[0_3px_10px_rgba(0,0,0,0.15)]
              transition-all duration-300
              hover:-translate-y-1
              hover:scale-105
              hover:shadow-lg
              motion-reduce:transform-none
              motion-reduce:transition-none
              ${social.background}
              ${social.shadow}
              ${focusStyles}
            `}
          >
            <SocialIcon name={social.name} />
          </a>
        ))}

        {/* Directions link */}

        <a
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Get directions to FitSol Clinic (opens in a new tab)"
          className={`
            group inline-flex min-h-10
            items-center gap-3 rounded-full
            border border-white/40
            bg-gradient-to-r from-[#c9e977] via-[#d7ed85] to-[#eff6c2]
            py-1 pl-1.5 pr-4
            shadow-[0_8px_24px_rgba(215,237,133,0.18)]
            text-[12px] font-semibold
            text-[#173d33]
            transition-all duration-200
            hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(215,237,133,0.28)]
            active:translate-y-0 active:scale-[0.98]
            motion-reduce:transform-none

            ${focusStyles}
          `}
        >
          <span
            aria-hidden="true"
            className="flex h-6 w-6 items-center justify-center rounded-full bg-[#173d33] text-[#d7ed85]"
          >
            <MapPin className="h-3 w-3" />
          </span>
          <span>Get directions</span>
          <ArrowUpRight
            aria-hidden="true"
            className=" ml-0.5 h-4 w-4 transition-transform duration-200
              group-hover:-translate-y-0.5 group-hover:translate-x-0.5
              motion-reduce:transform-none
            "
          />
        </a>
      </div>
    </div>
  );
}

/* =========================================
   FOOTER NAVIGATION COLUMNS
========================================= */

function FooterNavigation() {
  return (
    <>
      {footerGroups.map((group) => (
        <nav
          key={group.title}
          aria-label={group.title}
          className="
            min-w-0 text-center md:text-left

            lg:border-l
            lg:border-white/[0.09]
            lg:px-5

            xl:px-7
            2xl:px-8
          "
        >
          <FooterHeading title={group.title} centerOnMobile />

          <ul className="space-y-1">
            {group.links.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className={`
                    group inline-flex max-w-full
                    min-h-8 items-center gap-1.5
                    py-1

                    ${linkStyles}
                  `}
                >
                  <span>{item.label}</span>

                  <ArrowUpRight
                    aria-hidden="true"
                    className="
                      hidden h-3 w-3 shrink-0
                      -translate-x-1

                      text-[#c6e4b5]
                      opacity-0

                      transition-all duration-200

                      group-hover:translate-x-0
                      group-hover:opacity-100
                      group-focus-visible:opacity-100

                      motion-reduce:transform-none

                      xl:block
                    "
                  />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ))}
    </>
  );
}

/* =========================================
   CLINIC CONTACT INFORMATION
========================================= */

function FooterContact() {
  return (
    <div className=" col-span-full min-w-0 md:col-span-1 lg:border-l lg:border-white/[0.09] lg:pl-5 xl:pl-7 2xl:pl-8">
      <FooterHeading title="Visit our clinic" centerOnMobile />

      <address className="space-y-3 not-italic">
        {/* Clinic address */}

        <div className="flex flex-col items-center gap-1.5 text-center md:flex-row md:items-start md:gap-2.5 md:text-left">
          <MapPin
            aria-hidden="true"
            className="h-4 w-4 shrink-0 text-[#aad3f5] md:mt-0.5"
          />

          <div className="w-full min-w-0 text-[13px] leading-[1.7] text-[#b8cfc0] md:w-auto">
            <p className=" font-semibold text-[#aad3f5]">FitSol Clinic </p>
            <p>A1-84A, Panchsheel Enclave, New Delhi – 110017</p>
          </div>
        </div>

        {/* Phone numbers */}

        <div className="flex flex-col items-center gap-1.5 text-center md:flex-row md:items-start md:gap-2.5 md:text-left">
          <Phone
            aria-hidden="true"
            className="h-4 w-4 shrink-0 text-[#aad3f5] md:mt-0.5"
          />

          <div className="flex min-w-0 flex-col items-center gap-1 text-center md:items-start md:text-left">
            <div
              className="w-full min-w-0 text-[13px] leading-[1.7] text-[#b8cfc0] md:w-auto">
              <p className="font-semibold text-[#aad3f5]">
                Phone No.
              </p>
              <div className="flex flex-wrap justify-center gap-2 md:justify-start">
                <a href="tel:+919999454200" className={linkStyles}>
                  +91 99994 54200
                </a>
                <p> / </p>
                <a href="tel:+911149876450" className={linkStyles}>
                  +91 11 4987 6450
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Email address */}

        <div className="flex flex-col items-center gap-1.5 text-center md:flex-row md:items-start md:gap-2.5 md:text-left">
          <Mail
            aria-hidden="true"
            className="h-4 w-4 shrink-0 text-[#aad3f5] md:mt-0.5"
          />
          <div className="w-full min-w-0 text-[13px] leading-[1.7] text-[#b8cfc0] md:w-auto">
            <p className="font-semibold text-[#aad3f5]">  E-Mail Id </p>
            <a
              href="mailto:info@fitsol.in"
              className={`
                  ${linkStyles}
                  [overflow-wrap:anywhere]
                `}
            >
              info@fitsol.in
            </a>
          </div>
        </div>
      </address>


    </div>
  );
}

/* =========================================
   FADED FITSOL BACKGROUND WATERMARK
========================================= */

function FooterWatermark() {
  return (
    <div
      aria-hidden="true"
      className="
        pointer-events-none absolute inset-0
        select-none overflow-hidden
      "
    >
      <span
        className="
          absolute -bottom-2 left-1/2
          -translate-x-1/2 translate-y-[20%]

          whitespace-nowrap

          text-[clamp(8rem,25vw,24rem)]
          font-bold leading-[0.85]
          tracking-[-0.075em]

          text-white/[0.018]
          lg:text-white/[0.025]
        "
      >
        FitSol.
      </span>
    </div>
  );
}

/* =========================================
   COPYRIGHT AND BACK TO TOP
========================================= */

function FooterBottom() {
  return (
    <div
      className="
        relative z-10
        flex flex-wrap items-center
        justify-between gap-x-4 gap-y-1

        border-t border-white/[0.1]
        py-2.5
      "
    >
      <p
        className="
          text-[11px] leading-relaxed
          text-[#a5bdb0]
          sm:text-xs
        "
      >
        © {COPYRIGHT_YEAR} FitSol. All rights reserved.
      </p>

      <a
        href="#top"
        className={`
          group inline-flex min-h-10
          items-center gap-2

          text-xs text-[#b8cfc0]

          transition-colors duration-200
          hover:text-white

          ${focusStyles}
        `}
      >
        Back to top
        <span
          className="
            flex h-8 w-8
            items-center justify-center

            rounded-full
            border border-white/15
            bg-white/[0.04]

            transition-all duration-200

            group-hover:border-[#c6e4b5]
            group-hover:bg-[#c6e4b5]
            group-hover:text-[#102e26]

            motion-reduce:transition-none
          "
        >
          <ArrowUp aria-hidden="true" className="h-3.5 w-3.5" />
        </span>
      </a>
    </div>
  );
}

/* =========================================
   MAIN SITE FOOTER
========================================= */

export default function SiteFooter() {
  return (
    <footer
      className="
        relative isolate mt-auto
        w-full overflow-hidden

        bg-[#102e26]
        bg-[linear-gradient(145deg,#122f28_0%,#102e26_45%,#0b241e_100%)]

        text-[#edf2eb]
      "
    >
      {/* Subtle background lighting */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-0

          bg-[radial-gradient(ellipse_at_bottom_left,rgba(74,128,94,0.12),transparent_55%)]
        "
      />

      {/* Full-width background with balanced content */}

      <div
        className="
          relative mx-auto
          w-full max-w-[1440px]

          px-5 pt-5

          sm:px-8 sm:pt-6
          lg:px-10
          xl:px-14
          2xl:px-16
        "
      >
        <ConsultationBanner />

        <div className="relative isolate">
          <FooterWatermark />

          {/* Responsive four-column layout */}

          <div
            className="
              relative z-10
              grid grid-cols-2
              items-stretch

              gap-x-5 gap-y-7
              py-7

              max-[359px]:grid-cols-1

              md:gap-x-10
              md:gap-y-8

              lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.85fr)_minmax(0,1fr)_minmax(0,1.2fr)]

              lg:gap-x-0
              lg:gap-y-0
              lg:py-8
            "
          >
            <FooterBrand />

            <FooterNavigation />

            <FooterContact />
          </div>

          <FooterBottom />
        </div>
      </div>
    </footer>
  );
}
