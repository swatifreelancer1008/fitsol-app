
import Image from "next/image";
import Link from "next/link";

export default function SportsHero() {
  return (
    <section
      id="sports-medicine-hero"
      aria-labelledby="sports-medicine-heading"
      className="fitsol-sports-hero relative isolate w-full overflow-hidden bg-[#f4f6f0]"
    >
      {/* =========================================
          01. FULL-WIDTH BACKGROUND
      ========================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {/* Base background */}

        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(115deg, #f4f6f0 0%, #f2f7f4 35%, #e7f3f6 72%, #e3f1e7 100%)",
          }}
        />

        {/* Blue ambient lighting */}

        <div
          className="
            absolute -right-[12%] -top-[45%]
            h-[650px] w-[650px]
            rounded-full bg-[#149DDB]/10
            blur-[130px]
            lg:h-[850px] lg:w-[850px]
          "
        />

        {/* Green ambient lighting */}

        <div
          className="
            absolute -bottom-[45%] right-[5%]
            h-[550px] w-[550px]
            rounded-full bg-[#16A34A]/10
            blur-[130px]
          "
        />

        {/* Soft light behind typography */}

        <div
          className="
            absolute -left-[10%] top-0
            h-[500px] w-[65%]
            rounded-full bg-white/40
            blur-[100px]
          "
        />

        {/* Seamless transition to next section */}

        <div
          className="
            absolute inset-x-0 bottom-0
            h-[100px] sm:h-[130px] lg:h-[150px]
          "
          style={{
            background:
              "linear-gradient(to bottom, transparent, #f5f3eb)",
          }}
        />
      </div>

      {/* =========================================
          02. SHARED WEBSITE CONTAINER
      ========================================== */}

      <div
        className="
          relative z-10 mx-auto w-full
          max-w-[1600px]
          px-5 sm:px-10 lg:px-16 xl:px-[6%]
          pt-4 sm:pt-5 lg:pt-6
        "
      >
        {/* BREADCRUMB */}

        <nav
          aria-label="Breadcrumb"
          className="
            flex flex-wrap items-center
            gap-x-2 gap-y-1
            text-[11px] font-medium
            text-[#637B78]
            sm:text-[12px]
          "
        >
          <Link
            href="/"
            className="transition-colors hover:text-[#087F91]"
          >
            Home
          </Link>

          <span
            aria-hidden="true"
            className="text-[#9AB0AA]"
          >
            &#8250;
          </span>

          <span
            aria-current="page"
            className="text-[#10475D]"
          >
            Sports Medicine &amp; Orthopaedic Rehabilitation
          </span>
        </nav>

        {/* Top editorial divider */}

        <div
          aria-hidden="true"
          className="
            mt-4 h-px w-full
            bg-[#10475D]/10 sm:mt-5
          "
        />

        {/* =======================================
            03. MAIN HERO COMPOSITION
        ======================================== */}

        <div
          className="
            relative isolate grid grid-cols-1
            items-center pt-6

            md:min-h-[390px]
            md:grid-cols-[54%_46%]
            md:pt-0

            lg:min-h-[450px]
            xl:min-h-[500px]
            2xl:min-h-[530px]
          "
        >
          {/* =====================================
              LEFT SIDE - TYPOGRAPHY
          ====================================== */}

          <div
            className="
              relative z-20 min-w-0
              md:py-7 lg:py-8
            "
            style={{
              containerType: "inline-size",
            }}
          >
            {/* Eyebrow */}

            <div
              className="
                fitsol-sports-eyebrow
                flex items-center gap-3
              "
            >
              <span
                aria-hidden="true"
                className="
                  h-[2px] w-8 shrink-0
                  sm:w-10
                "
                style={{
                  background:
                    "linear-gradient(90deg, #149DDB, #089B92, #16A34A)",
                }}
              />

              <span
                className="
                  text-[9px] font-semibold uppercase
                  tracking-[0.18em] text-[#087F91]

                  sm:text-[10px]
                  lg:text-[11px]
                  lg:tracking-[0.22em]
                "
              >
                FitSol - Human Performance
              </span>
            </div>

            {/* ===================================
                MAIN HEADING
            ==================================== */}

            <h1
              id="sports-medicine-heading"
              className="
                mt-4 uppercase
                sm:mt-5 lg:mt-6
              "
            >
              {/* SPORTS - SIGNATURE GRADIENT */}

              <span
                className="
                  block overflow-hidden
                  pb-[0.04em]
                "
              >
                <span
                  className="
                    fitsol-sports-title
                    block w-fit whitespace-nowrap
                    font-extrabold
                  "
                  style={{
                    fontSize: "clamp(30px, 23cqw, 170px)",
                    lineHeight: 0.94,
                    letterSpacing: "-0.055em",
                    background:
                      "linear-gradient(110deg, #149DDB 0%, #079FB9 25%, #089B92 55%, #16A34A 100%)",
                    backgroundClip: "text",
                    WebkitBackgroundClip: "text",
                    color: "transparent",
                  }}
                >
                  Sports
                </span>
              </span>

              {/* MEDICINE - CLEAN OUTLINED TYPE */}

              <span
                className="
                  mt-0.5 block overflow-hidden
                  pb-[0.06em]
                "
              >
                <span
                  className="
                    fitsol-medicine-title
                    block whitespace-nowrap
                  "
                  style={{
                    fontFamily:
                      "Arial, Helvetica, sans-serif",
                    fontSize: "clamp(26px, 18.2cqw, 138px)",
                    fontWeight: 700,
                    lineHeight: 0.98,
                    letterSpacing: "-0.025em",
                    color: "transparent",
                    WebkitTextStroke: "1.4px #087F91",
                  }}
                >
                  Medicine
                </span>
              </span>
            </h1>

            {/* Desktop and tablet supporting content */}

            <div
              className="
                fitsol-sports-content
                mt-4 hidden md:block lg:mt-5
              "
            >
              <HeroContent />
            </div>
          </div>

          {/* =====================================
              RIGHT SIDE - ATHLETE COMPOSITION
          ====================================== */}

          <div
            className="
              pointer-events-none relative z-10
              mx-auto -mt-1 h-[310px] w-full

              sm:h-[390px]

              md:absolute md:inset-y-0
              md:-right-[4%]
              md:mt-0 md:h-full md:w-[56%]

              lg:-right-[3%] lg:w-[57%]
              xl:-right-[2%] xl:w-[58%]
            "
          >
            {/* Soft atmospheric halo */}

            <div
              aria-hidden="true"
              className="
                absolute inset-[4%]
                rounded-full blur-[20px]
              "
              style={{
                background:
                  "radial-gradient(ellipse, rgba(255,255,255,0.75) 0%, rgba(229,244,252,0.3) 40%, rgba(214,238,222,0.15) 60%, transparent 78%)",
              }}
            />

            {/* ===================================
                DIRECTIONAL GRADIENT RIBBONS
            ==================================== */}

            <div
              aria-hidden="true"
              className="
                fitsol-sports-ribbons
                absolute -inset-y-[8%]
                -left-[12%] -right-[18%]
              "
            >
              <svg
                viewBox="0 0 800 620"
                fill="none"
                preserveAspectRatio="xMidYMid meet"
                className="h-full w-full overflow-visible"
              >
                <defs>
                  {/* Brand blue gradient */}

                  <linearGradient
                    id="fitsol-sports-ribbon-blue"
                    x1="100"
                    y1="580"
                    x2="760"
                    y2="20"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop
                      offset="0%"
                      stopColor="#149DDB"
                      stopOpacity="0"
                    />

                    <stop
                      offset="35%"
                      stopColor="#149DDB"
                      stopOpacity="0.06"
                    />

                    <stop
                      offset="70%"
                      stopColor="#149DDB"
                      stopOpacity="0.22"
                    />

                    <stop
                      offset="100%"
                      stopColor="#A0DEF2"
                      stopOpacity="0.04"
                    />
                  </linearGradient>

                  {/* Brand teal gradient */}

                  <linearGradient
                    id="fitsol-sports-ribbon-teal"
                    x1="160"
                    y1="620"
                    x2="800"
                    y2="70"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop
                      offset="0%"
                      stopColor="#089B92"
                      stopOpacity="0"
                    />

                    <stop
                      offset="40%"
                      stopColor="#089B92"
                      stopOpacity="0.05"
                    />

                    <stop
                      offset="75%"
                      stopColor="#65C9C0"
                      stopOpacity="0.23"
                    />

                    <stop
                      offset="100%"
                      stopColor="#BCE9DD"
                      stopOpacity="0.05"
                    />
                  </linearGradient>

                  {/* Brand green gradient */}

                  <linearGradient
                    id="fitsol-sports-ribbon-green"
                    x1="220"
                    y1="620"
                    x2="800"
                    y2="120"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop
                      offset="0%"
                      stopColor="#16A34A"
                      stopOpacity="0"
                    />

                    <stop
                      offset="45%"
                      stopColor="#16A34A"
                      stopOpacity="0.04"
                    />

                    <stop
                      offset="75%"
                      stopColor="#49C96F"
                      stopOpacity="0.20"
                    />

                    <stop
                      offset="100%"
                      stopColor="#B9EAC6"
                      stopOpacity="0.04"
                    />
                  </linearGradient>

                  {/* Illuminated ribbon edges */}

                  <linearGradient
                    id="fitsol-sports-ribbon-edge"
                    x1="100"
                    y1="620"
                    x2="800"
                    y2="30"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop
                      offset="0%"
                      stopColor="#FFFFFF"
                      stopOpacity="0"
                    />

                    <stop
                      offset="65%"
                      stopColor="#FFFFFF"
                      stopOpacity="0.85"
                    />

                    <stop
                      offset="100%"
                      stopColor="#FFFFFF"
                      stopOpacity="0"
                    />
                  </linearGradient>
                </defs>

                {/* Rear atmospheric sweep */}

                <path
                  d="
                    M 25 620
                    C 85 380 260 160 500 65
                    C 625 15 735 0 850 35
                    L 850 90
                    C 720 55 615 90 525 135
                    C 305 245 165 430 105 620
                    Z
                  "
                  fill="url(#fitsol-sports-ribbon-blue)"
                  opacity="0.45"
                />

                {/* Primary blue ribbon */}

                <path
                  d="
                    M 95 620
                    C 155 390 325 190 550 100
                    C 670 50 765 45 850 70
                    L 850 145
                    C 735 110 645 145 565 185
                    C 375 280 245 450 185 620
                    Z
                  "
                  fill="url(#fitsol-sports-ribbon-blue)"
                />

                {/* Secondary teal ribbon */}

                <path
                  d="
                    M 200 620
                    C 255 435 400 265 590 175
                    C 690 125 780 120 850 145
                    L 850 210
                    C 755 180 680 210 610 255
                    C 450 350 345 490 300 620
                    Z
                  "
                  fill="url(#fitsol-sports-ribbon-teal)"
                />

                {/* Green ribbon */}

                <path
                  d="
                    M 315 620
                    C 365 465 480 340 640 255
                    C 730 210 800 210 850 225
                    L 850 290
                    C 775 265 720 290 660 330
                    C 540 410 460 520 425 620
                    Z
                  "
                  fill="url(#fitsol-sports-ribbon-green)"
                />

                {/* Fine illuminated edges */}

                <path
                  d="
                    M 95 620
                    C 155 390 325 190 550 100
                    C 670 50 765 45 850 70
                  "
                  stroke="url(#fitsol-sports-ribbon-edge)"
                  strokeWidth="1.5"
                />

                <path
                  d="
                    M 200 620
                    C 255 435 400 265 590 175
                    C 690 125 780 120 850 145
                  "
                  stroke="url(#fitsol-sports-ribbon-edge)"
                  strokeWidth="1.2"
                />

                <path
                  d="
                    M 315 620
                    C 365 465 480 340 640 255
                    C 730 210 800 210 850 225
                  "
                  stroke="url(#fitsol-sports-ribbon-edge)"
                  strokeWidth="1.2"
                />

                {/* Faded motion contours */}

                <path
                  d="M 60 590 C 160 280 430 35 790 25"
                  stroke="#149DDB"
                  strokeOpacity="0.10"
                  strokeWidth="1"
                />

                <path
                  d="M 350 620 C 450 390 620 245 850 240"
                  stroke="#16A34A"
                  strokeOpacity="0.10"
                  strokeWidth="1"
                />
              </svg>
            </div>

            {/* ===================================
                SUBTLE GROUND SHADOW
            ==================================== */}

            <div
              aria-hidden="true"
              className="
                absolute bottom-[3%] left-[55%]
                h-[18px] w-[66%]
                -translate-x-1/2
                rounded-full
                bg-[#10475D]/10
                blur-[18px]

                lg:h-[24px]
                lg:blur-[22px]
              "
            />

            {/* ===================================
                TRANSPARENT ATHLETE PNG
            ==================================== */}

            <div
              className="
                fitsol-sports-athlete
                absolute
                -inset-y-[3%]
                -left-[5%] -right-[3%]

                md:-inset-y-[4%]
                md:-left-[10%] md:-right-[1%]

                lg:-inset-y-[5%]
                lg:-left-[12%]
              "
            >
              <Image
                src="/services/sportMedicine-hero.png"
                alt="Athlete in motion with an anatomical illustration of the knee joint and lower limb muscles"
                fill
                priority
                draggable={false}
                sizes="(max-width: 767px) 95vw, (max-width: 1023px) 58vw, 62vw"
                className="
                  select-none mt-3 mb-3
                  object-contain object-center
                  md:object-right-bottom

                  drop-shadow-[0_14px_20px_rgba(16,71,93,0.07)]
                "
              />
            </div>

            {/* ===================================
                CLINICAL EDITORIAL LABEL
            ==================================== */}

            <div
              aria-hidden="true"
              className="
                fitsol-sports-annotation
                absolute right-0 top-5
                hidden items-center gap-2
                lg:flex
              "
            >
              <span
                className="
                  h-[5px] w-[5px]
                  rounded-full bg-[#149DDB]
                "
              />

              <span
                className="
                  text-[9px] font-medium uppercase
                  tracking-[0.18em] text-[#087F91]
                "
              >
                Human Biomechanics
              </span>
            </div>

            
          </div>

          {/* =====================================
              MOBILE SUPPORTING CONTENT
          ====================================== */}

          <div
            className="
              fitsol-sports-content
              relative z-20 pb-6 md:hidden
            "
          >
            <HeroContent />
          </div>
        </div>

        {/* =======================================
            04. BOTTOM EDITORIAL STRIP
        ======================================== */}

        <div
          className="
            relative z-30
            flex items-center justify-between
            gap-3


            py-3 sm:py-4
          "
        >
          {/* Clinical pathway */}

          <div
            className="
              flex flex-wrap items-center
              gap-x-2 gap-y-1 sm:gap-x-3
            "
          >
            <span
              aria-hidden="true"
              className="
                h-[6px] w-[6px] shrink-0
                rounded-full bg-[#16A34A]
              "
            />

            {["Assessment", "Recovery", "Performance"].map(
              (item, index) => (
                <span
                  key={item}
                  className="
                    inline-flex items-center
                    gap-2 sm:gap-3
                  "
                >
                  {index > 0 && (
                    <span
                      aria-hidden="true"
                      className="
                        h-[3px] w-[3px]
                        rounded-full bg-[#089B92]/60
                      "
                    />
                  )}

                  <span
                    className="
                      text-[9px] font-medium uppercase
                      tracking-[0.08em] text-[#10475D]

                      sm:text-[10px]
                      sm:tracking-[0.13em]
                      lg:text-[11px]
                    "
                  >
                    {item}
                  </span>
                </span>
              )
            )}
          </div>

          {/* Explore next section */}

          <a
            href="#sports-overview"
            aria-label="Explore sports medicine services"
            className="
              group flex shrink-0 mt-8
              items-center gap-3
              text-[#10475D]

              transition-colors duration-300
              hover:text-[#087F91]

              focus-visible:outline-none
              focus-visible:ring-2
              focus-visible:ring-[#149DDB]
            "
          >
            <span
              className="
                hidden text-[10px] font-semibold
                uppercase tracking-[0.14em]
                sm:block
              "
            >
              Explore
            </span>

            <span
              className="
                flex h-9 w-9
                items-center justify-center

                rounded-full
                border border-[#10475D]/15

                transition-colors duration-300

                group-hover:border-[#089B92]/30
                group-hover:bg-[#E0F1E9]

                sm:h-10 sm:w-10
              "
            >
              <svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="
                  transition-transform duration-300
                  motion-safe:group-hover:translate-y-0.5
                "
              >
                <path d="M12 5v14" />
                <path d="m5 12 7 7 7-7" />
              </svg>
            </span>
          </a>
        </div>
      </div>

      {/* =========================================
          05. SELF-CONTAINED CSS ANIMATIONS
          Standard style element, not styled-jsx.
      ========================================== */}

      <style>{`
        @keyframes fitsolSportsTitleReveal {
          from {
            opacity: 0;
            transform: translateY(105%);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fitsolSportsContentReveal {
          from {
            opacity: 0;
            transform: translateY(12px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fitsolSportsRibbonReveal {
          from {
            opacity: 0;
            transform: translate(30px, 12px) scale(0.97);
          }

          to {
            opacity: 1;
            transform: translate(0, 0) scale(1);
          }
        }

        @keyframes fitsolSportsAthleteReveal {
          from {
            opacity: 0;
            transform: translate(18px, 8px) scale(0.97);
          }

          to {
            opacity: 1;
            transform: translate(0, 0) scale(1);
          }
        }

        @media (prefers-reduced-motion: no-preference) {
          .fitsol-sports-hero .fitsol-sports-eyebrow {
            animation: fitsolSportsContentReveal
              650ms ease-out both;
          }

          .fitsol-sports-hero .fitsol-sports-title {
            animation: fitsolSportsTitleReveal
              900ms cubic-bezier(0.22, 1, 0.36, 1)
              80ms both;
          }

          .fitsol-sports-hero .fitsol-medicine-title {
            animation: fitsolSportsTitleReveal
              1000ms cubic-bezier(0.22, 1, 0.36, 1)
              160ms both;
          }

          .fitsol-sports-hero .fitsol-sports-content {
            animation: fitsolSportsContentReveal
              850ms ease-out 280ms both;
          }

          .fitsol-sports-hero .fitsol-sports-ribbons {
            animation: fitsolSportsRibbonReveal
              1400ms cubic-bezier(0.22, 1, 0.36, 1)
              both;
          }

          .fitsol-sports-hero .fitsol-sports-athlete {
            animation: fitsolSportsAthleteReveal
              1100ms cubic-bezier(0.22, 1, 0.36, 1)
              100ms both;
          }

          .fitsol-sports-hero .fitsol-sports-annotation {
            animation: fitsolSportsContentReveal
              850ms ease-out 500ms both;
          }
        }

        @supports not (container-type: inline-size) {
          .fitsol-sports-hero .fitsol-sports-title {
            font-size: clamp(42px, 10vw, 140px) !important;
          }

          .fitsol-sports-hero .fitsol-medicine-title {
            font-size: clamp(34px, 7.8vw, 110px) !important;
          }
        }

        @supports not (-webkit-text-stroke: 1px black) {
          .fitsol-sports-hero .fitsol-medicine-title {
            color: #087f91 !important;
          }
        }

        @media (forced-colors: active) {
          .fitsol-sports-hero .fitsol-sports-title,
          .fitsol-sports-hero .fitsol-medicine-title {
            color: CanvasText !important;
            background: none !important;
            -webkit-text-stroke: 0 !important;
          }
        }
      `}</style>
    </section>
  );
}

/* =============================================
   REUSABLE SUPPORTING CONTENT
============================================== */

function HeroContent() {
  return (
    <>
      {/* Editorial supporting headline */}

      <p
        className="
          font-serif italic mt-6

          text-[26px] leading-[1.2]
          tracking-[-0.035em]
          text-[#10475D]

          sm:text-[30px]
          md:text-[23px]
          lg:text-[30px]
          xl:text-[36px]
        "
      >
        The science of moving better.
      </p>

      {/* SEO supporting description */}

      <p
        className="
          mt-3 max-w-[390px]

          text-[14px] leading-[1.8]
          text-[#526F70]

          md:text-[13px]
          lg:text-[14px]
          xl:text-[15px]
        "
      >
        Specialist-led sports medicine and orthopaedic
        rehabilitation in South Delhi.
      </p>

      {/* Consultation CTA */}

      <Link
        href="/contact"
        className="
          group relative isolate
          mt-5 inline-flex min-h-[46px]

          items-center justify-center gap-6

          overflow-hidden rounded-full
          bg-[#10475D]

          px-6 py-3

          text-[12px] font-semibold text-white

          shadow-[0_8px_24px_rgba(16,71,93,0.12)]

          transition-shadow duration-300

          hover:shadow-[0_10px_28px_rgba(8,127,145,0.20)]

          focus-visible:outline-none
          focus-visible:ring-2
          focus-visible:ring-[#149DDB]
          focus-visible:ring-offset-2

          lg:mt-6 lg:min-h-[48px]
          lg:text-[13px]
        "
      >
        {/* Gradient hover layer */}

        <span
          aria-hidden="true"
          className="
            absolute inset-0 -z-10
            opacity-0 transition-opacity duration-500
            group-hover:opacity-100
          "
          style={{
            background:
              "linear-gradient(110deg, #10475D, #087F91, #16834A)",
          }}
        />

        Book a consultation

        <svg
          width="17"
          height="17"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="
            transition-transform duration-300
            motion-safe:group-hover:-translate-y-0.5
            motion-safe:group-hover:translate-x-0.5
          "
        >
          <path d="M7 17 17 7" />
          <path d="M7 7h10v10" />
        </svg>
      </Link>
    </>
  );
}
