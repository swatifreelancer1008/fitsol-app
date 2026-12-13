
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

import {
  Apple,
  Activity,
  Brain,
  HeartHandshake,
  ArrowUpRight,
  Plus,
} from "lucide-react";

/* =========================================
   WELLNESS PROGRAM DATA
========================================= */

const programs = [
  {
    id: "nutrition",
    number: "01",
    word: "Nourish.",
    title: "Medical Nutrition Program",

    description:
      "Personalised medical nutrition guidance for better health, balanced eating and sustainable everyday well-being.",

    image: "/programs/medical-nutrition.png",

    alt: "Medical nutrition consultation and personalised dietary guidance at FitSol Delhi",

    href: "/wellness-program/medical-nutrition",

    icon: Apple,

    color: "#16A34A",
    lightColor: "#B7E8BD",

    position: "50% 30%",
  },

  {
    id: "exercise",
    number: "02",
    word: "Move.",
    title: "Medical Exercise Program",

    description:
      "Medically guided exercise designed around your individual health, physical abilities, strength and mobility goals.",

    image: "/programs/medical-exercise.png",

    alt: "Medically guided exercise and physical fitness program at FitSol Delhi",

    href: "/wellness-program/medical-exercise",

    icon: Activity,

    color: "#149DDB",
    lightColor: "#A4DFF5",

    position: "50% 30%",
  },

  {
    id: "lifestyle",
    number: "03",
    word: "Balance.",
    title: "Lifestyle Counselling",

    description:
      "Develop healthier habits, manage everyday stress and create sustainable routines through personalised lifestyle counselling.",

    image: "/programs/lifestyle-counselling.png",

    alt: "Personalised lifestyle counselling and emotional well-being at FitSol Delhi",

    href: "/wellness-program/lifestyle-counselling",

    icon: Brain,

    color: "#089B92",
    lightColor: "#A3E4D8",

    position: "50% 25%",
  },

  {
    id: "geriatric",
    number: "04",
    word: "Thrive.",
    title: "Geriatric Wellness Program",

    description:
      "Integrated healthcare for older adults, supporting healthy ageing, mobility, independence and everyday quality of life.",

    image: "/programs/geriatric-wellness.png",

    alt: "Healthy ageing and personalised geriatric wellness care at FitSol Delhi",

    href: "/wellness-program/geriatric-wellness",

    icon: HeartHandshake,

    color: "#16A34A",
    lightColor: "#C3E7AE",

    position: "50% 25%",
  },
];

/* =========================================
   HOME WELLNESS PROGRAMS
========================================= */

export default function HomeWellnessPrograms() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      id="home-wellness-programs"
      aria-labelledby="home-wellness-heading"
      className="
        relative isolate
        overflow-hidden
        scroll-mt-28
        bg-[#f4f6f0]
      "
    >
      {/* =====================================
          SHARED WEBSITE CONTAINER
      ====================================== */}

      <div
        className="
          relative mx-auto
          w-full max-w-[1600px]

          px-5 sm:px-10
          lg:px-16 xl:px-[6%]

          pb-7 pt-5
          sm:pb-9 sm:pt-6
          lg:pb-10 lg:pt-7
        "
      >
        {/* ===================================
            EDITORIAL SECTION HEADER
        ==================================== */}

        <div
          className="
            grid items-end gap-4

            md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]

            md:gap-6
            lg:gap-12
          "
        >
          {/* Left heading */}

          <div className="min-w-0">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="
                  h-[1.5px] w-8
                  shrink-0

                  bg-[linear-gradient(90deg,#149DDB,#16A34A)]
                "
              />

              <span
                className="
                  text-[10px]
                  font-semibold uppercase
                  tracking-[0.18em]
                  text-[#17634F]

                  sm:text-[11px]
                "
              >
                The FitSol wellness collection
              </span>
            </div>

            <h2
              id="home-wellness-heading"
              className="
                mt-3

                text-[30px]
                font-medium
                leading-[1.12]
                tracking-[-0.05em]
                text-[#10475D]

                sm:text-[36px]
                md:text-[34px]
                lg:text-[40px]
                xl:text-[44px]
              "
            >
              Beyond recovery.{" "}

              <span
                className="
                  bg-[linear-gradient(110deg,#0876A5_0%,#089B92_55%,#168344_100%)]

                  bg-clip-text
                  text-transparent
                "
              >
                Towards wellness.
              </span>
            </h2>
          </div>

          {/* Right introduction */}

          <div className="min-w-0">
            <p
              className="
                max-w-[530px]

                text-[14px]
                leading-[1.75]
                text-[#5C706C]

                md:text-[13px]
                lg:text-[15px]
              "
            >
              Explore FitSol&apos;s personalised
              health and wellness programs in
              South Delhi, bringing together
              medical nutrition, exercise,
              lifestyle counselling and
              healthy ageing.
            </p>
          </div>
        </div>

        {/* ===================================
            SIGNATURE BRAND DIVIDER
        ==================================== */}

        <div
          aria-hidden="true"
          className="
            mt-5 flex items-center gap-1.5
          "
        >
          <span
            className="
              h-[2px] w-12 rounded-full
              bg-[#149DDB]
            "
          />

          <span
            className="
              h-[2px] w-5 rounded-full
              bg-[#16A34A]
            "
          />
        </div>

        {/* ===================================
            EXPANDABLE PHOTOGRAPHIC COLLECTION

            Mobile: Vertical accordion
            Tablet: Horizontal expandable cards
            Desktop: Horizontal expandable cards
        ==================================== */}

        <div
          className="
            mt-5 flex flex-col gap-2.5

            sm:mt-6 sm:gap-3

            md:h-[340px]
            md:flex-row
            md:items-stretch
            md:gap-2

            lg:h-[380px]
            lg:gap-3

            xl:h-[420px]
          "
        >
          {programs.map((program, index) => {
            const Icon = program.icon;

            const isActive =
              activeIndex === index;

            return (
              <article
                key={program.id}
                className={`
                  group relative isolate

                  min-w-0
                  overflow-hidden

                  rounded-[14px]
                  bg-[#10475D]

                  transition-[flex-grow,height,box-shadow]
                  duration-700
                  ease-[cubic-bezier(0.22,1,0.36,1)]

                  motion-reduce:transition-none

                  sm:rounded-[17px]

                  md:h-full
                  md:basis-0
                  md:shrink

                  ${
                    isActive
                      ? `
                        h-[350px]
                        sm:h-[380px]
                        md:h-full

                        md:grow-[2.4]
                        lg:grow-[2.65]

                        shadow-[0_12px_30px_rgba(16,71,93,0.12)]
                      `
                      : `
                        h-[105px]
                        sm:h-[125px]
                        md:h-full

                        md:grow
                      `
                  }
                `}
              >
                {/* ===========================
                    FULL-BLEED PHOTOGRAPH
                ============================ */}

                <Image
                  src={program.image}
                  alt={program.alt}
                  fill
                  loading="lazy"
                  sizes="
                    (max-width: 767px) 95vw,
                    (max-width: 1023px) 45vw,
                    45vw
                  "
                  className={`
                    object-cover

                    transition-[transform,filter]
                    duration-[1000ms]
                    ease-[cubic-bezier(0.22,1,0.36,1)]

                    motion-reduce:transition-none

                    ${
                      isActive
                        ? "scale-100"
                        : "scale-[1.04] saturate-[0.85]"
                    }
                  `}
                  style={{
                    objectPosition: program.position,
                  }}
                />

                {/* ===========================
                    ACTIVE PHOTOGRAPH GRADIENT
                ============================ */}

                <div
                  aria-hidden="true"
                  className={`
                    pointer-events-none
                    absolute inset-0 z-10

                    bg-[linear-gradient(180deg,rgba(6,31,35,0.12)_0%,transparent_22%,rgba(6,31,35,0.15)_38%,rgba(6,31,35,0.78)_72%,rgba(6,31,35,0.96)_100%)]

                    transition-opacity
                    duration-700

                    motion-reduce:transition-none

                    ${
                      isActive
                        ? "opacity-100"
                        : "opacity-0"
                    }
                  `}
                />

                {/* ===========================
                    INACTIVE PHOTOGRAPH GRADIENT

                    Horizontal gradient on mobile
                    Vertical gradient from tablet
                ============================ */}

                <div
                  aria-hidden="true"
                  className={`
                    pointer-events-none
                    absolute inset-0 z-10

                    bg-[linear-gradient(90deg,rgba(6,31,35,0.88)_0%,rgba(6,31,35,0.50)_55%,rgba(6,31,35,0.18)_100%)]

                    md:bg-[linear-gradient(180deg,rgba(6,31,35,0.18)_0%,rgba(6,31,35,0.08)_30%,rgba(6,31,35,0.50)_60%,rgba(6,31,35,0.94)_100%)]

                    transition-opacity
                    duration-700

                    motion-reduce:transition-none

                    ${
                      isActive
                        ? "opacity-0"
                        : "opacity-100"
                    }
                  `}
                />

                {/* ===========================
                    ACCESSIBLE CARD SELECTOR
                ============================ */}

                <button
                  type="button"
                  aria-label={`Explore ${program.title}`}
                  aria-pressed={isActive}
                  onClick={() => setActiveIndex(index)}
                  className="
                    absolute inset-0 z-20

                    cursor-pointer
                    rounded-[14px]

                    focus-visible:outline-none
                    focus-visible:ring-2
                    focus-visible:ring-inset
                    focus-visible:ring-[#A5E6B5]

                    sm:rounded-[17px]
                  "
                />

                {/* ===========================
                    TOP CARD IDENTITY
                ============================ */}

                <div
                  className={`
                    pointer-events-none
                    absolute inset-x-0 z-30

                    flex items-center
                    justify-between

                    p-4
                    sm:p-5
                    md:p-2.5
                    lg:p-4
                    xl:p-5

                    ${
                      isActive
                        ? "top-0"
                        : "top-1/2 -translate-y-1/2 md:top-0 md:translate-y-0"
                    }
                  `}
                >
                  {/* Program icon */}

                  <span
                    className={`
                      flex shrink-0
                      items-center justify-center

                      h-10 w-10
                      md:h-8 md:w-8
                      lg:h-10 lg:w-10

                      rounded-full
                      border border-white/25

                      backdrop-blur-md

                      transition-colors
                      duration-500

                      ${
                        isActive
                          ? "bg-white/15"
                          : "bg-[#092C36]/30"
                      }
                    `}
                    style={{
                      color: program.lightColor,
                    }}
                  >
                    <Icon
                      aria-hidden="true"
                      strokeWidth={1.5}
                      className="
                        h-5 w-5
                        md:h-4 md:w-4
                        lg:h-5 lg:w-5
                      "
                    />
                  </span>

                  {/* Program number */}

                  <span
                    className={`
                      font-medium
                      tracking-[0.1em]
                      text-white/80
                      tabular-nums

                      text-[12px]
                      md:text-[10px]
                      lg:text-[12px]

                      ${
                        isActive
                          ? "block"
                          : "hidden md:block"
                      }
                    `}
                  >
                    {program.number}
                  </span>
                </div>

                {/* ===========================
                    INACTIVE CARD CONTENT
                ============================ */}

                <div
                  aria-hidden={isActive}
                  className={`
                    pointer-events-none
                    absolute inset-0 z-30

                    flex items-center
                    justify-between gap-3

                    pl-[72px] pr-5
                    sm:pl-[80px]

                    md:inset-x-0
                    md:bottom-0
                    md:top-auto
                    md:block
                    md:p-2.5

                    lg:p-4
                    xl:p-5

                    transition-[opacity,transform,visibility]
                    duration-300

                    motion-reduce:transition-none

                    ${
                      isActive
                        ? "invisible translate-y-2 opacity-0"
                        : "visible translate-y-0 opacity-100"
                    }
                  `}
                >
                  <div className="min-w-0">
                    {/* Editorial program word */}

                    <p
                      className="
                        font-serif italic
                        leading-none
                        tracking-[-0.04em]
                        text-white

                        text-[28px]
                        sm:text-[32px]

                        md:text-[clamp(17px,2.5vw,24px)]

                        lg:text-[28px]
                        xl:text-[36px]
                      "
                    >
                      {program.word}
                    </p>

                    {/* Full program title */}

                    <h3
                      className="
                        mt-2

                        text-[12px]
                        font-medium
                        leading-[1.5]
                        text-white/85

                        md:min-h-[30px]
                        md:text-[10px]
                        md:leading-[1.45]

                        lg:min-h-[36px]
                        lg:text-[12px]

                        xl:text-[13px]
                      "
                    >
                      {program.title}
                    </h3>
                  </div>

                  {/* Expand indicator */}

                  <span
                    className="
                      flex shrink-0
                      items-center justify-center

                      h-9 w-9

                      rounded-full
                      border border-white/30

                      bg-white/10
                      text-white

                      backdrop-blur-sm

                      md:mt-3
                      md:h-7 md:w-7

                      lg:mt-4
                      lg:h-9 lg:w-9

                      transition-colors
                      duration-300

                      group-hover:bg-white/25
                    "
                  >
                    <Plus
                      aria-hidden="true"
                      strokeWidth={1.5}
                      className="
                        h-[17px] w-[17px]
                        md:h-[14px] md:w-[14px]
                        lg:h-[17px] lg:w-[17px]
                      "
                    />
                  </span>
                </div>

                {/* ===========================
                    ACTIVE EDITORIAL CONTENT
                ============================ */}

                <div
                  aria-hidden={!isActive}
                  className={`
                    pointer-events-none
                    absolute inset-x-0 bottom-0
                    z-30

                    p-5
                    sm:p-6
                    md:p-4
                    lg:p-5
                    xl:p-7

                    transition-[opacity,transform,visibility]
                    duration-500
                    ease-[cubic-bezier(0.22,1,0.36,1)]

                    motion-reduce:transition-none

                    ${
                      isActive
                        ? "visible translate-y-0 opacity-100 delay-200 motion-reduce:delay-0"
                        : "invisible translate-y-3 opacity-0"
                    }
                  `}
                >
                  {/* Program title */}

                  <h3
                    className="
                      text-[10px]
                      font-medium uppercase
                      tracking-[0.16em]

                      sm:text-[11px]
                      md:text-[9px]
                      lg:text-[11px]
                    "
                    style={{
                      color: program.lightColor,
                    }}
                  >
                    {program.title}
                  </h3>

                  {/* Large editorial display word */}

                  <p
                    className="
                      mt-2

                      font-serif
                      font-normal italic

                      leading-[0.95]
                      tracking-[-0.045em]
                      text-white

                      text-[48px]
                      sm:text-[58px]
                      md:text-[42px]
                      lg:text-[54px]
                      xl:text-[68px]
                    "
                  >
                    {program.word}
                  </p>

                  {/* Program description */}

                  <p
                    className="
                      mt-3
                      max-w-[400px]

                      text-[13px]
                      leading-[1.7]
                      text-white/85

                      md:text-[12px]
                      md:leading-[1.6]

                      lg:text-[13px]
                      lg:leading-[1.7]

                      xl:text-[14px]
                    "
                  >
                    {program.description}
                  </p>

                  {/* Program CTA */}

                  <Link
                    href={program.href}
                    tabIndex={isActive ? 0 : -1}
                    className={`
                      group/link

                      mt-4
                      inline-flex min-h-11
                      items-center gap-3

                      rounded-full
                      bg-[#E5F2DC]

                      px-4 py-2.5

                      text-[12px]
                      font-semibold
                      text-[#10483C]

                      md:mt-3
                      md:px-3.5
                      md:text-[11px]

                      lg:mt-4
                      lg:px-4
                      lg:text-[12px]

                      transition-colors
                      duration-300

                      hover:bg-white

                      focus-visible:outline-none
                      focus-visible:ring-2
                      focus-visible:ring-white
                      focus-visible:ring-offset-2
                      focus-visible:ring-offset-[#10483C]

                      ${
                        isActive
                          ? "pointer-events-auto"
                          : "pointer-events-none"
                      }
                    `}
                  >
                    Explore program

                    <ArrowUpRight
                      aria-hidden="true"
                      size={15}
                      strokeWidth={1.6}
                      className="
                        shrink-0

                        transition-transform
                        duration-300

                        motion-safe:group-hover/link:-translate-y-0.5
                        motion-safe:group-hover/link:translate-x-0.5
                      "
                    />
                  </Link>
                </div>

                {/* ===========================
                    ACTIVE BRAND ACCENT
                ============================ */}

                <div
                  aria-hidden="true"
                  className={`
                    pointer-events-none

                    absolute inset-x-0 bottom-0
                    z-30 h-[2px]

                    transition-opacity
                    duration-500

                    motion-reduce:transition-none

                    ${
                      isActive
                        ? "opacity-100"
                        : "opacity-0"
                    }
                  `}
                  style={{
                    background: `linear-gradient(
                      90deg,
                      ${program.color},
                      ${program.lightColor}
                    )`,
                  }}
                />
              </article>
            );
          })}
        </div>

        {/* ===================================
            MINIMAL SECTION FOOTER
        ==================================== */}

        <div
          className="
            mt-4

            flex flex-col
            items-center justify-between
            gap-2

            pb-4

            sm:mt-5
            sm:flex-row
            sm:pb-5
          "
        >
          {/* Integrated wellness statement */}

          <div className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="
                h-[7px] w-[7px]
                shrink-0 rounded-full
                bg-[#16A34A]
              "
            />

            <p
              className="
                text-[12px]
                font-medium
                text-[#17634F]

                sm:text-[13px]
              "
            >
              Four programs. One integrated approach.
            </p>
          </div>

          {/* View all programs */}

          <Link
            href="/services"
            className="
              group inline-flex
              min-h-11 items-center gap-2.5

              text-[13px]
              font-semibold
              text-[#10475D]

              focus-visible:outline-none
              focus-visible:ring-2
              focus-visible:ring-[#089B92]
            "
          >
            <span
              className="
                border-b border-[#087F91]/40
                pb-0.5

                transition-colors
                duration-300

                group-hover:border-[#087F91]
                group-hover:text-[#087F91]
              "
            >
              View all wellness programs
            </span>

            <ArrowUpRight
              aria-hidden="true"
              size={16}
              strokeWidth={1.6}
              className="
                shrink-0
                text-[#087F91]

                transition-transform
                duration-300

                motion-safe:group-hover:-translate-y-0.5
                motion-safe:group-hover:translate-x-0.5
              "
            />
          </Link>
        </div>

        {/* ===================================
            ACCESSIBLE SELECTION ANNOUNCEMENT
        ==================================== */}

        <span
          role="status"
          aria-live="polite"
          className="sr-only"
        >
          {programs[activeIndex].title} selected.
          {programs[activeIndex].description}
        </span>
      </div>
    </section>
  );
}
