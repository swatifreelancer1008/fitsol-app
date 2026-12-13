"use client";

import { useState } from "react";
import Link from "next/link";

import {
  Stethoscope,
  Brain,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
} from "lucide-react";

/* =========================================
   CLINICAL JOURNEY DATA
========================================== */

const journeySteps = [
  {
    number: "01",
    word: "Understand",
    label: "Medical consultation",
    title: "Meet the Doctor for consultation",
    description:
      "The doctor conducts a comprehensive lifestyle analysis to understand your individual health, daily routines, lifestyle habits and personal requirements.",
    icon: Stethoscope,
    color: "#149DDB",
    lightColor: "#83D6FA",
    darkColor: "#087FA8",
    softColor: "#E5F4FC",
  },
  {
    number: "02",
    word: "Transform",
    label: "Personalised counselling",
    title: "Meet your Clinical Psychologist",
    description:
      "Your clinical psychologist conducts personalised counselling sessions and determines the appropriate frequency of sessions according to your individual lifestyle needs.",
    icon: Brain,
    color: "#16A34A",
    lightColor: "#A5E6B5",
    darkColor: "#168344",
    softColor: "#E8F7ED",
  },
];

/* =========================================
   LIFESTYLE JOURNEY
========================================== */

export default function LifestyleJourney() {
  const [activeIndex, setActiveIndex] = useState(0);

  const active = journeySteps[activeIndex];

  return (
    <section
      id="lifestyle-journey"
      aria-labelledby="lifestyle-journey-heading"
      className="
        relative isolate overflow-hidden
        scroll-mt-28 bg-[#f4f6f0]
      "
    >
      {/* =====================================
          SHARED FITSOL CONTAINER
      ====================================== */}

      <div
        className="
          relative mx-auto w-full
          max-w-[1600px]
          px-5 sm:px-10 lg:px-16 xl:px-[6%]
          py-5 sm:py-6 lg:py-8
        "
      >
        {/* =====================================
            MAIN ARCHITECTURAL PANEL
        ====================================== */}

        <div
          className="
            relative isolate overflow-hidden
            rounded-[22px]
            border border-white/10
            bg-[linear-gradient(125deg,#092C36_0%,#10475D_48%,#10483C_100%)]
            p-4
            shadow-[0_16px_45px_rgba(9,44,54,0.10)]
            sm:rounded-[26px] sm:p-5
            lg:rounded-[28px] lg:p-6
          "
        >
          {/* ===================================
              BACKGROUND ARCHITECTURAL DEPTH
          ==================================== */}

          <div
            aria-hidden="true"
            className="
              pointer-events-none
              absolute inset-0 -z-10
              overflow-hidden
            "
          >
            {/* Soft blue ambient illumination */}

            <div
              className="
                absolute -left-32 top-[15%]
                h-[350px] w-[350px]
                rounded-full
                bg-[#149DDB]/10
                blur-[110px]
              "
            />

            {/* Soft green ambient illumination */}

            <div
              className="
                absolute -bottom-40 -right-24
                h-[400px] w-[400px]
                rounded-full
                bg-[#16A34A]/10
                blur-[110px]
              "
            />

            {/* Faded technical wall grid */}

            <div
              className="
                absolute inset-0
                opacity-[0.045]
                bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)]
                bg-[size:48px_48px]
                lg:bg-[size:56px_56px]
                [mask-image:radial-gradient(ellipse_at_center,black_15%,transparent_95%)]
              "
            />

            {/* Subtle 3D perspective floor */}

            <div
              className="
                absolute inset-x-0 bottom-0
                h-[65%]
                overflow-hidden
                opacity-[0.08]
                [perspective:600px]
                [mask-image:linear-gradient(to_bottom,transparent_0%,black_45%,transparent_100%)]
              "
            >
              <div
                className="
                  absolute
                  -inset-x-[60%]
                  bottom-0
                  h-[180%]
                  origin-bottom
                  bg-[linear-gradient(to_right,#83D6FA_1px,transparent_1px),linear-gradient(to_bottom,#A5E6B5_1px,transparent_1px)]
                  bg-[size:56px_56px]
                  [transform:rotateX(68deg)]
                "
              />
            </div>

            {/* Faded decorative contours */}

            <svg
              viewBox="0 0 500 500"
              fill="none"
              className="
                absolute -right-44 -top-48
                h-[450px] w-[450px]
                opacity-[0.08]
                sm:h-[500px] sm:w-[500px]
                lg:h-[600px] lg:w-[600px]
                [mask-image:radial-gradient(ellipse_at_top_right,black_0%,transparent_80%)]
              "
            >
              {Array.from({ length: 8 }).map(
                (_, index) => (
                  <circle
                    key={index}
                    cx="320"
                    cy="180"
                    r={50 + index * 28}
                    stroke="#A5E6B5"
                    strokeWidth=".7"
                  />
                )
              )}
            </svg>

            {/* Soft edge depth */}

            <div
              className="
                absolute inset-0
                bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(9,44,54,0.15)_100%)]
              "
            />
          </div>

          {/* ===================================
              TOP CLINICAL LABEL
          ==================================== */}

          <div
            className="
              flex items-center
              justify-between gap-3
            "
          >
            <div className="flex items-center gap-2">
              <span
                className="
                  h-1.5 w-1.5 shrink-0
                  rounded-full bg-[#9DE6BB]
                  shadow-[0_0_10px_rgba(157,230,187,0.35)]
                "
              />

              <span
                className="
                  text-[9px] font-medium
                  uppercase tracking-[0.15em]
                  text-[#B9DCD9]
                  sm:text-[10px]
                "
              >
                The FitSol clinical pathway
              </span>
            </div>

            <span
              className="
                shrink-0 text-[9px]
                text-[#A9C9CD]
                sm:text-[11px]
              "
            >
              02 connected stages
            </span>
          </div>

          {/* ===================================
              COMPACT MAIN JOURNEY GRID
          ==================================== */}

          <div
            className="
              relative mt-4
              grid min-w-0 items-center gap-5
              lg:mt-3
              lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]
              lg:gap-6
              xl:gap-10
            "
          >
            {/* =================================
                LEFT EDITORIAL CONTENT
            ================================== */}

            <div
              className="
                relative z-10 min-w-0
                sm:max-w-[560px]
                lg:max-w-none
                lg:pl-3
              "
            >
              <span
                className="
                  text-[9px] font-medium
                  uppercase tracking-[0.18em]
                  text-[#A9D1D0]
                  sm:text-[10px]
                "
              >
                How the program works
              </span>

              <h2
                id="lifestyle-journey-heading"
                className="
                  mt-2 font-serif italic
                  text-[28px] font-normal
                  leading-[1.12]
                  tracking-[-0.035em]
                  text-white
                  sm:text-[34px]
                  lg:text-[36px]
                  xl:text-[40px]
                "
              >
                From understanding your life

                <span
                  className="
                    mt-1 block
                    bg-gradient-to-r
                    from-[#83D6FA]
                    via-[#72D7CA]
                    to-[#A5E6B5]
                    bg-clip-text text-transparent
                  "
                >
                  to meaningful change.
                </span>
              </h2>

              <p
                className="
                  mt-3 max-w-[430px]
                  text-[12px] leading-[1.75]
                  text-[#B9D4D7]
                  sm:text-[13px]
                "
              >
                Our research-informed Lifestyle
                Counselling Program in South Delhi
                brings together medical consultation
                and clinical psychology to support
                healthier routines, sustainable
                behavioural change and long-term
                well-being.
              </p>

              {/* Minimal editorial accent */}

              <div className="mt-4 flex items-center gap-2">
                <span className="h-px w-9 bg-[#83D6FA]/70" />

                <span
                  className="
                    h-1 w-1 rounded-full
                    bg-[#A5E6B5]
                  "
                />

                <span className="h-px w-6 bg-white/20" />
              </div>
            </div>

            {/* =================================
                RIGHT ARCHITECTURAL JOURNEY
            ================================== */}

            <div
              className="
                relative isolate
                mx-auto w-full min-w-0
                max-w-[580px]
                lg:mr-0
              "
            >
              {/* ===============================
                  TWO ASCENDING PLATFORMS
              ================================ */}

              <div className="relative isolate">
                {/* Connecting clinical pathway */}

                <svg
                  aria-hidden="true"
                  viewBox="0 0 600 260"
                  preserveAspectRatio="none"
                  fill="none"
                  className="
                    pointer-events-none
                    absolute inset-0 -z-10
                    h-full w-full
                  "
                >
                  <path
                    d="M145 150 L455 105"
                    stroke="#83D6FA"
                    strokeOpacity=".18"
                    strokeWidth="1.5"
                    strokeDasharray="4 7"
                  />

                  <path
                    d="M145 150 L455 105"
                    stroke="#A5E6B5"
                    strokeOpacity={
                      activeIndex === 1 ? ".6" : ".08"
                    }
                    strokeWidth="1.5"
                    strokeDasharray="4 7"
                    className="
                      transition-all duration-700
                      motion-reduce:transition-none
                    "
                  />
                </svg>

                <div
                  className="
                    grid grid-cols-2
                    items-end gap-3
                    sm:gap-5
                    xl:gap-7
                  "
                >
                  {journeySteps.map((step, index) => {
                    const Icon = step.icon;

                    const isActive =
                      activeIndex === index;

                    return (
                      <button
                        key={step.number}
                        type="button"
                        aria-label={`Explore stage ${step.number}: ${step.title}`}
                        aria-pressed={isActive}
                        onClick={() =>
                          setActiveIndex(index)
                        }
                        className={`
                          group relative
                          flex w-full min-w-0
                          flex-col items-center
                          rounded-[14px]
                          outline-none
                          focus-visible:ring-2
                          focus-visible:ring-[#A5E6B5]
                          ${
                            index === 1
                              ? "pb-6 sm:pb-8 lg:pb-10"
                              : "pb-0"
                          }
                        `}
                      >
                        {/* =====================
                            FLOATING ICON
                        ====================== */}

                        <div
                          className="
                            relative
                            flex items-center
                            justify-center
                            h-[78px] w-[78px]
                            sm:h-[94px] sm:w-[94px]
                            lg:h-[100px] lg:w-[100px]
                            xl:h-[110px] xl:w-[110px]
                          "
                        >
                          {/* Ambient illumination */}

                          <div
                            aria-hidden="true"
                            className="
                              absolute inset-0
                              rounded-full blur-2xl
                              transition-opacity
                              duration-700
                              motion-reduce:transition-none
                            "
                            style={{
                              backgroundColor:
                                step.color,
                              opacity: isActive
                                ? 0.22
                                : 0.025,
                            }}
                          />

                          {/* Outer orbital ring */}

                          <div
                            aria-hidden="true"
                            className="
                              absolute inset-0
                              rounded-full border
                              transition-colors
                              duration-700
                              motion-reduce:transition-none
                            "
                            style={{
                              borderColor: isActive
                                ? `${step.lightColor}30`
                                : `${step.lightColor}12`,
                            }}
                          />

                          {/* Dashed orbital ring */}

                          <div
                            aria-hidden="true"
                            className="
                              absolute inset-[7px]
                              rounded-full
                              border border-dashed
                              transition-colors
                              duration-500
                              motion-reduce:transition-none
                            "
                            style={{
                              borderColor: isActive
                                ? `${step.lightColor}50`
                                : `${step.lightColor}20`,
                            }}
                          />

                          {/* Orbital indicator */}

                          <span
                            aria-hidden="true"
                            className="
                              absolute left-1/2 top-0
                              h-1.5 w-1.5
                              -translate-x-1/2
                              rounded-full
                              transition-opacity
                              duration-500
                              motion-reduce:transition-none
                            "
                            style={{
                              backgroundColor:
                                step.lightColor,
                              opacity: isActive
                                ? 1
                                : 0.4,
                            }}
                          />

                          {/* Secondary orbital dot */}

                          <span
                            aria-hidden="true"
                            className="
                              absolute right-[3px]
                              top-[55%]
                              h-1 w-1 rounded-full
                            "
                            style={{
                              backgroundColor:
                                step.lightColor,
                              opacity: isActive
                                ? 0.55
                                : 0.15,
                            }}
                          />

                          {/* Main circular icon */}

                          <div
                            className="
                              relative
                              flex items-center
                              justify-center
                              rounded-full border
                              bg-[#0D3946]
                              h-[52px] w-[52px]
                              sm:h-[64px] sm:w-[64px]
                              lg:h-[70px] lg:w-[70px]
                              transition-all
                              duration-700
                              motion-safe:group-hover:scale-105
                              motion-reduce:transition-none
                            "
                            style={{
                              color: step.lightColor,
                              borderColor: isActive
                                ? step.lightColor
                                : `${step.lightColor}55`,
                              boxShadow: isActive
                                ? `0 0 28px ${step.color}25`
                                : "none",
                            }}
                          >
                            <Icon
                              aria-hidden="true"
                              strokeWidth={1.35}
                              className="
                                h-6 w-6
                                sm:h-8 sm:w-8
                                lg:h-9 lg:w-9
                              "
                            />
                          </div>
                        </div>

                        {/* Icon-to-platform connector */}

                        <div
                          aria-hidden="true"
                          className="h-2 w-px sm:h-3"
                          style={{
                            background: `linear-gradient(to bottom, ${step.lightColor}70, transparent)`,
                          }}
                        />

                        {/* =====================
                            COMPACT 3D PLATFORM
                        ====================== */}

                        <div
                          className="
                            relative w-full
                            transition-transform
                            duration-500
                            motion-safe:group-hover:-translate-y-1
                            motion-reduce:transition-none
                          "
                        >
                          <svg
                            aria-hidden="true"
                            viewBox="0 0 300 118"
                            fill="none"
                            className="block h-auto w-full"
                          >
                            {/* Platform shadow */}

                            <ellipse
                              cx="145"
                              cy="108"
                              rx="132"
                              ry="8"
                              fill="#061F29"
                              opacity=".45"
                            />

                            {/* Right surface */}

                            <path
                              d="
                                M224 32
                                L294 5
                                L294 77
                                L224 104
                                Z
                              "
                              fill="#103B3D"
                              stroke={step.lightColor}
                              strokeOpacity=".17"
                              strokeWidth="1"
                            />

                            {/* Front surface */}

                            <path
                              d="
                                M5 32
                                H224
                                V104
                                H5
                                Z
                              "
                              fill="#0C3542"
                              stroke={step.lightColor}
                              strokeOpacity={
                                isActive ? ".6" : ".2"
                              }
                              strokeWidth="1"
                              className="
                                transition-all
                                duration-700
                                motion-reduce:transition-none
                              "
                            />

                            {/* Top surface */}

                            <path
                              d="
                                M5 32
                                L75 5
                                H294
                                L224 32
                                Z
                              "
                              fill={
                                isActive
                                  ? "#24776F"
                                  : "#205E5C"
                              }
                              stroke={step.lightColor}
                              strokeOpacity={
                                isActive ? ".95" : ".3"
                              }
                              strokeWidth={
                                isActive ? "1.5" : "1"
                              }
                              className="
                                transition-all
                                duration-700
                                motion-reduce:transition-none
                              "
                            />

                            {/* Top edge highlight */}

                            <path
                              d="M75 5 L5 32 H224"
                              stroke="#FFFFFF"
                              strokeOpacity=".08"
                            />

                            {/* Side architectural details */}

                            <path
                              d="
                                M235 42 L283 23
                                M235 49 L283 30
                                M235 56 L283 37
                              "
                              stroke={step.lightColor}
                              strokeOpacity=".08"
                            />

                            {/* Active stage indicator */}

                            <circle
                              cx="205"
                              cy="49"
                              r="3"
                              fill={step.lightColor}
                              opacity={
                                isActive ? 1 : 0.15
                              }
                              className="
                                transition-opacity
                                duration-500
                                motion-reduce:transition-none
                              "
                            />

                            {/* Stage number */}

                            <text
                              x="20"
                              y="52"
                              fill={step.lightColor}
                              fontSize="11"
                              letterSpacing="2"
                            >
                              STEP {step.number}
                            </text>

                            {/* Platform title */}

                            <text
                              x="20"
                              y="77"
                              fill="#FFFFFF"
                              fontSize="24"
                              fontWeight="500"
                              letterSpacing="-0.8"
                            >
                              {step.word}
                            </text>

                            {/* Accent underline */}

                            <path
                              d="M20 89 H56"
                              stroke={step.lightColor}
                              strokeWidth="1.5"
                              opacity={
                                isActive ? 1 : 0.4
                              }
                            />
                          </svg>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* ===============================
                  COMPACT STAGE SELECTOR
              ================================ */}

              <div
                className="
                  relative mt-3
                  grid grid-cols-2 gap-3
                  sm:mt-4 sm:gap-5
                  xl:gap-7
                "
              >
                {journeySteps.map((step, index) => {
                  const isActive =
                    activeIndex === index;

                  return (
                    <button
                      key={step.number}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() =>
                        setActiveIndex(index)
                      }
                      className={`
                        relative
                        flex min-h-[40px]
                        items-center justify-center
                        overflow-hidden
                        rounded-[9px] border
                        px-2 py-2
                        text-center
                        text-[10px] font-medium
                        transition-all duration-500
                        focus-visible:outline-none
                        focus-visible:ring-2
                        focus-visible:ring-[#A5E6B5]
                        motion-reduce:transition-none
                        sm:text-[12px]
                        ${
                          isActive
                            ? "border-white/25 bg-white/[0.12] text-white"
                            : "border-white/10 bg-white/[0.025] text-[#A9C9CD] hover:bg-white/[0.07]"
                        }
                      `}
                    >
                      {step.label}

                      {/* Active bottom accent */}

                      <span
                        aria-hidden="true"
                        className="
                          absolute inset-x-5 bottom-0
                          h-px
                          transition-opacity
                          duration-500
                          motion-reduce:transition-none
                        "
                        style={{
                          backgroundColor:
                            step.lightColor,
                          opacity: isActive ? 0.7 : 0,
                        }}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* ===================================
              COMPACT INFORMATION PANEL
          ==================================== */}

          <div
            className="
              relative isolate mt-4
              overflow-hidden
              rounded-[15px]
              bg-[linear-gradient(110deg,#FFFFFF_0%,#F1F9F7_60%,#DFF3E9_100%)]
              p-3
              sm:rounded-[18px] sm:p-4
              lg:px-5 lg:py-4
            "
          >
            {/* Soft active-stage illumination */}

            <div
              aria-hidden="true"
              className="
                pointer-events-none
                absolute -right-12 -top-20
                -z-10
                h-[180px] w-[180px]
                rounded-full blur-[65px]
                transition-colors duration-700
                motion-reduce:transition-none
              "
              style={{
                backgroundColor: `${active.color}12`,
              }}
            />

            <div
              className="
                grid min-w-0 items-center gap-3
                lg:grid-cols-[minmax(0,1fr)_auto]
                lg:gap-5
              "
            >
              {/* ===============================
                  STABLE-HEIGHT ANIMATED CONTENT
              ================================ */}

              <div className="grid min-w-0">
                {journeySteps.map((step, index) => {
                  const Icon = step.icon;

                  const isActive =
                    activeIndex === index;

                  return (
                    <article
                      key={step.number}
                      aria-hidden={!isActive}
                      className={`
                        col-start-1 row-start-1
                        flex min-w-0
                        flex-col gap-3
                        sm:flex-row
                        sm:items-center sm:gap-4
                        transition-[opacity,transform,visibility]
                        duration-500
                        motion-reduce:transition-none
                        ${
                          isActive
                            ? "visible z-10 translate-y-0 opacity-100"
                            : "invisible translate-y-2 opacity-0"
                        }
                      `}
                    >
                      {/* Clinical icon */}

                      <div
                        className="
                          flex h-12 w-12 shrink-0
                          items-center justify-center
                          rounded-[12px]
                          sm:h-14 sm:w-14
                          lg:h-[60px] lg:w-[60px]
                        "
                        style={{
                          color: step.darkColor,
                          backgroundColor:
                            step.softColor,
                        }}
                      >
                        <Icon
                          aria-hidden="true"
                          strokeWidth={1.5}
                          className="
                            h-6 w-6
                            sm:h-7 sm:w-7
                          "
                        />
                      </div>

                      {/* Clinical stage information */}

                      <div className="min-w-0">
                        <span
                          className="
                            text-[9px] font-semibold
                            uppercase tracking-[0.15em]
                            sm:text-[10px]
                          "
                          style={{
                            color: step.darkColor,
                          }}
                        >
                          Clinical stage {step.number} / 02
                        </span>

                        <h3
                          className="
                            mt-1
                            text-[20px] font-medium
                            leading-[1.2]
                            tracking-[-0.04em]
                            text-[#10475D]
                            sm:text-[23px]
                            xl:text-[26px]
                          "
                        >
                          {step.title}
                        </h3>

                        <p
                          className="
                            mt-1.5 max-w-[800px]
                            text-[12px] leading-[1.65]
                            text-[#52727D]
                            sm:text-[13px]
                          "
                        >
                          {step.description}
                        </p>
                      </div>
                    </article>
                  );
                })}
              </div>

              {/* ===============================
                  PROGRESS & NAVIGATION
              ================================ */}

              <div
                className="
                  flex items-center
                  justify-between gap-4
                  border-t border-[#D5E3DC]
                  pt-3
                  lg:border-l lg:border-t-0
                  lg:pl-5 lg:pt-0
                "
              >
                {/* Stage counter */}

                <div className="w-[72px] shrink-0">
                  <div className="flex items-baseline gap-1">
                    <span
                      className="
                        text-[26px] font-medium
                        leading-none
                        tracking-[-0.05em]
                        text-[#10475D]
                        tabular-nums
                      "
                    >
                      {active.number}
                    </span>

                    <span
                      className="
                        text-[10px]
                        text-[#67858D]
                      "
                    >
                      / 02
                    </span>
                  </div>

                  {/* Animated progress indicator */}

                  <div
                    role="progressbar"
                    aria-label="Clinical journey progress"
                    aria-valuemin={0}
                    aria-valuemax={2}
                    aria-valuenow={activeIndex + 1}
                    className="
                      mt-2 h-[3px] w-full
                      overflow-hidden rounded-full
                      bg-[#D5E3DC]
                    "
                  >
                    <div
                      className="
                        h-full rounded-full
                        bg-gradient-to-r
                        from-[#149DDB]
                        via-[#089B92]
                        to-[#16A34A]
                        transition-[width]
                        duration-700
                        motion-reduce:transition-none
                      "
                      style={{
                        width:
                          activeIndex === 0
                            ? "50%"
                            : "100%",
                      }}
                    />
                  </div>
                </div>

                {/* Previous and next buttons */}

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Previous clinical stage"
                    disabled={activeIndex === 0}
                    onClick={() =>
                      setActiveIndex(0)
                    }
                    className="
                      flex h-9 w-9
                      items-center justify-center
                      rounded-full
                      border border-[#C9DDD5]
                      text-[#10475D]
                      transition-all duration-300
                      hover:bg-white
                      disabled:cursor-not-allowed
                      disabled:opacity-30
                      focus-visible:outline-none
                      focus-visible:ring-2
                      focus-visible:ring-[#089B92]
                      motion-reduce:transition-none
                    "
                  >
                    <ArrowLeft
                      aria-hidden="true"
                      size={16}
                      strokeWidth={1.7}
                    />
                  </button>

                  <button
                    type="button"
                    aria-label="Next clinical stage"
                    disabled={activeIndex === 1}
                    onClick={() =>
                      setActiveIndex(1)
                    }
                    className="
                      flex h-9 w-9
                      items-center justify-center
                      rounded-full
                      bg-gradient-to-br
                      from-[#087FA8]
                      via-[#089B92]
                      to-[#168344]
                      text-white
                      transition-all duration-300
                      motion-safe:hover:scale-105
                      disabled:cursor-not-allowed
                      disabled:opacity-30
                      focus-visible:outline-none
                      focus-visible:ring-2
                      focus-visible:ring-[#089B92]
                      focus-visible:ring-offset-2
                      motion-reduce:transition-none
                    "
                  >
                    <ArrowRight
                      aria-hidden="true"
                      size={16}
                      strokeWidth={1.7}
                    />
                  </button>
                </div>
              </div>
            </div>

            {/* Accessible stage announcement */}

            <span
              className="sr-only"
              role="status"
              aria-live="polite"
            >
              Stage {activeIndex + 1} of 2.
              {active.title}
            </span>
          </div>
        </div>

        {/* =====================================
            CLINICAL NOTE & CONSULTATION CTA
        ====================================== */}

        <div
          className="
            mt-4 flex flex-col
            items-center gap-3
            sm:mt-5
            md:flex-row md:justify-between
            lg:gap-6
          "
        >
          {/* Clinical assurance */}

          <div className="flex items-start gap-3">
            <div
              className="
                flex h-9 w-9 shrink-0
                items-center justify-center
                rounded-full
                border border-[#CDE5DF]
                bg-[#E1F5F2]
                text-[#087F91]
              "
            >
              <ShieldCheck
                aria-hidden="true"
                size={18}
                strokeWidth={1.5}
              />
            </div>

            <div>
              <p
                className="
                  text-[12px] font-medium
                  leading-relaxed
                  text-[#10475D]
                  sm:text-[13px]
                "
              >
                Research-informed. Medically guided.
                Individually designed.
              </p>

              <p
                className="
                  mt-1 max-w-[850px]
                  text-[11px] leading-[1.65]
                  text-[#67858D]
                  sm:text-[12px]
                "
              >
                Lifestyle counselling complements
                appropriate medical treatment.
                Any changes to prescribed medication
                should be guided by your treating
                physician.
              </p>
            </div>
          </div>

          {/* Consultation CTA */}

          <Link
            href="/contact"
            className="
              group inline-flex shrink-0
              items-center justify-center gap-3
              rounded-full
              bg-gradient-to-r
              from-[#087FA8]
              via-[#089B92]
              to-[#168344]
              px-5 py-3
              text-[12px] font-medium text-white
              shadow-[0_8px_25px_rgba(8,155,146,0.15)]
              transition-all duration-300
              motion-safe:hover:-translate-y-0.5
              hover:shadow-[0_12px_30px_rgba(8,155,146,0.25)]
              focus-visible:outline-none
              focus-visible:ring-2
              focus-visible:ring-[#089B92]
              focus-visible:ring-offset-2
              motion-reduce:transition-none
              sm:px-6
            "
          >
            Start your wellness journey

            <ArrowUpRight
              aria-hidden="true"
              size={15}
              strokeWidth={1.7}
              className="
                transition-transform duration-300
                motion-safe:group-hover:translate-x-0.5
                motion-safe:group-hover:-translate-y-0.5
                motion-reduce:transition-none
              "
            />
          </Link>
        </div>
      </div>
    </section>
  );
}