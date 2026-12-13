
import Image from "next/image";
import Link from "next/link";

import {
  ArrowDown,
  ArrowUpRight,
  ChevronRight,
} from "lucide-react";

export default function OrthoHero() {
  return (
    <section
      aria-labelledby="ortho-hero-heading"
      className="
        relative isolate
        overflow-hidden
        bg-[#f4f6f0]
      "
    >
      {/* =========================================
          FULL WIDTH BACKGROUND
      ========================================= */}

      <HeroBackground />

      {/* =========================================
          SHARED WEBSITE CONTAINER
      ========================================= */}

      <div
        className="
          relative z-10
          mx-auto w-full max-w-[1600px]

          px-5
          sm:px-10
          lg:px-16
          xl:px-[6%]

          pb-5 pt-4
          sm:pb-6 sm:pt-5
          lg:pb-7 lg:pt-6
        "
      >
        {/* =========================================
            BREADCRUMB
        ========================================= */}

        <nav
          aria-label="Breadcrumb"
          className="
            flex flex-wrap items-center
            gap-x-2 gap-y-1

            border-b border-[#10475D]/10

            pb-4
            sm:pb-5

            text-[10px]
            sm:text-[12px]
          "
        >
          <Link
            href="/"
            className="
              text-[#607B7C]
              transition-colors
              hover:text-[#087F91]
            "
          >
            Home
          </Link>

          <ChevronRight
            size={12}
            strokeWidth={1.5}
            className="text-[#91AAA5]"
            aria-hidden="true"
          />

          <span className="text-[#607B7C]">
            Services
          </span>

          <ChevronRight
            size={12}
            strokeWidth={1.5}
            className="text-[#91AAA5]"
            aria-hidden="true"
          />

          <span
            aria-current="page"
            className="font-medium text-[#10475D]"
          >
            Orthopaedic Rehabilitation
          </span>
        </nav>

        {/* =========================================
            MAIN HERO GRID
        ========================================= */}

        <div
          className="
            relative grid items-center

            gap-2
            pt-6

            sm:gap-5 sm:pt-7

            md:grid-cols-[1.12fr_0.88fr]
            md:gap-0
            md:pt-5

            lg:grid-cols-[1.08fr_0.92fr]
            lg:pt-6
          "
        >
          {/* =========================================
              LEFT: EDITORIAL TYPOGRAPHY
          ========================================= */}

          <div
            className="
              relative z-20 min-w-0

              text-center
              md:text-left

              md:py-7
              lg:py-9
              xl:py-12
            "
          >
            {/* EYEBROW */}

            <div
              className="
                flex items-center justify-center
                gap-3

                md:justify-start
              "
            >
              <span
                aria-hidden="true"
                className="
                  h-[2px] w-7

                  bg-gradient-to-r
                  from-[#149DDB]
                  to-[#16A34A]

                  sm:w-9
                "
              />

              <span
                className="
                  text-[9px]
                  font-semibold uppercase
                  tracking-[0.19em]
                  text-[#087F91]

                  sm:text-[10px]
                  lg:text-[11px]
                "
              >
                FitSol - Restoring Movement
              </span>
            </div>

            {/* =========================================
                MAIN HERO HEADING
            ========================================= */}

            <h1
                id="ortho-hero-heading"
                className="
                    mt-6
                    uppercase
                    leading-[0.98]
                    sm:mt-8
                    md:mt-7
                    lg:mt-9
                "
                >
                {/* GRADIENT FIRST LINE */}

                <span
                    className="
                    mx-auto block w-fit
                    whitespace-nowrap

                    font-extrabold
                    tracking-[-0.055em]

                    bg-gradient-to-r
                    from-[#149DDB]
                    via-[#089B92]
                    to-[#16A34A]

                    bg-clip-text
                    text-transparent

                    text-[clamp(29px,9vw,64px)]

                    md:mx-0
                    md:text-[clamp(35px,5.15vw,82px)]
                    lg:text-[clamp(50px,5.35vw,86px)]
                    xl:text-[clamp(65px,5.65vw,94px)]
                    "
                >
                    Orthopaedic
                </span>

                {/* CLEAN OUTLINED SECOND LINE */}

                <span
                    className="
                    mt-2 block
                    whitespace-nowrap

                    font-semibold
                    tracking-[-0.035em]
                    text-transparent

                    text-[clamp(26px,7.8vw,58px)]

                    sm:mt-3
                                
                    md:text-[clamp(31px,4.65vw,72px)]
                    lg:text-[clamp(44px,4.85vw,80px)]
                    xl:text-[clamp(58px,5.15vw,86px)]
                    "
                    style={{
                    fontFamily: "Arial, Helvetica, sans-serif",
                    WebkitTextStroke: "1.2px #087F91",
                    fontWeight: 600,
                    }}
                >
                    Rehabilitation
                </span>
                </h1>   

            {/* EDITORIAL SUBHEADING */}

            <p
              className="
                mt-5

                font-serif italic
                font-medium
                leading-[1.2]
                tracking-[-0.045em]
                text-[#10475D]

                text-[23px]

                sm:mt-6 sm:text-[30px]
                md:text-[26px]
                lg:mt-7 lg:text-[34px]
                xl:text-[39px]
              "
            >
              Rediscover the freedom to move.
            </p>

            {/* DESCRIPTION */}

            <p
              className="
                mx-auto mt-3
                max-w-[440px]

                text-[13px]
                leading-[1.8]
                text-[#526F75]

                sm:text-[14px]

                md:mx-0
                md:max-w-[370px]

                lg:mt-4
                lg:max-w-[440px]
                lg:text-[15px]
              "
            >
              Specialist-led orthopaedic rehabilitation
              and personalised recovery care to support
              mobility, strength and everyday function
              in South Delhi.
            </p>

            {/* CONSULTATION BUTTON */}

            <div
              className="
                mt-5
                flex justify-center

                sm:mt-6
                md:justify-start
                lg:mt-7
              "
            >
              <Link
                href="/contact"
                className="
                  group inline-flex
                  min-h-[46px]
                  items-center justify-center
                  gap-5

                  rounded-full
                  bg-[#10475D]

                  px-6
                  text-[12px]
                  font-semibold
                  text-white

                  shadow-[0_8px_24px_rgba(16,71,93,0.12)]

                  transition-all
                  duration-300

                  hover:bg-[#087F91]
                  hover:shadow-[0_10px_28px_rgba(8,127,145,0.18)]

                  focus-visible:outline-none
                  focus-visible:ring-2
                  focus-visible:ring-[#149DDB]
                  focus-visible:ring-offset-4

                  sm:min-h-[49px]
                  sm:px-7
                  sm:text-[13px]
                "
              >
                Book a consultation

                <ArrowUpRight
                  size={16}
                  strokeWidth={1.7}
                  aria-hidden="true"
                  className="
                    transition-transform
                    duration-300

                    group-hover:-translate-y-0.5
                    group-hover:translate-x-0.5

                    motion-reduce:transform-none
                  "
                />
              </Link>
            </div>
          </div>

          {/* =========================================
              RIGHT: HUMAN ANATOMY COMPOSITION
          ========================================= */}

          <div
            className="
              relative isolate min-w-0

              mx-auto w-full
              max-w-[520px]

              h-[330px]

              min-[390px]:h-[365px]

              sm:h-[440px]
              sm:max-w-[580px]

              md:mx-0
              md:h-[440px]
              md:max-w-none

              lg:h-[510px]
              xl:h-[560px]
              2xl:h-[590px]
            "
          >
            {/* BACKGROUND GRADIENT FIGURES */}

            <AnatomyShapes />

            {/* TOP RIGHT ANATOMY LABEL */}

            <div
              className="
                absolute right-0 top-3
                z-20

                hidden items-center gap-2

                sm:flex
                md:top-2
                lg:top-4
              "
            >
              <span
                className="
                  h-1.5 w-1.5 rounded-full
                  bg-[#149DDB]
                "
              />

              <span
                className="
                  text-[9px]
                  font-semibold uppercase
                  tracking-[0.17em]
                  text-[#087F91]
                "
              >
                Musculoskeletal Science
              </span>
            </div>

            {/* ANATOMICAL REFERENCE FRAME */}

            <div
              aria-hidden="true"
              className="
                pointer-events-none
                absolute inset-x-[12%]
                inset-y-[14%]
                z-0
              "
            >
              <span
                className="
                  absolute left-0 top-0
                  h-6 w-6
                  border-l border-t
                  border-[#087F91]/20
                "
              />

              <span
                className="
                  absolute right-0 top-0
                  h-6 w-6
                  border-r border-t
                  border-[#087F91]/20
                "
              />

              <span
                className="
                  absolute bottom-0 left-0
                  h-6 w-6
                  border-b border-l
                  border-[#087F91]/20
                "
              />

              <span
                className="
                  absolute bottom-0 right-0
                  h-6 w-6
                  border-b border-r
                  border-[#087F91]/20
                "
              />
            </div>

            {/* =========================================
                TRANSPARENT HUMAN ANATOMY IMAGE
            ========================================= */}

            <div
              className="
                absolute z-10

                inset-x-0
                top-4 bottom-4

                sm:inset-x-3
                sm:top-6 sm:bottom-5

                md:inset-x-0
                md:top-5 md:bottom-5

                lg:top-7 lg:bottom-6
              "
            >
              <Image
                src="/services/orthopedic-hero.png"
                alt="Human musculoskeletal anatomy illustrating the spine, hip, knee and shoulder joints for orthopaedic rehabilitation"
                fill
                priority
                sizes="
                  (max-width: 767px) 90vw,
                  (max-width: 1023px) 44vw,
                  46vw
                "
                className="
                  pointer-events-none
                  select-none

                  object-contain
                  object-center

                  drop-shadow-[0_16px_24px_rgba(16,71,93,0.09)]
                "
              />
            </div>

            {/* SUBTLE GROUND SHADOW */}

            <div
              aria-hidden="true"
              className="
                pointer-events-none
                absolute bottom-[5%]
                left-1/2

                h-5 w-[55%]
                -translate-x-1/2

                rounded-[100%]
                bg-[#10475D]/[0.08]
                blur-xl
              "
            />

            {/* BOTTOM RIGHT REFERENCE */}

            <div
              className="
                absolute bottom-0 right-0
                z-20

                hidden
                sm:block
              "
            >
              <span
                className="
                  block
                  text-[9px]
                  font-medium uppercase
                  tracking-[0.16em]
                  text-[#087F91]
                "
              >
                01 / Human Mobility
              </span>

              <span
                aria-hidden="true"
                className="
                  mt-2 block
                  h-px w-full

                  bg-gradient-to-r
                  from-transparent
                  via-[#149DDB]
                  to-[#16A34A]
                "
              />
            </div>
          </div>
        </div>

        {/* =========================================
            BOTTOM EDITORIAL STRIP
        ========================================= */}

        <div
          className="
            relative z-20

            mt-2
            flex flex-wrap items-center
            justify-center

            gap-x-5 gap-y-3

            border-t border-[#10475D]/10
            pt-4

            sm:justify-between
            sm:pt-5

            lg:mt-3
          "
        >
          <div
            className="
              flex flex-wrap items-center
              justify-center
              gap-2.5

              sm:justify-start
              sm:gap-3
            "
          >
            <span
              className="
                h-1.5 w-1.5 rounded-full
                bg-[#16A34A]
              "
            />

            {[
              "Mobility",
              "Strength",
              "Independence",
            ].map((item, index) => (
              <div
                key={item}
                className="flex items-center gap-2.5 sm:gap-3"
              >
                {index > 0 && (
                  <span
                    aria-hidden="true"
                    className="text-[10px] text-[#089B92]"
                  >
                    /
                  </span>
                )}

                <span
                  className="
                    text-[9px]
                    font-medium uppercase
                    tracking-[0.13em]
                    text-[#52727D]

                    sm:text-[10px]
                    lg:text-[11px]
                  "
                >
                  {item}
                </span>
              </div>
            ))}
          </div>

          {/* EXPLORE NEXT SECTION */}

          <a
            href="#ortho-overview"
            className="
              group hidden items-center gap-3

              text-[10px]
              font-semibold uppercase
              tracking-[0.13em]
              text-[#10475D]

              sm:inline-flex
            "
          >
            Explore

            <span
              className="
                flex h-9 w-9
                items-center justify-center

                rounded-full
                border border-[#10475D]/15

                transition-colors duration-300

                group-hover:border-[#10475D]
                group-hover:bg-[#10475D]
                group-hover:text-white
              "
            >
              <ArrowDown
                size={15}
                strokeWidth={1.6}
                aria-hidden="true"
              />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

/* =========================================
   FULL WIDTH HERO BACKGROUND
========================================= */

function HeroBackground() {
  return (
    <div
      aria-hidden="true"
      className="
        pointer-events-none
        absolute inset-0
        -z-10 overflow-hidden
      "
    >
      {/* PRIMARY LIGHT GRADIENT */}

      <div
        className="
          absolute inset-0
          bg-[linear-gradient(115deg,#F5F6F0_0%,#F1F7F5_42%,#E0F0F3_75%,#E2F1E6_100%)]
        "
      />

      {/* BLUE AMBIENT LIGHT */}

      <div
        className="
          absolute -right-[8%] -top-[35%]

          h-[650px] w-[650px]

          rounded-full
          bg-[#149DDB]/[0.09]
          blur-[150px]
        "
      />

      {/* GREEN AMBIENT LIGHT */}

      <div
        className="
          absolute -right-[12%] bottom-[-35%]

          h-[600px] w-[600px]

          rounded-full
          bg-[#16A34A]/[0.07]
          blur-[140px]
        "
      />

      {/* SOFT LEFT HIGHLIGHT */}

      <div
        className="
          absolute -left-[15%] top-[15%]

          h-[500px] w-[500px]

          rounded-full
          bg-white/60
          blur-[120px]
        "
      />

      {/* SEAMLESS TRANSITION TO NEXT SECTION */}

      <div
        className="
          absolute inset-x-0 bottom-0

          h-[110px]
          sm:h-[140px]
          lg:h-[170px]

          bg-[linear-gradient(to_bottom,rgba(245,243,235,0)_0%,#f5f3eb_100%)]
        "
      />
    </div>
  );
}

/* =========================================
   LAYERED ANATOMICAL BACKGROUND FIGURES
========================================= */

function AnatomyShapes() {
  return (
    <div
      aria-hidden="true"
      className="
        pointer-events-none
        absolute inset-0
        overflow-hidden
      "
    >
      {/* BLUE ORGANIC FIGURE */}

      <div
        className="
          absolute

          left-[8%] top-[8%]
          h-[82%] w-[77%]

          -rotate-[22deg]

          rounded-[46%_54%_63%_37%/44%_39%_61%_56%]

          bg-[linear-gradient(145deg,rgba(20,157,219,0.18),rgba(20,157,219,0.025))]
        "
      />

      {/* TEAL ORGANIC FIGURE */}

      <div
        className="
          absolute

          left-[18%] top-[7%]
          h-[85%] w-[73%]

          rotate-[18deg]

          rounded-[58%_42%_39%_61%/46%_58%_42%_54%]

          bg-[linear-gradient(160deg,rgba(8,155,146,0.13),rgba(8,155,146,0.025))]
        "
      />

      {/* GREEN ORGANIC FIGURE */}

      <div
        className="
          absolute

          right-[2%] top-[15%]
          h-[74%] w-[65%]

          rotate-[28deg]

          rounded-[48%_52%_60%_40%/58%_42%_58%_42%]

          bg-[linear-gradient(155deg,rgba(22,163,74,0.12),rgba(22,163,74,0.015))]
        "
      />

      {/* SOFT INNER ILLUMINATION */}

      <div
        className="
          absolute
          left-[24%] top-[18%]

          h-[65%] w-[55%]

          rounded-full
          bg-white/25
          blur-[55px]
        "
      />

      {/* FADED ANATOMICAL CONTOURS */}

      <svg
        viewBox="0 0 600 600"
        fill="none"
        preserveAspectRatio="xMidYMid meet"
        className="
          absolute inset-0
          h-full w-full
        "
      >
        <ellipse
          cx="300"
          cy="300"
          rx="215"
          ry="255"
          transform="rotate(-18 300 300)"
          stroke="#FFFFFF"
          strokeOpacity="0.45"
          strokeWidth="1"
        />

        <ellipse
          cx="300"
          cy="300"
          rx="240"
          ry="270"
          transform="rotate(18 300 300)"
          stroke="#087F91"
          strokeOpacity="0.055"
          strokeWidth="1"
        />

        <ellipse
          cx="300"
          cy="300"
          rx="180"
          ry="225"
          transform="rotate(-18 300 300)"
          stroke="#FFFFFF"
          strokeOpacity="0.28"
          strokeWidth="1"
        />

        {/* FADED HORIZONTAL REFERENCE LINES */}

        <path
          d="M60 180 H540"
          stroke="#087F91"
          strokeOpacity="0.045"
          strokeDasharray="3 8"
        />

        <path
          d="M60 300 H540"
          stroke="#087F91"
          strokeOpacity="0.045"
          strokeDasharray="3 8"
        />

        <path
          d="M60 420 H540"
          stroke="#087F91"
          strokeOpacity="0.045"
          strokeDasharray="3 8"
        />

        <path
          d="M300 50 V550"
          stroke="#087F91"
          strokeOpacity="0.05"
          strokeDasharray="3 8"
        />
      </svg>
    </div>
  );
}
