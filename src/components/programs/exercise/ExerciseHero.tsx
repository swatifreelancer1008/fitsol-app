
import Image from "next/image";
import Link from "next/link";

import {
  Activity,
  ArrowDown,
  ArrowUpRight,
  Check,
  ChevronRight,
  ClipboardList,
  Dumbbell,
  HeartPulse,
  MapPin,
  PersonStanding,
} from "lucide-react";

/* =========================================
   PROGRAM HIGHLIGHTS
========================================= */

const highlights = [
  {
    icon: ClipboardList,
    title: "Individual assessment",
    description: "Understand your physical abilities",
    color: "#149DDB",
    background: "#E5F4FC",
  },
  {
    icon: Activity,
    title: "Personalised exercise",
    description: "Movement designed around you",
    color: "#16A34A",
    background: "#E8F7ED",
  },
  {
    icon: HeartPulse,
    title: "Long-term physical fitness",
    description: "Build sustainable active habits",
    color: "#089B92",
    background: "#E1F5F2",
  },
];

/* =========================================
   MEDICAL EXERCISE HERO
========================================= */

export default function ExerciseHero() {
  return (
    <section
      aria-labelledby="exercise-hero-heading"
      className="
        relative isolate overflow-hidden
        bg-[#f4f6f0]
      "
    >
      {/* =====================================
          01 — AMBIENT BACKGROUND
      ====================================== */}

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

            bg-[linear-gradient(115deg,#DDEFF7_0%,#F4F6F0_46%,#E2F1E7_100%)]
          "
        />

        {/* Blue ambient illumination */}

        <div
          className="
            absolute -left-[220px] -top-[180px]

            h-[650px] w-[650px]
            rounded-full

            bg-[#149DDB]/[0.09]
            blur-[130px]
          "
        />

        {/* Green ambient illumination */}

        <div
          className="
            absolute -right-[180px] top-[10%]

            h-[600px] w-[600px]
            rounded-full

            bg-[#16A34A]/[0.07]
            blur-[120px]
          "
        />

        {/* Movement-inspired contour lines */}

        <svg
          viewBox="0 0 700 700"
          fill="none"
          className="
            absolute -right-[270px] -top-[250px]

            h-[650px] w-[650px]

            text-[#087F91]/[0.065]

            sm:h-[750px] sm:w-[750px]

            lg:-right-[220px]
            lg:-top-[260px]
            lg:h-[850px] lg:w-[850px]
          "
        >
          {Array.from({ length: 16 }).map(
            (_, index) => (
              <ellipse
                key={index}
                cx="350"
                cy="350"
                rx={70 + index * 19}
                ry={90 + index * 22}
                stroke="currentColor"
                strokeWidth="0.8"
                transform="rotate(-28 350 350)"
              />
            )
          )}
        </svg>

        {/* Bottom seamless transition */}

        <div
          className="
            absolute inset-x-0 bottom-0

            h-[110px]
            sm:h-[140px]
            lg:h-[160px]

            bg-[linear-gradient(to_bottom,rgba(245,243,235,0)_0%,#f5f3eb_100%)]
          "
        />
      </div>

      {/* =====================================
          STANDARD FITSOL CONTAINER
      ====================================== */}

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
        {/* ===================================
            02 — BREADCRUMB NAVIGATION
        ==================================== */}

        <nav
          aria-label="Breadcrumb"
          className="
            flex flex-wrap items-center
            gap-x-2 gap-y-1

            text-[11px] text-[#587C89]

            sm:gap-x-2.5
            sm:text-[12px]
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
            strokeWidth={1.5}
            aria-hidden="true"
            className="text-[#9AB6B8]"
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
            strokeWidth={1.5}
            aria-hidden="true"
            className="text-[#9AB6B8]"
          />

          <span
            aria-current="page"
            className="font-medium text-[#087F91]"
          >
            Medical Exercise
          </span>
        </nav>

        {/* ===================================
            03 — MAIN HERO GRID
        ==================================== */}

        <div
          className="
            mt-6 grid items-center gap-8

            sm:mt-7

            md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]
            md:gap-6

            lg:grid-cols-[minmax(0,1.06fr)_minmax(0,0.94fr)]
            lg:gap-10

            xl:gap-14
          "
        >
          {/* ===============================
              LEFT — EDITORIAL CONTENT
          ================================ */}

          <div className="relative min-w-0">

            {/* Program identity badge */}

            <div
              className="
                inline-flex items-center gap-2

                rounded-full
                border border-white/80
                bg-white/60

                px-3 py-1.5

                shadow-[0_3px_12px_rgba(16,71,93,0.03)]
                backdrop-blur-md

                sm:px-3.5 sm:py-2
              "
            >
              <span
                aria-hidden="true"
                className="
                  relative flex h-2 w-2
                  shrink-0 items-center justify-center
                "
              >
                <span
                  className="
                    absolute h-3 w-3 rounded-full
                    bg-[#149DDB]/20
                  "
                />

                <span
                  className="
                    relative h-2 w-2 rounded-full
                    bg-[#149DDB]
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
                Movement for better living
              </span>
            </div>

            {/* =============================
                SEO OPTIMISED HERO HEADING
            ============================== */}

            <h1
              id="exercise-hero-heading"
              className="mt-5 sm:mt-6 lg:mt-7"
            >
              {/* Primary SEO keyword */}

              <span
                className="
                  block text-[11px]
                  font-semibold uppercase
                  tracking-[0.14em]
                  text-[#087F91]

                  sm:text-[12px]
                  lg:text-[13px]
                  xl:text-[14px]
                "
              >
                Medical Exercise Program in Delhi
              </span>

              {/* Main editorial heading */}

              <span
                className="
                  mt-3 block

                  text-[40px]
                  font-medium leading-[1.05]
                  tracking-[-0.055em]
                  text-[#10475D]

                  sm:text-[54px]
                  md:text-[43px]
                  lg:text-[55px]
                  xl:text-[66px]
                  2xl:text-[74px]
                "
              >
                Move your body.
              </span>

              {/* Signature gradient heading */}

              <span
                className="
                  mt-1.5 block

                  font-serif font-normal italic

                  text-[40px]
                  leading-[1.08]
                  tracking-[-0.045em]

                  bg-[linear-gradient(110deg,#0876A5_0%,#089B92_50%,#168344_100%)]

                  bg-clip-text text-transparent

                  sm:text-[54px]
                  md:text-[43px]
                  lg:text-[55px]
                  xl:text-[66px]
                  2xl:text-[74px]
                "
              >
                Transform your life.
              </span>
            </h1>

            {/* Decorative editorial divider */}

            <div
              aria-hidden="true"
              className="
                mt-5 flex items-center gap-2

                sm:mt-6
                lg:mt-7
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
                  bg-[#C9DCD9]
                "
              />
            </div>

            {/* =============================
                PROGRAM DESCRIPTION
            ============================== */}

            <p
              className="
                mt-5 max-w-[620px]

                text-[14px] leading-[1.85]
                text-[#456A76]

                sm:mt-6 sm:text-[15px]
                lg:text-[16px]
                xl:text-[17px]
              "
            >
              Discover FitSol&apos;s personalised Medical
              Exercise Program in South Delhi — a
              medically guided approach to improving
              strength, mobility, physical fitness and
              long-term well-being, designed around
              your health needs and physical abilities.
            </p>

            {/* Clinical benefits */}

            <div
              className="
                mt-4 flex flex-wrap items-center
                gap-x-5 gap-y-2

                sm:mt-5
              "
            >
              <span
                className="
                  inline-flex items-center gap-1.5

                  text-[11px] font-medium
                  text-[#10475D]

                  lg:text-[12px]
                "
              >
                <Check
                  size={14}
                  strokeWidth={1.8}
                  aria-hidden="true"
                  className="shrink-0 text-[#16A34A]"
                />

                Individualised exercise
              </span>

              <span
                className="
                  inline-flex items-center gap-1.5

                  text-[11px] font-medium
                  text-[#10475D]

                  lg:text-[12px]
                "
              >
                <Check
                  size={14}
                  strokeWidth={1.8}
                  aria-hidden="true"
                  className="shrink-0 text-[#16A34A]"
                />

                Medically guided care
              </span>
            </div>

            {/* =============================
                PRIMARY & SECONDARY CTAS
            ============================== */}

            <div
              className="
                mt-6 flex w-full flex-wrap
                items-center justify-center
                gap-2

                sm:gap-3
                md:justify-start

                lg:mt-7
                xl:gap-3
              "
            >
              {/* Primary CTA */}

              <Link
                href="/contact"
                className="
                  group relative isolate
                  inline-flex shrink-0
                  items-center justify-center
                  gap-1.5 overflow-hidden

                  rounded-full

                  bg-[linear-gradient(110deg,#0876A5_0%,#087F91_55%,#089B92_100%)]

                  px-3.5 py-3

                  text-[10px] font-medium
                  text-white

                  shadow-[0_8px_24px_rgba(8,127,145,0.16)]

                  transition-[transform,box-shadow]
                  duration-500

                  hover:shadow-[0_12px_28px_rgba(8,127,145,0.25)]

                  motion-safe:hover:-translate-y-0.5
                  motion-reduce:transition-none

                  focus-visible:outline-2
                  focus-visible:outline-offset-4
                  focus-visible:outline-[#087F91]

                  sm:gap-2 sm:px-5 sm:py-3.5
                  sm:text-[12px]

                  md:gap-1.5 md:px-3.5
                  md:text-[10px]

                  lg:gap-2 lg:px-5
                  lg:text-[12px]

                  xl:px-6 xl:py-4
                  xl:text-[13px]
                "
              >
                <span
                  aria-hidden="true"
                  className="
                    absolute inset-0 -z-10

                    bg-[linear-gradient(110deg,#11894C,#089B92,#0876A5)]

                    opacity-0
                    transition-opacity duration-500

                    group-hover:opacity-100
                    motion-reduce:transition-none
                  "
                />

                Start your exercise journey

                <ArrowUpRight
                  size={15}
                  strokeWidth={1.7}
                  aria-hidden="true"
                  className="
                    shrink-0

                    transition-transform duration-300

                    motion-safe:group-hover:-translate-y-0.5
                    motion-safe:group-hover:translate-x-0.5

                    motion-reduce:transition-none
                  "
                />
              </Link>

              {/* Secondary CTA */}

              <Link
                href="#exercise-overview"
                className="
                  group inline-flex shrink-0
                  items-center justify-center
                  gap-1.5

                  rounded-full
                  border border-[#C9DBD9]
                  bg-white/40

                  px-3.5 py-3

                  text-[10px] font-medium
                  text-[#10475D]

                  backdrop-blur-sm

                  transition-[background-color,border-color]
                  duration-300

                  hover:border-[#087F91]/40
                  hover:bg-white/80

                  focus-visible:outline-2
                  focus-visible:outline-offset-4
                  focus-visible:outline-[#087F91]

                  sm:gap-2 sm:px-5 sm:py-3.5
                  sm:text-[12px]

                  md:gap-1.5 md:px-3.5
                  md:text-[10px]

                  lg:gap-2 lg:px-5
                  lg:text-[12px]

                  xl:px-6 xl:py-4
                  xl:text-[13px]
                "
              >
                Explore the program

                <ArrowDown
                  size={15}
                  strokeWidth={1.7}
                  aria-hidden="true"
                  className="
                    shrink-0 text-[#087F91]

                    transition-transform duration-300

                    motion-safe:group-hover:translate-y-0.5
                    motion-reduce:transition-none
                  "
                />
              </Link>
            </div>

            {/* Local SEO location */}

            <div
              className="
                mt-4 flex items-center
                justify-center gap-2

                text-[11px] text-[#587C89]

                md:justify-start

                lg:mt-5 lg:text-[12px]
              "
            >
              <MapPin
                size={15}
                strokeWidth={1.6}
                aria-hidden="true"
                className="shrink-0 text-[#16A34A]"
              />

              Panchsheel Enclave, South Delhi
            </div>
          </div>

          {/* ===============================
              RIGHT — ARCHITECTURAL IMAGE
          ================================ */}

          <div
            className="
              relative isolate min-w-0

              px-3 pb-7 pt-5

              sm:px-6 sm:pb-9 sm:pt-6

              md:px-3 md:pb-8 md:pt-5

              lg:px-5 lg:pb-9 lg:pt-6

              xl:px-8
            "
          >
            {/* Organic background silhouette */}

            <div
              aria-hidden="true"
              className="
                pointer-events-none absolute
                inset-x-[2%] bottom-[7%] top-[1%]
                -z-10

                rounded-t-[48%]
                rounded-b-[32px]

                bg-[linear-gradient(145deg,rgba(20,157,219,0.12),rgba(8,155,146,0.07),rgba(22,163,74,0.10))]

                rotate-[-5deg]
              "
            />

            {/* Secondary organic layer */}

            <div
              aria-hidden="true"
              className="
                pointer-events-none absolute

                inset-x-[5%]
                bottom-[5%] top-[3%]
                -z-10

                rounded-t-[46%]
                rounded-b-[32px]

                border border-[#087F91]/10

                rotate-[5deg]
              "
            />

            {/* Decorative orbit */}

            <div
              aria-hidden="true"
              className="
                pointer-events-none absolute

                -inset-x-1 bottom-[2%] top-0
                -z-10

                rounded-[48%]

                border border-[#149DDB]/15

                rotate-[-12deg]

                sm:-inset-x-2
              "
            />

            {/* =============================
                MAIN HERO PHOTOGRAPH
            ============================== */}

            <div
              className="
                group relative isolate
                mx-auto w-full
                max-w-[570px]
                overflow-hidden

                aspect-[1.08/1]

                rounded-t-[42%]
                rounded-b-[24px]

                bg-[#CDE5E5]

                shadow-[0_16px_50px_rgba(16,71,93,0.10)]

                sm:aspect-[1.16/1]
                md:aspect-[0.85/1]
                lg:aspect-[1.03/1]
                xl:aspect-[1.13/1]
              "
            >
              <Image
                src="/programs/exercise-hero.png"
                alt="Medically guided exercise and personalised movement training at FitSol Medical Exercise Program in South Delhi"
                fill
                priority
                sizes="
                  (max-width: 767px) 90vw,
                  (max-width: 1023px) 45vw,
                  570px
                "
                className="
                  object-cover object-center

                  transition-transform
                  duration-[1500ms]
                  ease-[cubic-bezier(0.22,1,0.36,1)]

                  motion-safe:group-hover:scale-[1.035]
                  motion-reduce:transition-none
                "
              />

              {/* Cinematic bottom gradient */}

              <div
                aria-hidden="true"
                className="
                  pointer-events-none absolute inset-0

                  bg-[linear-gradient(180deg,transparent_0%,transparent_42%,rgba(9,44,54,0.12)_60%,rgba(9,44,54,0.84)_100%)]
                "
              />

              {/* Subtle blue-green colour grading */}

              <div
                aria-hidden="true"
                className="
                  pointer-events-none absolute inset-0

                  bg-[linear-gradient(135deg,rgba(20,157,219,0.06),transparent_50%,rgba(22,163,74,0.06))]
                "
              />

              {/* Image editorial caption */}

              <div
                className="
                  absolute inset-x-0 bottom-0

                  px-5 pb-7

                  sm:px-7 sm:pb-8

                  md:px-4 md:pb-9

                  lg:px-6 lg:pb-9

                  xl:px-8 xl:pb-9
                "
              >
                <div className="flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="
                      h-px w-5 shrink-0
                      bg-[#A5E5D0]
                    "
                  />

                  <p
                    className="
                      text-[8px] font-medium
                      uppercase tracking-[0.16em]
                      text-[#D6EFEB]

                      sm:text-[10px]
                      md:text-[8px]
                      lg:text-[10px]
                    "
                  >
                    The art of moving well
                  </p>
                </div>

                <p
                  className="
                    mt-2

                    text-[23px] font-medium
                    leading-[1.15]
                    tracking-[-0.045em]
                    text-white

                    sm:text-[34px]
                    md:text-[24px]
                    lg:text-[30px]
                    xl:text-[36px]
                  "
                >
                  Better movement.{" "}

                  <span
                    className="
                      font-serif font-normal italic
                      text-[#A5E5D0]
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
              className="
                absolute left-0 top-[8%] z-20

                flex items-center gap-2

                rounded-full
                border border-white/90
                bg-white/90

                p-1.5 pr-3

                shadow-[0_8px_30px_rgba(16,71,93,0.09)]
                backdrop-blur-xl

                sm:gap-2.5 sm:p-2 sm:pr-4

                md:p-1.5 md:pr-3

                lg:p-2 lg:pr-4
              "
            >
              <span
                className="
                  flex h-8 w-8 shrink-0
                  items-center justify-center

                  rounded-full

                  bg-[linear-gradient(135deg,#149DDB,#089B92)]

                  text-[11px] font-medium
                  text-white

                  sm:h-10 sm:w-10
                  sm:text-[12px]

                  md:h-8 md:w-8

                  lg:h-10 lg:w-10
                "
              >
                02
              </span>

              <span className="min-w-0">
                <span
                  className="
                    block text-[7px]
                    font-semibold uppercase
                    tracking-[0.06em]
                    text-[#587C89]

                    sm:text-[8px]
                  "
                >
                  Wellness Program
                </span>

                <span
                  className="
                    mt-0.5 block text-[10px]
                    font-medium text-[#10475D]

                    sm:text-[11px]
                  "
                >
                  Medical Exercise
                </span>
              </span>
            </div>

            {/* =============================
                FLOATING MOVEMENT EMBLEM
            ============================== */}

            <div
              aria-hidden="true"
              className="
                absolute right-0 top-[26%] z-20

                flex h-[54px] w-[54px]
                items-center justify-center

                rounded-full
                border border-white/70

                bg-[#E5F4FC]/80

                shadow-[0_8px_24px_rgba(16,71,93,0.08)]
                backdrop-blur-md

                sm:h-[70px] sm:w-[70px]

                md:h-[56px] md:w-[56px]

                lg:h-[72px] lg:w-[72px]

                xl:h-[80px] xl:w-[80px]
              "
            >
              {/* Inner orbital border */}

              <span
                className="
                  absolute inset-[6px]

                  rounded-full
                  border border-[#149DDB]/15
                "
              />

              <span
                className="
                  absolute inset-[10px]

                  rounded-full
                  bg-[linear-gradient(135deg,#FFFFFF80,#D7F0EE80)]
                "
              />

              <PersonStanding
                strokeWidth={1.35}
                className="
                  relative h-6 w-6
                  text-[#087F91]

                  sm:h-8 sm:w-8

                  md:h-6 md:w-6

                  lg:h-8 lg:w-8

                  xl:h-9 xl:w-9
                "
              />
            </div>

            {/* =============================
                FLOATING PERSONALISED CARD
            ============================== */}

            <div
              className="
                absolute bottom-0 right-0 z-30

                flex items-center gap-2

                rounded-[14px]
                border border-white/90
                bg-white/95

                p-2.5

                shadow-[0_12px_35px_rgba(16,71,93,0.12)]
                backdrop-blur-xl

                sm:gap-3 sm:p-3.5
                sm:rounded-[16px]

                md:gap-2 md:p-2.5

                lg:gap-3 lg:p-3.5

                xl:px-4 xl:py-4
              "
            >
              {/* Card icon */}

              <span
                className="
                  flex h-9 w-9 shrink-0
                  items-center justify-center

                  rounded-[10px]
                  bg-[#E5F4FC]
                  text-[#149DDB]

                  sm:h-11 sm:w-11

                  md:h-9 md:w-9

                  lg:h-12 lg:w-12
                  lg:rounded-[12px]
                "
              >
                <Activity
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className="
                    h-5 w-5

                    sm:h-6 sm:w-6
                  "
                />
              </span>

              {/* Card text */}

              <span className="min-w-0">
                <span
                  className="
                    block text-[11px]
                    font-medium text-[#10475D]

                    sm:text-[13px]

                    md:text-[11px]

                    lg:text-[13px]
                    xl:text-[14px]
                  "
                >
                  Movement, personalised.
                </span>

                <span
                  className="
                    mt-1 block text-[9px]
                    text-[#587C89]

                    sm:text-[11px]

                    md:text-[9px]

                    lg:text-[11px]
                  "
                >
                  Designed around you.
                </span>
              </span>

              <span
                className="
                  ml-1 hidden h-7 w-7
                  shrink-0 items-center
                  justify-center rounded-full

                  bg-[#F1F9F7]
                  text-[#089B92]

                  sm:flex
                  md:hidden
                  lg:flex
                "
              >
                <Check
                  size={14}
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
              </span>
            </div>

            {/* =============================
                SMALL PROGRAM SIGNATURE
            ============================== */}

            <div
              className="
                absolute bottom-1 left-1

                flex items-center gap-1

                sm:bottom-2 sm:left-3

                md:bottom-1 md:left-0

                lg:bottom-2 lg:left-2
              "
            >
              <span
                aria-hidden="true"
                className="
                  h-1.5 w-1.5 rounded-full
                  bg-[#149DDB]
                "
              />

              <span
                aria-hidden="true"
                className="
                  h-1.5 w-1.5 rounded-full
                  bg-[#089B92]
                "
              />

              <span
                aria-hidden="true"
                className="
                  h-1.5 w-1.5 rounded-full
                  bg-[#16A34A]
                "
              />

              <span
                className="
                  ml-1.5 text-[8px]
                  font-medium uppercase
                  tracking-[0.14em]
                  text-[#587C89]

                  sm:text-[9px]
                "
              >
                Move
              </span>
            </div>
          </div>
        </div>

        {/* ===================================
            04 — BOTTOM PROGRAM HIGHLIGHTS
        ==================================== */}

        <div
          className="
            relative isolate mt-7
            overflow-hidden

            rounded-[16px]
            border border-[#D5E3DC]
            bg-white/55

            backdrop-blur-md

            sm:mt-8 sm:rounded-[18px]

            lg:mt-9
            xl:mt-10
          "
        >
          <div
            className="
              grid grid-cols-1
              divide-y divide-[#D5E3DC]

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
                    group flex min-w-0
                    items-center gap-3

                    px-4 py-3.5

                    transition-colors duration-500

                    hover:bg-white/70

                    sm:gap-2.5
                    sm:px-3 sm:py-4

                    lg:gap-4
                    lg:px-5 lg:py-5

                    xl:px-6
                  "
                >
                  {/* Highlight icon */}

                  <span
                    className="
                      flex h-10 w-10 shrink-0
                      items-center justify-center

                      rounded-[11px]

                      transition-transform duration-500

                      motion-safe:group-hover:scale-105
                      motion-reduce:transition-none

                      sm:h-10 sm:w-10

                      lg:h-12 lg:w-12
                      lg:rounded-[13px]
                    "
                    style={{
                      backgroundColor: item.background,
                      color: item.color,
                    }}
                  >
                    <Icon
                      strokeWidth={1.5}
                      aria-hidden="true"
                      className="
                        h-5 w-5

                        lg:h-6 lg:w-6
                      "
                    />
                  </span>

                  {/* Highlight information */}

                  <div className="min-w-0">
                    <h2
                      className="
                        text-[13px] font-medium
                        leading-[1.4]
                        text-[#10475D]

                        sm:text-[11px]

                        lg:text-[13px]
                        xl:text-[14px]
                      "
                    >
                      {item.title}
                    </h2>

                    <p
                      className="
                        mt-1 text-[11px]
                        leading-[1.5]
                        text-[#587C89]

                        sm:text-[10px]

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

          {/* Signature gradient bottom border */}

          <div
            aria-hidden="true"
            className="
              absolute inset-x-0 bottom-0

              h-[2px]

              bg-[linear-gradient(90deg,#149DDB_0%,#089B92_50%,#16A34A_100%)]

              opacity-40
            "
          />
        </div>
      </div>
    </section>
  );
}
