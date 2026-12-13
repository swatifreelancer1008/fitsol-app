
"use client";

import { useState } from "react";
import Link from "next/link";

import {
  Stethoscope,
  ScanLine,
  ClipboardList,
  Activity,
  CircleCheck,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
} from "lucide-react";

/* ============================================
   REHABILITATION PATHWAY
============================================ */

const stages = [
  {
    number: "01",
    title: "Clinical assessment",
    word: "Understand",
    heading: "Understanding your condition.",
    description:
      "A comprehensive clinical assessment of your medical history, symptoms, joint mobility and physical limitations helps establish the foundation for your rehabilitation plan.",
    icon: Stethoscope,
    color: "#149DDB",
    soft: "#E5F4FC",
    dark: "#0876A5",
    x: "18.75%",
    y: "25%",
    labelPosition: "top",
    progress: 0,
  },
  {
    number: "02",
    title: "Functional evaluation",
    word: "Evaluate",
    heading: "Understanding how you move.",
    description:
      "An individualised evaluation of muscular strength, joint range of motion, posture, balance and functional movement helps identify your rehabilitation requirements.",
    icon: ScanLine,
    color: "#20B4D0",
    soft: "#E1F4F8",
    dark: "#087F91",
    x: "50%",
    y: "25%",
    labelPosition: "top",
    progress: 20.8,
  },
  {
    number: "03",
    title: "Rehabilitation planning",
    word: "Personalise",
    heading: "A recovery plan designed around you.",
    description:
      "Your rehabilitation programme is developed according to your clinical condition, physical abilities, individual limitations and meaningful recovery goals.",
    icon: ClipboardList,
    color: "#089B92",
    soft: "#E1F5F2",
    dark: "#087F79",
    x: "81.25%",
    y: "25%",
    labelPosition: "top",
    progress: 41.6,
  },
  {
    number: "04",
    title: "Therapeutic rehabilitation",
    word: "Restore",
    heading: "Rebuilding movement and strength.",
    description:
      "Progressive therapeutic exercises, mobility training and appropriate rehabilitation techniques support muscular strength, joint function and everyday physical activity.",
    icon: Activity,
    color: "#20B878",
    soft: "#E3F6EC",
    dark: "#167344",
    x: "81.25%",
    y: "75%",
    labelPosition: "bottom",
    progress: 58.4,
  },
  {
    number: "05",
    title: "Recovery & reassessment",
    word: "Regain",
    heading: "Moving towards greater independence.",
    description:
      "Regular reassessment helps monitor your progress and adapt your rehabilitation programme to support functional independence and long-term mobility.",
    icon: CircleCheck,
    color: "#16A34A",
    soft: "#E8F7ED",
    dark: "#167344",
    x: "18.75%",
    y: "75%",
    labelPosition: "bottom",
    progress: 100,
  },
];

/* ============================================
   MAIN COMPONENT
============================================ */

export default function OrthoJourney() {
  const [activeIndex, setActiveIndex] = useState(0);

  const active = stages[activeIndex];
  const ActiveIcon = active.icon;
  const total = stages.length;

  const previous = () => {
    setActiveIndex((current) =>
      Math.max(0, current - 1)
    );
  };

  const next = () => {
    setActiveIndex((current) =>
      Math.min(total - 1, current + 1)
    );
  };

  return (
    <section
      id="ortho-recovery-pathway"
      aria-labelledby="ortho-journey-heading"
      className="
        relative isolate
        scroll-mt-28 overflow-hidden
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
        <div
          className="
            relative isolate overflow-hidden
            rounded-[22px] sm:rounded-[26px]
            lg:rounded-[30px]

            bg-[linear-gradient(120deg,#092C36_0%,#10475D_42%,#10483C_78%,#103D2E_100%)]

            p-4 sm:p-6 lg:p-8 xl:p-9

            shadow-[0_12px_40px_rgba(16,71,93,0.09)]
          "
        >
          <JourneyBackground />

          {/* =================================
              SECTION HEADER
          ================================= */}

          <div
            className="
              relative z-10
              grid items-end gap-4
              md:grid-cols-[1.25fr_0.75fr]
              md:gap-8
            "
          >
            <div>
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="
                    h-[2px] w-7
                    bg-gradient-to-r
                    from-[#77D7F4]
                    to-[#6DD9A0]
                  "
                />

                <span
                  className="
                    text-[8px] font-medium
                    uppercase tracking-[0.16em]
                    text-[#A9D9D8]
                    sm:text-[10px]
                  "
                >
                  The FitSol rehabilitation pathway
                </span>
              </div>

              <h2
                id="ortho-journey-heading"
                className="
                  mt-3
                  text-[30px] font-medium
                  leading-[1.08]
                  tracking-[-0.055em]
                  text-white

                  sm:text-[37px]
                  lg:text-[43px]
                  xl:text-[49px]
                "
              >
                From restoring movement.

                <span
                  className="
                    block
                    bg-gradient-to-r
                    from-[#A9E2F6]
                    via-[#A6E2DC]
                    to-[#A5DFB7]

                    bg-clip-text
                    font-serif italic
                    text-transparent
                  "
                >
                  To rediscovering independence.
                </span>
              </h2>
            </div>

            <div
              className="
                max-w-[420px]
                md:justify-self-end
                md:text-right
              "
            >
              <div
                className="
                  flex items-center gap-2
                  md:justify-end
                "
              >
                <span
                  className="
                    h-1.5 w-1.5 rounded-full
                    bg-[#A6E2DC]
                    shadow-[0_0_10px_#A6E2DC]
                  "
                />

                <span
                  className="
                    text-[9px] font-medium
                    uppercase tracking-[0.15em]
                    text-[#A9D9D8]
                  "
                >
                  05 connected stages
                </span>
              </div>

              <p
                className="
                  mt-2.5
                  text-[12px] leading-[1.8]
                  text-[#B6D5D7]
                  sm:text-[13px]
                "
              >
                A personalised orthopaedic rehabilitation
                pathway combining clinical assessment,
                therapeutic care and progressive recovery
                at FitSol in South Delhi.
              </p>
            </div>
          </div>

          {/* =================================
              DESKTOP & TABLET PATHWAY
          ================================= */}

          <div
            className="
              relative mx-auto
              mt-4 hidden w-full
              max-w-[850px]

              md:block
              lg:mt-5
            "
          >
            <div
              className="
                relative w-full
                aspect-[640/260]
              "
            >
              {/* ORBITAL TRACK */}

              <svg
                viewBox="0 0 640 260"
                fill="none"
                aria-hidden="true"
                className="
                  pointer-events-none
                  absolute inset-0
                  h-full w-full
                "
              >
                <defs>
                  <linearGradient
                    id="ortho-journey-track"
                    x1="65"
                    y1="65"
                    x2="575"
                    y2="195"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stopColor="#149DDB" />

                    <stop
                      offset="0.5"
                      stopColor="#089B92"
                    />

                    <stop
                      offset="1"
                      stopColor="#65DA91"
                    />
                  </linearGradient>
                </defs>

                {/* FADED OUTER RINGS */}

                <rect
                  x="45"
                  y="45"
                  width="550"
                  height="170"
                  rx="85"
                  stroke="#B4E0DF"
                  strokeOpacity="0.09"
                />

                <rect
                  x="35"
                  y="35"
                  width="570"
                  height="190"
                  rx="95"
                  stroke="#B4E0DF"
                  strokeOpacity="0.055"
                />

                <rect
                  x="25"
                  y="25"
                  width="590"
                  height="210"
                  rx="105"
                  stroke="#B4E0DF"
                  strokeOpacity="0.035"
                />

                {/* BASE DASHED PATH */}

                <path
                  d="
                    M 120 65
                    H 520
                    C 593.33 65 593.33 195 520 195
                    H 120
                    C 46.67 195 46.67 65 120 65
                  "
                  stroke="#B4E0DF"
                  strokeOpacity="0.28"
                  strokeWidth="1.2"
                  strokeDasharray="3 5"
                />

                {/* ACTIVE PROGRESS PATH */}

                <path
                  d="
                    M 120 65
                    H 520
                    C 593.33 65 593.33 195 520 195
                    H 120
                  "
                  pathLength="100"
                  stroke="url(#ortho-journey-track)"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeDasharray="100 100"
                  strokeDashoffset={
                    100 - active.progress
                  }
                  className="
                    transition-[stroke-dashoffset]
                    duration-700 ease-out
                    motion-reduce:transition-none
                  "
                />

                {/* DIRECTION ARROWS */}

                <g
                  stroke="#B4E0DF"
                  strokeOpacity="0.45"
                  strokeWidth="1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M 216 61 L 222 65 L 216 69" />

                  <path d="M 416 61 L 422 65 L 416 69" />

                  <path d="M 571 126 L 575 132 L 579 126" />

                  <path d="M 326 191 L 320 195 L 326 199" />
                </g>
              </svg>

              {/* =================================
                  ANIMATED CENTRE CONTENT
              ================================= */}

              <div
                className="
                  pointer-events-none
                  absolute left-1/2 top-1/2

                  w-[48%]
                  -translate-x-1/2
                  -translate-y-1/2

                  text-center
                "
              >
                <p
                  className="
                    text-[8px]
                    font-medium uppercase
                    tracking-[0.2em]
                    text-[#A9D9D8]
                    lg:text-[10px]
                  "
                >
                  Your rehabilitation pathway
                </p>

                <div className="mt-1.5 grid">
                  {stages.map((stage, index) => (
                    <div
                      key={stage.number}
                      aria-hidden={
                        index !== activeIndex
                      }
                      className={`
                        col-start-1 row-start-1

                        transition-[opacity,transform]
                        duration-500 ease-out

                        motion-reduce:transform-none
                        motion-reduce:transition-none

                        ${
                          index === activeIndex
                            ? "translate-y-0 opacity-100"
                            : "translate-y-2 opacity-0"
                        }
                      `}
                    >
                      <p
                        className="
                          text-[30px]
                          font-medium
                          leading-[1.1]
                          tracking-[-0.055em]
                          text-white

                          lg:text-[38px]
                          xl:text-[43px]
                        "
                      >
                        {stage.word}
                      </p>
                    </div>
                  ))}
                </div>

                <p
                  className="
                    mt-2
                    text-[8px]
                    font-medium uppercase
                    tracking-[0.18em]
                    text-[#9CCBCC]
                    lg:text-[9px]
                  "
                >
                  Stage {active.number} of 05
                </p>
              </div>

              {/* =================================
                  CLICKABLE ORBITAL STAGES
              ================================= */}

              {stages.map((stage, index) => {
                const Icon = stage.icon;
                const isActive =
                  index === activeIndex;
                const isCompleted =
                  index < activeIndex;

                return (
                  <button
                    key={stage.number}
                    type="button"
                    aria-label={`Stage ${stage.number}: ${stage.title}`}
                    aria-pressed={isActive}
                    aria-controls="ortho-journey-details"
                    onClick={() =>
                      setActiveIndex(index)
                    }
                    className="
                      group absolute z-10

                      -translate-x-1/2
                      -translate-y-1/2

                      cursor-pointer rounded-full

                      focus-visible:outline-none
                      focus-visible:ring-2
                      focus-visible:ring-[#A9E2F6]
                      focus-visible:ring-offset-4
                      focus-visible:ring-offset-[#10475D]
                    "
                    style={{
                      left: stage.x,
                      top: stage.y,
                    }}
                  >
                    {/* OUTER GLOW */}

                    <span
                      aria-hidden="true"
                      className={`
                        pointer-events-none
                        absolute -inset-[5px]
                        rounded-full border

                        transition-all duration-500
                        motion-reduce:transition-none

                        ${
                          isActive
                            ? "scale-100 opacity-100"
                            : "scale-90 opacity-0"
                        }
                      `}
                      style={{
                        borderColor: `${stage.color}90`,
                        boxShadow: isActive
                          ? `0 0 22px ${stage.color}30`
                          : "none",
                      }}
                    />

                    {/* ICON CIRCLE */}

                    <span
                      className="
                        relative flex
                        h-[48px] w-[48px]
                        items-center justify-center

                        rounded-full border

                        transition-all duration-500
                        group-hover:scale-105

                        motion-reduce:transform-none
                        motion-reduce:transition-none

                        lg:h-[58px] lg:w-[58px]
                        xl:h-[62px] xl:w-[62px]
                      "
                      style={{
                        background: isActive
                          ? `linear-gradient(145deg,${stage.soft},${stage.color})`
                          : isCompleted
                            ? `${stage.color}35`
                            : "#205561",

                        color: isActive
                          ? "#10475D"
                          : isCompleted
                            ? "#C5F2D6"
                            : "#A9D9D8",

                        borderColor: isActive
                          ? "#FFFFFF90"
                          : "#A9D9D840",

                        boxShadow: isActive
                          ? `0 5px 22px ${stage.color}30`
                          : "none",
                      }}
                    >
                      <Icon
                        size={24}
                        strokeWidth={1.65}
                        aria-hidden="true"
                      />

                      {/* STAGE NUMBER */}

                      <span
                        className="
                          absolute -right-1 -top-1
                          flex h-[18px] w-[18px]
                          items-center justify-center

                          rounded-full border
                          border-[#A9D9D8]/30
                          bg-[#10475D]

                          text-[8px]
                          font-medium
                          tabular-nums
                          text-[#D4EEEE]
                        "
                      >
                        {stage.number}
                      </span>
                    </span>

                    {/* ORBITAL LABEL */}

                    <span
                      className={`
                        pointer-events-none
                        absolute left-1/2
                        -translate-x-1/2

                        whitespace-nowrap
                        text-[11px]
                        font-medium

                        transition-colors duration-300

                        lg:text-[12px]

                        ${
                          stage.labelPosition === "top"
                            ? "-top-7"
                            : "-bottom-7"
                        }

                        ${
                          isActive
                            ? "text-white"
                            : "text-[#A9D0D1]"
                        }
                      `}
                    >
                      {stage.word}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* =================================
              COMPACT MOBILE PATHWAY
          ================================= */}

          <div
            className="
              relative mt-5
              overflow-hidden
              rounded-[15px]
              border border-white/10
              bg-white/[0.035]

              px-3 py-4

              md:hidden
            "
          >
            <div className="text-center">
              <p
                className="
                  text-[8px]
                  uppercase tracking-[0.18em]
                  text-[#A9D9D8]
                "
              >
                Your rehabilitation pathway
              </p>

              <div className="mt-1 grid">
                {stages.map((stage, index) => (
                  <p
                    key={stage.number}
                    aria-hidden={
                      index !== activeIndex
                    }
                    className={`
                      col-start-1 row-start-1

                      text-[29px] font-medium
                      tracking-[-0.05em]
                      text-white

                      transition-[opacity,transform]
                      duration-500

                      motion-reduce:transform-none
                      motion-reduce:transition-none

                      ${
                        index === activeIndex
                          ? "translate-y-0 opacity-100"
                          : "translate-y-1 opacity-0"
                      }
                    `}
                  >
                    {stage.word}
                  </p>
                ))}
              </div>
            </div>

            {/* HORIZONTAL MOBILE TRACK */}

            <div
              className="
                relative mx-auto mt-4
                grid max-w-[360px]
                grid-cols-5 items-center
              "
            >
              <div
                aria-hidden="true"
                className="
                  absolute left-[10%] right-[10%]
                  top-1/2 h-px
                  -translate-y-1/2
                  bg-white/15
                "
              >
                <div
                  className="
                    h-full
                    bg-gradient-to-r
                    from-[#149DDB]
                    to-[#65DA91]

                    transition-[width]
                    duration-500
                    motion-reduce:transition-none
                  "
                  style={{
                    width: `${
                      (activeIndex / (total - 1)) *
                      100
                    }%`,
                  }}
                />
              </div>

              {stages.map((stage, index) => {
                const Icon = stage.icon;
                const isActive =
                  activeIndex === index;

                return (
                  <button
                    key={stage.number}
                    type="button"
                    aria-label={stage.title}
                    aria-pressed={isActive}
                    aria-controls="ortho-journey-details"
                    onClick={() =>
                      setActiveIndex(index)
                    }
                    className="
                      relative z-10
                      mx-auto flex
                      h-11 w-11
                      items-center justify-center

                      rounded-full border
                      cursor-pointer

                      transition-all duration-500
                      motion-reduce:transition-none

                      focus-visible:outline-none
                      focus-visible:ring-2
                      focus-visible:ring-white
                    "
                    style={{
                      background: isActive
                        ? `linear-gradient(145deg,${stage.soft},${stage.color})`
                        : "#205561",

                      color: isActive
                        ? "#10475D"
                        : "#A9D9D8",

                      borderColor: isActive
                        ? stage.color
                        : "#FFFFFF20",
                    }}
                  >
                    <Icon
                      size={19}
                      strokeWidth={1.7}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>

            <p
              className="
                mt-3 text-center
                text-[9px]
                tracking-[0.14em]
                text-[#A9D9D8]
              "
            >
              STAGE {active.number} OF 05
            </p>
          </div>

          {/* =================================
              INTERACTIVE STAGE CARDS
          ================================= */}

          <div
            role="group"
            aria-label="Rehabilitation stages"
            className="
              relative mt-4
              grid grid-cols-2 gap-2

              md:grid-cols-5
              md:gap-2.5
              lg:gap-3
            "
          >
            {stages.map((stage, index) => {
              const Icon = stage.icon;
              const isActive =
                index === activeIndex;

              return (
                <button
                  key={stage.number}
                  type="button"
                  aria-pressed={isActive}
                  aria-controls="ortho-journey-details"
                  onClick={() =>
                    setActiveIndex(index)
                  }
                  className={`
                    group relative isolate
                    min-w-0 overflow-hidden

                    cursor-pointer rounded-[11px]
                    border text-left

                    p-2.5 sm:p-3 lg:p-3.5

                    transition-[background-color,border-color,transform,box-shadow]
                    duration-500

                    motion-reduce:transform-none
                    motion-reduce:transition-none

                    focus-visible:outline-none
                    focus-visible:ring-2
                    focus-visible:ring-[#A9E2F6]

                    ${
                      index === total - 1
                        ? "col-span-2 md:col-span-1"
                        : ""
                    }

                    ${
                      isActive
                        ? "border-white/60 bg-white shadow-[0_5px_18px_rgba(0,0,0,0.12)] md:-translate-y-1"
                        : "border-white/15 bg-[#205561]/90 hover:border-white/35 hover:bg-[#286572]"
                    }
                  `}
                >
                  {/* ACTIVE CARD BACKGROUND */}

                  <span
                    aria-hidden="true"
                    className={`
                      absolute inset-0 -z-10
                      transition-opacity duration-500

                      ${
                        isActive
                          ? "opacity-100"
                          : "opacity-0"
                      }
                    `}
                    style={{
                      background: `
                        linear-gradient(
                          135deg,
                          #FFFFFF,
                          ${stage.soft}
                        )
                      `,
                    }}
                  />

                  <span
                    className="
                      flex items-center
                      justify-between gap-2
                    "
                  >
                    <span
                      className="
                        flex h-8 w-8
                        items-center justify-center

                        rounded-[8px]

                        transition-colors duration-500

                        lg:h-9 lg:w-9
                      "
                      style={{
                        backgroundColor: isActive
                          ? stage.soft
                          : "#FFFFFF12",

                        color: isActive
                          ? stage.dark
                          : "#B5E2DF",
                      }}
                    >
                      <Icon
                        size={18}
                        strokeWidth={1.65}
                        aria-hidden="true"
                      />
                    </span>

                    <span
                      className={`
                        text-[9px] font-medium
                        tabular-nums tracking-wider

                        ${
                          isActive
                            ? "text-[#087F91]"
                            : "text-[#A9D9D8]"
                        }
                      `}
                    >
                      {stage.number}
                    </span>
                  </span>

                  <span
                    className={`
                      mt-2.5 block

                      text-[11px]
                      font-medium
                      leading-[1.45]

                      lg:text-[12px]
                      xl:text-[13px]

                      ${
                        isActive
                          ? "text-[#10475D]"
                          : "text-[#E2F0EF]"
                      }
                    `}
                  >
                    {stage.title}
                  </span>

                  {/* ACTIVE UNDERLINE */}

                  <span
                    aria-hidden="true"
                    className={`
                      absolute inset-x-0 bottom-0
                      h-[3px]

                      origin-left
                      transition-transform duration-500

                      motion-reduce:transition-none

                      ${
                        isActive
                          ? "scale-x-100"
                          : "scale-x-0"
                      }
                    `}
                    style={{
                      backgroundColor: stage.color,
                    }}
                  />
                </button>
              );
            })}
          </div>

          {/* =================================
              ACTIVE CLINICAL INFORMATION
          ================================= */}

          <div
            id="ortho-journey-details"
            className="
              relative mt-3
              overflow-hidden

              rounded-[15px]
              bg-[#F1F9F7]

              sm:rounded-[18px]
              lg:mt-4
            "
          >
            <div
              className="
                grid items-center gap-3
                p-4

                sm:p-5

                md:grid-cols-[0.85fr_1.65fr_auto]
                md:gap-5

                lg:px-6 lg:py-5
                xl:gap-6
              "
            >
              {/* ACTIVE STAGE TITLE */}

              <div
                className="
                  flex min-w-0 items-center gap-3

                  md:h-full
                  md:border-r
                  md:border-[#10475D]/10
                  md:pr-4
                "
              >
                <div
                  className="
                    flex h-12 w-12 shrink-0
                    items-center justify-center

                    rounded-[12px]

                    transition-colors duration-500

                    lg:h-14 lg:w-14
                  "
                  style={{
                    backgroundColor: active.soft,
                    color: active.dark,
                  }}
                >
                  <ActiveIcon
                    size={24}
                    strokeWidth={1.65}
                    aria-hidden="true"
                  />
                </div>

                <div className="min-w-0">
                  <p
                    className="
                      text-[8px]
                      font-semibold uppercase
                      tracking-[0.14em]
                      text-[#087F91]

                      lg:text-[9px]
                    "
                  >
                    Step {active.number} / 05
                  </p>

                  <div className="mt-1 grid">
                    {stages.map((stage, index) => (
                      <h3
                        key={stage.number}
                        aria-hidden={
                          index !== activeIndex
                        }
                        className={`
                          col-start-1 row-start-1

                          text-[17px] font-medium
                          leading-[1.2]
                          tracking-[-0.04em]
                          text-[#10475D]

                          lg:text-[19px]
                          xl:text-[21px]

                          transition-[opacity,transform]
                          duration-500

                          motion-reduce:transform-none
                          motion-reduce:transition-none

                          ${
                            index === activeIndex
                              ? "translate-y-0 opacity-100"
                              : "translate-y-1 opacity-0"
                          }
                        `}
                      >
                        {stage.title}
                      </h3>
                    ))}
                  </div>
                </div>
              </div>

              {/* STABLE ANIMATED DESCRIPTION */}

              <div className="grid min-w-0">
                {stages.map((stage, index) => {
                  const isActive =
                    index === activeIndex;

                  return (
                    <article
                      key={stage.number}
                      aria-hidden={!isActive}
                      className={`
                        col-start-1 row-start-1

                        transition-[opacity,transform,visibility]
                        duration-500 ease-out

                        motion-reduce:transform-none
                        motion-reduce:transition-none

                        ${
                          isActive
                            ? "visible translate-y-0 opacity-100"
                            : "invisible translate-y-2 opacity-0"
                        }
                      `}
                    >
                      <h4
                        className="
                          text-[14px]
                          font-semibold
                          leading-snug
                          tracking-[-0.025em]
                          text-[#10475D]

                          lg:text-[15px]
                          xl:text-[16px]
                        "
                      >
                        {stage.heading}
                      </h4>

                      <p
                        className="
                          mt-1.5

                          text-[12px]
                          leading-[1.75]
                          text-[#607B7C]

                          lg:text-[13px]
                        "
                      >
                        {stage.description}
                      </p>
                    </article>
                  );
                })}
              </div>

              {/* NAVIGATION BUTTONS */}

              <div
                className="
                  flex shrink-0
                  items-center justify-end gap-2

                  border-t border-[#10475D]/10
                  pt-3

                  md:border-0 md:pt-0
                "
              >
                <button
                  type="button"
                  aria-label="Previous rehabilitation stage"
                  onClick={previous}
                  disabled={activeIndex === 0}
                  className="
                    flex h-11 w-11
                    items-center justify-center

                    cursor-pointer rounded-full
                    border border-[#10475D]/15
                    bg-white/60
                    text-[#10475D]

                    transition-all duration-300

                    hover:bg-white
                    hover:border-[#087F91]

                    disabled:cursor-not-allowed
                    disabled:opacity-30

                    focus-visible:outline-none
                    focus-visible:ring-2
                    focus-visible:ring-[#149DDB]
                  "
                >
                  <ArrowLeft
                    size={17}
                    strokeWidth={1.7}
                    aria-hidden="true"
                  />
                </button>

                <button
                  type="button"
                  aria-label="Next rehabilitation stage"
                  onClick={next}
                  disabled={activeIndex === total - 1}
                  className="
                    flex h-11 w-11
                    items-center justify-center

                    cursor-pointer rounded-full
                    bg-[#10475D] text-white

                    shadow-[0_4px_12px_rgba(16,71,93,0.15)]

                    transition-all duration-300

                    hover:bg-[#087F91]

                    disabled:cursor-not-allowed
                    disabled:opacity-30

                    focus-visible:outline-none
                    focus-visible:ring-2
                    focus-visible:ring-[#149DDB]
                    focus-visible:ring-offset-2
                  "
                >
                  <ArrowRight
                    size={17}
                    strokeWidth={1.7}
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>

            {/* BOTTOM PROGRESS LINE */}

            <div
              aria-hidden="true"
              className="
                absolute inset-x-0 bottom-0
                h-[3px]
                bg-[#10475D]/5
              "
            >
              <div
                className="
                  h-full rounded-r-full

                  bg-gradient-to-r
                  from-[#149DDB]
                  via-[#089B92]
                  to-[#16A34A]

                  transition-[width]
                  duration-700 ease-out

                  motion-reduce:transition-none
                "
                style={{
                  width: `${
                    ((activeIndex + 1) / total) * 100
                  }%`,
                }}
              />
            </div>
          </div>

          {/* ACCESSIBLE ANNOUNCEMENT */}

          <p
            aria-live="polite"
            aria-atomic="true"
            className="sr-only"
          >
            Stage {active.number} of 05.
            {active.title}. {active.heading}
          </p>

          {/* =================================
              BOTTOM FOOTER
          ================================= */}

          <div
            className="
              relative mt-4
              flex flex-wrap items-center
              justify-between gap-3

              lg:mt-5
            "
          >
            <p
              className="
                text-[9px]
                text-[#A9D0D1]

                sm:text-[10px]
              "
            >
              Specialist-led rehabilitation
            </p>

            <p
              className="
                hidden text-[10px]
                text-[#A9D0D1]

                lg:block
              "
            >
              Every recovery journey is individual.
            </p>

            <Link
              href="/contact"
              className="
                group inline-flex
                min-h-9 items-center gap-2

                text-[10px] font-medium
                text-[#B5E4DF]

                transition-colors duration-300
                hover:text-white

                focus-visible:outline-none
                focus-visible:ring-2
                focus-visible:ring-[#A9E2F6]

                sm:text-[11px]
              "
            >
              Begin your recovery

              <ArrowUpRight
                size={14}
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
      </div>
    </section>
  );
}

/* ============================================
   PREMIUM DARK BACKGROUND
============================================ */

function JourneyBackground() {
  return (
    <div
      aria-hidden="true"
      className="
        pointer-events-none
        absolute inset-0 -z-10
        overflow-hidden
      "
    >
      {/* BLUE AMBIENT LIGHT */}

      <div
        className="
          absolute -left-32 top-[10%]
          h-[420px] w-[420px]
          rounded-full

          bg-[#149DDB]/[0.07]
          blur-[120px]
        "
      />

      {/* GREEN AMBIENT LIGHT */}

      <div
        className="
          absolute -right-24 -bottom-32
          h-[450px] w-[450px]
          rounded-full

          bg-[#16A34A]/[0.08]
          blur-[130px]
        "
      />

      {/* FADED TECHNICAL GRID */}

      <div
        className="
          absolute inset-0

          bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)]

          bg-[size:36px_36px]
          opacity-60
        "
        style={{
          maskImage:
            "radial-gradient(ellipse at 50% 45%,black 0%,transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at 50% 45%,black 0%,transparent 75%)",
        }}
      />

      {/* SUBTLE ARCHITECTURAL DIAGONALS */}

      <div
        className="
          absolute -right-28 -top-40
          h-[650px] w-[190px]

          rotate-[38deg]
          bg-white/[0.015]
        "
      />

      <div
        className="
          absolute right-28 -top-40
          h-[650px] w-[100px]

          rotate-[38deg]
          bg-white/[0.012]
        "
      />

      {/* SOFT EDGE LIGHT */}

      <div
        className="
          absolute inset-x-0 top-0
          h-px

          bg-gradient-to-r
          from-transparent
          via-[#A9E2F6]/25
          to-transparent
        "
      />
    </div>
  );
}
