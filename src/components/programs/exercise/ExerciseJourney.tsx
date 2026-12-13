"use client";

import { useState, useId } from "react";
import Link from "next/link";

import {
  ScanLine,
  Stethoscope,
  Activity,
  ClipboardCheck,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
} from "lucide-react";

/* =========================================
   CLINICAL JOURNEY DATA
========================================= */

const journeySteps = [
  {
    number: "01",
    title: "Understand",
    label: "Body analysis",
    specialist: "Meet the Anthropometrist",
    icon: ScanLine,
    color: "#65C8F5",
    darkColor: "#087FA8",
    softColor: "#E5F4FC",
    description:
      "The anthropometrist performs an in-depth body mass and composition analysis to understand your individual physical characteristics and establish a baseline for your personalised Medical Exercise Program.",
    x: 65,
    y: 260,
  },
  {
    number: "02",
    title: "Assess",
    label: "Medical consultation",
    specialist: "Meet the Sports Medicine Specialist",
    icon: Stethoscope,
    color: "#8AD5EE",
    darkColor: "#087F91",
    softColor: "#E5F4FC",
    description:
      "Our Sports Medicine Specialist conducts a comprehensive head-to-toe examination, including posture and gait analysis, and establishes the medical guidelines for your individual Medical Exercise Program.",
    x: 330,
    y: 215,
  },
  {
    number: "03",
    title: "Personalise",
    label: "Exercise physiology",
    specialist: "Meet the Exercise Physiologist",
    icon: Activity,
    color: "#62DED1",
    darkColor: "#087F79",
    softColor: "#E1F5F2",
    description:
      "Using the doctor's examination findings and medical guidelines, the exercise physiologist formulates a precise exercise plan that considers your physical capabilities, available resources, individual goals and limitations.",
    x: 595,
    y: 170,
  },
  {
    number: "04",
    title: "Begin",
    label: "Your exercise plan",
    specialist: "Your Medical Exercise Plan is ready",
    icon: ClipboardCheck,
    color: "#A5E6B5",
    darkColor: "#168344",
    softColor: "#E8F7ED",
    description:
      "The collective expertise of our medical and sports science professionals comes together to develop your personalised Medical Exercise Plan, supporting appropriate physical activity, functional fitness and sustainable long-term health.",
    x: 860,
    y: 125,
  },
];

const STAGE_COUNT = journeySteps.length;

const PLATFORM_WIDTH = 180;
const PLATFORM_HEIGHT = 82;
const PLATFORM_DEPTH = 52;
const PLATFORM_RISE = 32;

const VIEWBOX_WIDTH = 1160;
const VIEWBOX_HEIGHT = 380;

/* =========================================
   ARCHITECTURAL PLATFORM
========================================= */

type JourneyStep = (typeof journeySteps)[number];

type PlatformProps = {
  step: JourneyStep;
  isActive: boolean;
  gradientId: string;
};

function ArchitecturalPlatform({
  step,
  isActive,
  gradientId,
}: PlatformProps) {
  const { x, y, color } = step;

  return (
    <g
      className="
        transition-opacity duration-500
        motion-reduce:transition-none
      "
      opacity={isActive ? 1 : 0.72}
    >
      {/* Platform shadow */}

      <ellipse
        cx={x + 115}
        cy={y + PLATFORM_HEIGHT + 7}
        rx="113"
        ry="12"
        fill="#031C24"
        opacity=".45"
      />

      {/* Top architectural surface */}

      <polygon
        points={`
          ${x},${y}
          ${x + PLATFORM_DEPTH},${y - PLATFORM_RISE}
          ${x + PLATFORM_WIDTH + PLATFORM_DEPTH},${y - PLATFORM_RISE}
          ${x + PLATFORM_WIDTH},${y}
        `}
        fill={`url(#${gradientId}-top)`}
        stroke={color}
        strokeWidth={isActive ? 1.8 : 0.8}
        strokeOpacity={isActive ? 0.9 : 0.35}
        className="
          transition-all duration-500
          motion-reduce:transition-none
        "
      />

      {/* Right architectural surface */}

      <polygon
        points={`
          ${x + PLATFORM_WIDTH},${y}
          ${x + PLATFORM_WIDTH + PLATFORM_DEPTH},${y - PLATFORM_RISE}
          ${x + PLATFORM_WIDTH + PLATFORM_DEPTH},${y + PLATFORM_HEIGHT - PLATFORM_RISE}
          ${x + PLATFORM_WIDTH},${y + PLATFORM_HEIGHT}
        `}
        fill={`url(#${gradientId}-side)`}
        stroke={color}
        strokeWidth="0.8"
        strokeOpacity={isActive ? 0.4 : 0.18}
      />

      {/* Front architectural surface */}

      <rect
        x={x}
        y={y}
        width={PLATFORM_WIDTH}
        height={PLATFORM_HEIGHT}
        fill={`url(#${gradientId}-front)`}
        stroke={color}
        strokeWidth={isActive ? 1.2 : 0.7}
        strokeOpacity={isActive ? 0.65 : 0.22}
      />

      {/* Illuminated top edge */}

      <line
        x1={x}
        y1={y}
        x2={x + PLATFORM_WIDTH}
        y2={y}
        stroke={color}
        strokeWidth={isActive ? 2 : 0.8}
        strokeOpacity={isActive ? 0.9 : 0.3}
        className="
          transition-all duration-500
          motion-reduce:transition-none
        "
      />

      {/* Side architectural detailing */}

      {[15, 23, 31].map((offset) => (
        <line
          key={offset}
          x1={x + PLATFORM_WIDTH + 9}
          y1={y + offset}
          x2={x + PLATFORM_WIDTH + 42}
          y2={y + offset - 20}
          stroke={color}
          strokeWidth=".7"
          strokeOpacity=".12"
        />
      ))}

      {/* Step number */}

      <text
        x={x + 17}
        y={y + 25}
        fill={color}
        fontSize="11"
        fontWeight="500"
        letterSpacing="2.2"
      >
        STEP {step.number}
      </text>

      {/* Step title */}

      <text
        x={x + 17}
        y={y + 52}
        fill="#FFFFFF"
        fontSize="23"
        fontWeight="400"
        letterSpacing="-.7"
      >
        {step.title}
      </text>

      {/* Small signature accent */}

      <line
        x1={x + 17}
        y1={y + 66}
        x2={x + 55}
        y2={y + 66}
        stroke={color}
        strokeWidth="1.5"
        strokeOpacity=".85"
      />

      {/* Active status dot */}

      <circle
        cx={x + PLATFORM_WIDTH - 17}
        cy={y + 25}
        r="3"
        fill={color}
        opacity={isActive ? 1 : 0.2}
        className="
          transition-opacity duration-500
          motion-reduce:transition-none
        "
      />
    </g>
  );
}

/* =========================================
   MAIN COMPONENT
========================================= */

export default function ExerciseJourney() {
  const [activeIndex, setActiveIndex] = useState(0);

  const uid = useId().replace(/:/g, "");

  const headingId = `${uid}-heading`;
  const contentId = `${uid}-content`;

  const activeStep =
    journeySteps[activeIndex] ?? journeySteps[0]!;

  const selectStep = (index: number) => {
    setActiveIndex(
      Math.max(0, Math.min(index, STAGE_COUNT - 1))
    );
  };

  const navigateStep = (direction: number) => {
    setActiveIndex((previous) =>
      Math.max(
        0,
        Math.min(previous + direction, STAGE_COUNT - 1)
      )
    );
  };

  return (
    <section
      id="exercise-journey"
      aria-labelledby={headingId}
      className="
        relative isolate scroll-mt-28
        overflow-hidden bg-[#f4f6f0]
      "
    >
      {/* =========================================
          SEAMLESS SECTION BACKGROUND
      ========================================== */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          inset-0 -z-10 overflow-hidden
        "
      >
        <div
          className="
            absolute inset-0
            bg-[linear-gradient(180deg,#f4f6f0_0%,#edf5f0_48%,#f4f6f0_100%)]
          "
        />

        <div
          className="
            absolute -left-40 top-0
            h-[500px] w-[500px]
            rounded-full bg-[#149DDB]/[0.07]
            blur-[130px]
          "
        />

        <div
          className="
            absolute -right-40 bottom-0
            h-[550px] w-[550px]
            rounded-full bg-[#16A34A]/[0.07]
            blur-[140px]
          "
        />

        <div
          className="
            absolute inset-x-0 top-0 h-28
            bg-gradient-to-b
            from-[#f4f6f0] to-transparent
          "
        />

        <div
          className="
            absolute inset-x-0 bottom-0 h-28
            bg-gradient-to-t
            from-[#f4f6f0] to-transparent
          "
        />
      </div>

      {/* =========================================
          SHARED FITSOL CONTAINER
      ========================================== */}

      <div
        className="
          relative mx-auto w-full
          max-w-[1600px]
          px-5 sm:px-10 lg:px-16 xl:px-[6%]
          pb-8 pt-4
          sm:pb-10 sm:pt-5
          lg:pb-14 lg:pt-7
        "
      >
        {/* =========================================
            DARK ARCHITECTURAL PANEL
        ========================================== */}

        <div
          className="
            relative isolate overflow-hidden
            rounded-[22px]
            border border-[#32605D]
            bg-[linear-gradient(125deg,#0B3441_0%,#10475D_38%,#0D4848_72%,#104F3B_100%)]
            p-4
            shadow-[0_18px_55px_rgba(16,71,93,0.14)]
            sm:rounded-[26px] sm:p-6
            lg:rounded-[30px] lg:p-7
            xl:p-8
          "
        >
          {/* =========================================
              ARCHITECTURAL BACKGROUND
          ========================================== */}

          <div
            aria-hidden="true"
            className="
              pointer-events-none absolute
              inset-0 -z-10 overflow-hidden
            "
          >
            {/* Blueprint grid */}

            <div
              className="
                absolute inset-0 opacity-[0.055]
                bg-[linear-gradient(rgba(255,255,255,0.8)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.8)_1px,transparent_1px)]
                bg-[size:48px_48px]
                sm:bg-[size:60px_60px]
              "
            />

            {/* Blue ambient glow */}

            <div
              className="
                absolute -left-20 top-[15%]
                h-[380px] w-[380px]
                rounded-full
                bg-[#149DDB]/15 blur-[110px]
              "
            />

            {/* Green ambient glow */}

            <div
              className="
                absolute -bottom-40 -right-20
                h-[500px] w-[500px]
                rounded-full
                bg-[#16A34A]/20 blur-[130px]
              "
            />


            {/* Subtle faded decorative contours */}

            <svg
              aria-hidden="true"
              viewBox="0 0 500 500"
              fill="none"
              className="
                pointer-events-none
                absolute -right-44 -top-48
                h-[450px] w-[450px]
                opacity-[0.12]
                sm:h-[500px] sm:w-[500px]
                lg:h-[600px] lg:w-[600px]
                [mask-image:radial-gradient(ellipse_at_top_right,black_0%,transparent_75%)]
              "
            >
              {Array.from({ length: 8 }).map((_, index) => (
                <circle
                  key={index}
                  cx="320"
                  cy="180"
                  r={50 + index * 28}
                  stroke="#A5E6B5"
                  strokeWidth="0.7"
                />
              ))}
            </svg>

            {/* Active stage ambient light */}

            <div
              className="
                absolute top-[35%]
                h-[260px] w-[260px]
                -translate-x-1/2
                rounded-full blur-[100px]
                transition-all duration-700
                motion-reduce:transition-none
              "
              style={{
                left: `${18 + activeIndex * 21}%`,
                backgroundColor:
                  `${activeStep.color}12`,
              }}
            />
          </div>

          {/* =========================================
              TOP PANEL LABEL
          ========================================== */}

          <div
            className="
              relative flex items-center
              justify-between gap-3
            "
          >
            <div className="flex items-center gap-2.5">
              <span
                className="
                  h-2 w-2 shrink-0 rounded-full
                  bg-[#86DEB6]
                  shadow-[0_0_12px_#86DEB6]
                "
              />

              <span
                className="
                  text-[9px] font-medium
                  uppercase tracking-[0.17em]
                  text-[#B9DCD9]
                  sm:text-[10px]
                  lg:text-[11px]
                "
              >
                The FitSol Clinical Pathway
              </span>
            </div>

            <span
              className="
                shrink-0 text-[10px]
                text-[#A5C8C8]
                sm:text-[11px]
                lg:text-[12px]
              "
            >
              04 connected stages
            </span>
          </div>

          {/* =========================================
              EDITORIAL INTRODUCTION
          ========================================== */}

          <div
            className="
              relative z-10 mt-6
              sm:mt-8
              lg:ml-4 lg:mt-8
              xl:mt-9
            "
          >
            <p
              className="
                text-[9px] font-medium
                uppercase tracking-[0.19em]
                text-[#A5DCD5]
                sm:text-[10px]
              "
            >
              A multidisciplinary approach
            </p>

            <h2
              id={headingId}
              className="
                mt-2 font-serif
                text-[29px] font-normal italic
                leading-[1.13]
                tracking-[-0.035em]
                text-white
                sm:text-[36px]
                lg:text-[40px]
                xl:text-[44px]
              "
            >
              From clinical insights

              <span
                className="
                  mt-1 block
                  bg-gradient-to-r
                  from-[#8AD5EE]
                  via-[#79D9C2]
                  to-[#A5E6B5]
                  bg-clip-text text-transparent
                "
              >
                to personalised movement.
              </span>
            </h2>

            <p className="sr-only">
              How the FitSol Medical Exercise Program
              in South Delhi works.
            </p>
          </div>

          {/* =========================================
              DESKTOP / TABLET ARCHITECTURAL JOURNEY
          ========================================== */}

          <div
            className="
              relative mx-auto hidden
              w-full max-w-[1240px]
              sm:block
              sm:mt-0
              lg:-mt-8
              xl:-mt-12
            "
          >
            <div
              className="
                relative w-full
                aspect-[1160/380]
              "
            >
              <svg
                viewBox="0 0 1160 380"
                className="block h-full w-full"
                aria-hidden="true"
              >
                <defs>
                  {journeySteps.map((step) => {
                    const gradientId =
                      `${uid}-${step.number}`;

                    return (
                      <g key={step.number}>
                        {/* Platform top */}

                        <linearGradient
                          id={`${gradientId}-top`}
                          x1="0%"
                          y1="0%"
                          x2="100%"
                          y2="100%"
                        >
                          <stop
                            offset="0%"
                            stopColor="#267D83"
                          />

                          <stop
                            offset="100%"
                            stopColor="#236C59"
                          />
                        </linearGradient>

                        {/* Platform front */}

                        <linearGradient
                          id={`${gradientId}-front`}
                          x1="0%"
                          y1="0%"
                          x2="0%"
                          y2="100%"
                        >
                          <stop
                            offset="0%"
                            stopColor="#1B5964"
                          />

                          <stop
                            offset="100%"
                            stopColor="#0A303A"
                          />
                        </linearGradient>

                        {/* Platform side */}

                        <linearGradient
                          id={`${gradientId}-side`}
                          x1="0%"
                          y1="0%"
                          x2="100%"
                          y2="100%"
                        >
                          <stop
                            offset="0%"
                            stopColor="#164B50"
                          />

                          <stop
                            offset="100%"
                            stopColor="#082E34"
                          />
                        </linearGradient>
                      </g>
                    );
                  })}

                  {/* Connected pathway gradient */}

                  <linearGradient
                    id={`${uid}-pathway`}
                    x1="0%"
                    y1="100%"
                    x2="100%"
                    y2="0%"
                  >
                    <stop
                      offset="0%"
                      stopColor="#149DDB"
                    />

                    <stop
                      offset="50%"
                      stopColor="#62DED1"
                    />

                    <stop
                      offset="100%"
                      stopColor="#A5E6B5"
                    />
                  </linearGradient>
                </defs>

                {/* Connected ascending pathway */}

                <path
                  d="
                    M 155 218
                    L 420 173
                    L 685 128
                    L 950 83
                  "
                  fill="none"
                  stroke={`url(#${uid}-pathway)`}
                  strokeWidth="1.8"
                  strokeDasharray="5 8"
                  strokeOpacity=".38"
                />

                {/* Architectural platforms */}

                {journeySteps.map((step, index) => (
                  <ArchitecturalPlatform
                    key={step.number}
                    step={step}
                    isActive={index === activeIndex}
                    gradientId={`${uid}-${step.number}`}
                  />
                ))}

                {/* Icon connector stems */}

                {journeySteps.map((step, index) => (
                  <line
                    key={step.number}
                    x1={step.x + 90}
                    y1={step.y - 53}
                    x2={step.x + 90}
                    y2={step.y - 33}
                    stroke={step.color}
                    strokeDasharray="2 4"
                    strokeOpacity={
                      index === activeIndex ? 0.8 : 0.25
                    }
                  />
                ))}
              </svg>

              {/* =========================================
                  INTERACTIVE FLOATING CLINICAL ICONS
              ========================================== */}

              {journeySteps.map((step, index) => {
                const Icon = step.icon;
                const isActive = index === activeIndex;

                return (
                  <button
                    key={step.number}
                    type="button"
                    aria-label={`Step ${step.number}: ${step.specialist}`}
                    aria-pressed={isActive}
                    aria-controls={contentId}
                    onClick={() => selectStep(index)}
                    className="
                      group absolute z-20
                      flex aspect-square w-[8.5%]
                      -translate-x-1/2
                      -translate-y-1/2
                      cursor-pointer
                      items-center justify-center
                      rounded-full
                      focus-visible:outline-none
                      focus-visible:ring-2
                      focus-visible:ring-white
                    "
                    style={{
                      left: `${
                        ((step.x + 90) /
                          VIEWBOX_WIDTH) *
                        100
                      }%`,
                      top: `${
                        ((step.y - 100) /
                          VIEWBOX_HEIGHT) *
                        100
                      }%`,
                    }}
                  >
                    {/* Outer orbit */}

                    <span
                      className="
                        pointer-events-none absolute
                        -inset-[13%]
                        rounded-full border
                        transition-all duration-500
                        motion-reduce:transition-none
                      "
                      style={{
                        borderColor:
                          `${step.color}20`,
                        backgroundColor: isActive
                          ? `${step.color}09`
                          : "transparent",
                      }}
                    />

                    {/* Dashed orbit */}

                    <span
                      className="
                        pointer-events-none absolute
                        -inset-[5%]
                        rounded-full
                        border border-dashed
                        transition-colors duration-500
                        motion-reduce:transition-none
                      "
                      style={{
                        borderColor: isActive
                          ? `${step.color}65`
                          : `${step.color}30`,
                      }}
                    />

                    {/* Top orbital dot */}

                    <span
                      className="
                        absolute -top-[10%]
                        left-1/2
                        h-1.5 w-1.5
                        -translate-x-1/2
                        rounded-full
                        sm:h-1 sm:w-1
                        lg:h-1.5 lg:w-1.5
                      "
                      style={{
                        backgroundColor: step.color,
                        boxShadow:
                          `0 0 10px ${step.color}`,
                      }}
                    />

                    {/* Secondary orbital dot */}

                    <span
                      className="
                        absolute -right-[7%]
                        top-1/2
                        h-1 w-1
                        rounded-full
                      "
                      style={{
                        backgroundColor: step.color,
                        opacity: isActive ? 0.8 : 0.3,
                      }}
                    />

                    {/* Main clinical icon */}

                    <span
                      className="
                        relative flex h-[86%] w-[86%]
                        items-center justify-center
                        rounded-full border
                        bg-[#0D3C47]
                        transition-all duration-500
                        ease-[cubic-bezier(0.22,1,0.36,1)]
                        motion-safe:group-hover:scale-110
                        motion-reduce:transition-none
                      "
                      style={{
                        borderColor: isActive
                          ? step.color
                          : `${step.color}55`,

                        background: isActive
                          ? `radial-gradient(circle,${step.color}20,#0D3C47 75%)`
                          : "#0D3C47",

                        boxShadow: isActive
                          ? `0 0 30px ${step.color}30`
                          : "none",

                        color: step.color,
                      }}
                    >
                      <Icon
                        strokeWidth={1.45}
                        className="h-[52%] w-[52%]"
                      />
                    </span>
                  </button>
                );
              })}

              {/* Clickable platform areas */}

              {journeySteps.map((step, index) => (
                <button
                  key={`platform-${step.number}`}
                  type="button"
                  tabIndex={-1}
                  aria-label={`Select ${step.title}`}
                  aria-pressed={index === activeIndex}
                  onClick={() => selectStep(index)}
                  className="
                    absolute z-10 cursor-pointer
                    rounded-md bg-transparent
                  "
                  style={{
                    left: `${
                      (step.x / VIEWBOX_WIDTH) * 100
                    }%`,
                    top: `${
                      ((step.y - PLATFORM_RISE) /
                        VIEWBOX_HEIGHT) *
                      100
                    }%`,
                    width: `${
                      ((PLATFORM_WIDTH +
                        PLATFORM_DEPTH) /
                        VIEWBOX_WIDTH) *
                      100
                    }%`,
                    height: `${
                      ((PLATFORM_HEIGHT +
                        PLATFORM_RISE) /
                        VIEWBOX_HEIGHT) *
                      100
                    }%`,
                  }}
                />
              ))}
            </div>

            {/* =========================================
                DESKTOP STAGE SELECTOR
            ========================================== */}

            <div
              className="
                mx-auto -mt-1
                grid w-[94%] grid-cols-4
                gap-2
                lg:gap-3
              "
            >
              {journeySteps.map((step, index) => {
                const isActive = index === activeIndex;

                return (
                  <button
                    key={step.number}
                    type="button"
                    aria-pressed={isActive}
                    aria-controls={contentId}
                    onClick={() => selectStep(index)}
                    className="
                      relative isolate min-w-0
                      cursor-pointer overflow-hidden
                      rounded-[9px] border
                      px-2 py-3
                      text-center
                      text-[10px] font-medium
                      leading-tight
                      transition-all duration-500
                      focus-visible:outline-none
                      focus-visible:ring-2
                      focus-visible:ring-white
                      motion-safe:hover:-translate-y-0.5
                      motion-reduce:transition-none
                      lg:rounded-[11px]
                      lg:px-4 lg:py-3.5
                      lg:text-[12px]
                      xl:text-[13px]
                    "
                    style={{
                      backgroundColor: isActive
                        ? "#FFFFFF12"
                        : "#FFFFFF05",

                      borderColor: isActive
                        ? `${step.color}65`
                        : "#FFFFFF15",

                      color: isActive
                        ? "#FFFFFF"
                        : "#B3D3D2",
                    }}
                  >
                    <span
                      className="
                        absolute inset-x-0 bottom-0
                        h-[2px]
                        origin-center
                        transition-transform duration-500
                        motion-reduce:transition-none
                      "
                      style={{
                        backgroundColor: step.color,
                        transform: isActive
                          ? "scaleX(1)"
                          : "scaleX(0)",
                      }}
                    />

                    {step.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* =========================================
              MOBILE ARCHITECTURAL JOURNEY
          ========================================== */}

          <div className="relative mt-7 sm:hidden">
            <div
              className="
                relative grid grid-cols-4
                items-end gap-2
              "
            >
              {journeySteps.map((step, index) => {
                const Icon = step.icon;
                const isActive = index === activeIndex;

                return (
                  <button
                    key={step.number}
                    type="button"
                    aria-label={`Step ${step.number}: ${step.specialist}`}
                    aria-pressed={isActive}
                    aria-controls={contentId}
                    onClick={() => selectStep(index)}
                    className="
                      group relative flex min-w-0
                      cursor-pointer flex-col
                      items-center
                      focus-visible:outline-none
                      focus-visible:ring-2
                      focus-visible:ring-white
                      rounded-lg
                    "
                  >
                    {/* Floating icon */}

                    <span
                      className="
                        relative flex h-11 w-11
                        items-center justify-center
                        rounded-full border
                        bg-[#0D3C47]
                        transition-all duration-500
                        motion-reduce:transition-none
                      "
                      style={{
                        color: step.color,
                        borderColor: isActive
                          ? step.color
                          : `${step.color}45`,
                        boxShadow: isActive
                          ? `0 0 18px ${step.color}35`
                          : "none",
                      }}
                    >
                      <span
                        className="
                          absolute -inset-1.5
                          rounded-full
                          border border-dashed
                        "
                        style={{
                          borderColor:
                            `${step.color}35`,
                        }}
                      />

                      <Icon
                        size={22}
                        strokeWidth={1.5}
                      />
                    </span>

                    {/* Connector */}

                    <span
                      className="
                        my-1 h-4 w-px
                        border-l border-dashed
                      "
                      style={{
                        borderColor:
                          `${step.color}70`,
                      }}
                    />

                    {/* Architectural top */}

                    <span
                      className="
                        block h-4 w-full
                        bg-[linear-gradient(135deg,#267D83,#236C59)]
                      "
                      style={{
                        clipPath:
                          "polygon(18% 0,100% 0,82% 100%,0 100%)",
                        opacity: isActive ? 1 : 0.65,
                      }}
                    />

                    {/* Architectural front */}

                    <span
                      className="
                        relative -mt-px flex
                        w-full flex-col
                        items-center justify-start
                        border px-0.5 pt-2
                        bg-[linear-gradient(180deg,#1B5964,#0A303A)]
                        transition-all duration-500
                        motion-reduce:transition-none
                      "
                      style={{
                        height: `${55 + index * 16}px`,
                        borderColor: isActive
                          ? `${step.color}85`
                          : `${step.color}25`,
                        opacity: isActive ? 1 : 0.72,
                      }}
                    >
                      <span
                        className="
                          text-[9px] font-medium
                          tracking-widest
                        "
                        style={{ color: step.color }}
                      >
                        {step.number}
                      </span>

                      <span
                        className="
                          mt-1 text-[9px]
                          font-medium leading-tight
                          text-white
                          min-[390px]:text-[10px]
                        "
                      >
                        {step.title}
                      </span>

                      <span
                        className="
                          mt-2 h-px w-5
                        "
                        style={{
                          backgroundColor: step.color,
                        }}
                      />
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Mobile navigation labels */}

            <div className="mt-4 grid grid-cols-2 gap-2">
              {journeySteps.map((step, index) => {
                const Icon = step.icon;
                const isActive = index === activeIndex;

                return (
                  <button
                    key={step.number}
                    type="button"
                    aria-pressed={isActive}
                    aria-controls={contentId}
                    onClick={() => selectStep(index)}
                    className="
                      flex min-w-0 cursor-pointer
                      items-center gap-2
                      rounded-[9px] border
                      px-2.5 py-3
                      text-left text-[10px]
                      leading-tight
                      transition-colors duration-500
                      focus-visible:outline-none
                      focus-visible:ring-2
                      focus-visible:ring-white
                      motion-reduce:transition-none
                    "
                    style={{
                      backgroundColor: isActive
                        ? "#FFFFFF12"
                        : "#FFFFFF05",

                      borderColor: isActive
                        ? `${step.color}65`
                        : "#FFFFFF15",

                      color: isActive
                        ? "#FFFFFF"
                        : "#B3D3D2",
                    }}
                  >
                    <Icon
                      size={15}
                      strokeWidth={1.6}
                      className="shrink-0"
                      style={{ color: step.color }}
                    />

                    {step.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* =========================================
              DYNAMIC CLINICAL INFORMATION PANEL
          ========================================== */}

          <div
            id={contentId}
            className="
              relative isolate mt-5
              overflow-hidden rounded-[16px]
              border border-white/40
              bg-[linear-gradient(110deg,#FFFFFF_0%,#F2F9F7_55%,#DFF3EC_100%)]
              p-4
              sm:mt-5 sm:rounded-[18px] sm:p-5
              lg:mt-6 lg:rounded-[20px] lg:p-6
              xl:p-7
            "
          >
            {/* Information panel ambient glow */}

            <div
              aria-hidden="true"
              className="
                pointer-events-none absolute
                -right-16 -top-24 -z-10
                h-[250px] w-[250px]
                rounded-full
                bg-[#16A34A]/[0.05]
                blur-[70px]
              "
            />

            <div
              className="
                grid min-w-0 items-center gap-4
                lg:grid-cols-[minmax(0,1fr)_auto]
                lg:gap-5
                xl:gap-7
              "
            >
              {/* Stable-height information stack */}

              <div className="grid min-w-0">
                {journeySteps.map((step, index) => {
                  const Icon = step.icon;
                  const isActive =
                    index === activeIndex;

                  return (
                    <article
                      key={step.number}
                      aria-hidden={!isActive}
                      className={`
                        col-start-1 row-start-1
                        flex min-w-0
                        flex-col items-start gap-3
                        transition-[opacity,transform,visibility]
                        duration-500
                        ease-[cubic-bezier(0.22,1,0.36,1)]
                        motion-reduce:transition-none
                        sm:flex-row sm:items-center
                        sm:gap-4
                        lg:gap-5
                        ${
                          isActive
                            ? "visible z-10 translate-y-0 opacity-100"
                            : "invisible translate-y-2 opacity-0"
                        }
                      `}
                    >
                      {/* Specialist icon */}

                      <div
                        className="
                          flex h-12 w-12 shrink-0
                          items-center justify-center
                          rounded-[13px]
                          sm:h-[64px] sm:w-[64px]
                          sm:rounded-[17px]
                          lg:h-[72px] lg:w-[72px]
                          lg:rounded-[20px]
                          xl:h-[80px] xl:w-[80px]
                        "
                        style={{
                          backgroundColor:
                            step.softColor,
                          color: step.darkColor,
                        }}
                      >
                        <Icon
                          strokeWidth={1.5}
                          className="
                            h-6 w-6
                            sm:h-8 sm:w-8
                            lg:h-9 lg:w-9
                          "
                        />
                      </div>

                      {/* Clinical information */}

                      <div className="min-w-0">
                        <p
                          className="
                            text-[9px] font-semibold
                            uppercase tracking-[0.17em]
                            sm:text-[10px]
                            lg:text-[11px]
                          "
                          style={{
                            color: step.darkColor,
                          }}
                        >
                          Clinical stage {step.number}
                          {" / "}04
                        </p>

                        <h3
                          className="
                            mt-1.5
                            text-[23px] font-medium
                            leading-[1.15]
                            tracking-[-0.045em]
                            text-[#10475D]
                            sm:text-[26px]
                            lg:text-[29px]
                            xl:text-[32px]
                          "
                        >
                          {step.specialist}
                        </h3>

                        <p
                          className="
                            mt-2 max-w-[850px]
                            text-[12px]
                            leading-[1.8]
                            text-[#52727D]
                            sm:text-[13px]
                            lg:text-[14px]
                            xl:text-[15px]
                          "
                        >
                          {step.description}
                        </p>
                      </div>
                    </article>
                  );
                })}
              </div>

              {/* =========================================
                  STAGE COUNTER & NAVIGATION
              ========================================== */}

              <div
                className="
                  flex items-center
                  justify-between gap-4
                  border-t border-[#CFE2DB]
                  pt-4
                  lg:justify-start
                  lg:border-l lg:border-t-0
                  lg:pl-5 lg:pt-0
                  xl:gap-5 xl:pl-7
                "
              >
                {/* Dynamic counter */}

                <div className="min-w-[75px]">
                  <div className="flex items-baseline gap-1">
                    <span
                      className="
                        text-[30px] font-medium
                        leading-none
                        tracking-[-0.06em]
                        text-[#10475D]
                        tabular-nums
                        lg:text-[32px]
                      "
                    >
                      {String(activeIndex + 1).padStart(
                        2,
                        "0"
                      )}
                    </span>

                    <span
                      className="
                        text-[11px] font-medium
                        text-[#77939A]
                      "
                    >
                      / 04
                    </span>
                  </div>

                  {/* Progress track */}

                  <div
                    className="
                      mt-2 h-[3px] w-full
                      overflow-hidden rounded-full
                      bg-[#D3E5DF]
                    "
                    aria-hidden="true"
                  >
                    <div
                      className="
                        h-full rounded-full
                        bg-gradient-to-r
                        from-[#149DDB]
                        via-[#089B92]
                        to-[#16A34A]
                        transition-[width] duration-700
                        ease-[cubic-bezier(0.22,1,0.36,1)]
                        motion-reduce:transition-none
                      "
                      style={{
                        width: `${
                          ((activeIndex + 1) /
                            STAGE_COUNT) *
                          100
                        }%`,
                      }}
                    />
                  </div>
                </div>

                {/* Navigation arrows */}

                <div className="flex shrink-0 gap-2">
                  <button
                    type="button"
                    aria-label="Previous clinical stage"
                    aria-controls={contentId}
                    disabled={activeIndex === 0}
                    onClick={() => navigateStep(-1)}
                    className="
                      group flex h-11 w-11
                      cursor-pointer
                      items-center justify-center
                      rounded-full
                      border border-[#CFE2DB]
                      bg-white text-[#10475D]
                      transition-all duration-300
                      hover:border-[#149DDB]
                      hover:bg-[#E5F4FC]
                      disabled:cursor-not-allowed
                      disabled:opacity-30
                      focus-visible:outline-none
                      focus-visible:ring-2
                      focus-visible:ring-[#149DDB]
                      motion-reduce:transition-none
                    "
                  >
                    <ArrowLeft
                      size={17}
                      strokeWidth={1.7}
                      className="
                        transition-transform duration-300
                        motion-safe:group-hover:-translate-x-0.5
                        motion-reduce:transition-none
                      "
                    />
                  </button>

                  <button
                    type="button"
                    aria-label="Next clinical stage"
                    aria-controls={contentId}
                    disabled={
                      activeIndex === STAGE_COUNT - 1
                    }
                    onClick={() => navigateStep(1)}
                    className="
                      group flex h-11 w-11
                      cursor-pointer
                      items-center justify-center
                      rounded-full
                      bg-[linear-gradient(135deg,#087FA8,#087F79,#168344)]
                      text-white
                      shadow-[0_4px_15px_rgba(8,127,145,0.18)]
                      transition-all duration-300
                      hover:shadow-[0_6px_20px_rgba(8,127,145,0.3)]
                      disabled:cursor-not-allowed
                      disabled:opacity-30
                      focus-visible:outline-none
                      focus-visible:ring-2
                      focus-visible:ring-[#149DDB]
                      motion-reduce:transition-none
                    "
                  >
                    <ArrowRight
                      size={17}
                      strokeWidth={1.7}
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

            {/* Screen-reader announcement */}

            <span
              className="sr-only"
              aria-live="polite"
              aria-atomic="true"
            >
              Stage {activeStep.number} of 04.
              {" "}
              {activeStep.specialist}.
            </span>
          </div>
        </div>

        {/* =========================================
            CLINICAL ASSURANCE & CTA
        ========================================== */}

        <div
          className="
            mt-5 flex flex-col
            items-center justify-between gap-5
            sm:mt-6
            md:flex-row md:items-center
            lg:mt-7
          "
        >
          <div
            className="
              flex max-w-[780px]
              items-start gap-3
              sm:gap-4
            "
          >
            <div
              className="
                flex h-11 w-11 shrink-0
                items-center justify-center
                rounded-full
                border border-[#CDE5DB]
                bg-[#E1F5F2]
                sm:h-12 sm:w-12
              "
            >
              <ShieldCheck
                size={23}
                strokeWidth={1.5}
                className="text-[#087F91]"
              />
            </div>

            <div>
              <h3
                className="
                  text-[14px] font-medium
                  tracking-[-0.02em]
                  text-[#10475D]
                  sm:text-[15px]
                  lg:text-[16px]
                "
              >
                Research-informed. Medically guided.
                Individually designed.
              </h3>

              <p
                className="
                  mt-1 text-[12px]
                  leading-[1.7]
                  text-[#52727D]
                  sm:text-[13px]
                "
              >
                Our Medical Exercise Program in South
                Delhi combines medical assessment and
                exercise science to support healthier
                movement alongside appropriate
                medical care.
              </p>
            </div>
          </div>

          {/* CTA */}

          <Link
            href="/contact"
            className="
              group inline-flex shrink-0
              items-center justify-center gap-3
              rounded-full
              bg-[linear-gradient(135deg,#087FA8_0%,#089B92_55%,#168344_100%)]
              px-6 py-3.5
              text-[12px] font-semibold
              text-white
              shadow-[0_5px_20px_rgba(8,127,145,0.16)]
              transition-all duration-300
              hover:shadow-[0_8px_25px_rgba(8,127,145,0.25)]
              focus-visible:outline-none
              focus-visible:ring-2
              focus-visible:ring-[#149DDB]
              focus-visible:ring-offset-2
              motion-safe:hover:-translate-y-0.5
              motion-reduce:transition-none
              sm:text-[13px]
              lg:px-7 lg:py-4
            "
          >
            Begin your exercise journey

            <ArrowUpRight
              size={17}
              strokeWidth={1.8}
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