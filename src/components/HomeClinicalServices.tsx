
import Image from "next/image";
import Link from "next/link";

import {
  Activity,
  Bone,
  ArrowUpRight,
  ShieldCheck,
} from "lucide-react";

/* ============================================
   CLINICAL SERVICES
============================================ */

const services = [
  {
    number: "01",
    category: "Recovery & performance",
    title: "Sports Medicine.",
    tagline: "Recover. Perform. Excel.",
    description: "One-on-one care for fresh sports injuries, overuse pain, injury prevention, and safe return-to-play plans for athletes at every level.",
    href: "/services/sports-medicine",
    image: "/sports-medicine.png",
    imageAlt: "Athlete demonstrating dynamic movement",
    icon: Activity,
    dark: true,
    linkLabel: "Explore sports medicine",
  },
  {
    number: "02",
    category: "Mobility & independence",
    title: "Orthopaedic Rehabilitation.",
    tagline: "Restore. Rebuild. Rediscover.",
    description: "Guided rehab for joint pain, post-surgery recovery, stiffness, and everyday injuries-so you can walk, lift, and move with confidence again.",
    href: "/services/orthopaedic-rehabilitation",
    image: "/orthopaedic-rehabilitation.png",
    imageAlt: "Illustration of functional rehabilitation movement",
    icon: Bone,
    dark: false,
    linkLabel: "Explore rehabilitation",
  },
];

/* ============================================
   MAIN COMPONENT
============================================ */

export default function HomeClinicalServices() {
  return (
    <section
      id="clinical-services"
      aria-labelledby="clinical-services-heading"
      className="
        relative isolate overflow-hidden
        scroll-mt-28
        bg-[#f4f6f0]
      "
    >
      <div
        className="
          mx-auto w-full max-w-[1600px]

          px-5 sm:px-10 lg:px-16 xl:px-[6%]

          py-6 sm:py-8 lg:py-9
        "
      >
        {/* =====================================
            SECTION HEADER
        ===================================== */}

        <div
          className="
            grid items-end gap-3

            md:grid-cols-[1.1fr_0.9fr]
            md:gap-8 lg:gap-14
          "
        >
          <div>
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="
                  h-[2px] w-8
                  bg-gradient-to-r
                  from-[#149DDB]
                  to-[#16A34A]
                "
              />

              <span
                className="
                  text-[9px] font-semibold
                  uppercase tracking-[0.16em]
                  text-[#087F91]

                  sm:text-[10px]
                "
              >
                HOW WE HELP
              </span>
            </div>

            <h2
              id="clinical-services-heading"
              className="
                mt-3

                text-[32px] font-medium
                leading-[1.06]
                tracking-[-0.055em]
                text-[#10475D]

                sm:text-[39px]
                lg:text-[46px]
                xl:text-[52px]
              "
            >
              Clear answers.

              <span
                className="
                  block
                  bg-gradient-to-r
                  from-[#087FA8]
                  via-[#089B92]
                  to-[#168344]

                  bg-clip-text
                  font-serif italic
                  text-transparent
                "
              >
                Focused recovery.
              </span>
            </h2>
          </div>

          <p
            className="
              max-w-[490px]

              text-[13px] leading-[1.85]
              text-[#526F75]

              sm:text-[14px]
              md:justify-self-end
              lg:pb-1
            "
          >
            Discover specialist-led sports medicine and
            orthopaedic rehabilitation in South Delhi,
            combining clinical expertise with personalised
            care to support recovery, mobility and
            physical performance.
          </p>
        </div>

        {/* =====================================
            SUBTLE SECTION DIVIDER
        ===================================== */}

        <div
          aria-hidden="true"
          className="
            relative mt-5 h-px
            bg-[#10475D]/10
            sm:mt-6
          "
        >
          <span
            className="
              absolute left-0 top-0
              h-[2px] w-14

              bg-gradient-to-r
              from-[#149DDB]
              to-[#16A34A]
            "
          />
        </div>

        {/* =====================================
            SERVICE CARDS
        ===================================== */}

        <div
          className="
            mt-4 grid grid-cols-1 gap-3

            md:grid-cols-2
            md:gap-3
            lg:gap-4
          "
        >
          {services.map((service) => {
            const Icon = service.icon;
            const isDark = service.dark;

            return (
              <Link
                key={service.href}
                href={service.href}
                aria-label={service.linkLabel}
                className={`
                  group relative isolate
                  block min-w-0 overflow-hidden

                  min-h-[280px]
                  sm:min-h-[285px]
                  md:min-h-[300px]
                  lg:min-h-[295px]
                  xl:min-h-[320px]

                  rounded-[18px]
                  sm:rounded-[22px]

                  transition-shadow
                  duration-500

                  focus-visible:outline-none
                  focus-visible:ring-2
                  focus-visible:ring-[#149DDB]
                  focus-visible:ring-offset-4

                  ${
                    isDark
                      ? `
                        bg-[linear-gradient(125deg,#092C36_0%,#10475D_48%,#087F91_100%)]
                        hover:shadow-[0_12px_35px_rgba(16,71,93,0.18)]
                      `
                      : `
                        bg-[linear-gradient(125deg,#F0F7EC_0%,#DDEFE3_48%,#B9E0CF_100%)]
                        hover:shadow-[0_12px_35px_rgba(22,115,68,0.13)]
                      `
                  }
                `}
              >
                {/* DECORATIVE BACKGROUND */}

                <CardDecoration dark={isDark} />

                {/* =================================
                    SERVICE IMAGE
                ================================= */}

                <div
                  className="
                    pointer-events-none
                    absolute inset-y-0 right-0

                    w-[55%]
                    sm:w-[53%]
                    md:w-[49%]
                    lg:w-[53%]

                    overflow-hidden
                  "
                >
                  <div
                    className="
                      absolute inset-0

                      transition-transform
                      duration-[900ms]
                      ease-[cubic-bezier(0.22,1,0.36,1)]

                      group-hover:scale-[1.06]
                      group-hover:-translate-x-1

                      motion-reduce:transform-none
                      motion-reduce:transition-none
                    "
                  >
                    <Image
                      src={service.image}
                      alt={service.imageAlt}
                      fill
                      loading={
                        service.image === "/sports-medicine.png"
                          ? "eager"
                          : "lazy"
                      }
                      sizes="
                        (max-width: 767px) 50vw,
                        26vw
                      "
                      className="
                        select-none
                        object-contain
                        object-right-bottom

                        drop-shadow-[0_10px_15px_rgba(16,71,93,0.10)]
                      "
                    />
                  </div>
                </div>

                {/* IMAGE AND CONTENT BLENDING */}

                <div
                  aria-hidden="true"
                  className={`
                    pointer-events-none
                    absolute inset-0

                    ${
                      isDark
                        ? "bg-[linear-gradient(90deg,#092C36_0%,#10475D_32%,#10475D80_48%,transparent_72%)]"
                        : "bg-[linear-gradient(90deg,#F0F7EC_0%,#E5F2E7_32%,#E5F2E780_48%,transparent_72%)]"
                    }
                  `}
                />

                {/* =================================
                    CARD NUMBER
                ================================= */}

                <span
                  className={`
                    absolute right-4 top-4

                    text-[10px] font-medium
                    tabular-nums tracking-[0.12em]

                    sm:right-5 sm:top-5

                    ${
                      isDark
                        ? "text-[#B8E3E9]"
                        : "text-[#477C65]"
                    }
                  `}
                >
                  {service.number} / 02
                </span>

                {/* =================================
                    SERVICE CONTENT
                ================================= */}

                <div
                  className="
                    relative z-10
                    flex min-h-[280px]
                    w-[69%] flex-col

                    p-4
                    sm:min-h-[285px] sm:p-5
                    md:min-h-[300px] md:w-[72%]
                    lg:min-h-[295px] lg:w-[67%] lg:p-6
                    xl:min-h-[320px] xl:p-7
                  "
                >
                  {/* ICON AND CATEGORY */}

                  <div
                    className="
                      flex flex-wrap
                      items-center gap-2.5
                    "
                  >
                    <span
                      className={`
                        flex h-10 w-10
                        shrink-0 items-center
                        justify-center

                        rounded-[11px] border

                        sm:h-11 sm:w-11

                        ${
                          isDark
                            ? "border-white/15 bg-white/10 text-[#B5E6F5]"
                            : "border-white/70 bg-white/65 text-[#167344]"
                        }
                      `}
                    >
                      <Icon
                        size={21}
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                    </span>

                    <span
                      className={`
                        text-[8px] font-medium
                        uppercase tracking-[0.12em]

                        sm:text-[9px]

                        ${
                          isDark
                            ? "text-[#B8E3E9]"
                            : "text-[#39765B]"
                        }
                      `}
                    >
                      {service.category}
                    </span>
                  </div>

                  {/* SERVICE TITLE */}

                  <h3
                    className={`
                      mt-4

                      text-[20px]
                      font-medium
                      leading-[1.04]
                      tracking-[-0.05em]

                      sm:text-[26px]
                      md:text-[22px]
                      lg:text-[28px]
                      xl:text-[30px]

                      ${
                        isDark
                          ? "text-white"
                          : "text-[#10483C]"
                      }
                    `}
                  >
                    {service.title}
                  </h3>

                  {/* EDITORIAL TAGLINE */}

                  <p
                    className={`
                      mt-2

                      font-serif text-[16px]
                      italic leading-snug

                      sm:text-[18px]
                      lg:text-[20px]

                      ${
                        isDark
                          ? "text-[#A9E2F6]"
                          : "text-[#167344]"
                      }
                    `}
                  >
                    {service.tagline}
                  </p>

                  {/* DESCRIPTION */}

                  <p
                    className={`
                      mt-3 max-w-[290px]

                      text-[11px]
                      leading-[1.75]

                      sm:text-[12px]
                      xl:text-[13px]

                      ${
                        isDark
                          ? "text-[#D0E5E9]"
                          : "text-[#45695B]"
                      }
                    `}
                  >
                    {service.description}
                  </p>

                  {/* CARD LINK */}

                  <div
                    className="
                      mt-auto flex items-center
                      gap-2 pt-5
                    "
                  >
                    <span
                      className={`
                        text-[11px] font-semibold
                        sm:text-[12px]

                        ${
                          isDark
                            ? "text-white"
                            : "text-[#10483C]"
                        }
                      `}
                    >
                      {service.linkLabel}
                    </span>

                    <span
                      className={`
                        flex h-8 w-8 shrink-0
                        items-center justify-center

                        rounded-full border

                        transition-[transform,background-color,color]
                        duration-500

                        group-hover:-translate-y-0.5
                        group-hover:translate-x-1

                        motion-reduce:transform-none
                        motion-reduce:transition-none

                        ${
                          isDark
                            ? "border-white/30 bg-white/10 text-white group-hover:bg-white group-hover:text-[#10475D]"
                            : "border-[#10483C]/15 bg-white/60 text-[#10483C] group-hover:bg-[#10483C] group-hover:text-white"
                        }
                      `}
                    >
                      <ArrowUpRight
                        size={15}
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </div>

                {/* ANIMATED BOTTOM ACCENT */}

                <span
                  aria-hidden="true"
                  className="
                    pointer-events-none
                    absolute inset-x-0 bottom-0

                    h-[3px] origin-left scale-x-0

                    bg-gradient-to-r
                    from-[#149DDB]
                    via-[#089B92]
                    to-[#16A34A]

                    transition-transform
                    duration-700

                    group-hover:scale-x-100
                    group-focus-visible:scale-x-100

                    motion-reduce:transition-none
                  "
                />
              </Link>
            );
          })}
        </div>

        {/* =====================================
            COMPACT SECTION FOOTER
        ===================================== */}

        <div
          className="
            mt-3.5 flex flex-wrap
            items-center justify-between
            gap-x-4 gap-y-2

            px-0.5 sm:mt-4
          "
        >
          <div className="flex items-center gap-2">
            <ShieldCheck
              size={15}
              strokeWidth={1.65}
              aria-hidden="true"
              className="shrink-0 text-[#087F91]"
            />

            <p
              className="
                text-[10px]
                leading-relaxed
                text-[#607B7C]

                sm:text-[11px]
              "
            >
              Specialist-led care. Personalised recovery.
            </p>
          </div>

          <Link
            href="/contact"
            className="
              group inline-flex
              min-h-10 items-center gap-2

              text-[11px] font-semibold
              text-[#10475D]

              transition-colors duration-300
              hover:text-[#089B92]

              focus-visible:outline-none
              focus-visible:ring-2
              focus-visible:ring-[#149DDB]

              sm:text-[12px]
            "
          >
            Book a consultation

            <ArrowUpRight
              size={15}
              strokeWidth={1.7}
              aria-hidden="true"
              className="
                transition-transform duration-300

                group-hover:-translate-y-0.5
                group-hover:translate-x-0.5

                motion-reduce:transform-none
              "
            />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ============================================
   ARCHITECTURAL CARD DECORATION
============================================ */

function CardDecoration({
  dark,
}: {
  dark: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className="
        pointer-events-none
        absolute inset-0 -z-10
        overflow-hidden
      "
    >
      {/* SOFT AMBIENT LIGHT */}

      <div
        className={`
          absolute -right-16 -top-20
          h-[280px] w-[280px]
          rounded-full blur-[65px]

          ${
            dark
              ? "bg-[#149DDB]/20"
              : "bg-[#16A34A]/10"
          }
        `}
      />

      {/* FADED CONCENTRIC RINGS */}

      <svg
        viewBox="0 0 400 400"
        fill="none"
        className="
          absolute -bottom-24 -right-24
          h-[390px] w-[390px]

          transition-transform
          duration-[1200ms]
          ease-out

          group-hover:scale-110

          motion-reduce:transform-none
          motion-reduce:transition-none
        "
      >
        {[90, 120, 150, 180].map((radius) => (
          <circle
            key={radius}
            cx="200"
            cy="200"
            r={radius}
            stroke={dark ? "#B8E3E9" : "#167344"}
            strokeWidth="0.8"
            opacity={dark ? "0.13" : "0.09"}
          />
        ))}
      </svg>

      {/* ARCHITECTURAL DIAGONALS */}

      <div
        className={`
          absolute -right-16 -top-28
          h-[520px] w-[130px]
          rotate-[35deg]

          ${
            dark
              ? "bg-white/[0.025]"
              : "bg-white/20"
          }
        `}
      />

      <div
        className={`
          absolute right-20 -top-28
          h-[520px] w-[65px]
          rotate-[35deg]

          ${
            dark
              ? "bg-white/[0.018]"
              : "bg-white/15"
          }
        `}
      />
    </div>
  );
}
