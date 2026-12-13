
"use client";

import { useId, useState } from "react";
import Link from "next/link";

import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Stethoscope,
  ScanLine,
  ClipboardList,
  HeartPulse,
  Dumbbell,
  CircleCheck,
} from "lucide-react";

/* =========================================================
   CLINICAL STAGE DATA
========================================================= */

const stages = [
  {
    title: "Consultation",
    short: "Understand",
    icon: Stethoscope,
    heading: "Understanding your condition.",
    description:
      "Our Sports Medicine Doctor thoroughly evaluates your health condition, medical history, symptoms, physical function and individual recovery goals.",
    footer: "Specialist clinical assessment",
    color: "#149DDB",
    light: "#A8E2F8",
    soft: "#E5F4FC",
  },
  {
    title: "Investigation support",
    short: "Investigate",
    icon: ScanLine,
    heading: "Looking deeper when needed.",
    description:
      "Based on your clinical assessment, appropriate diagnostic investigations may be recommended to better understand your condition and guide treatment decisions.",
    footer: "Clinically guided investigations",
    color: "#18B5C4",
    light: "#A5E5E9",
    soft: "#E3F5F7",
  },
  {
    title: "Treatment planning",
    short: "Plan",
    icon: ClipboardList,
    heading: "A treatment plan built around you.",
    description:
      "After carefully evaluating your condition, our Sports Medicine Doctor develops an individualised treatment and rehabilitation plan aligned with your needs and recovery goals.",
    footer: "Personalised treatment planning",
    color: "#089B92",
    light: "#A5E7D7",
    soft: "#E1F5F2",
  },
  {
    title: "Treatment execution",
    short: "Treat",
    icon: HeartPulse,
    heading: "Putting your treatment plan into action.",
    description:
      "Your treatment begins at FitSol's in-house Rehabilitation Centre and High Performance Lab, with appropriate therapeutic interventions guided by your clinical needs.",
    footer: "Integrated clinical rehabilitation",
    color: "#149DDB",
    light: "#B0DFF4",
    soft: "#E5F4FC",
  },
  {
    title: "Exercise therapy",
    short: "Rebuild",
    icon: Dumbbell,
    heading: "Rebuilding movement and strength.",
    description:
      "Progressive range-of-motion, stretching, strengthening and functional exercises are introduced according to your condition, recovery stage and physical capabilities.",
    footer: "Progressive exercise rehabilitation",
    color: "#089B92",
    light: "#A5E7D7",
    soft: "#E1F5F2",
  },
  {
    title: "Recovery",
    short: "Recover",
    icon: CircleCheck,
    heading: "Moving towards meaningful recovery.",
    description:
      "Our Sports Medicine Doctor reassesses your condition, functional progress and readiness before concluding or adapting your treatment plan.",
    footer: "Clinical reassessment",
    color: "#16A34A",
    light: "#B7E8BD",
    soft: "#E8F7ED",
  },
];

/* =========================================================
   FIXED TRACK GEOMETRY

   Stage order:

   01 -------- 02 -------- 03
                             |
   06 -------- 05 -------- 04

   Independent segments prevent incorrect progress rendering.
========================================================= */

const trackSegments = [
  "M190 80 H450",
  "M450 80 H710",
  "M710 80 A80 80 0 0 1 710 240",
  "M710 240 H450",
  "M450 240 H190",
];

const fullTrack =
  "M190 80 H710 A80 80 0 0 1 710 240 H190 A80 80 0 0 1 190 80";

const nodes = [
  { x: "21.111111%", y: "25%" },
  { x: "50%", y: "25%" },
  { x: "78.888889%", y: "25%" },
  { x: "78.888889%", y: "75%" },
  { x: "50%", y: "75%" },
  { x: "21.111111%", y: "75%" },
];

/* =========================================================
   MAIN COMPONENT
========================================================= */

export default function SportsClinicalActivity() {
  const [active, setActive] = useState(0);

  const current = stages[active];

  const previousStage = () => {
    setActive((value) => Math.max(0, value - 1));
  };

  const nextStage = () => {
    setActive((value) =>
      Math.min(stages.length - 1, value + 1)
    );
  };

  return (
    <section
      id="clinical-activity"
      aria-labelledby="clinical-activity-heading"
      className="
        relative isolate
        scroll-mt-28
        overflow-hidden
        bg-[#f4f6f0]
      "
    >
      {/* SHARED WEBSITE CONTAINER */}

      <div
        className="
          mx-auto w-full max-w-[1600px]
          px-5 py-6
          sm:px-10 sm:py-8
          lg:px-16 lg:py-10
          xl:px-[6%]
        "
      >
        {/* MAIN DARK PANEL */}

        <div
          className="
            relative isolate overflow-hidden
            rounded-[20px]
            bg-[#10475D]
            px-3 py-5

            min-[360px]:px-4

            sm:rounded-[24px] sm:p-6
            lg:rounded-[28px] lg:p-8
            xl:p-9
          "
        >
          <ClinicalBackground />

          {/* ============================================
              SECTION HEADER
          ============================================ */}

          <header
            className="
              relative z-10
              grid gap-4

              md:grid-cols-[1.35fr_0.65fr]
              md:items-end md:gap-8
              lg:gap-12
            "
          >
            <div className="min-w-0">
              {/* EYEBROW */}

              <div className="flex items-center gap-3">
                <span
                  className="
                    h-[2px] w-7
                    bg-gradient-to-r
                    from-[#149DDB] to-[#72D99A]
                    sm:w-8
                  "
                />

                <span
                  className="
                    text-[9px] font-semibold
                    uppercase tracking-[0.19em]
                    text-[#B1DEDE]
                    sm:text-[10px]
                  "
                >
                  Clinical activity
                </span>
              </div>

              {/* HEADING */}

              <h2
                id="clinical-activity-heading"
                className="
                  mt-3
                  text-[27px]
                  font-medium leading-[1.1]
                  tracking-[-0.05em]
                  text-white

                  min-[390px]:text-[30px]
                  sm:mt-4 sm:text-[38px]
                  lg:text-[46px]
                  xl:text-[52px]
                "
              >
                From first consultation.

                <span
                  className="
                    block
                    bg-gradient-to-r
                    from-[#A8E2F8]
                    via-[#A5E7D7]
                    to-[#B7E8BD]
                    bg-clip-text
                    font-serif italic
                    text-transparent
                  "
                >
                  To meaningful recovery.
                </span>
              </h2>
            </div>

            {/* HEADER DESCRIPTION */}

            <div
              className="
                min-w-0
                md:pb-1 md:text-right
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
                    bg-[#A5E7D7]
                    shadow-[0_0_12px_rgba(165,231,215,0.6)]
                  "
                />

                <span
                  className="
                    text-[9px] font-medium
                    uppercase tracking-[0.17em]
                    text-[#B1DEDE]
                    sm:text-[10px]
                  "
                >
                  06 connected stages
                </span>
              </div>

              <p
                className="
                  mt-2 max-w-[390px]
                  text-[12px] leading-[1.65]
                  text-[#C1D9DC]

                  sm:text-[13px]
                  sm:leading-[1.8]
                  md:ml-auto
                "
              >
                <span className="sm:hidden">
                  Specialist assessment, personalised
                  treatment and progressive rehabilitation.
                </span>

                <span className="hidden sm:inline">
                  A personalised clinical pathway combining
                  specialist assessment, treatment and
                  progressive rehabilitation at FitSol.
                </span>
              </p>
            </div>
          </header>

          {/* ============================================
              INTERACTIVE CLINICAL CIRCUIT
          ============================================ */}

          <div
            className="
              relative z-10
              mt-3
              sm:mt-5
              lg:mt-7
            "
          >
            <ClinicalCircuit
              active={active}
              onSelect={setActive}
            />
          </div>

          {/* ============================================
              STAGE NAVIGATION CARDS
          ============================================ */}

          <div
            role="group"
            aria-label="Clinical recovery stages"
            className="
              relative z-10
              mt-1
              grid grid-cols-2 gap-1.5

              min-[360px]:grid-cols-3

              sm:mt-3 sm:gap-2
              md:grid-cols-6
              lg:gap-2.5
            "
          >
            {stages.map((item, index) => {
              const Icon = item.icon;
              const isActive = active === index;

              return (
                <button
                  key={item.title}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActive(index)}
                  className={`
                    group relative isolate
                    flex min-w-0 flex-col
                    overflow-hidden
                    cursor-pointer

                    min-h-[74px]
                    rounded-[10px]
                    border p-2
                    text-left

                    sm:min-h-[86px]
                    sm:rounded-[12px]
                    sm:p-3

                    lg:min-h-[92px]
                    lg:p-3.5

                    transition-[background-color,border-color,box-shadow,transform]
                    duration-500
                    ease-[cubic-bezier(0.22,1,0.36,1)]

                    motion-reduce:transition-none
                    motion-reduce:transform-none

                    focus-visible:outline-none
                    focus-visible:ring-2
                    focus-visible:ring-[#A5E7D7]

                    ${
                      isActive
                        ? `
                          border-white/80
                          bg-[#EAF6F0]
                          shadow-[0_8px_24px_rgba(0,0,0,0.18)]
                          md:-translate-y-1
                        `
                        : `
                          border-[#477681]
                          bg-[#205461]
                          shadow-[0_4px_12px_rgba(0,0,0,0.10)]
                          hover:border-[#8DB8BB]
                          hover:bg-[#28636C]
                          md:hover:-translate-y-0.5
                        `
                    }
                  `}
                >
                  {/* ACTIVE CARD GRADIENT */}

                  <span
                    aria-hidden="true"
                    className="
                      pointer-events-none
                      absolute inset-0 -z-10
                      transition-opacity duration-500
                      motion-reduce:transition-none
                    "
                    style={{
                      background: `linear-gradient(
                        135deg,
                        #FFFFFF 0%,
                        ${item.light}85 100%
                      )`,
                      opacity: isActive ? 1 : 0,
                    }}
                  />

                  {/* ICON AND STAGE NUMBER */}

                  <div
                    className="
                      flex w-full items-center
                      justify-between gap-1
                    "
                  >
                    <span
                      className={`
                        flex h-6 w-6 shrink-0
                        items-center justify-center
                        rounded-[7px]

                        sm:h-8 sm:w-8
                        sm:rounded-[9px]

                        lg:h-9 lg:w-9

                        transition-colors duration-500

                        ${
                          isActive
                            ? "bg-[#10475D]/[0.08]"
                            : "bg-white/[0.10]"
                        }
                      `}
                    >
                      <Icon
                        strokeWidth={1.7}
                        aria-hidden="true"
                        className="
                          h-[14px] w-[14px]
                          sm:h-[17px] sm:w-[17px]
                          lg:h-[18px] lg:w-[18px]
                        "
                        style={{
                          color: isActive
                            ? "#087F79"
                            : item.light,
                        }}
                      />
                    </span>

                    <span
                      className={`
                        text-[8px] font-semibold
                        tracking-[0.1em]
                        sm:text-[10px]

                        ${
                          isActive
                            ? "text-[#087F79]"
                            : "text-[#B4D5D5]"
                        }
                      `}
                    >
                      0{index + 1}
                    </span>
                  </div>

                  {/* STAGE TITLE */}

                  <span
                    className={`
                      mt-2 block
                      text-[10px] font-semibold
                      leading-[1.35]
                      tracking-[-0.02em]

                      sm:mt-2.5
                      sm:text-[11px]
                      lg:text-[12px]

                      ${
                        isActive
                          ? "text-[#10475D]"
                          : "text-white/90"
                      }
                    `}
                  >
                    {item.title}
                  </span>

                  {/* ACTIVE BOTTOM BORDER */}

                  <span
                    aria-hidden="true"
                    className="
                      absolute inset-x-0 bottom-0
                      h-[2px] sm:h-[3px]
                      transition-opacity duration-500
                      motion-reduce:transition-none
                    "
                    style={{
                      background: `linear-gradient(
                        90deg,
                        #149DDB,
                        #089B92,
                        ${item.color}
                      )`,
                      opacity: isActive ? 1 : 0,
                    }}
                  />
                </button>
              );
            })}
          </div>

          {/* ============================================
              ACTIVE STAGE INFORMATION
          ============================================ */}

          <div
            className="
              relative z-10
              mt-3 overflow-hidden
              rounded-[14px]
              bg-[#F3F8F4]

              shadow-[0_12px_30px_rgba(0,0,0,0.08)]

              sm:mt-4 sm:rounded-[18px]
            "
          >
            <div
              className="
                grid items-stretch

                md:grid-cols-[0.85fr_1.5fr_auto]
                lg:grid-cols-[0.95fr_1.65fr_auto]
              "
            >
              {/* LEFT: ACTIVE STAGE TITLE */}

              <div
                className="
                  relative grid
                  p-3.5

                  sm:p-5
                  lg:p-6
                "
              >
                {stages.map((item, index) => {
                  const Icon = item.icon;
                  const isActive = active === index;

                  return (
                    <div
                      key={item.title}
                      aria-hidden={!isActive}
                      className={`
                        col-start-1 row-start-1
                        flex min-w-0 items-center
                        gap-3

                        transition-[opacity,transform]
                        duration-500
                        ease-[cubic-bezier(0.22,1,0.36,1)]
                        motion-reduce:transition-none
                        motion-reduce:transform-none

                        ${
                          isActive
                            ? "visible translate-y-0 opacity-100"
                            : "invisible translate-y-1 opacity-0"
                        }
                      `}
                    >
                      <span
                        className="
                          flex h-11 w-11 shrink-0
                          items-center justify-center
                          rounded-[12px]

                          sm:h-12 sm:w-12
                          lg:h-14 lg:w-14
                          lg:rounded-[14px]
                        "
                        style={{
                          backgroundColor: item.soft,
                        }}
                      >
                        <Icon
                          aria-hidden="true"
                          strokeWidth={1.65}
                          className="
                            h-5 w-5
                            lg:h-6 lg:w-6
                          "
                          style={{
                            color: "#087F79",
                          }}
                        />
                      </span>

                      <div className="min-w-0">
                        <span
                          className="
                            block text-[8px]
                            font-semibold uppercase
                            tracking-[0.16em]
                            text-[#087F91]

                            sm:text-[9px]
                          "
                        >
                          Step 0{index + 1} / 06
                        </span>

                        <h3
                          className="
                            mt-1
                            text-[17px] font-semibold
                            leading-[1.25]
                            tracking-[-0.035em]
                            text-[#10475D]

                            sm:text-[19px]
                            lg:text-[21px]
                          "
                        >
                          {item.title}
                        </h3>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* MIDDLE: ACTIVE STAGE DESCRIPTION */}

              <div
                className="
                  relative grid min-w-0

                  mx-3.5
                  border-t border-[#10475D]/10
                  py-3

                  sm:mx-5 sm:py-4

                  md:my-4 md:mx-0
                  md:border-l md:border-t-0
                  md:px-5 md:py-1

                  lg:my-5 lg:px-6
                "
              >
                {stages.map((item, index) => {
                  const isActive = active === index;

                  return (
                    <div
                      key={item.title}
                      aria-hidden={!isActive}
                      className={`
                        col-start-1 row-start-1
                        self-center

                        transition-[opacity,transform]
                        duration-500
                        ease-[cubic-bezier(0.22,1,0.36,1)]
                        motion-reduce:transition-none
                        motion-reduce:transform-none

                        ${
                          isActive
                            ? "visible translate-y-0 opacity-100"
                            : "invisible translate-y-1 opacity-0"
                        }
                      `}
                    >
                      <h4
                        className="
                          text-[13px] font-semibold
                          leading-[1.45]
                          tracking-[-0.025em]
                          text-[#10475D]

                          sm:text-[14px]
                          lg:text-[16px]
                        "
                      >
                        {item.heading}
                      </h4>

                      <p
                        className="
                          mt-1.5
                          text-[12px] leading-[1.75]
                          text-[#526F75]

                          sm:text-[13px]
                          lg:text-[14px]
                        "
                      >
                        {item.description}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* RIGHT: PREVIOUS AND NEXT CONTROLS */}

              <div
                className="
                  flex items-center justify-between
                  gap-3

                  px-3.5 pb-4

                  sm:px-5

                  md:justify-end
                  md:px-4 md:py-4

                  lg:px-6
                "
              >
                {/* MOBILE PROGRESS LABEL */}

                <span
                  className="
                    text-[9px] font-semibold
                    uppercase tracking-[0.13em]
                    text-[#087F91]
                    md:hidden
                  "
                >
                  Stage 0{active + 1} of 06
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={previousStage}
                    disabled={active === 0}
                    aria-label="Previous clinical stage"
                    className="
                      flex h-10 w-10
                      items-center justify-center
                      rounded-full
                      border border-[#10475D]/15
                      bg-white/60
                      text-[#10475D]

                      transition-colors duration-300

                      hover:bg-[#E1F5F2]
                      disabled:cursor-not-allowed
                      disabled:opacity-35

                      focus-visible:outline-none
                      focus-visible:ring-2
                      focus-visible:ring-[#089B92]

                      lg:h-11 lg:w-11
                    "
                  >
                    <ArrowLeft
                      size={16}
                      strokeWidth={1.7}
                    />
                  </button>

                  <button
                    type="button"
                    onClick={nextStage}
                    disabled={active === stages.length - 1}
                    aria-label="Next clinical stage"
                    className="
                      flex h-10 w-10
                      items-center justify-center
                      rounded-full
                      bg-[#10475D]
                      text-white

                      shadow-[0_4px_12px_rgba(16,71,93,0.12)]

                      transition-colors duration-300

                      hover:bg-[#087F91]
                      disabled:cursor-not-allowed
                      disabled:opacity-35

                      focus-visible:outline-none
                      focus-visible:ring-2
                      focus-visible:ring-[#089B92]

                      lg:h-11 lg:w-11
                    "
                  >
                    <ArrowRight
                      size={16}
                      strokeWidth={1.7}
                    />
                  </button>
                </div>
              </div>
            </div>

            {/* INFORMATION PANEL PROGRESS BAR */}

            <div
              aria-hidden="true"
              className="
                absolute inset-x-0 bottom-0
                h-[3px]
                bg-[#10475D]/[0.06]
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
                  duration-700
                  ease-[cubic-bezier(0.22,1,0.36,1)]
                  motion-reduce:transition-none
                "
                style={{
                  width: `${((active + 1) / stages.length) * 100}%`,
                }}
              />
            </div>
          </div>

          {/* ============================================
              SECTION FOOTER
          ============================================ */}

          <div
            className="
              relative z-10
              mt-4
              flex flex-wrap items-center
              justify-between gap-x-4 gap-y-2

              sm:mt-5
            "
          >
            <span
              className="
                hidden text-[10px]
                tracking-[0.035em]
                text-[#A9CDD0]
                sm:block
              "
            >
              {current.footer}
            </span>

            <span
              className="
                text-[9px]
                text-[#B1D1D1]
                sm:text-[10px]
              "
            >
              Every recovery journey is individual.
            </span>

            <Link
              href="/contact"
              className="
                group inline-flex items-center
                gap-1.5

                text-[10px] font-medium
                text-[#B7E8BD]

                transition-colors
                hover:text-white
                sm:text-[11px]
              "
            >
              Begin your journey

              <ArrowUpRight
                size={13}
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

          {/* ACCESSIBLE STAGE ANNOUNCEMENT */}

          <span
            className="sr-only"
            role="status"
            aria-live="polite"
          >
            Stage {active + 1} of {stages.length}:{" "}
            {current.title}. {current.heading}
          </span>
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   INTERACTIVE CLINICAL CIRCUIT
========================================================= */

type ClinicalCircuitProps = {
  active: number;
  onSelect: (index: number) => void;
};

function ClinicalCircuit({
  active,
  onSelect,
}: ClinicalCircuitProps) {
  const gradientId = useId();

  return (
    <div
      className="
        relative mx-auto w-full
        max-w-[960px]

        h-[220px]
        min-[390px]:h-[230px]

        sm:h-[260px]
        md:h-[270px]
        lg:h-[290px]
        xl:h-[310px]
      "
    >
      {/* ============================================
          SVG TRACK
      ============================================ */}

      <svg
        viewBox="0 0 900 320"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="
          pointer-events-none
          absolute inset-0
          h-full w-full
          overflow-visible
        "
      >
        <defs>
          <linearGradient
            id={gradientId}
            x1="100"
            y1="0"
            x2="800"
            y2="320"
            gradientUnits="userSpaceOnUse"
          >
            <stop
              offset="0%"
              stopColor="#149DDB"
            />

            <stop
              offset="50%"
              stopColor="#38C7C0"
            />

            <stop
              offset="100%"
              stopColor="#8DE2A1"
            />
          </linearGradient>
        </defs>

        {/* FADED OUTER RUNNING LANES */}

        <rect
          x="66"
          y="36"
          width="768"
          height="248"
          rx="124"
          fill="none"
          stroke="#B5E4E1"
          strokeOpacity="0.07"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />

        <rect
          x="80"
          y="50"
          width="740"
          height="220"
          rx="110"
          fill="none"
          stroke="#B5E4E1"
          strokeOpacity="0.09"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />

        <rect
          x="94"
          y="64"
          width="712"
          height="192"
          rx="96"
          fill="none"
          stroke="#B5E4E1"
          strokeOpacity="0.11"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />

        {/* MAIN INACTIVE TRACK */}

        <path
          d={fullTrack}
          fill="none"
          stroke="#A5E7D7"
          strokeOpacity="0.28"
          strokeWidth="1.4"
          strokeDasharray="4 6"
          vectorEffect="non-scaling-stroke"
        />

        {/* DIRECTION ARROWS */}

        <g
          fill="none"
          stroke="#A5E7D7"
          strokeOpacity="0.42"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path
            d="M314 74 L322 80 L314 86"
            vectorEffect="non-scaling-stroke"
          />

          <path
            d="M574 74 L582 80 L574 86"
            vectorEffect="non-scaling-stroke"
          />

          <path
            d="M784 154 L790 162 L796 154"
            vectorEffect="non-scaling-stroke"
          />

          <path
            d="M586 234 L578 240 L586 246"
            vectorEffect="non-scaling-stroke"
          />

          <path
            d="M326 234 L318 240 L326 246"
            vectorEffect="non-scaling-stroke"
          />
        </g>

        {/* ============================================
            CORRECTED PROGRESS ANIMATION

            Stage 01 = all segments hidden.
            Stage 02 = first segment visible.
            Stage 06 = all five segments visible.

            No active line can appear behind stage 06
            when stage 01 is selected.
        ============================================ */}

        {trackSegments.map((segment, index) => {
          const isCompleted = active > index;

          return (
            <g key={segment}>
              {/* SOFT GLOW */}

              <path
                d={segment}
                fill="none"
                stroke={`url(#${gradientId})`}
                strokeWidth="8"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
                className="
                  transition-opacity duration-500
                  motion-reduce:transition-none
                "
                style={{
                  opacity: isCompleted ? 0.09 : 0,
                }}
              />

              {/* ANIMATED MAIN LINE */}

              <path
                d={segment}
                fill="none"
                stroke={`url(#${gradientId})`}
                strokeWidth="2.5"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
                pathLength={1}
                strokeDasharray="1 1"
                className="
                  transition-[stroke-dashoffset,opacity]
                  duration-700
                  ease-[cubic-bezier(0.22,1,0.36,1)]
                  motion-reduce:transition-none
                "
                style={{
                  strokeDashoffset: isCompleted ? 0 : 1,
                  opacity: isCompleted ? 1 : 0,
                }}
              />
            </g>
          );
        })}
      </svg>

      {/* ============================================
          CENTRE TYPOGRAPHY

          Dedicated central area.
          Mobile labels remain clear of the nodes.
      ============================================ */}

      <div
        className="
          pointer-events-none
          absolute left-1/2 top-1/2
          z-10

          w-[65%]
          -translate-x-1/2
          -translate-y-1/2
          text-center

          sm:w-[44%]
        "
      >
        <span
          className="
            block
            text-[7px] font-medium
            uppercase tracking-[0.12em]
            text-[#B1DEDE]

            sm:text-[9px]
            sm:tracking-[0.19em]
            lg:text-[10px]
          "
        >
          Your recovery pathway
        </span>

        {/* ANIMATED CENTRE TITLE */}

        <div className="mt-1.5 grid sm:mt-2">
          {stages.map((item, index) => (
            <span
              key={item.short}
              aria-hidden={active !== index}
              className={`
                col-start-1 row-start-1
                whitespace-nowrap

                text-[22px] font-medium
                leading-none
                tracking-[-0.045em]
                text-white

                min-[390px]:text-[24px]
                sm:text-[32px]
                lg:text-[38px]
                xl:text-[40px]

                transition-[opacity,transform]
                duration-500
                ease-[cubic-bezier(0.22,1,0.36,1)]

                motion-reduce:transition-none
                motion-reduce:transform-none

                ${
                  active === index
                    ? "visible translate-y-0 opacity-100"
                    : "invisible translate-y-1 opacity-0"
                }
              `}
            >
              {item.short}
            </span>
          ))}
        </div>

        {/* MOBILE STAGE COUNTER */}

        <span
          className="
            mt-2 block
            text-[8px] font-medium
            tracking-[0.15em]
            text-[#A5E7D7]/80
            sm:hidden
          "
        >
          0{active + 1} / 06
        </span>

        {/* DESKTOP STAGE COUNTER */}

        <span
          className="
            mt-2.5 hidden
            text-[9px] font-medium
            uppercase tracking-[0.2em]
            text-[#A5E7D7]/75
            sm:block
          "
        >
          Stage 0{active + 1} of 06
        </span>
      </div>

      {/* ============================================
          INTERACTIVE TRACK NODES
      ============================================ */}

      {stages.map((item, index) => {
        const Icon = item.icon;

        const isActive = active === index;
        const isCompleted = active > index;
        const isTopRow = index < 3;

        return (
          <div
            key={item.title}
            className="
              absolute z-20
              -translate-x-1/2
              -translate-y-1/2
            "
            style={{
              left: nodes[index].x,
              top: nodes[index].y,
            }}
          >
            {/* NODE LABEL

                Top row labels sit above the nodes.
                Bottom row labels sit below the nodes.
            */}

            <span
              aria-hidden="true"
              className={`
                pointer-events-none
                absolute left-1/2
                -translate-x-1/2
                whitespace-nowrap

                text-[9px] font-medium
                sm:text-[11px]
                lg:text-[12px]

                transition-colors duration-300

                ${
                  isTopRow
                    ? "bottom-full mb-2 sm:mb-3"
                    : "top-full mt-2 sm:mt-3"
                }

                ${
                  isActive
                    ? "text-white"
                    : "text-[#B1D1D5]"
                }
              `}
            >
              {item.short}
            </span>

            {/* INTERACTIVE NODE BUTTON */}

            <button
              type="button"
              onClick={() => onSelect(index)}
              aria-label={`Stage ${index + 1}: ${item.title}`}
              aria-pressed={isActive}
              className={`
                relative isolate
                flex cursor-pointer
                items-center justify-center
                rounded-full border

                h-9 w-9

                min-[390px]:h-10
                min-[390px]:w-10

                sm:h-12 sm:w-12

                lg:h-[54px] lg:w-[54px]
                xl:h-[58px] xl:w-[58px]

                transition-[background-color,border-color,box-shadow,transform]
                duration-500
                ease-[cubic-bezier(0.22,1,0.36,1)]

                motion-reduce:transition-none
                motion-reduce:transform-none

                focus-visible:outline-none
                focus-visible:ring-2
                focus-visible:ring-white

                ${
                  isActive
                    ? `
                      border-white/70
                      scale-105
                    `
                    : isCompleted
                      ? `
                        border-[#A5E7D7]/50
                        bg-[#1D6870]
                        hover:scale-105
                      `
                      : `
                        border-[#B5E4E1]/25
                        bg-[#205461]
                        hover:border-[#B5E4E1]/70
                        hover:scale-105
                      `
                }
              `}
              style={{
                background: isActive
                  ? `linear-gradient(
                      145deg,
                      ${item.light},
                      ${item.color}
                    )`
                  : undefined,

                boxShadow: isActive
                  ? `0 0 0 4px ${item.color}25,
                     0 0 24px ${item.color}35`
                  : undefined,
              }}
            >
              {/* ACTIVE OUTER RING */}

              <span
                aria-hidden="true"
                className="
                  pointer-events-none
                  absolute -inset-[5px]
                  rounded-full border
                  transition-opacity duration-500
                  motion-reduce:transition-none
                "
                style={{
                  borderColor: item.light,
                  opacity: isActive ? 0.55 : 0,
                }}
              />

              {/* NODE ICON */}

              <Icon
                strokeWidth={1.7}
                aria-hidden="true"
                className="
                  h-[16px] w-[16px]

                  min-[390px]:h-[18px]
                  min-[390px]:w-[18px]

                  sm:h-5 sm:w-5
                  lg:h-6 lg:w-6

                  transition-colors duration-300
                "
                style={{
                  color: isActive
                    ? "#10475D"
                    : item.light,
                }}
              />

              {/* NODE NUMBER */}

              <span
                aria-hidden="true"
                className="
                  absolute -right-1 -top-1
                  flex items-center justify-center
                  rounded-full border
                  border-[#A5E7D7]/25
                  bg-[#10475D]

                  h-[14px] w-[14px]
                  text-[7px] font-medium
                  text-[#D4ECEC]

                  sm:h-[17px] sm:w-[17px]
                  sm:text-[8px]

                  lg:h-[19px] lg:w-[19px]
                  lg:text-[9px]
                "
              >
                0{index + 1}
              </span>
            </button>
          </div>
        );
      })}
    </div>
  );
}

/* =========================================================
   SUBTLE CLINICAL BACKGROUND
========================================================= */

function ClinicalBackground() {
  return (
    <div
      aria-hidden="true"
      className="
        pointer-events-none
        absolute inset-0 -z-10
        overflow-hidden
      "
    >
      {/* PRIMARY FITSOL GRADIENT */}

      <div
        className="
          absolute inset-0
          bg-[linear-gradient(120deg,#0B303C_0%,#10475D_40%,#105052_72%,#103F35_100%)]
        "
      />

      {/* SUBTLE BLUE AMBIENT LIGHT */}

      <div
        className="
          absolute -left-[12%] top-[10%]
          h-[450px] w-[450px]
          rounded-full
          bg-[#149DDB]/[0.07]
          blur-[120px]
        "
      />

      {/* SUBTLE GREEN AMBIENT LIGHT */}

      <div
        className="
          absolute -right-[15%] bottom-[-25%]
          h-[500px] w-[500px]
          rounded-full
          bg-[#16A34A]/[0.08]
          blur-[130px]
        "
      />

      {/* FADED TECHNICAL GRID */}

      <div
        className="
          absolute inset-0
          opacity-[0.12]
        "
        style={{
          backgroundImage: `
            linear-gradient(
              rgba(184,229,226,0.2) 1px,
              transparent 1px
            ),
            linear-gradient(
              90deg,
              rgba(184,229,226,0.2) 1px,
              transparent 1px
            )
          `,
          backgroundSize: "44px 44px",
          maskImage:
            "radial-gradient(ellipse at 65% 45%, black 0%, transparent 78%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at 65% 45%, black 0%, transparent 78%)",
        }}
      />

      {/* FADED TOP-RIGHT MOTION GRAPHICS */}

      <svg
        viewBox="0 0 700 700"
        fill="none"
        className="
          absolute -right-[12%] -top-[20%]
          h-[120%] w-[75%]

          opacity-[0.12]
          sm:opacity-[0.20]
        "
      >
        <path
          d="M100 740 C240 380 480 160 780 -30"
          stroke="#A5E7D7"
          strokeWidth="75"
          strokeOpacity="0.10"
        />

        <path
          d="M200 780 C340 430 540 220 820 30"
          stroke="#A8E2F8"
          strokeWidth="38"
          strokeOpacity="0.10"
        />

        <path
          d="M300 800 C440 490 620 300 860 120"
          stroke="#B7E8BD"
          strokeWidth="16"
          strokeOpacity="0.14"
        />

        <path
          d="M340 800 C480 490 650 320 900 140"
          stroke="#FFFFFF"
          strokeWidth="1"
          strokeOpacity="0.12"
        />
      </svg>

      {/* SOFT EDGE DEPTH */}

      <div
        className="
          absolute inset-0
          bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(5,28,34,0.15)_100%)]
        "
      />
    </div>
  );
}
