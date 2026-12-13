import Image from "next/image";
import Link from "next/link";

import {
  ArrowUpRight,
  ArrowDown,
  ChevronRight,
  HeartHandshake,
  HeartPulse,
  Fingerprint,
  Sprout,
  MapPin,
  Check,
  Sparkles,
} from "lucide-react";

/* =========================================
   HERO DATA
========================================= */

const benefits = [
  "Personalised lifestyle guidance",
  "Healthier everyday routines",
  "Sustainable behavioural change",
];

const highlights = [
  {
    title: "Individual understanding",
    description: "Your lifestyle. Your needs.",
    icon: Fingerprint,
    color: "#087FA8",
    background: "#E5F4FC",
  },
  {
    title: "Compassionate guidance",
    description: "Support at every step.",
    icon: HeartHandshake,
    color: "#087F79",
    background: "#E1F5F2",
  },
  {
    title: "Lasting healthy habits",
    description: "Small changes that matter.",
    icon: Sprout,
    color: "#168344",
    background: "#E8F7ED",
  },
];

/* =========================================
   LIFESTYLE COUNSELLING HERO
========================================= */

export default function LifestyleHero() {
  return (
    <section
      aria-labelledby="lifestyle-hero-heading"
      className="
        relative isolate
        overflow-hidden
        bg-[#f4f6f0]
      "
    >
      {/* =========================================
          01 — SECTION BACKGROUND
      ========================================== */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute inset-0 z-0
          overflow-hidden
        "
      >
        {/* Base gradient */}

        <div
          className="
            absolute inset-0
            bg-[linear-gradient(115deg,#EAF5F8_0%,#F4F6F0_43%,#E3F2E9_100%)]
          "
        />

        {/* FitSol blue ambient light */}

        <div
          className="
            absolute -left-[180px] -top-[220px]
            h-[650px] w-[650px]
            rounded-full
            bg-[#149DDB]/[0.09]
            blur-[140px]
          "
        />

        {/* Signature teal ambient light */}

        <div
          className="
            absolute left-[40%] top-[10%]
            h-[500px] w-[500px]
            rounded-full
            bg-[#089B92]/[0.07]
            blur-[140px]
          "
        />

        {/* FitSol green ambient light */}

        <div
          className="
            absolute -right-[180px] top-[5%]
            h-[700px] w-[700px]
            rounded-full
            bg-[#16A34A]/[0.09]
            blur-[150px]
          "
        />

        {/* Decorative contour lines */}

        <svg
          viewBox="0 0 700 700"
          fill="none"
          className="
            absolute -right-[220px] -top-[260px]
            h-[650px] w-[650px]
            opacity-[0.11]
            lg:h-[850px] lg:w-[850px]
          "
        >
          {Array.from({ length: 16 }).map(
            (_, index) => (
              <ellipse
                key={index}
                cx="350"
                cy="350"
                rx={65 + index * 20}
                ry={85 + index * 22}
                stroke="#087F91"
                strokeWidth="0.8"
                transform="rotate(-35 350 350)"
              />
            )
          )}
        </svg>

        {/* Seamless transition to next section */}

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

      {/* =========================================
          02 — SHARED FITSOL CONTAINER
      ========================================== */}

      <div
        className="
          relative z-10
          mx-auto w-full
          max-w-[1600px]
          px-5 sm:px-10 lg:px-16 xl:px-[6%]
          pb-5 pt-4
          sm:pb-6 sm:pt-5
          lg:pb-7 lg:pt-6
        "
      >
        {/* =========================================
            03 — BREADCRUMB NAVIGATION
        ========================================== */}

        <nav
          aria-label="Breadcrumb"
          className="
            flex flex-wrap items-center
            gap-x-2 gap-y-1
            text-[10px]
            text-[#67858D]
            sm:text-[11px]
            lg:text-[12px]
          "
        >
          <Link
            href="/"
            className="
              transition-colors
              hover:text-[#087F91]
            "
          >
            Home
          </Link>

          <ChevronRight
            size={12}
            strokeWidth={1.6}
            aria-hidden="true"
            className="text-[#91ACA9]"
          />

          <Link
            href="/wellness-program"
            className="
              transition-colors
              hover:text-[#087F91]
            "
          >
            Wellness Programs
          </Link>

          <ChevronRight
            size={12}
            strokeWidth={1.6}
            aria-hidden="true"
            className="text-[#91ACA9]"
          />

          <span
            aria-current="page"
            className="
              font-medium
              text-[#10475D]
            "
          >
            Lifestyle Counselling
          </span>
        </nav>

        {/* =========================================
            04 — MAIN HERO GRID
        ========================================== */}

        <div
          className="
            mt-6 grid items-center
            gap-8
            sm:mt-7
            md:grid-cols-[1fr_1fr]
            md:gap-6
            lg:mt-8
            lg:grid-cols-[1.02fr_0.98fr]
            lg:gap-12
            xl:gap-16
          "
        >
          {/* =========================================
              LEFT — EDITORIAL CONTENT
          ========================================== */}

          <div className="relative min-w-0">

            {/* Program eyebrow */}

            <div
              className="
                inline-flex items-center gap-2.5
                rounded-full
                border border-[#CDE5DB]
                bg-white/60
                px-3.5 py-2
                backdrop-blur-sm
              "
            >
              <span
                className="
                  flex h-6 w-6
                  items-center justify-center
                  rounded-full
                  bg-[#E1F5F2]
                  text-[#087F91]
                "
              >
                <HeartPulse
                  size={14}
                  strokeWidth={1.7}
                  aria-hidden="true"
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
                Balance for better living
              </span>
            </div>

            {/* Main SEO heading */}

            <h1
              id="lifestyle-hero-heading"
              className="mt-5 sm:mt-6 lg:mt-7"
            >
              <span
                className="
                  block
                  text-[10px] font-semibold
                  uppercase tracking-[0.18em]
                  text-[#52727D]
                  sm:text-[11px]
                  xl:text-[12px]
                "
              >
                Lifestyle Counselling in Delhi
              </span>

              <span
                className="
                  mt-3 block
                  text-[42px] font-medium
                  leading-[1.03]
                  tracking-[-0.06em]
                  text-[#10475D]
                  sm:text-[56px]
                  md:text-[43px]
                  lg:text-[54px]
                  xl:text-[66px]
                  2xl:text-[76px]
                "
              >
                Small changes.
              </span>

              <span
                className="
                  mt-1.5 block
                  bg-gradient-to-r
                  from-[#087FA8]
                  via-[#089B92]
                  to-[#168344]
                  bg-clip-text
                  font-serif italic
                  text-[42px] font-normal
                  leading-[1.08]
                  tracking-[-0.055em]
                  text-transparent
                  sm:text-[56px]
                  md:text-[43px]
                  lg:text-[54px]
                  xl:text-[66px]
                  2xl:text-[76px]
                "
              >
                Meaningful progress.
              </span>
            </h1>

            {/* Signature decorative accent */}

            <div
              aria-hidden="true"
              className="
                mt-5 flex items-center gap-2
                sm:mt-6
              "
            >
              <span
                className="
                  h-[2px] w-14
                  bg-gradient-to-r
                  from-[#149DDB]
                  via-[#089B92]
                  to-[#16A34A]
                "
              />

              <span
                className="
                  h-1.5 w-1.5
                  rounded-full
                  bg-[#089B92]
                "
              />

              <span
                className="
                  h-px w-10
                  bg-[#C7DDD5]
                "
              />
            </div>

            {/* SEO-enriched introduction */}

            <p
              className="
                mt-4 max-w-[590px]
                text-[14px]
                leading-[1.85]
                text-[#52727D]
                sm:text-[15px]
                md:text-[14px]
                lg:text-[15px]
                xl:text-[16px]
              "
            >
              Discover FitSol&apos;s personalised{" "}
              <strong
                className="
                  font-semibold
                  text-[#10475D]
                "
              >
                Lifestyle Counselling Program in
                South Delhi
              </strong>{" "}
              - a compassionate approach to healthier
              habits, balanced daily routines and
              sustainable lifestyle changes, designed
              around your health, personal goals and
              everyday life.
            </p>

            {/* Program benefits */}

            <ul
              className="
                mt-5 flex flex-col
                gap-2.5
                sm:mt-6
                lg:gap-3
              "
            >
              {benefits.map((benefit) => (
                <li
                  key={benefit}
                  className="
                    flex items-center gap-2.5
                    text-[12px] font-medium
                    text-[#10475D]
                    sm:text-[13px]
                    xl:text-[14px]
                  "
                >
                  <span
                    className="
                      flex h-[19px] w-[19px]
                      shrink-0
                      items-center justify-center
                      rounded-full
                      bg-[#DFF2E8]
                      text-[#168344]
                    "
                  >
                    <Check
                      size={12}
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                  </span>

                  {benefit}
                </li>
              ))}
            </ul>

            {/* =========================================
                HERO CTA BUTTONS
            ========================================== */}

            <div
              className="
                mt-7 flex flex-nowrap
                items-center justify-center
                gap-2.5
                sm:gap-3
                md:justify-start
                lg:mt-8
              "
            >
              {/* Primary CTA */}

              <Link
                href="/contact"
                className="
                  group inline-flex
                  min-w-0 flex-1 sm:flex-none
                  items-center justify-center
                  gap-1
                  rounded-full
                  bg-[linear-gradient(135deg,#087FA8_0%,#089B92_55%,#168344_100%)]
                  px-2 py-3
                  text-center text-[10px] font-semibold leading-tight
                  text-white
                  shadow-[0_6px_22px_rgba(8,127,145,0.20)]
                  transition-all duration-300
                  hover:shadow-[0_10px_28px_rgba(8,127,145,0.30)]
                  motion-safe:hover:-translate-y-0.5
                  motion-reduce:transition-none
                  focus-visible:outline-none
                  focus-visible:ring-2
                  focus-visible:ring-[#149DDB]
                  focus-visible:ring-offset-2
                  sm:gap-2 sm:px-5 sm:py-3.5 sm:text-[12px]
                  xl:gap-3 xl:px-6
                  xl:py-4 xl:text-[13px]
                "
              >
                Start your wellness journey

                <ArrowUpRight
                  size={16}
                  strokeWidth={1.8}
                  aria-hidden="true"
                  className="
                    shrink-0
                    transition-transform duration-300
                    motion-safe:group-hover:translate-x-0.5
                    motion-safe:group-hover:-translate-y-0.5
                    motion-reduce:transition-none
                  "
                />
              </Link>

              {/* Secondary CTA */}

              <Link
                href="#lifestyle-overview"
                className="
                  group inline-flex
                  min-w-0 flex-1 sm:flex-none
                  items-center justify-center
                  gap-1
                  rounded-full
                  border border-[#C5DDD4]
                  bg-white/45
                  px-2 py-3
                  text-center text-[10px] font-medium leading-tight
                  text-[#10475D]
                  backdrop-blur-sm
                  transition-all duration-300
                  hover:border-[#089B92]
                  hover:bg-white
                  focus-visible:outline-none
                  focus-visible:ring-2
                  focus-visible:ring-[#149DDB]
                  motion-reduce:transition-none
                  sm:gap-2 sm:px-5 sm:py-3.5 sm:text-[12px]
                  xl:gap-3 xl:px-6
                  xl:py-4 xl:text-[13px]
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

            {/* Clinic location */}

            <div
              className="
                mt-5 flex items-center
                justify-center gap-2
                text-[11px]
                text-[#67858D]
                sm:text-[12px]
                md:justify-start
              "
            >
              <MapPin
                size={15}
                strokeWidth={1.7}
                aria-hidden="true"
                className="shrink-0 text-[#087F91]"
              />

              <span>
                Panchsheel Enclave, South Delhi
              </span>
            </div>
          </div>

          {/* =========================================
              RIGHT — PREMIUM HERO VISUAL
          ========================================== */}

          <div
            className="
              relative isolate min-w-0
              px-3 pb-5 pt-5
              sm:px-7 sm:pb-6 sm:pt-7
              md:px-3 md:pb-4 md:pt-5
              lg:px-6 lg:pb-6 lg:pt-7
              xl:px-8
            "
          >
            {/* Organic visual backdrop */}

            <div
              aria-hidden="true"
              className="
                pointer-events-none
                absolute inset-x-[5%]
                bottom-[3%] top-[4%]
                -z-10
                rotate-[-6deg]
                rounded-t-[45%]
                rounded-b-[30%]
                bg-[linear-gradient(145deg,#D7EDF3_0%,#D8EEE6_50%,#C9E6D2_100%)]
              "
            />

            {/* Outer orbital rings */}

            <div
              aria-hidden="true"
              className="
                pointer-events-none
                absolute inset-x-[1%]
                bottom-[1%] top-[1%]
                -z-10
                rotate-[8deg]
                rounded-t-[48%]
                rounded-b-[30%]
                border border-[#089B92]/15
              "
            />

            <div
              aria-hidden="true"
              className="
                pointer-events-none
                absolute inset-x-[8%]
                bottom-[0%] top-[0%]
                -z-10
                rotate-[-12deg]
                rounded-t-[48%]
                rounded-b-[25%]
                border border-[#149DDB]/15
              "
            />

            {/* Ambient halo */}

            <div
              aria-hidden="true"
              className="
                pointer-events-none
                absolute left-1/2 top-1/2
                -z-10
                h-[80%] w-[90%]
                -translate-x-1/2
                -translate-y-1/2
                rounded-full
                bg-[#089B92]/10
                blur-[65px]
              "
            />

            {/* =========================================
                MAIN ARCH IMAGE
            ========================================== */}

            <div
              className="
                group relative isolate
                mx-auto w-full
                max-w-[570px]
                aspect-[1.08/1]
                overflow-hidden
                rounded-t-[42%]
                rounded-b-[24px]
                bg-[#CDE5D7]
                shadow-[0_20px_55px_rgba(16,71,93,0.18)]
                sm:aspect-[1.16/1]
                md:aspect-[0.85/1]
                lg:aspect-[1.03/1]
                xl:aspect-[1.13/1]
              "
            >
              <Image
                src="/programs/lifestyle-hero-v1.png"
                alt="Lifestyle counselling consultation with a wellness professional discussing healthy daily habits with a patient"
                fill
                priority
                sizes="
                  (max-width: 767px) 90vw,
                  (max-width: 1023px) 44vw,
                  (max-width: 1535px) 43vw,
                  570px
                "
                className="
                  object-cover object-top
                  transition-transform duration-[1200ms]
                  ease-out
                  motion-safe:group-hover:scale-[1.045]
                  motion-reduce:transition-none
                "
              />

              {/* Subtle photographic colour grading */}

              <div
                aria-hidden="true"
                className="
                  pointer-events-none
                  absolute inset-0
                  bg-[linear-gradient(145deg,rgba(8,127,145,0.05),transparent_45%,rgba(16,71,93,0.08))]
                "
              />

              {/* Bottom image gradient */}

              <div
                aria-hidden="true"
                className="
                  pointer-events-none
                  absolute inset-x-0 bottom-0
                  h-[45%]
                  bg-[linear-gradient(to_top,rgba(7,42,47,0.88)_0%,rgba(7,42,47,0.38)_55%,transparent_100%)]
                "
              />

              {/* Editorial image caption */}

              <div
                className="
                  absolute inset-x-0 bottom-0
                  p-5
                  sm:p-6
                  md:p-4
                  lg:p-6
                  xl:p-7
                "
              >
                <div className="flex items-center gap-2">
                  <span
                    className="
                      h-px w-5
                      bg-[#A5E6B5]
                    "
                  />

                  <span
                    className="
                      text-[8px] font-medium
                      uppercase tracking-[0.18em]
                      text-[#D0EFE2]
                      sm:text-[9px]
                      xl:text-[10px]
                    "
                  >
                    The art of living well
                  </span>
                </div>

                <p
                  className="
                    mt-2 font-serif italic
                    text-[25px]
                    leading-tight
                    tracking-[-0.03em]
                    text-white
                    sm:text-[32px]
                    md:text-[25px]
                    lg:text-[32px]
                    xl:text-[37px]
                  "
                >
                  Find your balance.
                </p>
              </div>
            </div>

            {/* =========================================
                FLOATING PROGRAM NUMBER
            ========================================== */}

            <div
              className="
                absolute left-0 top-[12%]
                z-20
                flex items-center gap-2.5
                rounded-[12px]
                border border-white/80
                bg-white/85
                px-3 py-2.5
                shadow-[0_8px_30px_rgba(16,71,93,0.12)]
                backdrop-blur-xl
                sm:left-2
                sm:rounded-[15px]
                sm:px-4 sm:py-3
                md:left-0
                xl:left-3
              "
            >
              <div
                className="
                  text-[27px] font-medium
                  leading-none
                  tracking-[-0.06em]
                  text-[#087F91]
                  sm:text-[32px]
                "
              >
                03
              </div>

              <span
                aria-hidden="true"
                className="
                  h-7 w-px
                  bg-[#CDE3DC]
                "
              />

              <div>
                <p
                  className="
                    text-[8px] font-semibold
                    uppercase tracking-[0.13em]
                    text-[#67858D]
                    sm:text-[9px]
                  "
                >
                  Wellness
                </p>

                <p
                  className="
                    mt-0.5 text-[11px]
                    font-medium
                    text-[#10475D]
                    sm:text-[12px]
                  "
                >
                  Balance.
                </p>
              </div>
            </div>

            {/* =========================================
                FLOATING WELLNESS EMBLEM
            ========================================== */}

            <div
              aria-hidden="true"
              className="
                absolute -right-1 top-[31%]
                z-20
                flex h-[58px] w-[58px]
                items-center justify-center
                rounded-full
                border border-white/80
                bg-[#F1F9F7]/90
                shadow-[0_8px_25px_rgba(8,127,145,0.14)]
                backdrop-blur-xl
                sm:right-0
                sm:h-[76px] sm:w-[76px]
                md:h-[58px] md:w-[58px]
                lg:h-[76px] lg:w-[76px]
                xl:right-1
                xl:h-[88px] xl:w-[88px]
              "
            >
              {/* Outer orbital ring */}

              <span
                className="
                  absolute -inset-2
                  rounded-full
                  border border-dashed
                  border-[#089B92]/30
                "
              />

              {/* Inner orbital ring */}

              <span
                className="
                  absolute inset-1.5
                  rounded-full
                  border border-[#089B92]/15
                "
              />

              {/* Orbit dot */}

              <span
                className="
                  absolute -top-[10px]
                  left-1/2
                  h-1.5 w-1.5
                  -translate-x-1/2
                  rounded-full
                  bg-[#16A34A]
                "
              />

              <HeartHandshake
                strokeWidth={1.35}
                className="
                  h-7 w-7
                  text-[#087F91]
                  sm:h-9 sm:w-9
                  md:h-7 md:w-7
                  lg:h-9 lg:w-9
                  xl:h-10 xl:w-10
                "
              />
            </div>

            {/* =========================================
                FLOATING PERSONALISED CARE CARD
            ========================================== */}

            <div
              className="
                absolute bottom-0 right-0
                z-20
                flex items-center gap-2.5
                rounded-[14px]
                border border-white/80
                bg-white/90
                p-2.5 pr-4
                shadow-[0_10px_35px_rgba(16,71,93,0.14)]
                backdrop-blur-xl
                sm:gap-3
                sm:rounded-[17px]
                sm:p-3 sm:pr-5
                lg:bottom-1
                xl:right-2
              "
            >
              <div
                className="
                  flex h-10 w-10
                  shrink-0
                  items-center justify-center
                  rounded-[11px]
                  bg-[linear-gradient(135deg,#E5F4FC,#E1F5F2,#E8F7ED)]
                  text-[#087F91]
                  sm:h-12 sm:w-12
                  sm:rounded-[13px]
                "
              >
                <Sparkles
                  size={21}
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </div>

              <div>
                <p
                  className="
                    text-[12px] font-semibold
                    tracking-[-0.02em]
                    text-[#10475D]
                    sm:text-[14px]
                  "
                >
                  Personalised for you.
                </p>

                <p
                  className="
                    mt-1 text-[9px]
                    text-[#67858D]
                    sm:text-[11px]
                  "
                >
                  Healthier habits. Better living.
                </p>
              </div>
            </div>

            {/* Decorative dots */}

            <div
              aria-hidden="true"
              className="
                absolute bottom-[1%] left-[1%]
                -z-10
                grid grid-cols-5 gap-[6px]
                opacity-35
                sm:gap-2
              "
            >
              {Array.from({ length: 20 }).map(
                (_, index) => (
                  <span
                    key={index}
                    className="
                      h-[3px] w-[3px]
                      rounded-full
                      bg-[#089B92]
                    "
                  />
                )
              )}
            </div>
          </div>
        </div>

        {/* =========================================
            05 — CLINICAL HIGHLIGHTS STRIP
        ========================================== */}

        <div
          className="
            relative mt-8
            grid grid-cols-1
            overflow-hidden
            rounded-[18px]
            border border-[#D5E3DC]
            bg-white/60
            backdrop-blur-sm
            sm:mt-9
            sm:grid-cols-3
            lg:mt-10
            lg:rounded-[20px]
          "
        >
          {highlights.map((item, index) => {
            const Icon = item.icon;

            return (
              <article
                key={item.title}
                className={`
                  group flex min-w-0
                  items-center gap-3
                  p-4
                  sm:flex-col
                  sm:items-start
                  sm:gap-3
                  sm:p-4
                  lg:flex-row
                  lg:items-center
                  lg:gap-4
                  lg:p-5
                  ${
                    index !== highlights.length - 1
                      ? "border-b border-[#D5E3DC] sm:border-b-0 sm:border-r"
                      : ""
                  }
                `}
              >
                {/* Highlight icon */}

                <div
                  className="
                    flex h-12 w-12
                    shrink-0
                    items-center justify-center
                    rounded-[13px]
                    transition-transform duration-500
                    motion-safe:group-hover:scale-105
                    motion-reduce:transition-none
                    xl:h-[52px] xl:w-[52px]
                  "
                  style={{
                    backgroundColor: item.background,
                    color: item.color,
                  }}
                >
                  <Icon
                    size={24}
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                </div>

                {/* Highlight content */}

                <div className="min-w-0">
                  <h2
                    className="
                      text-[13px] font-semibold
                      leading-tight
                      tracking-[-0.02em]
                      text-[#10475D]
                      sm:text-[14px]
                      xl:text-[15px]
                    "
                  >
                    {item.title}
                  </h2>

                  <p
                    className="
                      mt-1.5
                      text-[11px]
                      leading-relaxed
                      text-[#67858D]
                      xl:text-[12px]
                    "
                  >
                    {item.description}
                  </p>
                </div>
              </article>
            );
          })}

          {/* Signature gradient border */}

          <div
            aria-hidden="true"
            className="
              absolute inset-x-0 bottom-0
              h-px
              bg-gradient-to-r
              from-[#149DDB]/60
              via-[#089B92]/60
              to-[#16A34A]/60
            "
          />
        </div>
      </div>
    </section>
  );
}