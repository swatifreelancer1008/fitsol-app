
"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";

import {
  Apple,
  Activity,
  HeartPulse,
  Sprout,
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  Check,
  MapPin,
} from "lucide-react";

/* =========================================
   FITSOL WELLNESS PROGRAMS
========================================= */

const programs = [
  {
    id: "medical-nutrition",
    number: "01",
    name: "Medical Nutrition Program",
    word: "Nourish",
    category: "Nutrition & health",
    title: "Better health begins with better nutrition.",
    description:
      "FitSol's Medical Nutrition Program in Delhi offers a personalised approach to nutrition, considering your health needs, dietary habits and lifestyle to support healthier eating and overall well-being.",
    benefits: [
      "Individual nutritional assessment",
      "Personalised dietary guidance",
      "Sustainable healthy eating habits",
    ],
    image: "/programs/medical-nutrition.png",
    alt: "Healthy meal preparation representing personalised medical nutrition at FitSol",
    href: "/wellness-program/medical-nutrition",
    icon: Apple,
    color: "#16A34A",
    textColor: "#167344",
    softColor: "#E8F7ED",
    gradient:
      "linear-gradient(135deg,#089B92,#16A34A)",
  },
  {
    id: "medical-exercise",
    number: "02",
    name: "Medical Exercise Program",
    word: "Move",
    category: "Movement & physical fitness",
    title: "Move better. Live stronger.",
    description:
      "Our Medical Exercise Program in South Delhi focuses on physical fitness, functional strength and mobility through structured exercise suited to your individual health needs and physical abilities.",
    benefits: [
      "Individual exercise assessment",
      "Strength and mobility training",
      "Structured exercise guidance",
    ],
    image: "/programs/medical-exercise.png",
    alt: "Patient performing guided resistance band exercises with a healthcare professional",
    href: "/wellness-program/medical-exercise",
    icon: Activity,
    color: "#149DDB",
    textColor: "#0876A5",
    softColor: "#E5F4FC",
    gradient:
      "linear-gradient(135deg,#149DDB,#087F91)",
  },
  {
    id: "lifestyle-counselling",
    number: "03",
    name: "Lifestyle Counselling",
    word: "Balance",
    category: "Lifestyle & well-being",
    title: "Small changes. Meaningful progress.",
    description:
      "FitSol's lifestyle counselling program helps you understand everyday habits and develop practical, sustainable lifestyle changes that support physical health and overall well-being.",
    benefits: [
      "Lifestyle and habit assessment",
      "Healthy routine development",
      "Practical lifestyle guidance",
    ],
    image: "/programs/lifestyle-counselling.png",
    alt: "Healthcare professional discussing healthy lifestyle habits with a patient",
    href: "/wellness-program/lifestyle-counselling",
    icon: HeartPulse,
    color: "#089B92",
    textColor: "#087F79",
    softColor: "#E1F5F2",
    gradient:
      "linear-gradient(135deg,#149DDB,#089B92)",
  },
  {
    id: "geriatric-wellness",
    number: "04",
    name: "Geriatric Wellness Program",
    word: "Thrive",
    category: "Healthy & active ageing",
    title: "Live fully at every age.",
    description:
      "Our Geriatric Wellness Program in Delhi supports healthier ageing through an individual approach to mobility, physical activity, functional independence and everyday quality of life.",
    benefits: [
      "Age-appropriate physical activity",
      "Balance and mobility support",
      "Functional independence",
    ],
    image: "/programs/geriatric-wellness.png",
    alt: "Older Indian adults enjoying an active lifestyle in a green outdoor setting",
    href: "/wellness-program/geriatric-wellness",
    icon: Sprout,
    color: "#16A34A",
    textColor: "#167344",
    softColor: "#E8F7ED",
    gradient:
      "linear-gradient(135deg,#087F91,#16A34A)",
  },
];

/* =========================================
   MAIN COMPONENT
========================================= */

export default function ProgramsShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);

  const touchStart = useRef<{
    x: number;
    y: number;
  } | null>(null);

  const activeProgram = programs[activeIndex]!;

  function nextProgram() {
    setActiveIndex(
      (previous) => (previous + 1) % programs.length
    );
  }

  function previousProgram() {
    setActiveIndex(
      (previous) =>
        (previous - 1 + programs.length) %
        programs.length
    );
  }

  /* =======================================
     MOBILE SWIPE INTERACTION
  ======================================= */

  function handleTouchStart(
    event: React.TouchEvent<HTMLDivElement>
  ) {
    const touch = event.touches[0];

    if (!touch) return;

    touchStart.current = {
      x: touch.clientX,
      y: touch.clientY,
    };
  }

  function handleTouchEnd(
    event: React.TouchEvent<HTMLDivElement>
  ) {
    const start = touchStart.current;
    const touch = event.changedTouches[0];

    touchStart.current = null;

    if (!start || !touch) return;

    const differenceX = start.x - touch.clientX;
    const differenceY = start.y - touch.clientY;

    // Ignore vertical scrolling and short gestures.

    if (
      Math.abs(differenceX) < 55 ||
      Math.abs(differenceX) <
        Math.abs(differenceY) * 1.4
    ) {
      return;
    }

    if (differenceX > 0) {
      nextProgram();
    } else {
      previousProgram();
    }
  }

  return (
    <section
      id="wellness-programs"
      aria-labelledby="wellness-programs-heading"
      className="
        relative isolate overflow-hidden
        scroll-mt-28
        bg-[#F1F9F7]
      "
    >
      {/* ===================================
          SEAMLESS BRAND BACKGROUND
      ==================================== */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          inset-0 -z-10 overflow-hidden
        "
      >
        {/* Base background */}

        <div
          className="
            absolute inset-0
            bg-[linear-gradient(120deg,#EAF5FA_0%,#F1F9F7_48%,#E9F5EC_100%)]
          "
        />

        {/* Blue ambient illumination */}

        <div
          className="
            absolute -left-40 top-[20%]
            h-[480px] w-[480px]
            rounded-full
            bg-[#149DDB]/[0.09]
            blur-[120px]
          "
        />

        {/* Green ambient illumination */}

        <div
          className="
            absolute -right-40 top-[30%]
            h-[520px] w-[520px]
            rounded-full
            bg-[#16A34A]/[0.08]
            blur-[130px]
          "
        />

        {/* Top fade — above ambient lighting */}

        <div
          className="
            absolute inset-x-0 top-0
            h-[100px] sm:h-[140px]
            bg-[linear-gradient(to_bottom,#f5f3eb_0%,rgba(245,243,235,0)_100%)]
          "
        />

        {/* Bottom fade — next section */}

        <div
          className="
            absolute inset-x-0 bottom-0
            h-[100px] sm:h-[140px]
            bg-[linear-gradient(to_top,#f4f6f0_0%,rgba(244,246,240,0)_100%)]
          "
        />
      </div>

      {/* ===================================
          SHARED FITSOL CONTAINER
      ==================================== */}

      <div
        className="
          relative
          mx-auto w-full max-w-[1600px]
          px-5 sm:px-10 lg:px-16 xl:px-[6%]
          py-8 sm:py-10 lg:py-12
        "
      >
        {/* ===================================
            EDITORIAL SECTION HEADER
        ==================================== */}

        <div
          className="
            grid items-end gap-4
            md:grid-cols-[1.15fr_0.85fr]
            md:gap-10
          "
        >
          <div>
            <div className="mb-3 flex items-center gap-3">
              <span
                aria-hidden="true"
                className="
                  h-[2px] w-8 shrink-0
                  bg-[linear-gradient(90deg,#149DDB,#089B92,#16A34A)]
                "
              />

              <span
                className="
                  text-[10px] font-semibold
                  uppercase tracking-[0.18em]
                  text-[#087F91]
                  sm:text-[11px]
                "
              >
                Explore our wellness programs
              </span>
            </div>

            <h2
              id="wellness-programs-heading"
              className="
                text-[36px] font-medium
                leading-[1.06]
                tracking-[-0.055em]
                text-[#10475D]
                sm:text-[44px]
                lg:text-[48px]
                xl:text-[54px]
              "
            >
              Find your path to

              <span
                className="
                  mt-1 block w-fit
                  bg-[linear-gradient(110deg,#0876A5_0%,#089B92_55%,#168344_100%)]
                  bg-clip-text
                  font-serif font-normal italic
                  tracking-[-0.04em]
                  text-transparent
                "
              >
                better health.
              </span>
            </h2>
          </div>

          <div className="md:pb-1">
            <p
              className="
                max-w-[520px]
                text-[14px] leading-[1.85]
                text-[#456A76]
                lg:text-[15px]
              "
            >
              Explore FitSol&apos;s four specialised
              health and wellness programs in Delhi,
              designed around your individual health
              needs, lifestyle and goals.
            </p>

            <div
              className="
                mt-3 flex items-center gap-2
                text-[12px] font-medium
                text-[#087F91]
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
        </div>

        {/* ===================================
            INTERACTIVE WELLNESS EXPLORER
        ==================================== */}

        <div
          className="
            mt-7 grid items-stretch
            gap-3 sm:mt-8 sm:gap-4

            md:grid-cols-2

            lg:grid-cols-[0.78fr_1.05fr_1.17fr]
            lg:gap-4

            xl:grid-cols-[0.76fr_1.08fr_1.16fr]
            xl:gap-5
          "
        >
          {/* =================================
              COLUMN 01 — PROGRAM SELECTOR
          ================================== */}

          <nav
            aria-label="Select a wellness program"
            className="
              relative isolate
              grid grid-cols-2 grid-rows-2
              gap-2

              md:col-span-2
              md:grid-cols-4 md:grid-rows-1

              lg:col-span-1
              lg:grid-cols-1 lg:grid-rows-4
              lg:gap-2.5
            "
          >
            {/* Desktop sliding selection background */}

            <div
              aria-hidden="true"
              className="
                pointer-events-none absolute
                inset-x-0 top-0 -z-10
                hidden overflow-hidden
                rounded-[16px]
                bg-[linear-gradient(120deg,#10475D_0%,#086C83_60%,#087F79_100%)]
                shadow-[0_8px_24px_rgba(16,71,93,0.16)]
                transition-[transform,background-color]
                duration-500
                ease-[cubic-bezier(0.22,1,0.36,1)]
                motion-reduce:transition-none
                lg:block
              "
              style={{
                height:
                  "calc((100% - 30px) / 4)",
                transform: `translateY(calc(${activeIndex * 100}% + ${activeIndex * 10}px))`,
              }}
            >
              <div
                className="
                  absolute inset-y-0 left-0
                  w-[3px]
                  transition-colors duration-500
                  motion-reduce:transition-none
                "
                style={{
                  backgroundColor: activeProgram.color,
                }}
              />

              <div
                className="
                  absolute -right-8 -top-12
                  h-32 w-32 rounded-full
                  bg-[#149DDB]/25 blur-3xl
                "
              />
            </div>

            {programs.map((program, index) => {
              const Icon = program.icon;
              const isActive = activeIndex === index;

              return (
                <button
                  key={program.id}
                  type="button"
                  aria-pressed={isActive}
                  aria-controls="wellness-program-details"
                  onClick={() => setActiveIndex(index)}
                  className={`
                    group relative isolate
                    flex min-w-0
                    flex-col justify-center
                    overflow-hidden
                    rounded-[16px] border
                    p-3 text-left
                    cursor-pointer

                    transition-[background-color,border-color,color,box-shadow]
                    duration-500
                    ease-[cubic-bezier(0.22,1,0.36,1)]
                    motion-reduce:transition-none

                    focus-visible:outline
                    focus-visible:outline-2
                    focus-visible:outline-offset-2
                    focus-visible:outline-[#087F91]

                    sm:p-4 lg:p-3.5 xl:p-4

                    ${
                      isActive
                        ? "border-transparent bg-[#10475D] text-white lg:bg-transparent"
                        : "border-[#D5E8E9] bg-white/75 text-[#10475D] hover:border-[#149DDB]/40 hover:bg-white"
                    }
                  `}
                >
                  {/* Mobile/tablet active gradient */}

                  <span
                    aria-hidden="true"
                    className={`
                      absolute inset-0 -z-10
                      bg-[linear-gradient(120deg,#10475D,#087F91,#087F79)]
                      transition-opacity duration-500
                      motion-reduce:transition-none
                      lg:hidden

                      ${
                        isActive
                          ? "opacity-100"
                          : "opacity-0"
                      }
                    `}
                  />

                  {/* Decorative program number */}

                  <span
                    aria-hidden="true"
                    className={`
                      pointer-events-none absolute
                      -bottom-4 -right-1
                      text-[78px] font-medium
                      leading-none tracking-[-0.09em]
                      transition-colors duration-500
                      motion-reduce:transition-none

                      ${
                        isActive
                          ? "text-white/[0.08]"
                          : "text-[#149DDB]/[0.045]"
                      }
                    `}
                  >
                    {program.number}
                  </span>

                  <div
                    className="
                      relative flex items-center
                      justify-between gap-2
                    "
                  >
                    <span
                      className="
                        flex h-9 w-9 shrink-0
                        items-center justify-center
                        rounded-[10px]
                        transition-colors duration-500
                        motion-reduce:transition-none
                        sm:h-10 sm:w-10
                      "
                      style={{
                        backgroundColor: isActive
                          ? "rgba(255,255,255,0.14)"
                          : program.softColor,
                        color: isActive
                          ? "#FFFFFF"
                          : program.textColor,
                      }}
                    >
                      <Icon
                        size={19}
                        strokeWidth={1.7}
                        aria-hidden="true"
                      />
                    </span>

                    <ArrowUpRight
                      size={16}
                      strokeWidth={1.6}
                      aria-hidden="true"
                      className={`
                        shrink-0
                        transition-[transform,color]
                        duration-500
                        motion-reduce:transition-none
                        motion-safe:group-hover:-translate-y-0.5
                        motion-safe:group-hover:translate-x-0.5

                        ${
                          isActive
                            ? "text-[#BCEEE7]"
                            : "text-[#087F91]"
                        }
                      `}
                    />
                  </div>

                  <span
                    className="
                      relative mt-2.5
                      text-[13px] font-medium
                      leading-snug
                      tracking-[-0.02em]
                      sm:text-[14px]
                      xl:text-[15px]
                    "
                  >
                    {program.name}
                  </span>

                  <span
                    className="
                      relative mt-1
                      text-[11px] font-medium
                      transition-colors duration-500
                      motion-reduce:transition-none
                    "
                    style={{
                      color: isActive
                        ? "#BCEEE7"
                        : program.textColor,
                    }}
                  >
                    {program.word}.
                  </span>
                </button>
              );
            })}
          </nav>

          {/* =================================
              COLUMN 02 — CINEMATIC PHOTOGRAPH
          ================================== */}

          <div
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            onTouchCancel={() => {
              touchStart.current = null;
            }}
            className="
              group relative isolate
              min-h-[280px]
              touch-pan-y
              overflow-hidden
              rounded-[20px]
              bg-[#10475D]

              sm:min-h-[340px]
              md:min-h-[380px]
              lg:min-h-[420px]
              xl:min-h-[440px]
            "
          >
            {/* =================================
                IMAGE CROSSFADE LAYERS
            ================================== */}

            {programs.map((program, index) => {
              const isActive = activeIndex === index;

              return (
                <div
                  key={program.id}
                  aria-hidden={!isActive}
                  className={`
                    absolute inset-0
                    transition-opacity
                    duration-[850ms]
                    ease-[cubic-bezier(0.22,1,0.36,1)]
                    motion-reduce:transition-none

                    ${
                      isActive
                        ? "opacity-100"
                        : "opacity-0"
                    }
                  `}
                >
                  <Image
                    src={program.image}
                    alt={isActive ? program.alt : ""}
                    fill
                    loading="eager"
                    sizes="
                      (max-width: 767px) 100vw,
                      (max-width: 1023px) 50vw,
                      34vw
                    "
                    className={`
                      object-cover object-top-left

                      transition-transform
                      duration-[1200ms]
                      ease-[cubic-bezier(0.22,1,0.36,1)]
                      motion-reduce:transition-none

                      ${
                        isActive
                          ? "scale-100"
                          : "scale-[1.06]"
                      }
                    `}
                  />
                </div>
              );
            })}

            {/* Permanent overlay — prevents flashing */}

            <div
              aria-hidden="true"
              className="
                pointer-events-none
                absolute inset-0
                bg-[linear-gradient(180deg,rgba(5,39,49,0.28)_0%,transparent_32%,rgba(5,39,49,0.08)_50%,rgba(5,39,49,0.94)_100%)]
              "
            />

            {/* =================================
                ANIMATED IMAGE ANNOTATIONS
            ================================== */}

            {programs.map((program, index) => {
              const Icon = program.icon;
              const isActive = activeIndex === index;

              return (
                <div
                  key={program.id}
                  aria-hidden={!isActive}
                  className={`
                    pointer-events-none
                    absolute inset-0
                    transition-[opacity,transform]
                    duration-500
                    ease-[cubic-bezier(0.22,1,0.36,1)]
                    motion-reduce:transition-none

                    ${
                      isActive
                        ? "translate-y-0 opacity-100"
                        : "translate-y-2 opacity-0"
                    }
                  `}
                >
                  {/* Top annotation */}

                  <div
                    className="
                      absolute inset-x-4 top-4
                      flex items-center justify-between
                      gap-2 sm:inset-x-5 sm:top-5
                    "
                  >
                    <span
                      className="
                        rounded-full
                        border border-white/30
                        bg-[#10475D]/35
                        px-3 py-1.5
                        text-[10px] font-medium
                        tracking-[0.1em]
                        text-white backdrop-blur-md
                      "
                    >
                      PROGRAM {program.number}
                    </span>

                    <span
                      className="
                        flex h-10 w-10
                        items-center justify-center
                        rounded-full
                        border border-white/25
                        text-white shadow-lg
                      "
                      style={{
                        background: program.gradient,
                      }}
                    >
                      <Icon
                        size={19}
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                    </span>
                  </div>

                  {/* Bottom editorial typography */}

                  <div
                    className="
                      absolute inset-x-0 bottom-10
                      px-5 sm:px-6
                    "
                  >
                    <p
                      className="
                        mb-2 text-[10px]
                        font-medium uppercase
                        tracking-[0.18em]
                        text-white/85
                      "
                    >
                      {program.category}
                    </p>

                    <p
                      aria-hidden="true"
                      className="
                        text-[48px] font-medium
                        leading-none tracking-[-0.06em]
                        text-white
                        sm:text-[58px]
                        lg:text-[60px]
                        xl:text-[72px]
                      "
                    >
                      {program.word}

                      <span className="text-[#77E5AD]">
                        .
                      </span>
                    </p>
                  </div>
                </div>
              );
            })}

            {/* =================================
                INTERACTIVE IMAGE PAGINATION
            ================================== */}

            <div
              className="
                absolute inset-x-0 bottom-4
                flex items-center justify-between
                gap-3 px-5 sm:px-6
              "
            >
              <div className="flex items-center gap-1.5">
                {programs.map((program, index) => (
                  <button
                    key={program.id}
                    type="button"
                    aria-label={`Show ${program.name}`}
                    aria-pressed={activeIndex === index}
                    onClick={() => setActiveIndex(index)}
                    className="
                      flex h-6 items-center
                      cursor-pointer
                      rounded-full
                      focus-visible:outline
                      focus-visible:outline-2
                      focus-visible:outline-white
                    "
                  >
                    <span
                      className={`
                        block h-[3px]
                        rounded-full
                        transition-[width,background-color]
                        duration-500
                        ease-[cubic-bezier(0.22,1,0.36,1)]
                        motion-reduce:transition-none

                        ${
                          activeIndex === index
                            ? "w-9 bg-[#77E5AD]"
                            : "w-4 bg-white/40 hover:bg-white/80"
                        }
                      `}
                    />
                  </button>
                ))}
              </div>

              <span
                aria-hidden="true"
                className="
                  text-[10px] tracking-wider
                  text-white/80 lg:hidden
                "
              >
                Swipe to explore
              </span>
            </div>

            {/* Signature bottom edge */}

            <div
              aria-hidden="true"
              className="
                absolute inset-x-0 bottom-0
                h-[3px]
                bg-[linear-gradient(90deg,#149DDB,#089B92,#16A34A)]
              "
            />
          </div>

          {/* =================================
              COLUMN 03 — PROGRAM INFORMATION
          ================================== */}

          <div
            id="wellness-program-details"
            className="
              relative isolate
              flex min-w-0 flex-col
              overflow-hidden
              rounded-[20px]
              border border-[#D5E8E9]
              bg-white
              p-5
              shadow-[0_10px_40px_rgba(16,71,93,0.045)]
              sm:p-6 lg:p-5 xl:p-7
            "
          >
            {/* Animated program accent */}

            <div
              aria-hidden="true"
              className="
                absolute inset-x-0 top-0
                h-[3px]
                transition-colors duration-500
                motion-reduce:transition-none
              "
              style={{
                backgroundColor: activeProgram.color,
              }}
            />

            {/* Dynamic corner illumination */}

            <div
              aria-hidden="true"
              className="
                pointer-events-none absolute
                -right-20 -top-20 -z-10
                h-52 w-52 rounded-full
                blur-3xl
                transition-colors duration-700
                motion-reduce:transition-none
              "
              style={{
                backgroundColor:
                  activeProgram.softColor,
              }}
            />

            {/* =================================
                STABLE CONTENT GRID

                All articles occupy the same
                grid cell, preventing height
                changes during transitions.
            ================================== */}

            <div className="grid flex-1">
              {programs.map((program, index) => {
                const isActive = activeIndex === index;

                return (
                  <article
                    key={program.id}
                    inert={!isActive}
                    aria-hidden={!isActive}
                    aria-labelledby={`program-heading-${program.id}`}
                    className={`
                      col-start-1 row-start-1
                      flex min-w-0 flex-col

                      transition-[opacity,transform,visibility]
                      duration-500
                      ease-[cubic-bezier(0.22,1,0.36,1)]
                      motion-reduce:transition-none

                      ${
                        isActive
                          ? "visible z-10 translate-y-0 opacity-100"
                          : "invisible z-0 pointer-events-none translate-y-2 opacity-0"
                      }
                    `}
                  >
                    {/* Program category */}

                    <div
                      className="
                        flex items-center
                        justify-between gap-3
                      "
                    >
                      <span
                        className="
                          text-[10px] font-semibold
                          uppercase tracking-[0.13em]
                        "
                        style={{
                          color: program.textColor,
                        }}
                      >
                        {program.category}
                      </span>

                      <span
                        className="
                          shrink-0 text-[11px]
                          tabular-nums text-[#587C89]
                        "
                      >
                        {program.number} / 04
                      </span>
                    </div>

                    {/* Semantic SEO heading */}

                    <h3
                      id={`program-heading-${program.id}`}
                      className="
                        mt-4 text-[15px]
                        font-medium text-[#087F91]
                      "
                    >
                      {program.name}
                    </h3>

                    {/* Editorial headline */}

                    <p
                      className="
                        mt-2 text-[29px]
                        font-medium leading-[1.12]
                        tracking-[-0.045em]
                        text-[#10475D]
                        sm:text-[32px]
                        lg:text-[30px]
                        xl:text-[36px]
                      "
                    >
                      {program.title}
                    </p>

                    {/* SEO-enriched description */}

                    <p
                      className="
                        mt-4 text-[13px]
                        leading-[1.8]
                        text-[#456A76]
                        xl:text-[14px]
                      "
                    >
                      {program.description}
                    </p>

                    {/* Areas of focus */}

                    <div
                      className="
                        mt-5 border-t
                        border-[#DDEBEC] pt-4
                      "
                    >
                      <p
                        className="
                          mb-3 text-[10px]
                          font-semibold uppercase
                          tracking-[0.14em]
                          text-[#587C89]
                        "
                      >
                        Areas of focus
                      </p>

                      <ul className="space-y-2.5">
                        {program.benefits.map(
                          (benefit, benefitIndex) => (
                            <li
                              key={benefit}
                              className={`
                                flex items-center gap-2.5
                                text-[12px]
                                leading-relaxed
                                text-[#10475D]
                                xl:text-[13px]

                                transition-[opacity,transform]
                                duration-500
                                ease-[cubic-bezier(0.22,1,0.36,1)]
                                motion-reduce:transition-none

                                ${
                                  isActive
                                    ? "translate-x-0 opacity-100"
                                    : "translate-x-2 opacity-0"
                                }
                              `}
                              style={{
                                transitionDelay: isActive
                                  ? `${80 + benefitIndex * 60}ms`
                                  : "0ms",
                              }}
                            >
                              <span
                                className="
                                  flex h-5 w-5 shrink-0
                                  items-center justify-center
                                  rounded-full
                                "
                                style={{
                                  backgroundColor:
                                    program.softColor,
                                  color: program.textColor,
                                }}
                              >
                                <Check
                                  size={12}
                                  strokeWidth={2}
                                  aria-hidden="true"
                                />
                              </span>

                              {benefit}
                            </li>
                          )
                        )}
                      </ul>
                    </div>

                    {/* Consistent CTA position */}

                    <div className="mt-auto pt-5">
                      <Link
                        href={program.href}
                        tabIndex={isActive ? 0 : -1}
                        aria-label={`Explore ${program.name} at FitSol`}
                        className="
                          group relative isolate
                          inline-flex items-center gap-3
                          overflow-hidden
                          rounded-full
                          bg-[#10475D]
                          px-5 py-3
                          text-[12px] font-medium
                          text-white
                          shadow-[0_5px_15px_rgba(8,127,145,0.15)]

                          transition-shadow duration-300
                          hover:shadow-[0_8px_24px_rgba(8,127,145,0.25)]

                          focus-visible:outline
                          focus-visible:outline-2
                          focus-visible:outline-offset-2
                          focus-visible:outline-[#087F91]
                        "
                      >
                        {/* Smooth gradient hover */}

                        <span
                          aria-hidden="true"
                          className="
                            absolute inset-0 -z-10
                            bg-[linear-gradient(110deg,#10475D,#087F91,#167344)]
                            opacity-0
                            transition-opacity duration-500
                            group-hover:opacity-100
                            motion-reduce:transition-none
                          "
                        />

                        Explore program

                        <ArrowUpRight
                          size={16}
                          strokeWidth={1.7}
                          aria-hidden="true"
                          className="
                            transition-transform
                            duration-300
                            motion-safe:group-hover:-translate-y-0.5
                            motion-safe:group-hover:translate-x-0.5
                            motion-reduce:transition-none
                          "
                        />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* =================================
                INTEGRATED PROGRAM NAVIGATION
            ================================== */}

            <div
              className="
                mt-5 flex items-center
                justify-between gap-3
                border-t border-[#DDEBEC]
                pt-4
              "
            >
              <div>
                <p
                  aria-live="polite"
                  aria-atomic="true"
                  className="
                    text-[11px]
                    text-[#587C89]
                  "
                >
                  Program {activeIndex + 1} of{" "}
                  {programs.length}
                </p>

                {/* Animated progress track */}

                <div
                  aria-hidden="true"
                  className="
                    mt-2 h-[3px] w-24
                    overflow-hidden rounded-full
                    bg-[#E5F4FC]
                  "
                >
                  <div
                    className="
                      h-full rounded-full
                      bg-[linear-gradient(90deg,#149DDB,#089B92,#16A34A)]
                      transition-[width]
                      duration-500
                      ease-[cubic-bezier(0.22,1,0.36,1)]
                      motion-reduce:transition-none
                    "
                    style={{
                      width: `${
                        ((activeIndex + 1) /
                          programs.length) *
                        100
                      }%`,
                    }}
                  />
                </div>
              </div>

              <div className="flex gap-2">
                {/* Previous program */}

                <button
                  type="button"
                  onClick={previousProgram}
                  aria-label="Previous wellness program"
                  className="
                    group flex h-10 w-10
                    cursor-pointer
                    items-center justify-center
                    rounded-full border
                    border-[#D5E8E9]
                    bg-[#F1F9F7]
                    text-[#10475D]

                    transition-[background-color,color,border-color,transform]
                    duration-300
                    hover:border-[#087F91]
                    hover:bg-[#087F91]
                    hover:text-white
                    motion-safe:active:scale-90
                    motion-reduce:transition-none

                    focus-visible:outline
                    focus-visible:outline-2
                    focus-visible:outline-offset-2
                    focus-visible:outline-[#087F91]
                  "
                >
                  <ArrowLeft
                    size={18}
                    strokeWidth={1.7}
                    aria-hidden="true"
                    className="
                      transition-transform duration-300
                      motion-safe:group-hover:-translate-x-0.5
                      motion-reduce:transition-none
                    "
                  />
                </button>

                {/* Next program */}

                <button
                  type="button"
                  onClick={nextProgram}
                  aria-label="Next wellness program"
                  className="
                    group flex h-10 w-10
                    cursor-pointer
                    items-center justify-center
                    rounded-full
                    bg-[#10475D]
                    text-white

                    transition-[background-color,transform,box-shadow]
                    duration-300
                    hover:bg-[#087F91]
                    hover:shadow-[0_5px_15px_rgba(8,127,145,0.2)]
                    motion-safe:active:scale-90
                    motion-reduce:transition-none

                    focus-visible:outline
                    focus-visible:outline-2
                    focus-visible:outline-offset-2
                    focus-visible:outline-[#087F91]
                  "
                >
                  <ArrowRight
                    size={18}
                    strokeWidth={1.7}
                    aria-hidden="true"
                    className="
                      transition-transform duration-300
                      motion-safe:group-hover:translate-x-0.5
                      motion-reduce:transition-none
                    "
                  />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* ===================================
            BOTTOM CONSULTATION STRIP
        ==================================== */}

        <div
          className="
            mt-5 flex flex-wrap
            items-center justify-between
            gap-x-6 gap-y-3
            border-t border-[#CFE3E5]
            pt-4
          "
        >
          <div className="flex items-start gap-2.5">
            <span
              aria-hidden="true"
              className="
                mt-1.5 h-1.5 w-1.5 shrink-0
                rounded-full bg-[#16A34A]
                shadow-[0_0_7px_rgba(22,163,74,0.3)]
              "
            />

            <p
              className="
                text-[12px] leading-relaxed
                text-[#456A76]
                sm:text-[13px]
              "
            >
              Not sure which wellness program is
              right for you?
            </p>
          </div>

          <Link
            href="/contact"
            className="
              group inline-flex items-center
              gap-2 text-[12px]
              font-medium text-[#087F91]
              transition-colors duration-300
              hover:text-[#10475D]

              focus-visible:outline
              focus-visible:outline-2
              focus-visible:outline-offset-4
              focus-visible:outline-[#087F91]
            "
          >
            Consult our wellness team

            <ArrowUpRight
              size={16}
              strokeWidth={1.7}
              aria-hidden="true"
              className="
                transition-transform duration-300
                motion-safe:group-hover:-translate-y-0.5
                motion-safe:group-hover:translate-x-0.5
                motion-reduce:transition-none
              "
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
