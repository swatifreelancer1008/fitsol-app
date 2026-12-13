
import Image from "next/image";
import Link from "next/link";

import {
  ArrowUpRight,
  ArrowDown,
  ChevronRight,
  Apple,
  Sprout,
  HeartPulse,
  ClipboardList,
  MapPin,
  Leaf,
  Check,
} from "lucide-react";

/* =========================================
   NUTRITION PROGRAM HIGHLIGHTS
========================================= */

const highlights = [
  {
    icon: ClipboardList,
    title: "Individual assessment",
    description: "Understand your nutritional needs",
    color: "#149DDB",
    softColor: "#E5F4FC",
  },
  {
    icon: Apple,
    title: "Personalised nutrition",
    description: "Guidance designed around you",
    color: "#16A34A",
    softColor: "#E8F7ED",
  },
  {
    icon: HeartPulse,
    title: "Long-term well-being",
    description: "Build sustainable healthy habits",
    color: "#089B92",
    softColor: "#E1F5F2",
  },
];

/* =========================================
   MEDICAL NUTRITION HERO
========================================= */

export default function NutritionHero() {
  return (
    <section
      aria-labelledby="nutrition-hero-heading"
      className="
        relative isolate overflow-hidden
        bg-[#f4f6f0]
      "
    >
      {/* ===================================
          FITSOL SIGNATURE BACKGROUND
      ==================================== */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          inset-0 -z-10 overflow-hidden
        "
      >
        {/* Base gradient */}

        <div
          className="
            absolute inset-0
            bg-[linear-gradient(115deg,#EAF5FA_0%,#f4f6f0_43%,#E5F2E7_100%)]
          "
        />

        {/* Blue illumination */}

        <div
          className="
            absolute -left-40 -top-40
            h-[520px] w-[520px]
            rounded-full
            bg-[#149DDB]/[0.12]
            blur-[120px]
          "
        />

        {/* Green illumination */}

        <div
          className="
            absolute -right-40 top-10
            h-[650px] w-[650px]
            rounded-full
            bg-[#16A34A]/[0.09]
            blur-[140px]
          "
        />

        {/* Botanical contour lines */}

        <svg
          viewBox="0 0 700 700"
          fill="none"
          className="
            absolute -right-40 -top-40
            h-[650px] w-[650px]
            text-[#087F91]/[0.07]
            sm:h-[800px] sm:w-[800px]
          "
        >
          {Array.from({ length: 12 }).map(
            (_, index) => (
              <ellipse
                key={index}
                cx="350"
                cy="350"
                rx={120 + index * 18}
                ry={180 + index * 18}
                transform="rotate(-35 350 350)"
                stroke="currentColor"
                strokeWidth="0.8"
              />
            )
          )}
        </svg>

        {/* Seamless transition to next section */}

        <div
          className="
            absolute inset-x-0 bottom-0
            h-[110px]
            bg-[linear-gradient(to_bottom,rgba(245,243,235,0)_0%,#f5f3eb_100%)]
            sm:h-[140px]
            lg:h-[160px]
          "
        />
      </div>

      {/* ===================================
          SHARED FITSOL CONTAINER
      ==================================== */}

      <div
        className="
          relative mx-auto w-full
          max-w-[1600px]
          px-5 sm:px-10 lg:px-16 xl:px-[6%]
          pb-5 pt-4
          sm:pb-6 sm:pt-5
          lg:pb-7
        "
      >
        {/* =================================
            BREADCRUMB NAVIGATION
        ================================== */}

        <nav
          aria-label="Breadcrumb"
          className="
            mb-5 flex flex-wrap items-center
            gap-x-2 gap-y-1
            text-[11px] font-medium
            text-[#587C89]
            sm:mb-6 sm:text-[12px]
          "
        >
          <Link
            href="/"
            className="
              transition-colors duration-300
              hover:text-[#087F91]
            "
          >
            Home
          </Link>

          <ChevronRight
            size={12}
            aria-hidden="true"
            className="text-[#91ADB4]"
          />

          <Link
            href="/wellness-program"
            className="
              transition-colors duration-300
              hover:text-[#087F91]
            "
          >
            Wellness Programs
          </Link>

          <ChevronRight
            size={12}
            aria-hidden="true"
            className="text-[#91ADB4]"
          />

          <span
            aria-current="page"
            className="text-[#087F91]"
          >
            Medical Nutrition
          </span>
        </nav>

        {/* =================================
            MAIN HERO COMPOSITION
        ================================== */}

        <div
          className="
            grid items-center
            gap-8

            md:grid-cols-[1fr_1fr]
            md:gap-6

            lg:grid-cols-[1.02fr_0.98fr]
            lg:gap-12

            xl:gap-16
          "
        >
          {/* ===============================
              LEFT — EDITORIAL CONTENT
          ================================ */}

          <div className="relative min-w-0">

            {/* Program identity */}

            <div
              className="
                mb-5 inline-flex items-center
                gap-2.5 rounded-full
                border border-[#087F91]/15
                bg-white/55
                px-3.5 py-2
                backdrop-blur-sm
                sm:mb-6
              "
            >
              <span
                aria-hidden="true"
                className="
                  relative flex h-2 w-2
                  shrink-0
                "
              >
                <span
                  className="
                    absolute inline-flex
                    h-full w-full rounded-full
                    bg-[#16A34A]/50
                    motion-safe:animate-ping
                  "
                />

                <span
                  className="
                    relative inline-flex
                    h-2 w-2 rounded-full
                    bg-[#16A34A]
                  "
                />
              </span>

              <span
                className="
                  text-[9px] font-semibold
                  uppercase tracking-[0.15em]
                  text-[#087F91]
                  sm:text-[10px]
                "
              >
                Nutrition for better living
              </span>
            </div>

            {/* SEO-friendly primary heading */}

            <h1 id="nutrition-hero-heading">

              <span
                className="
                  mb-3 block
                  text-[12px] font-semibold
                  uppercase tracking-[0.14em]
                  text-[#087F91]
                  sm:text-[13px]
                "
              >
                Medical Nutrition Program in Delhi
              </span>

              <span
                className="
                  block text-[40px]
                  font-medium leading-[1.04]
                  tracking-[-0.06em]
                  text-[#10475D]

                  sm:text-[52px]
                  md:text-[43px]
                  lg:text-[58px]
                  xl:text-[68px]
                  2xl:text-[76px]
                "
              >
                Nourish your body.
              </span>

              <span
                className="
                  mt-1.5 block w-fit
                  bg-[linear-gradient(110deg,#0876A5_0%,#089B92_48%,#168344_100%)]
                  bg-clip-text
                  font-serif font-normal italic
                  leading-[1.08]
                  tracking-[-0.045em]
                  text-transparent

                  text-[39px]
                  sm:text-[50px]
                  md:text-[41px]
                  lg:text-[56px]
                  xl:text-[65px]
                  2xl:text-[73px]
                "
              >
                Transform your health.
              </span>
            </h1>

            {/* Editorial separator */}

            <div
              aria-hidden="true"
              className="
                my-5 flex items-center gap-2
                sm:my-6
              "
            >
              <span
                className="
                  h-[2px] w-12 rounded-full
                  bg-[linear-gradient(90deg,#149DDB,#089B92,#16A34A)]
                "
              />

              <span
                className="
                  h-1 w-1 rounded-full
                  bg-[#16A34A]
                "
              />

              <span
                className="
                  h-px w-12
                  bg-[#087F91]/15
                "
              />
            </div>

            {/* SEO-enriched introduction */}

            <p
              className="
                max-w-[540px]
                text-[14px] leading-[1.85]
                text-[#456A76]
                sm:text-[15px]
                lg:text-[16px]
              "
            >
              Discover FitSol&apos;s personalised
              Medical Nutrition Program in South
              Delhi - an individual approach to
              healthier eating, nutritional well-being
              and sustainable lifestyle habits,
              designed around your health needs
              and everyday life.
            </p>

            {/* Supporting benefits */}

            <div
              className="
                mt-4 flex flex-wrap
                gap-x-5 gap-y-2
              "
            >
              {[
                "Individualised care",
                "Practical dietary guidance",
              ].map((item) => (
                <span
                  key={item}
                  className="
                    inline-flex items-center
                    gap-1.5
                    text-[11px] font-medium
                    text-[#10475D]
                    sm:text-[12px]
                  "
                >
                  <Check
                    size={14}
                    strokeWidth={2}
                    aria-hidden="true"
                    className="text-[#16A34A]"
                  />

                  {item}
                </span>
              ))}
            </div>

                        
            {/* =============================
                PRIMARY & SECONDARY CTA
            ============================== */}

            <div
              className="
                mt-6 flex w-full flex-row flex-nowrap
                items-center justify-center
                gap-2 sm:gap-3 sm:mt-7
                md:justify-start
              "
            >
              {/* Primary CTA */}

              <Link
                href="/contact"
                className="
                  group relative isolate
                  inline-flex min-w-0 items-center
                  justify-center gap-1.5
                  overflow-hidden rounded-full

                  bg-[linear-gradient(110deg,#11894C_0%,#078A77_55%,#087FA8_100%)]

                  px-3 py-3
                  text-[10px] font-medium
                  text-center text-white

                  sm:px-4 sm:py-3.5 sm:text-[11px]
                  md:px-3
                  lg:px-5 lg:text-[12px]
                  xl:px-6 xl:text-[13px]

                  shadow-[0_8px_24px_rgba(16,71,93,0.18)]

                  transition-shadow duration-500
                  hover:shadow-[0_12px_30px_rgba(8,127,145,0.28)]

                  focus-visible:outline-2
                  focus-visible:outline-offset-4
                  focus-visible:outline-[#087F91]
                "
              >
                <span
                  aria-hidden="true"
                  className="
                    absolute inset-0 -z-10
                    bg-[linear-gradient(110deg,#087FA8_0%,#078A77_55%,#11894C_100%)]
                    opacity-0
                    transition-opacity duration-500
                    group-hover:opacity-100
                    motion-reduce:transition-none
                  "
                />

                <span className="lg:hidden">
                  Start your journey
                </span>

                <span className="hidden lg:inline">
                  Start your nutrition journey
                </span>

                <ArrowUpRight
                  strokeWidth={1.8}
                  aria-hidden="true"
                  className="
                    h-3.5 w-3.5 shrink-0
                    lg:h-[17px] lg:w-[17px]
                    transition-transform duration-300
                    motion-safe:group-hover:-translate-y-0.5
                    motion-safe:group-hover:translate-x-0.5
                  "
                />
              </Link>

              {/* Secondary CTA */}

              <a
                href="#nutrition-overview"
                aria-controls="nutrition-overview"
                className="
                  group inline-flex min-w-0
                  items-center justify-center
                  gap-1.5 rounded-full

                  border border-[#087F91]/25
                  bg-white/40

                  px-3 py-3
                  text-[10px] font-medium
                  text-center text-[#10475D]

                  sm:px-4 sm:py-3.5 sm:text-[11px]
                  md:px-3
                  lg:px-4 lg:text-[12px]
                  xl:px-5 xl:text-[13px]

                  transition-colors duration-300
                  hover:border-[#087F91]
                  hover:bg-white/90

                  focus-visible:outline-2
                  focus-visible:outline-offset-4
                  focus-visible:outline-[#087F91]
                "
              >
                <span>Explore the program</span>

                <ArrowDown
                  strokeWidth={1.7}
                  aria-hidden="true"
                  className="
                    h-3.5 w-3.5 shrink-0
                    lg:h-[15px] lg:w-[15px]
                    text-[#087F91]
                    transition-transform duration-300
                    motion-safe:group-hover:translate-y-0.5
                  "
                />
              </a>
            </div>


            {/* Local SEO location */}

            <div
              className="
                mt-5 flex items-center gap-2
                text-[11px] font-medium
                text-[#587C89]
                sm:text-[12px]
              "
            >
              <MapPin
                size={15}
                strokeWidth={1.7}
                aria-hidden="true"
                className="text-[#16A34A]"
              />

              Panchsheel Enclave, South Delhi
            </div>
          </div>

          {/* ===============================
              RIGHT — IMMERSIVE VISUAL
          ================================ */}

          <div
            className="
              group relative isolate
              min-w-0
              px-3 pb-7 pt-5

              sm:px-7 sm:pb-9 sm:pt-7
              md:px-3
              lg:px-7
              xl:px-10
            "
          >
            {/* Organic backdrop shape */}

            <div
              aria-hidden="true"
              className="
                absolute inset-x-5
                bottom-10 top-3 -z-10
                rounded-[44%_56%_30%_70%/35%_38%_62%_65%]
                bg-[linear-gradient(145deg,#149DDB_0%,#089B92_48%,#16A34A_100%)]
                opacity-[0.13]

                transition-transform duration-1000
                ease-out
                motion-safe:group-hover:rotate-3
              "
            />

            {/* Decorative orbit */}

            <div
              aria-hidden="true"
              className="
                absolute inset-x-0
                bottom-5 top-0 -z-10
                rotate-[-8deg]
                rounded-[46%_54%_44%_56%/45%_42%_58%_55%]
                border border-[#087F91]/20
              "
            />

            {/* Secondary orbit */}

            <div
              aria-hidden="true"
              className="
                absolute inset-x-5
                bottom-0 top-6 -z-10
                rotate-[12deg]
                rounded-[45%_55%_65%_35%/35%_45%_55%_65%]
                border border-[#16A34A]/15
              "
            />

            {/* =============================
                MAIN NUTRITION PHOTOGRAPH
            ============================== */}

            <div
              className="
                relative isolate
                mx-auto w-full
                max-w-[570px]
                overflow-hidden

                aspect-[1.08/1]

                rounded-t-[42%]
                rounded-b-[24px]

                bg-[#CDE5D7]
                shadow-[0_24px_60px_rgba(16,71,93,0.14)]

                sm:aspect-[1.16/1]
                md:aspect-[0.85/1]
                lg:aspect-[1.03/1]
                xl:aspect-[1.13/1]
              "
            >
              <Image
                src="/programs/nutrition-hero.png"
                alt="Healthy food preparation with fresh vegetables, representing personalised medical nutrition and sustainable eating habits at FitSol"
                fill
                priority
                sizes="
                  (max-width: 767px) 90vw,
                  (max-width: 1023px) 45vw,
                  42vw
                "
                className="
                  object-cover object-top

                  transition-transform
                  duration-[1400ms]
                  ease-[cubic-bezier(0.22,1,0.36,1)]

                  motion-safe:group-hover:scale-[1.045]
                  motion-reduce:transition-none
                "
              />

              {/* Cinematic image overlay */}

              <div
                aria-hidden="true"
                className="
                  absolute inset-0
                  bg-[linear-gradient(180deg,rgba(16,71,93,0.03)_0%,transparent_40%,rgba(5,39,49,0.12)_65%,rgba(5,39,49,0.76)_100%)]
                "
              />

              {/* Editorial image caption */}

              <div
                className="
                  absolute inset-x-0
                  bottom-0 p-5
                  sm:p-7
                "
              >
                <div
                  className="
                    mb-2 flex items-center gap-2
                    text-[9px] font-medium
                    uppercase tracking-[0.18em]
                    text-white/90
                    sm:text-[10px]
                  "
                >
                  <span
                    className="
                      h-px w-5
                      bg-[#86DEB6]
                    "
                  />

                  The art of eating well
                </div>

                <p
                  className="
                    text-[25px] font-medium
                    leading-tight
                    tracking-[-0.04em]
                    text-white
                    sm:text-[32px]
                    lg:text-[36px]
                  "
                >
                  Good food.
                  <span
                    className="
                      ml-1.5 font-serif
                      font-normal italic
                      text-[#A3EDC1]
                    "
                  >
                    Better living.
                  </span>
                </p>
              </div>
            </div>

            {/* =============================
                FLOATING PROGRAM NUMBER
            ============================== */}

            <div
              aria-hidden="true"
              className="
                absolute left-0 top-6
                flex items-center gap-2.5
                rounded-full
                border border-white/80
                bg-white/90
                px-3 py-2

                shadow-[0_8px_25px_rgba(16,71,93,0.08)]
                backdrop-blur-xl

                sm:left-3 sm:top-10
                lg:left-0
              "
            >
              <span
                className="
                  flex h-8 w-8 shrink-0
                  items-center justify-center
                  rounded-full
                  bg-[linear-gradient(135deg,#149DDB,#089B92,#16A34A)]
                  text-[12px] font-medium
                  text-white
                  sm:h-9 sm:w-9
                "
              >
                01
              </span>

              <div>
                <p
                  className="
                    text-[8px] font-semibold
                    uppercase tracking-wider
                    text-[#587C89]
                  "
                >
                  Wellness program
                </p>

                <p
                  className="
                    text-[11px] font-medium
                    text-[#10475D]
                  "
                >
                  Medical Nutrition
                </p>
              </div>
            </div>

            {/* =============================
                FLOATING BOTANICAL EMBLEM
            ============================== */}

            <div
              aria-hidden="true"
              className="
                absolute -right-1 top-[23%]
                flex h-[64px] w-[64px]
                items-center justify-center
                rounded-full

                border border-white/70
                bg-[linear-gradient(145deg,#F1F9F7,#CDEADB)]

                shadow-[0_8px_30px_rgba(22,163,74,0.13)]

                transition-transform duration-700
                motion-safe:group-hover:-rotate-12

                sm:right-1
                sm:h-[78px] sm:w-[78px]
                md:right-0
                lg:right-2
              "
            >
              <div
                className="
                  flex h-[80%] w-[80%]
                  items-center justify-center
                  rounded-full
                  border border-[#16A34A]/20
                "
              >
                <Leaf
                  size={29}
                  strokeWidth={1.4}
                  className="text-[#167344]"
                />
              </div>
            </div>

            {/* =============================
                FLOATING PERSONALISED CARD
            ============================== */}

            <div
              className="
                absolute -bottom-1 right-0
                flex items-center gap-3

                max-w-[90%]
                rounded-[16px]
                border border-white/80
                bg-white/95
                p-3

                shadow-[0_12px_35px_rgba(16,71,93,0.12)]
                backdrop-blur-xl

                transition-transform duration-700
                ease-[cubic-bezier(0.22,1,0.36,1)]
                motion-safe:group-hover:-translate-y-1

                sm:right-2 sm:p-4
                lg:right-0
              "
            >
              <div
                className="
                  flex h-11 w-11 shrink-0
                  items-center justify-center
                  rounded-[12px]
                  bg-[linear-gradient(135deg,#E1F5F2,#E8F7ED)]
                  sm:h-12 sm:w-12
                "
              >
                <Sprout
                  size={24}
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className="text-[#16A34A]"
                />
              </div>

              <div className="min-w-0">
                <p
                  className="
                    text-[12px] font-semibold
                    tracking-[-0.02em]
                    text-[#10475D]
                    sm:text-[14px]
                  "
                >
                  Nutrition, personalised.
                </p>

                <p
                  className="
                    mt-1 text-[10px]
                    text-[#587C89]
                    sm:text-[11px]
                  "
                >
                  Designed around you.
                </p>
              </div>

              <span
                aria-hidden="true"
                className="
                  ml-2 hidden h-8 w-8
                  shrink-0 items-center
                  justify-center rounded-full
                  bg-[#F1F9F7]
                  text-[#087F91]
                  sm:flex
                "
              >
                <Check size={16} strokeWidth={1.7} />
              </span>
            </div>

            {/* Decorative accent */}

            <div
              aria-hidden="true"
              className="
                absolute bottom-1 left-3
                hidden items-center gap-1.5
                lg:flex
              "
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#149DDB]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#089B92]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#16A34A]" />

              <span
                className="
                  ml-1 text-[9px] font-medium
                  uppercase tracking-widest
                  text-[#587C89]
                "
              >
                Nourish
              </span>
            </div>
          </div>
        </div>

        {/* =================================
            INTEGRATED HIGHLIGHTS STRIP
        ================================== */}

        <div
          className="
            mt-7 overflow-hidden
            rounded-[18px]
            border border-[#D3E5E2]
            bg-white/50
            backdrop-blur-md

            sm:mt-8
            lg:mt-9
          "
        >
          <div
            className="
              grid grid-cols-1
              divide-y divide-[#D3E5E2]

              sm:grid-cols-3
              sm:divide-x sm:divide-y-0
            "
          >
            {highlights.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="
                    group flex items-center
                    gap-3 p-3.5

                    transition-colors duration-500
                    hover:bg-white/75

                    sm:flex-col sm:items-start
                    sm:p-4

                    md:flex-row md:items-center
                    lg:gap-4 lg:p-5
                  "
                >
                  {/* Highlight icon */}

                  <span
                    className="
                      flex h-10 w-10 shrink-0
                      items-center justify-center
                      rounded-[12px]

                      transition-transform duration-500
                      motion-safe:group-hover:-translate-y-0.5
                      motion-safe:group-hover:rotate-3

                      lg:h-12 lg:w-12
                    "
                    style={{
                      backgroundColor: item.softColor,
                      color: item.color,
                    }}
                  >
                    <Icon
                      size={22}
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                  </span>

                  {/* Highlight text */}

                  <div className="min-w-0">
                    <p
                      className="
                        text-[13px] font-semibold
                        tracking-[-0.02em]
                        text-[#10475D]
                        lg:text-[14px]
                      "
                    >
                      {item.title}
                    </p>

                    <p
                      className="
                        mt-1 text-[11px]
                        leading-relaxed
                        text-[#587C89]
                        lg:text-[12px]
                      "
                    >
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Signature brand edge */}

          <div
            aria-hidden="true"
            className="
              h-[2px] w-full
              bg-[linear-gradient(90deg,#149DDB,#089B92,#16A34A)]
              opacity-60
            "
          />
        </div>
      </div>
    </section>
  );
}
