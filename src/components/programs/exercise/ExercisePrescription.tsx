"use client";

import { useId, useState } from "react";

import {
  ArrowLeft,
  ArrowRight,
  Check,
  Fingerprint,
} from "lucide-react";

import { prescriptionFactors } from "./exercise-data";

/* =========================================
   HYDRATION-SAFE DIAL GEOMETRY
========================================= */

const CENTER = 180;
const RADIUS = 130;

/**
 * Normalise floating-point calculations to ensure
 * consistent server and client SVG coordinates.
 */
function roundCoordinate(value: number): number {
  return Number(value.toFixed(4));
}

/**
 * Calculate stable polar coordinates.
 */
function polarPoint(
  cx: number,
  cy: number,
  radius: number,
  angle: number
) {
  const radians = (angle * Math.PI) / 180;

  return {
    x: roundCoordinate(
      cx + radius * Math.cos(radians)
    ),
    y: roundCoordinate(
      cy + radius * Math.sin(radians)
    ),
  };
}

/**
 * Generate a hydration-safe SVG arc path.
 */
function arcPath(
  radius: number,
  startAngle: number,
  endAngle: number
) {
  const start = polarPoint(
    CENTER,
    CENTER,
    radius,
    startAngle
  );

  const end = polarPoint(
    CENTER,
    CENTER,
    radius,
    endAngle
  );

  const largeArc =
    endAngle - startAngle > 180 ? 1 : 0;

  return [
    `M ${start.x} ${start.y}`,
    `A ${radius} ${radius}`,
    `0 ${largeArc} 1`,
    `${end.x} ${end.y}`,
  ].join(" ");
}


const factorColors = [
  "#149DDB",
  "#087FA8",
  "#089B92",
  "#16A34A",
  "#65C8F5",
  "#75D99A",
];

function getFactorColor(index: number) {
  return factorColors[index % factorColors.length]
    ?? "#149DDB";
}

function formatNumber(number: number) {
  return String(number).padStart(2, "0");
}

/* =========================================
   MAIN COMPONENT
========================================= */

export default function ExercisePrescription() {
  const [selection, setSelection] = useState({
    index: 0,
    rotation: 0,
  });

  const uid = useId().replace(/:/g, "");

  const coreId = `${uid}-core`;
  const glowId = `${uid}-glow`;
  const outerId = `${uid}-outer`;
  const contentId = `${uid}-content`;
  const headingId = `${uid}-heading`;

  const factorCount = prescriptionFactors.length;

  const segmentAngle =
    360 / Math.max(factorCount, 1);

  const activeIndex = selection.index;

  const factor =
    prescriptionFactors[activeIndex] ??
    prescriptionFactors[0];

  if (!factor) return null;

  const ActiveIcon = factor.icon;

  const activeColor = getFactorColor(activeIndex);

  /* =========================================
     SMOOTH CIRCULAR NAVIGATION
  ========================================= */

  const selectFactor = (index: number) => {
    setSelection((previous) => {
      const nextIndex =
        ((index % factorCount) + factorCount) %
        factorCount;

      let difference =
        nextIndex - previous.index;

      if (difference > factorCount / 2) {
        difference -= factorCount;
      }

      if (difference < -factorCount / 2) {
        difference += factorCount;
      }

      return {
        index: nextIndex,
        rotation:
          previous.rotation +
          difference * segmentAngle,
      };
    });
  };

  const navigateFactor = (direction: number) => {
    setSelection((previous) => ({
      index:
        (previous.index +
          direction +
          factorCount) %
        factorCount,

      rotation:
        previous.rotation +
        direction * segmentAngle,
    }));
  };

  return (
    <section
      aria-labelledby={headingId}
      className="
        relative isolate mt-7 overflow-hidden
        rounded-[22px]
        border border-[#D5E3DC]
        bg-[#F1F9F7]
        shadow-[0_12px_45px_rgba(16,71,93,0.07)]
        sm:mt-8 sm:rounded-[26px]
        lg:mt-10 lg:rounded-[28px]
      "
    >
      <div
        className="
          grid grid-cols-1 items-stretch
          md:grid-cols-[0.44fr_0.56fr]
          lg:grid-cols-[0.46fr_0.54fr]
          xl:grid-cols-[0.45fr_0.55fr]
        "
      >
        {/* =========================================
            01 — DARK INTERACTIVE DIAL PANEL
        ========================================== */}

        <div
          className="
            relative isolate flex min-w-0
            flex-col justify-center overflow-hidden
            bg-[linear-gradient(145deg,#092C36_0%,#10475D_48%,#0D4644_76%,#10483C_100%)]
            px-4 pb-5 pt-5
            sm:px-6 sm:py-6
            md:px-4
            lg:px-7 lg:py-7
            xl:px-9
          "
        >
          {/* Ambient background */}

          <div
            aria-hidden="true"
            className="
              pointer-events-none absolute
              inset-0 -z-10 overflow-hidden
            "
          >
            <div
              className="
                absolute -left-28 -top-20
                h-[320px] w-[320px]
                rounded-full
                bg-[#149DDB]/25 blur-[90px]
              "
            />

            <div
              className="
                absolute -bottom-28 -right-16
                h-[350px] w-[350px]
                rounded-full
                bg-[#16A34A]/20 blur-[90px]
              "
            />

            <div
              className="
                absolute left-1/2 top-1/2
                h-[250px] w-[250px]
                -translate-x-1/2
                -translate-y-1/2
                rounded-full blur-[90px]
                transition-colors duration-700
                motion-reduce:transition-none
              "
              style={{
                backgroundColor: `${activeColor}22`,
              }}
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

            {/* Background grid */}

            <div
              className="
                absolute inset-0 opacity-[0.035]
                bg-[linear-gradient(rgba(255,255,255,0.7)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.7)_1px,transparent_1px)]
                bg-[size:32px_32px]
              "
            />
          </div>

          {/* Panel heading */}

          <div
            className="
              relative flex items-center
              justify-between gap-3
            "
          >
            <div className="flex items-center gap-2">
              <span
                className="
                  h-[2px] w-5 shrink-0
                  bg-gradient-to-r
                  from-[#65C8F5] to-[#75D99A]
                  lg:w-7
                "
              />

              <span
                className="
                  text-[9px] font-semibold uppercase
                  tracking-[0.15em]
                  text-[#B9E8E3]
                  lg:text-[10px]
                "
              >
                Exercise prescription
              </span>
            </div>

            <span
              className="
                shrink-0 rounded-full
                border border-white/15
                bg-white/[0.06]
                px-2.5 py-1.5
                text-[9px] font-medium
                tracking-[0.12em]
                text-[#B9E8E3]
              "
            >
              FITT-VP
            </span>
          </div>

          {/* =========================================
              INTERACTIVE SVG DIAL
          ========================================== */}

          <div
            className="
              relative mx-auto mt-3
              aspect-square w-full
              max-w-[300px]
              sm:max-w-[340px]
              md:max-w-[320px]
              lg:max-w-[350px]
              xl:max-w-[370px]
              2xl:max-w-[390px]
            "
          >
            <svg
              viewBox="0 0 360 360"
              className="block h-full w-full"
              aria-hidden="true"
            >
              <defs>
                <radialGradient id={coreId}>
                  <stop
                    offset="0%"
                    stopColor="#195B66"
                  />

                  <stop
                    offset="60%"
                    stopColor="#10475D"
                  />

                  <stop
                    offset="100%"
                    stopColor="#0C343D"
                  />
                </radialGradient>

                <linearGradient
                  id={outerId}
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop
                    offset="0%"
                    stopColor="#149DDB"
                  />

                  <stop
                    offset="50%"
                    stopColor="#089B92"
                  />

                  <stop
                    offset="100%"
                    stopColor="#16A34A"
                  />
                </linearGradient>

                <filter
                  id={glowId}
                  x="-60%"
                  y="-60%"
                  width="220%"
                  height="220%"
                >
                  <feGaussianBlur stdDeviation="6" />
                </filter>
              </defs>

              {/* Outer orbit */}

              <circle
                cx={CENTER}
                cy={CENTER}
                r="174"
                fill="none"
                stroke={`url(#${outerId})`}
                strokeWidth="1"
                strokeOpacity=".45"
              />

              {/* Concentric rings */}

              {[94, 105, 153, 169].map(
                (radius) => (
                  <circle
                    key={radius}
                    cx={CENTER}
                    cy={CENTER}
                    r={radius}
                    stroke="#B9E8E3"
                    strokeOpacity=".16"
                    strokeDasharray={
                      radius === 169
                        ? "2 6"
                        : undefined
                    }
                    fill="none"
                  />
                )
              )}

              {/* Measurement marks */}

              {Array.from({ length: 60 }).map(
                (_, index) => {
                  const angle = index * 6 - 90;

                  const start = polarPoint(
                    CENTER,
                    CENTER,
                    index % 5 === 0 ? 157 : 162,
                    angle
                  );

                  const end = polarPoint(
                    CENTER,
                    CENTER,
                    166,
                    angle
                  );

                  return (
                    <line
                      key={index}
                      x1={start.x}
                      y1={start.y}
                      x2={end.x}
                      y2={end.y}
                      stroke="#B9E8E3"
                      strokeWidth={
                        index % 5 === 0 ? 1.3 : 0.7
                      }
                      strokeOpacity={
                        index % 5 === 0 ? 0.6 : 0.22
                      }
                    />
                  );
                }
              )}

              {/* Colourful dial segments */}

              {prescriptionFactors.map(
                (item, index) => {
                  const isActive =
                    index === activeIndex;

                  const color =
                    getFactorColor(index);

                  const angle =
                    index * segmentAngle - 90;

                  const halfSegment =
                    segmentAngle * 0.38;

                  const path = arcPath(
                    RADIUS,
                    angle - halfSegment,
                    angle + halfSegment
                  );

                  return (
                    <g key={item.title}>
                      {/* Active glow */}

                      <path
                        d={path}
                        stroke={color}
                        strokeWidth="40"
                        strokeOpacity={
                          isActive ? 0.65 : 0
                        }
                        strokeLinecap="round"
                        fill="none"
                        filter={`url(#${glowId})`}
                        className="
                          transition-opacity
                          duration-700
                          motion-reduce:transition-none
                        "
                      />

                      {/* Main segment */}

                      <path
                        d={path}
                        stroke={color}
                        strokeWidth={
                          isActive ? 36 : 26
                        }
                        strokeOpacity={
                          isActive ? 1 : 0.55
                        }
                        strokeLinecap="round"
                        fill="none"
                        className="
                          transition-all duration-500
                          ease-[cubic-bezier(0.22,1,0.36,1)]
                          motion-reduce:transition-none
                        "
                      />

                      {/* Inner highlight */}

                      <path
                        d={path}
                        stroke="#FFFFFF"
                        strokeWidth="1"
                        strokeOpacity={
                          isActive ? 0.45 : 0.08
                        }
                        strokeLinecap="round"
                        fill="none"
                        className="
                          transition-opacity duration-500
                          motion-reduce:transition-none
                        "
                      />
                    </g>
                  );
                }
              )}

              {/* Rotating indicator */}

              <g
                className="
                  transition-transform duration-700
                  ease-[cubic-bezier(0.22,1,0.36,1)]
                  motion-reduce:transition-none
                "
                style={{
                  transformOrigin: "180px 180px",
                  transform: `rotate(${selection.rotation}deg)`,
                }}
              >
                <path
                  d="M174 14 L180 3 L186 14Z"
                  fill={activeColor}
                  className="
                    transition-colors duration-500
                    motion-reduce:transition-none
                  "
                />

                <circle
                  cx="180"
                  cy="24"
                  r="2.5"
                  fill="#FFFFFF"
                />
              </g>

              {/* Central glass surface */}

              <circle
                cx={CENTER}
                cy={CENTER}
                r="92"
                fill={`url(#${coreId})`}
                stroke="#B9E8E3"
                strokeOpacity=".28"
              />

              <circle
                cx={CENTER}
                cy={CENTER}
                r="83"
                fill="none"
                stroke={activeColor}
                strokeOpacity=".65"
                strokeWidth="1.2"
                className="
                  transition-colors duration-500
                  motion-reduce:transition-none
                "
              />

              <circle
                cx={CENTER}
                cy={CENTER}
                r="76"
                fill="none"
                stroke="#FFFFFF"
                strokeOpacity=".07"
                strokeDasharray="2 5"
              />
            </svg>

            {/* =========================================
                INTERACTIVE DIAL BUTTONS
            ========================================== */}

            {prescriptionFactors.map(
              (item, index) => {
                const color =
                  getFactorColor(index);

                const isActive =
                  index === activeIndex;

                const point = polarPoint(
                  CENTER,
                  CENTER,
                  RADIUS,
                  index * segmentAngle - 90
                );

                return (
                  <button
                    key={item.title}
                    type="button"
                    aria-label={`Explore ${item.title}`}
                    aria-pressed={isActive}
                    aria-controls={contentId}
                    onClick={() =>
                      selectFactor(index)
                    }
                    className="
                      absolute z-20 flex
                      h-11 w-11
                      -translate-x-1/2
                      -translate-y-1/2
                      cursor-pointer
                      items-center justify-center
                      rounded-full border
                      text-[17px] font-semibold
                      transition-all duration-500
                      ease-[cubic-bezier(0.22,1,0.36,1)]
                      focus-visible:outline-none
                      focus-visible:ring-2
                      focus-visible:ring-white
                      focus-visible:ring-offset-2
                      focus-visible:ring-offset-[#10475D]
                      motion-safe:hover:scale-110
                      motion-safe:active:scale-95
                      motion-reduce:transition-none
                      sm:h-12 sm:w-12
                      lg:text-[20px]
                    "
                    style={{
                      left: `${(point.x / 360) * 100}%`,
                      top: `${(point.y / 360) * 100}%`,

                      background: isActive
                        ? color
                        : "linear-gradient(145deg,#174E60,#0B3440)",

                      borderColor: isActive
                        ? "#FFFFFF90"
                        : `${color}AA`,

                      color: isActive
                        ? "#092C36"
                        : "#FFFFFF",

                      boxShadow: isActive
                        ? `0 0 22px ${color}70`
                        : "0 4px 12px rgba(0,0,0,0.16)",
                    }}
                  >
                    {item.letter}
                  </button>
                );
              }
            )}

            {/* =========================================
                CENTRAL DYNAMIC CONTENT
            ========================================== */}

            <div
              className="
                pointer-events-none absolute
                left-1/2 top-1/2
                flex w-[44%]
                -translate-x-1/2
                -translate-y-1/2
                flex-col items-center text-center
              "
            >
              <div
                className="
                  relative flex h-10 w-10
                  items-center justify-center
                  rounded-[12px] border
                  transition-colors duration-500
                  motion-reduce:transition-none
                  sm:h-12 sm:w-12
                "
                style={{
                  backgroundColor: `${activeColor}20`,
                  borderColor: `${activeColor}50`,
                  color: activeColor,
                }}
              >
                <ActiveIcon
                  size={24}
                  strokeWidth={1.6}
                />
              </div>

              <span
                className="
                  mt-2 text-[8px] font-medium
                  uppercase tracking-[0.22em]
                  text-[#A5DCD5]
                  sm:text-[9px]
                "
              >
                FITT-VP
              </span>

              <span
                className="
                  mt-1 block w-full
                  text-[clamp(14px,4vw,23px)]
                  font-medium leading-tight
                  tracking-[-0.04em]
                  text-white
                  md:text-[17px]
                  lg:text-[21px]
                  xl:text-[24px]
                "
              >
                {factor.title}
              </span>

              <div
                className="
                  mt-2 h-[2px] w-7
                  rounded-full
                  transition-colors duration-500
                  motion-reduce:transition-none
                "
                style={{
                  backgroundColor: activeColor,
                }}
              />

              <span
                className="
                  mt-2 text-[9px]
                  tracking-[0.12em]
                  text-[#B9E8E3]
                "
              >
                {formatNumber(activeIndex + 1)}
                {" / "}
                {formatNumber(factorCount)}
              </span>
            </div>
          </div>

          {/* =========================================
              DIAL FOOTER
          ========================================== */}

          <div className="relative mt-2 text-center">
            <p
              className="
                text-[12px] font-medium
                tracking-[-0.01em]
                text-white
                lg:text-[13px]
              "
            >
              Six principles. One personalised approach.
            </p>

            <p
              className="
                mt-1.5 text-[10px]
                leading-relaxed text-[#A5D0D0]
                lg:text-[11px]
              "
            >
              Select any segment to explore the principle.
            </p>

            {/* Interactive progress indicators */}

            <div
              className="
                mt-3 flex items-center
                justify-center gap-1.5
              "
            >
              {prescriptionFactors.map(
                (item, index) => (
                  <button
                    key={item.title}
                    type="button"
                    aria-label={`Select ${item.title}`}
                    aria-pressed={
                      activeIndex === index
                    }
                    aria-controls={contentId}
                    onClick={() =>
                      selectFactor(index)
                    }
                    className="
                      flex h-6 items-center
                      justify-center rounded-full
                      px-0.5
                      focus-visible:outline-none
                      focus-visible:ring-2
                      focus-visible:ring-white
                    "
                  >
                    <span
                      className="
                        block h-[4px] rounded-full
                        transition-all duration-500
                        motion-reduce:transition-none
                      "
                      style={{
                        width:
                          activeIndex === index
                            ? "24px"
                            : "7px",

                        backgroundColor:
                          activeIndex === index
                            ? activeColor
                            : "#FFFFFF40",
                      }}
                    />
                  </button>
                )
              )}
            </div>
          </div>
        </div>

        {/* =========================================
            02 — LIGHT INFORMATION PANEL
        ========================================== */}

        <div
          className="
            relative isolate flex min-w-0
            flex-col justify-center
            overflow-hidden
            bg-[linear-gradient(135deg,#FFFFFF_0%,#F1F9F7_58%,#E8F7ED_100%)]
            p-5
            sm:p-7
            md:p-5
            lg:p-7
            xl:p-9
          "
        >
          {/* Ambient background */}

          <div
            aria-hidden="true"
            className="
              pointer-events-none absolute
              inset-0 -z-10 overflow-hidden
            "
          >
            <div
              className="
                absolute -right-24 -top-24
                h-[300px] w-[300px]
                rounded-full
                bg-[#149DDB]/[0.08]
                blur-[90px]
              "
            />

            <div
              className="
                absolute -bottom-28 -left-20
                h-[280px] w-[280px]
                rounded-full
                bg-[#16A34A]/[0.08]
                blur-[90px]
              "
            />

            

            <span
              className="
                absolute -right-3 bottom-[-35px]
                select-none
                text-[130px] font-semibold
                leading-none tracking-[-0.08em]
                text-[#10475D]/[0.035]
                lg:text-[180px]
              "
            >
              {formatNumber(activeIndex + 1)}
            </span>
          </div>

          {/* Editorial heading */}

          <div className="flex items-center gap-2.5">
            <span
              className="
                h-[2px] w-7 shrink-0
                bg-gradient-to-r
                from-[#149DDB] to-[#16A34A]
              "
            />

            <span
              className="
                text-[9px] font-semibold uppercase
                tracking-[0.16em]
                text-[#087F91]
                lg:text-[10px]
              "
            >
              Personalised exercise science
            </span>
          </div>

          <h2
            id={headingId}
            className="
              mt-3 text-[31px] font-medium
              leading-[1.08]
              tracking-[-0.05em]
              text-[#10475D]
              sm:text-[39px]
              md:text-[29px]
              lg:text-[38px]
              xl:text-[44px]
              2xl:text-[48px]
            "
          >
            Precision in

            <span
              className="
                mt-0.5 block
                bg-gradient-to-r
                from-[#087FA8]
                via-[#089B92]
                to-[#168344]
                bg-clip-text
                font-serif italic
                text-transparent
              "
            >
              every movement.
            </span>
          </h2>

          <p
            className="
              mt-3 max-w-[580px]
              text-[13px] leading-[1.8]
              text-[#52727D]
              lg:text-[14px]
            "
          >
            The FITT-VP framework provides a
            structured approach to exercise
            prescription, considering frequency,
            intensity, time, type, volume and
            progression according to your health,
            physical capabilities and individual
            goals.
          </p>

          {/* =========================================
              03 — INTERACTIVE PRINCIPLE SELECTOR
          ========================================== */}

          <div
            className="
              mt-4 grid grid-cols-3 gap-2
              lg:mt-5 lg:gap-2.5
            "
          >
            {prescriptionFactors.map(
              (item, index) => {
                const Icon = item.icon;

                const color =
                  getFactorColor(index);

                const isActive =
                  index === activeIndex;

                return (
                  <button
                    key={item.title}
                    type="button"
                    aria-pressed={isActive}
                    aria-controls={contentId}
                    onClick={() =>
                      selectFactor(index)
                    }
                    className="
                      group relative isolate
                      flex min-w-0 cursor-pointer
                      flex-col items-center
                      justify-center gap-1.5
                      overflow-hidden
                      rounded-[11px] border
                      px-1.5 py-2.5
                      transition-all duration-500
                      ease-[cubic-bezier(0.22,1,0.36,1)]
                      focus-visible:outline-none
                      focus-visible:ring-2
                      focus-visible:ring-[#149DDB]
                      motion-safe:hover:-translate-y-0.5
                      motion-reduce:transition-none
                      sm:flex-row sm:gap-2
                      md:flex-col md:gap-1.5
                      lg:flex-row lg:gap-2
                      lg:px-2.5 lg:py-3
                    "
                    style={{
                      backgroundColor: isActive
                        ? `${color}16`
                        : "#FFFFFF",

                      borderColor: isActive
                        ? `${color}90`
                        : "#DCE8E2",

                      boxShadow: isActive
                        ? `0 4px 15px ${color}15`
                        : "none",
                    }}
                  >
                    {/* Active bottom accent */}

                    <span
                      className="
                        absolute inset-x-0 bottom-0
                        h-[2px]
                        origin-center
                        transition-transform duration-500
                        motion-reduce:transition-none
                      "
                      style={{
                        backgroundColor: color,

                        transform: isActive
                          ? "scaleX(1)"
                          : "scaleX(0)",
                      }}
                    />

                    <div
                      className="
                        flex h-7 w-7 shrink-0
                        items-center justify-center
                        rounded-[8px]
                        transition-colors duration-500
                        motion-reduce:transition-none
                      "
                      style={{
                        backgroundColor: isActive
                          ? color
                          : `${color}15`,

                        color: isActive
                          ? "#092C36"
                          : "#10475D",
                      }}
                    >
                      <Icon
                        size={15}
                        strokeWidth={1.7}
                      />
                    </div>

                    <span
                      className="
                        min-w-0 break-words
                        text-center text-[10px]
                        font-semibold leading-tight
                        text-[#10475D]
                        xl:text-[11px]
                      "
                    >
                      {item.title}
                    </span>
                  </button>
                );
              }
            )}
          </div>

          {/* =========================================
              04 — DYNAMIC INFORMATION CARD
          ========================================== */}

          <div
            id={contentId}
            className="
              relative isolate mt-4
              overflow-hidden
              rounded-[15px]
              border border-[#D8E6DF]
              bg-white
              p-4
              shadow-[0_5px_20px_rgba(16,71,93,0.035)]
              lg:p-5
              xl:rounded-[18px]
            "
          >
            {/* Dynamic top accent */}

            <div
              className="
                absolute inset-x-0 top-0
                h-[3px]
                transition-colors duration-500
                motion-reduce:transition-none
              "
              style={{
                background: `linear-gradient(
                  90deg,
                  ${activeColor},
                  ${activeColor}50
                )`,
              }}
            />

            {/* Background glow */}

            <div
              aria-hidden="true"
              className="
                pointer-events-none absolute
                -right-16 -top-20 -z-10
                h-[200px] w-[200px]
                rounded-full blur-[70px]
                transition-colors duration-700
                motion-reduce:transition-none
              "
              style={{
                backgroundColor: `${activeColor}12`,
              }}
            />

            {/* Stable-height overlapping articles */}

            <div className="grid min-w-0">
              {prescriptionFactors.map(
                (item, index) => {
                  const Icon = item.icon;

                  const isActive =
                    index === activeIndex;

                  const color =
                    getFactorColor(index);

                  return (
                    <article
                      key={item.title}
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
                            : "invisible translate-y-2 opacity-0"
                        }
                      `}
                    >
                      {/* Principle label */}

                      <div
                        className="
                          flex items-center
                          justify-between gap-3
                        "
                      >
                        <div
                          className="
                            flex min-w-0
                            items-center gap-2
                          "
                        >
                          <span
                            className="
                              flex h-7 w-7 shrink-0
                              items-center
                              justify-center
                              rounded-[8px]
                              text-[10px]
                              font-semibold
                              text-[#10475D]
                            "
                            style={{
                              backgroundColor:
                                `${color}20`,
                            }}
                          >
                            {formatNumber(index + 1)}
                          </span>

                          <span
                            className="
                              text-[9px] font-semibold
                              uppercase
                              tracking-[0.13em]
                              text-[#087F91]
                              lg:text-[10px]
                            "
                          >
                            Principle — {item.title}
                          </span>
                        </div>

                        <Icon
                          size={22}
                          strokeWidth={1.5}
                          className="shrink-0"
                          style={{
                            color,
                          }}
                        />
                      </div>

                      {/* Principle heading */}

                      <h3
                        className="
                          mt-2.5
                          text-[20px] font-medium
                          leading-[1.2]
                          tracking-[-0.035em]
                          text-[#10475D]
                          sm:text-[23px]
                          md:text-[20px]
                          lg:text-[24px]
                          xl:text-[26px]
                        "
                      >
                        {item.question}
                      </h3>

                      <p
                        className="
                          mt-2 text-[12px]
                          leading-[1.8]
                          text-[#52727D]
                          lg:text-[13px]
                        "
                      >
                        {item.description}
                      </p>

                      {/* Clinical focus */}

                      <div
                        className="
                          mt-3 flex items-start
                          gap-2 rounded-[9px]
                          px-3 py-2.5
                        "
                        style={{
                          backgroundColor:
                            `${color}0D`,
                        }}
                      >
                        <span
                          className="
                            mt-0.5 flex h-5 w-5
                            shrink-0 items-center
                            justify-center
                            rounded-full
                          "
                          style={{
                            backgroundColor:
                              `${color}25`,
                          }}
                        >
                          <Check
                            size={12}
                            strokeWidth={2}
                            className="text-[#10475D]"
                          />
                        </span>

                        <span
                          className="
                            text-[11px] font-medium
                            leading-[1.6]
                            text-[#10475D]
                            xl:text-[12px]
                          "
                        >
                          {item.focus}
                        </span>
                      </div>
                    </article>
                  );
                }
              )}
            </div>
          </div>

          {/* =========================================
              05 — PROGRESS AND NAVIGATION
          ========================================== */}

          <div className="relative mt-4">
            {/* Progress track */}

            <div
              className="
                relative h-[3px] w-full
                overflow-hidden rounded-full
                bg-[#DCE9E3]
              "
              role="progressbar"
              aria-label="Selected exercise principle"
              aria-valuemin={1}
              aria-valuemax={factorCount}
              aria-valuenow={activeIndex + 1}
            >
              <div
                className="
                  absolute inset-y-0 left-0
                  rounded-full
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
                      factorCount) *
                    100
                  }%`,
                }}
              />
            </div>

            <div
              className="
                mt-3 flex items-center
                justify-between gap-3
              "
            >
              {/* Clinical identity */}

              <div
                className="
                  flex min-w-0 items-center gap-2.5
                "
              >
                <div
                  className="
                    flex h-9 w-9 shrink-0
                    items-center justify-center
                    rounded-[10px]
                    border border-[#D2E7DD]
                    bg-[#E1F5F2]
                  "
                >
                  <Fingerprint
                    size={19}
                    strokeWidth={1.6}
                    className="text-[#087F91]"
                  />
                </div>

                <div className="min-w-0">
                  <p
                    className="
                      text-[10px] font-semibold
                      leading-tight text-[#10475D]
                      xl:text-[11px]
                    "
                  >
                    Designed around your health.
                  </p>

                  <p
                    className="
                      mt-1 text-[9px]
                      leading-tight text-[#67858D]
                      xl:text-[10px]
                    "
                  >
                    Individualised exercise prescription
                  </p>
                </div>
              </div>

              {/* Navigation arrows */}

              <div
                className="
                  flex shrink-0 items-center gap-2
                "
              >
                <button
                  type="button"
                  aria-label="Previous principle"
                  aria-controls={contentId}
                  onClick={() =>
                    navigateFactor(-1)
                  }
                  className="
                    group flex h-10 w-10
                    cursor-pointer
                    items-center justify-center
                    rounded-full
                    border border-[#C9DDD5]
                    bg-white text-[#10475D]
                    transition-all duration-300
                    hover:border-[#149DDB]
                    hover:bg-[#E5F4FC]
                    focus-visible:outline-none
                    focus-visible:ring-2
                    focus-visible:ring-[#149DDB]
                    motion-safe:active:scale-95
                    motion-reduce:transition-none
                  "
                >
                  <ArrowLeft
                    size={16}
                    strokeWidth={1.8}
                    className="
                      transition-transform duration-300
                      motion-safe:group-hover:-translate-x-0.5
                      motion-reduce:transition-none
                    "
                  />
                </button>

                <button
                  type="button"
                  aria-label="Next principle"
                  aria-controls={contentId}
                  onClick={() =>
                    navigateFactor(1)
                  }
                  className="
                    group flex h-10 w-10
                    cursor-pointer
                    items-center justify-center
                    rounded-full
                    bg-[linear-gradient(135deg,#087FA8,#087F79,#168344)]
                    text-white
                    shadow-[0_4px_14px_rgba(8,127,145,0.20)]
                    transition-all duration-300
                    hover:shadow-[0_6px_20px_rgba(8,127,145,0.35)]
                    focus-visible:outline-none
                    focus-visible:ring-2
                    focus-visible:ring-[#149DDB]
                    motion-safe:active:scale-95
                    motion-reduce:transition-none
                  "
                >
                  <ArrowRight
                    size={16}
                    strokeWidth={1.8}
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

          {/* Accessible announcements */}

          <span
            className="sr-only"
            aria-live="polite"
            aria-atomic="true"
          >
            {factor.title}. {factor.question}
          </span>
        </div>
      </div>

      {/* FitSol signature bottom accent */}

      <div
        aria-hidden="true"
        className="
          h-[2px] w-full
          bg-gradient-to-r
          from-[#149DDB]
          via-[#089B92]
          to-[#16A34A]
        "
      />
    </section>
  );
}