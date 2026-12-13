
"use client";

import { useState } from "react";
import Link from "next/link";

import {
  ScanLine,
  Stethoscope,
  TestTubes,
  Apple,
  ClipboardCheck,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
} from "lucide-react";

/* =========================================
   CLINICAL JOURNEY DATA
========================================= */

const steps = [
  {
    number: "01",
    label: "Understand",
    shortTitle: "Body analysis",
    title: "Meet the Anthropometrist",
    description:
      "The anthropometrist performs an in-depth body mass analysis to understand your individual body composition and establish a starting point for your personalised medical nutrition plan.",
    icon: ScanLine,
    color: "#65C8F5",
    background: "#E5F4FC",
    textColor: "#0876A5",
  },
  {
    number: "02",
    label: "Assess",
    shortTitle: "Medical consultation",
    title: "Meet the Doctor",
    description:
      "A detailed medical consultation and thorough examination help the doctor understand your health requirements and establish appropriate clinical guidelines for your medical nutrition plan.",
    icon: Stethoscope,
    color: "#91D9F5",
    background: "#E5F4FC",
    textColor: "#0876A5",
  },
  {
    number: "03",
    label: "Investigate",
    shortTitle: "Blood investigations",
    title: "Baseline Blood Investigations",
    description:
      "Baseline blood investigations help identify potential hormonal imbalances and nutritional deficiencies, providing relevant clinical information for your personalised nutrition plan.",
    icon: TestTubes,
    color: "#62DED1",
    background: "#E1F5F2",
    textColor: "#087F79",
  },
  {
    number: "04",
    label: "Personalise",
    shortTitle: "Nutrition planning",
    title: "Meet the Nutritionist",
    description:
      "Following the medical guidelines provided by the doctor, the nutritionist prepares a comprehensive medical nutrition plan suited to your individual health needs and dietary requirements.",
    icon: Apple,
    color: "#9BE6BB",
    background: "#E8F7ED",
    textColor: "#167344",
  },
  {
    number: "05",
    label: "Begin",
    shortTitle: "Your nutrition plan",
    title: "Your Medical Nutrition Plan Is Ready",
    description:
      "The collective findings from all the specialists are brought together to develop your individualised medical nutrition plan, supporting your health needs and sustainable nutritional well-being.",
    icon: ClipboardCheck,
    color: "#B2E8A9",
    background: "#E8F7ED",
    textColor: "#167344",
  },
];

/* =========================================
   ARCHITECTURAL PLATFORM
========================================= */

type PlatformProps = {
  step: (typeof steps)[number];
  index: number;
  isActive: boolean;
  onClick: () => void;
};

function JourneyPlatform({
  step,
  index,
  isActive,
  onClick,
}: PlatformProps) {
  const Icon = step.icon;

  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={isActive}
      aria-controls="nutrition-journey-details"
      aria-label={`Step ${step.number}: ${step.title}`}
      className="
        group relative block w-full min-w-0
        cursor-pointer text-left outline-none

        focus-visible:ring-2
        focus-visible:ring-[#86DEB6]
        focus-visible:ring-offset-4
        focus-visible:ring-offset-[#10475D]
        rounded-xl
      "
      style={{
        marginBottom: `${index * 34}px`,
      }}
    >
      <div
        className={`
          relative w-full

          transition-transform duration-700
          ease-[cubic-bezier(0.22,1,0.36,1)]

          motion-reduce:transition-none

          ${
            isActive
              ? "motion-safe:-translate-y-2"
              : "motion-safe:group-hover:-translate-y-1"
          }
        `}
      >
        {/* Ambient illumination */}

        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute
            left-1/2 top-[24%]
            h-[85%] w-[95%]
            -translate-x-1/2 -translate-y-1/2
            rounded-full blur-[35px]
            transition-opacity duration-700
            motion-reduce:transition-none
          "
          style={{
            backgroundColor: step.color,
            opacity: isActive ? 0.2 : 0.055,
          }}
        />

        {/* Architectural SVG */}

        <svg
          viewBox="0 0 200 235"
          fill="none"
          aria-hidden="true"
          className="relative block h-auto w-full"
        >
          <defs>
            <linearGradient
              id={`nutrition-top-${index}`}
              x1="0"
              y1="0"
              x2="200"
              y2="180"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#347D8B" />
              <stop
                offset="1"
                stopColor="#176B55"
              />
            </linearGradient>

            <linearGradient
              id={`nutrition-front-${index}`}
              x1="0"
              y1="140"
              x2="0"
              y2="235"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#1A5360" />
              <stop
                offset="1"
                stopColor="#092C36"
              />
            </linearGradient>

            <linearGradient
              id={`nutrition-side-${index}`}
              x1="145"
              y1="120"
              x2="195"
              y2="235"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#124A4D" />
              <stop
                offset="1"
                stopColor="#082C33"
              />
            </linearGradient>

            <radialGradient
              id={`nutrition-halo-${index}`}
            >
              <stop
                stopColor={step.color}
                stopOpacity={isActive ? 0.24 : 0.08}
              />
              <stop
                offset="1"
                stopColor={step.color}
                stopOpacity="0"
              />
            </radialGradient>
          </defs>

          {/* Platform shadow */}

          <ellipse
            cx="100"
            cy="224"
            rx="88"
            ry="9"
            fill="#031E25"
            opacity="0.5"
          />

          {/* Clinical emblem halo */}

          <circle
            cx="100"
            cy="68"
            r="66"
            fill={`url(#nutrition-halo-${index})`}
          />

          <circle
            cx="100"
            cy="68"
            r="59"
            stroke={step.color}
            strokeOpacity="0.12"
          />

          <circle
            cx="100"
            cy="68"
            r="49"
            stroke={step.color}
            strokeOpacity="0.35"
            strokeDasharray="3 5"
          />

          <circle
            cx="100"
            cy="68"
            r="39"
            fill="#103E46"
            stroke={step.color}
            strokeOpacity={isActive ? 1 : 0.45}
            strokeWidth={isActive ? 1.6 : 1}
          />

          {/* Orbital detail */}

          <circle
            cx="100"
            cy="19"
            r="3"
            fill={step.color}
          />

          <circle
            cx="149"
            cy="68"
            r="2"
            fill={step.color}
            opacity="0.65"
          />

          {/* Emblem support */}

          <path
            d="M100 107V137"
            stroke={step.color}
            strokeOpacity="0.55"
            strokeDasharray="3 4"
          />

          <ellipse
            cx="100"
            cy="138"
            rx="28"
            ry="7"
            fill={step.color}
            opacity="0.12"
          />

          {/* Top architectural surface */}

          <path
            d="M8 151L148 151L192 123L52 123Z"
            fill={`url(#nutrition-top-${index})`}
            stroke={step.color}
            strokeOpacity={isActive ? 0.8 : 0.25}
          />

          {/* Front surface */}

          <path
            d="M8 151H148V222H8Z"
            fill={`url(#nutrition-front-${index})`}
            stroke={step.color}
            strokeOpacity="0.2"
          />

          {/* Side surface */}

          <path
            d="M148 151L192 123V194L148 222Z"
            fill={`url(#nutrition-side-${index})`}
            stroke={step.color}
            strokeOpacity="0.2"
          />

          {/* Illuminated platform edge */}

          <path
            d="M8 151H148L192 123"
            stroke={step.color}
            strokeWidth={isActive ? 2 : 1}
            strokeOpacity={isActive ? 1 : 0.45}
          />

          {/* Surface details */}

          <path
            d="M20 160H136"
            stroke="white"
            strokeOpacity="0.08"
          />

          <path
            d="M158 161L182 146"
            stroke="white"
            strokeOpacity="0.1"
          />

          <path
            d="M158 169L182 154"
            stroke="white"
            strokeOpacity="0.06"
          />

          {/* Step number */}

          <text
            x="22"
            y="176"
            fill={step.color}
            fontSize="10"
            fontWeight="500"
            letterSpacing="2"
          >
            STEP {step.number}
          </text>

          {/* Platform title */}

          <text
            x="22"
            y="199"
            fill="white"
            fontSize="18"
            fontWeight="500"
            letterSpacing="-0.5"
          >
            {step.label}
          </text>

          <path
            d="M22 211H52"
            stroke={step.color}
            strokeWidth="1.5"
            strokeLinecap="round"
          />

          {/* Active status indicator */}

          <circle
            cx="133"
            cy="174"
            r="2.5"
            fill={step.color}
            opacity={isActive ? 1 : 0.2}
          />
        </svg>

        {/* Floating clinical icon */}

        <div
          className="
            pointer-events-none absolute
            left-1/2 top-[29%]
            flex h-[24%] w-[29%]
            -translate-x-1/2 -translate-y-1/2
            items-center justify-center
          "
          style={{ color: step.color }}
        >
          <Icon
            strokeWidth={1.25}
            className="
              h-[80%] w-[80%]

              transition-transform duration-700

              motion-safe:group-hover:scale-110
              motion-reduce:transition-none
            "
            aria-hidden="true"
          />
        </div>
      </div>
    </button>
  );
}

/* =========================================
   MAIN NUTRITION JOURNEY COMPONENT
========================================= */

export default function NutritionJourney() {
  const [activeIndex, setActiveIndex] = useState(0);

  const activeStep = steps[activeIndex]!;

  const ActiveIcon = activeStep.icon;

  const previousStep = () => {
    setActiveIndex((current) =>
      Math.max(0, current - 1)
    );
  };

  const nextStep = () => {
    setActiveIndex((current) =>
      Math.min(steps.length - 1, current + 1)
    );
  };

  return (
    <section
      id="nutrition-journey"
      aria-labelledby="nutrition-journey-heading"
      className="
        relative isolate overflow-hidden
        scroll-mt-28
        bg-[#f4f6f0]
      "
    >
      {/* =====================================
          SEAMLESS SECTION BACKGROUND
      ====================================== */}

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
            bg-[linear-gradient(180deg,#f4f6f0_0%,#edf5f1_55%,#f4f6f0_100%)]
          "
        />

        <div
          className="
            absolute -left-40 top-20
            h-[400px] w-[400px]
            rounded-full bg-[#149DDB]/[0.06]
            blur-[110px]
          "
        />

        <div
          className="
            absolute -right-40 bottom-10
            h-[400px] w-[400px]
            rounded-full bg-[#16A34A]/[0.07]
            blur-[110px]
          "
        />

        <div
          className="
            absolute inset-x-0 top-0 h-20
            bg-[linear-gradient(to_bottom,#f4f6f0,transparent)]
          "
        />

        <div
          className="
            absolute inset-x-0 bottom-0 h-20
            bg-[linear-gradient(to_top,#f4f6f0,transparent)]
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

          pb-8 pt-6
          sm:pb-10 sm:pt-8
          lg:pb-12 lg:pt-10
        "
      >
        {/* ===================================
            01 — EDITORIAL INTRODUCTION
        ==================================== */}

        <div
          className="
            grid items-end gap-4

            md:grid-cols-[1.1fr_0.9fr]
            md:gap-8

            lg:gap-12
            xl:gap-16
          "
        >
          <div>
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="
                  h-[2px] w-7 shrink-0 rounded-full
                  bg-[linear-gradient(90deg,#149DDB,#089B92,#16A34A)]
                "
              />

              <span
                className="
                  text-[10px] font-semibold
                  uppercase tracking-[0.16em]
                  text-[#087F91]

                  sm:text-[11px]
                "
              >
                How the program works
              </span>
            </div>

            <h2
              id="nutrition-journey-heading"
              className="
                mt-3
                text-[34px] font-medium
                leading-[1.08]
                tracking-[-0.045em]
                text-[#10475D]

                sm:text-[42px]
                md:text-[38px]
                lg:text-[46px]
                xl:text-[53px]
              "
            >
              Every step has a purpose.

              <span
                className="
                  mt-1 block
                  font-serif font-normal italic
                  tracking-[-0.035em]

                  bg-[linear-gradient(110deg,#0876A5,#089B92,#168344)]
                  bg-clip-text text-transparent
                "
              >
                Every plan has a person.
              </span>
            </h2>
          </div>

          <div className="md:pb-1">
            <p
              className="
                max-w-[600px]
                text-[14px] leading-[1.85]
                text-[#456A76]

                lg:text-[15px]
              "
            >
              The FitSol Medical Nutrition Program in
              South Delhi follows a research-driven,
              multidisciplinary approach that combines
              body composition analysis, medical
              consultation, clinical investigations and
              personalised nutrition planning.
            </p>

            <p
              className="
                mt-2 text-[13px] leading-relaxed
                text-[#587C89]
              "
            >
              Five connected clinical stages. One
              individualised approach to your health.
            </p>
          </div>
        </div>

        {/* ===================================
            02 — ARCHITECTURAL JOURNEY CANVAS
        ==================================== */}

        <div
          className="
            relative isolate mt-6 overflow-hidden

            rounded-[22px]
            border border-[#285D60]

            bg-[linear-gradient(125deg,#092C36_0%,#10475D_48%,#10483C_100%)]

            p-4

            shadow-[0_12px_40px_rgba(9,44,54,0.12)]

            sm:mt-7 sm:rounded-[26px] sm:p-5
            lg:mt-8 lg:rounded-[28px] lg:p-6
            xl:p-7
          "
        >
          {/* Architectural ambient background */}

          <div
            aria-hidden="true"
            className="
              pointer-events-none absolute
              inset-0 -z-10 overflow-hidden
            "
          >
            <div
              className="
                absolute -left-32 -top-40
                h-[420px] w-[420px]
                rounded-full bg-[#149DDB]/15
                blur-[100px]
              "
            />

            <div
              className="
                absolute -bottom-48 -right-24
                h-[500px] w-[500px]
                rounded-full bg-[#16A34A]/20
                blur-[110px]
              "
            />

            {/* Subtle architectural grid */}

            <div
              className="
                absolute inset-0 opacity-[0.035]

                bg-[linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)]

                bg-[size:45px_45px]
              "
            />

            {/* Contour rings */}

            <svg
              viewBox="0 0 600 600"
              fill="none"
              className="
                absolute -right-64 -top-64
                h-[600px] w-[600px]
                text-[#A5E5D0]/10
              "
            >
              {Array.from({ length: 13 }).map(
                (_, index) => (
                  <circle
                    key={index}
                    cx="300"
                    cy="300"
                    r={45 + index * 20}
                    stroke="currentColor"
                    strokeWidth="0.8"
                  />
                )
              )}
            </svg>
          </div>

          {/* Canvas heading */}

          <div
            className="
              flex items-center justify-between
              gap-3
            "
          >
            <div className="flex items-center gap-2">
              <span
                className="
                  h-2 w-2 shrink-0 rounded-full
                  bg-[#86DEB6]
                  shadow-[0_0_12px_rgba(134,222,182,0.65)]
                "
              />

              <span
                className="
                  text-[9px] font-medium uppercase
                  tracking-[0.15em]
                  text-[#A5E5D0]

                  sm:text-[10px]
                "
              >
                The FitSol clinical pathway
              </span>
            </div>

            <span
              className="
                text-[10px] text-[#B9D5D1]
                sm:text-[11px]
              "
            >
              05 connected stages
            </span>
          </div>

          {/* =================================
              DESKTOP / TABLET ARCHITECTURE
          ================================== */}

          <div
            className="
              relative mt-3 hidden
              min-h-[340px]

              md:block
              lg:min-h-[365px]
              xl:min-h-[390px]
            "
          >
            {/* Floating editorial caption */}

            <div
              className="
                pointer-events-none absolute
                left-2 top-4 z-10

                lg:left-4 lg:top-5
              "
            >
              <p
                className="
                  text-[9px] font-medium
                  uppercase tracking-[0.18em]
                  text-[#A5E5D0]
                "
              >
                A multidisciplinary approach
              </p>

              <p
                className="
                  mt-2 font-serif italic
                  text-[22px] leading-[1.25]
                  text-white

                  lg:text-[27px]
                  xl:text-[30px]
                "
              >
                From clinical insights

                <span className="block text-[#86DEB6]">
                  to personalised nutrition.
                </span>
              </p>
            </div>

            {/* Illuminated connecting pathway */}

            <svg
              viewBox="0 0 1000 360"
              preserveAspectRatio="none"
              fill="none"
              aria-hidden="true"
              className="
                pointer-events-none absolute
                inset-0 h-full w-full
              "
            >
              <defs>
                <linearGradient id="nutrition-path">
                  <stop stopColor="#149DDB" />
                  <stop
                    offset="0.5"
                    stopColor="#089B92"
                  />
                  <stop
                    offset="1"
                    stopColor="#86DEB6"
                  />
                </linearGradient>
              </defs>

              <path
                d="M100 245L300 210L500 175L700 140L900 105"
                stroke="url(#nutrition-path)"
                strokeWidth="1.5"
                strokeDasharray="4 7"
                opacity="0.45"
              />
            </svg>

            {/* Five ascending platforms */}

            <div
              className="
                relative mx-auto grid
                min-h-[340px]
                max-w-[1100px]

                grid-cols-5 items-end
                gap-1 pt-5

                lg:min-h-[365px] lg:gap-3
                xl:min-h-[390px] xl:gap-4
              "
            >
              {steps.map((step, index) => (
                <JourneyPlatform
                  key={step.number}
                  step={step}
                  index={index}
                  isActive={activeIndex === index}
                  onClick={() => setActiveIndex(index)}
                />
              ))}
            </div>
          </div>

          {/* =================================
              MOBILE — VERTICAL CLINICAL PATH
          ================================== */}

          <div className="relative mt-6 md:hidden">
            <div
              aria-hidden="true"
              className="
                absolute bottom-10 left-[29px]
                top-10 w-px

                bg-[linear-gradient(to_bottom,#149DDB,#089B92,#86DEB6)]
                opacity-50
              "
            />

            <div className="relative space-y-2.5">
              {steps.map((step, index) => {
                const Icon = step.icon;
                const isActive = index === activeIndex;

                return (
                  <button
                    key={step.number}
                    type="button"
                    aria-pressed={isActive}
                    aria-controls="nutrition-journey-details"
                    onClick={() => setActiveIndex(index)}
                    className={`
                      group relative flex w-full
                      items-center gap-3

                      rounded-[14px] border
                      p-2.5 text-left

                      transition-[background-color,border-color]
                      duration-500
                      motion-reduce:transition-none

                      focus-visible:outline-2
                      focus-visible:outline-[#86DEB6]

                      ${
                        isActive
                          ? "border-[#86DEB6]/50 bg-white/10"
                          : "border-transparent hover:bg-white/5"
                      }
                    `}
                  >
                    {/* Illuminated mobile node */}

                    <span
                      className="
                        relative flex h-10 w-10
                        shrink-0 items-center
                        justify-center rounded-full
                        border bg-[#103E46]
                      "
                      style={{
                        color: step.color,
                        borderColor: isActive
                          ? step.color
                          : `${step.color}55`,
                        boxShadow: isActive
                          ? `0 0 18px ${step.color}30`
                          : "none",
                      }}
                    >
                      <Icon
                        size={20}
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </span>

                    <span className="min-w-0 flex-1">
                      <span
                        className="
                          block text-[9px]
                          uppercase tracking-[0.12em]
                        "
                        style={{ color: step.color }}
                      >
                        Step {step.number} — {step.label}
                      </span>

                      <span
                        className="
                          mt-1 block text-[14px]
                          font-medium text-white
                        "
                      >
                        {step.shortTitle}
                      </span>
                    </span>

                    <ArrowRight
                      size={16}
                      aria-hidden="true"
                      className={`
                        shrink-0 transition-colors
                        duration-300

                        ${
                          isActive
                            ? "text-[#86DEB6]"
                            : "text-white/30"
                        }
                      `}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* =================================
              DESKTOP STAGE LABELS
          ================================== */}

          <div
            className="
              mx-auto mt-2 hidden max-w-[1100px]
              grid-cols-5 gap-2

              md:grid
              lg:gap-3
            "
          >
            {steps.map((step, index) => (
              <button
                key={step.number}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-pressed={activeIndex === index}
                aria-controls="nutrition-journey-details"
                className={`
                  relative min-w-0 rounded-[10px]
                  border px-2 py-2.5
                  text-center

                  transition-[background-color,border-color,color]
                  duration-500
                  motion-reduce:transition-none

                  focus-visible:outline-2
                  focus-visible:outline-[#86DEB6]

                  ${
                    activeIndex === index
                      ? "border-[#86DEB6]/40 bg-white/10 text-white"
                      : "border-white/10 bg-white/[0.025] text-[#B9D5D1] hover:bg-white/[0.07]"
                  }
                `}
              >
                <span
                  className="
                    text-[10px] font-medium
                    leading-relaxed

                    lg:text-[11px]
                    xl:text-[12px]
                  "
                >
                  {step.shortTitle}
                </span>
              </button>
            ))}
          </div>

          {/* =================================
              03 — LIGHT CLINICAL DETAIL PANEL
          ================================== */}

          <div
            id="nutrition-journey-details"
            className="
              relative isolate mt-5 overflow-hidden

              rounded-[16px]
              border border-white/20

              bg-[linear-gradient(115deg,#FFFFFF_0%,#F1F9F7_60%,#E8F7ED_100%)]

              p-4

              sm:rounded-[20px] sm:p-5
              lg:px-6 lg:py-5
            "
          >
            {/* Subtle background detail */}

            <div
              aria-hidden="true"
              className="
                pointer-events-none absolute
                -right-24 -top-24 -z-10
                h-[280px] w-[280px]
                rounded-full bg-[#149DDB]/[0.07]
                blur-[75px]
              "
            />

            <div
              className="
                grid items-center gap-4

                lg:grid-cols-[minmax(0,1fr)_auto]
                lg:gap-6
              "
            >
              {/* Clinical content */}

              <div
                className="
                  flex min-w-0 items-start gap-3

                  sm:gap-4
                  lg:items-center
                "
              >
                {/* Active clinical emblem */}

                <div
                  className="
                    relative flex h-12 w-12
                    shrink-0 items-center
                    justify-center rounded-[14px]

                    sm:h-16 sm:w-16
                    lg:h-[72px] lg:w-[72px]
                    lg:rounded-[18px]

                    transition-colors duration-500
                  "
                  style={{
                    backgroundColor:
                      activeStep.background,
                    color: activeStep.textColor,
                  }}
                >
                  <ActiveIcon
                    strokeWidth={1.4}
                    aria-hidden="true"
                    className="
                      h-6 w-6
                      sm:h-8 sm:w-8
                      lg:h-9 lg:w-9
                    "
                  />
                </div>

                {/* Stable-height animated text */}

                <div className="grid min-w-0 flex-1">
                  {steps.map((step, index) => {
                    const isActive =
                      activeIndex === index;

                    return (
                      <article
                        key={step.number}
                        aria-hidden={!isActive}
                        className={`
                          col-start-1 row-start-1
                          min-w-0

                          transition-[opacity,transform,visibility]
                          duration-500
                          ease-[cubic-bezier(0.22,1,0.36,1)]

                          motion-reduce:transition-none

                          ${
                            isActive
                              ? "visible translate-y-0 opacity-100"
                              : "invisible translate-y-2 opacity-0 pointer-events-none"
                          }
                        `}
                      >
                        <p
                          className="
                            text-[9px] font-semibold
                            uppercase tracking-[0.14em]

                            lg:text-[10px]
                          "
                          style={{
                            color: step.textColor,
                          }}
                        >
                          Clinical stage {step.number} / 05
                        </p>

                        <h3
                          className="
                            mt-1
                            text-[21px] font-medium
                            leading-[1.2]
                            tracking-[-0.035em]
                            text-[#10475D]

                            sm:text-[25px]
                            lg:text-[28px]
                          "
                        >
                          {step.title}
                        </h3>

                        <p
                          className="
                            mt-2 max-w-[850px]
                            text-[12px] leading-[1.75]
                            text-[#456A76]

                            sm:text-[13px]
                            xl:text-[14px]
                          "
                        >
                          {step.description}
                        </p>
                      </article>
                    );
                  })}
                </div>
              </div>

              {/* Navigation controls */}

              <div
                className="
                  flex items-center justify-between
                  gap-4

                  border-t border-[#D5E3DC] pt-3

                  lg:border-l lg:border-t-0
                  lg:pl-6 lg:pt-0
                "
              >
                <div className="flex flex-col gap-2">
                  <div className="flex items-baseline gap-1">
                    <span
                      className="
                        text-[27px] font-medium
                        leading-none tracking-[-0.05em]
                        text-[#10475D] tabular-nums
                      "
                    >
                      {activeStep.number}
                    </span>

                    <span className="text-[11px] text-[#587C89]">
                      / 05
                    </span>
                  </div>

                  <div
                    role="progressbar"
                    aria-label="Selected nutrition stage"
                    aria-valuemin={1}
                    aria-valuemax={5}
                    aria-valuenow={activeIndex + 1}
                    className="
                      h-[3px] w-20 overflow-hidden
                      rounded-full bg-[#D5E3DC]
                    "
                  >
                    <div
                      className="
                        h-full rounded-full

                        bg-[linear-gradient(90deg,#149DDB,#089B92,#16A34A)]

                        transition-[width] duration-700
                        motion-reduce:transition-none
                      "
                      style={{
                        width: `${(activeIndex + 1) * 20}%`,
                      }}
                    />
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={previousStep}
                    disabled={activeIndex === 0}
                    aria-label="Previous clinical stage"
                    className="
                      flex h-10 w-10 shrink-0
                      items-center justify-center
                      rounded-full

                      border border-[#C9DFD8]
                      bg-white text-[#087F91]

                      transition-colors duration-300
                      hover:bg-[#E1F5F2]

                      disabled:cursor-not-allowed
                      disabled:opacity-35

                      focus-visible:outline-2
                      focus-visible:outline-[#087F91]
                    "
                  >
                    <ArrowLeft size={17} strokeWidth={1.6} />
                  </button>

                  <button
                    type="button"
                    onClick={nextStep}
                    disabled={activeIndex === 4}
                    aria-label="Next clinical stage"
                    className="
                      flex h-10 w-10 shrink-0
                      items-center justify-center
                      rounded-full

                      bg-[linear-gradient(135deg,#087FA8,#078A77,#11894C)]

                      text-white

                      transition-opacity duration-300
                      hover:opacity-85

                      disabled:cursor-not-allowed
                      disabled:opacity-35

                      focus-visible:outline-2
                      focus-visible:outline-[#087F91]
                    "
                  >
                    <ArrowRight size={17} strokeWidth={1.6} />
                  </button>
                </div>
              </div>
            </div>

            <p
              aria-live="polite"
              aria-atomic="true"
              className="sr-only"
            >
              Stage {activeIndex + 1} of 5.
              {" "}
              {activeStep.title}
            </p>
          </div>
        </div>

        {/* ===================================
            04 — MEDICAL ASSURANCE & CTA
        ==================================== */}

        <div
          className="
            mt-5 grid items-center gap-4

            md:grid-cols-[minmax(0,1fr)_auto]
            lg:mt-6 lg:gap-8
          "
        >
          <div className="flex items-start gap-3">
            <span
              className="
                flex h-10 w-10 shrink-0
                items-center justify-center
                rounded-full

                border border-[#C9E6DC]
                bg-[#E1F5F2]
                text-[#087F91]
              "
            >
              <ShieldCheck
                size={21}
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </span>

            <div className="min-w-0">
              <p
                className="
                  text-[13px] font-medium
                  leading-relaxed text-[#10475D]

                  lg:text-[14px]
                "
              >
                Research-driven. Medically guided.
                Individually designed.
              </p>

              <p
                className="
                  mt-1 max-w-[850px]
                  text-[11px] leading-[1.75]
                  text-[#587C89]

                  lg:text-[12px]
                "
              >
                Medical nutrition complements existing
                medical treatment. Any adjustment to
                prescribed medication must be guided
                by your treating physician.
              </p>
            </div>
          </div>

          <div
            className="
              flex justify-center
              md:justify-start
            "
          >
            <Link
              href="/contact"
              className="
                group inline-flex max-w-full
                items-center justify-center gap-3

                rounded-full

                bg-[linear-gradient(110deg,#087FA8,#078A77,#11894C)]

                px-5 py-3
                text-[12px] font-medium text-white

                shadow-[0_6px_20px_rgba(16,71,93,0.12)]

                transition-[transform,box-shadow]
                duration-500

                hover:shadow-[0_10px_25px_rgba(8,127,145,0.22)]

                motion-safe:hover:-translate-y-0.5
                motion-reduce:transition-none

                focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-[#087F91]
              "
            >
              Start your nutrition journey

              <ArrowUpRight
                size={16}
                strokeWidth={1.7}
                aria-hidden="true"
                className="
                  shrink-0 transition-transform
                  duration-300

                  motion-safe:group-hover:-translate-y-0.5
                  motion-safe:group-hover:translate-x-0.5
                  motion-reduce:transition-none
                "
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
