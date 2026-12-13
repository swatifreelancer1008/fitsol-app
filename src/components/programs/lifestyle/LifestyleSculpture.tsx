"use client";

import { useId } from "react";
import { lifestyleDimensions } from "./lifestyle-data";

type LifestyleSculptureProps = {
  activeIndex: number;
  onSelect: (index: number) => void;
};

/* Fixed coordinates — hydration safe */

const petalPositions = [
  { left: "50%", top: "20.1357%" },
  { left: "75.9091%", top: "35.0679%" },
  { left: "75.9091%", top: "64.9321%" },
  { left: "50%", top: "79.8643%" },
  { left: "24.0909%", top: "64.9321%" },
  { left: "24.0909%", top: "35.0679%" },
];

export default function LifestyleSculpture({
  activeIndex,
  onSelect,
}: LifestyleSculptureProps) {
  const id = useId();

  const active = lifestyleDimensions[activeIndex];

  return (
    <div
      className="
        relative isolate
        flex w-full min-w-0
        flex-col items-center
        justify-center
        self-stretch
        py-3 sm:py-5
      "
    >
      {/* =========================================
          AMBIENT ILLUMINATION
      ========================================== */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute left-1/2 top-1/2
          -z-10
          h-[75%] w-[90%]
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          opacity-[0.14]
          blur-[70px]
          transition-colors duration-700
          motion-reduce:transition-none
        "
        style={{
          backgroundColor: active.color,
        }}
      />

      {/* =========================================
          SCULPTURE HEADER
      ========================================== */}

      <div className="flex items-center justify-center gap-2">
        <span
          className="
            h-1.5 w-1.5 shrink-0
            rounded-full
            transition-colors duration-500
          "
          style={{
            backgroundColor: active.lightColor,
          }}
        />

        <span
          className="
            text-center
            text-[9px] font-medium
            uppercase tracking-[0.18em]
            text-[#B9DCD9]
            sm:text-[10px]
          "
        >
          The wellness ecosystem
        </span>
      </div>

      {/* =========================================
          FULL-WIDTH DIAGRAM CANVAS
      ========================================== */}

      <div
        className="
          relative mx-auto
          mt-3
          w-full min-w-0
          max-w-[460px]
          shrink-0
          sm:mt-4
        "
        style={{
          aspectRatio: "440 / 442",
          containerType: "inline-size",
        }}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 440 442"
          preserveAspectRatio="xMidYMid meet"
          fill="none"
          className="
            pointer-events-none
            absolute inset-0
            block h-full w-full
          "
        >
          <defs>
            {/* Central ambient glow */}

            <radialGradient id={`${id}-halo`}>
              <stop
                offset="0%"
                stopColor={active.color}
                stopOpacity=".25"
              />

              <stop
                offset="100%"
                stopColor={active.color}
                stopOpacity="0"
              />
            </radialGradient>

            {/* Central glass surface */}

            <linearGradient
              id={`${id}-core`}
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop stopColor="#286778" />

              <stop
                offset="50%"
                stopColor="#10475D"
              />

              <stop
                offset="100%"
                stopColor="#10483C"
              />
            </linearGradient>

            {/* Individual petal surfaces */}

            {lifestyleDimensions.map(
              (dimension, index) => (
                <linearGradient
                  key={dimension.id}
                  id={`${id}-petal-${index}`}
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop
                    offset="0%"
                    stopColor={dimension.lightColor}
                    stopOpacity=".9"
                  />

                  <stop
                    offset="35%"
                    stopColor={dimension.color}
                    stopOpacity=".65"
                  />

                  <stop
                    offset="75%"
                    stopColor={dimension.darkColor}
                    stopOpacity=".5"
                  />

                  <stop
                    offset="100%"
                    stopColor="#092C36"
                    stopOpacity=".95"
                  />
                </linearGradient>
              )
            )}

            {/* Glass reflection */}

            <linearGradient
              id={`${id}-reflection`}
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop
                stopColor="#FFFFFF"
                stopOpacity=".4"
              />

              <stop
                offset="100%"
                stopColor="#FFFFFF"
                stopOpacity="0"
              />
            </linearGradient>

            {/* Active illumination filter */}

            <filter
              id={`${id}-glow`}
              x="-60%"
              y="-60%"
              width="220%"
              height="220%"
            >
              <feGaussianBlur stdDeviation="7" />
            </filter>
          </defs>

          {/* =====================================
              BACKGROUND ORBITAL SYSTEM
          ====================================== */}

          <circle
            cx="220"
            cy="221"
            r="205"
            fill={`url(#${id}-halo)`}
          />

          {[65, 85, 110, 145, 180, 205].map(
            (radius) => (
              <circle
                key={radius}
                cx="220"
                cy="221"
                r={radius}
                stroke="#B9DCD9"
                strokeOpacity=".13"
                strokeWidth=".8"
              />
            )
          )}

          {/* Slowly rotating outer orbit */}

          <g
            className="
              motion-safe:animate-[spin_80s_linear_infinite]
            "
            style={{
              transformBox: "view-box",
              transformOrigin: "220px 221px",
            }}
          >
            <circle
              cx="220"
              cy="221"
              r="199"
              stroke="#9DE6BB"
              strokeOpacity=".3"
              strokeDasharray="2 8"
            />

            <circle
              cx="220"
              cy="22"
              r="3"
              fill="#83D6FA"
            />

            <circle
              cx="220"
              cy="420"
              r="3"
              fill="#9DE6BB"
            />
          </g>

          {/* Technical crosshair */}

          <path
            d="M15 221 H425 M220 16 V426"
            stroke="#B9DCD9"
            strokeOpacity=".07"
          />

          {/* =====================================
              SIX LARGE BOTANICAL PETALS
          ====================================== */}

          {lifestyleDimensions.map(
            (dimension, index) => {
              const isActive = index === activeIndex;

              return (
                <g
                  key={dimension.id}
                  transform={`rotate(${index * 60} 220 221)`}
                >
                  {/* Active petal glow */}

                  <path
                    d="
                      M220 155
                      C151 126 155 64 220 28
                      C285 64 289 126 220 155Z
                    "
                    fill={dimension.color}
                    filter={`url(#${id}-glow)`}
                    opacity={isActive ? 0.65 : 0}
                    className="
                      transition-opacity duration-700
                      motion-reduce:transition-none
                    "
                  />

                  {/* Main petal */}

                  <g
                    opacity={isActive ? 1 : 0.48}
                    className="
                      transition-opacity duration-700
                      motion-reduce:transition-none
                    "
                  >
                    <path
                      d="
                        M220 155
                        C151 126 155 64 220 28
                        C285 64 289 126 220 155Z
                      "
                      fill={`url(#${id}-petal-${index})`}
                      stroke={dimension.lightColor}
                      strokeWidth={
                        isActive ? 1.8 : 0.8
                      }
                    />

                    {/* Inner bevel */}

                    <path
                      d="
                        M220 146
                        C161 120 165 70 220 38
                        C275 70 279 120 220 146Z
                      "
                      stroke="#FFFFFF"
                      strokeOpacity=".18"
                    />

                    {/* Glass reflection */}

                    <path
                      d="
                        M220 37
                        C173 64 160 105 190 131
                        C178 94 190 60 220 37Z
                      "
                      fill={`url(#${id}-reflection)`}
                    />

                    {/* Botanical central vein */}

                    <path
                      d="
                        M220 147
                        Q195 90 220 37
                        Q245 90 220 147
                      "
                      stroke={dimension.lightColor}
                      strokeOpacity=".28"
                    />

                    {/* Secondary botanical veins */}

                    <path
                      d="
                        M220 125 L193 98
                        M220 125 L247 98
                        M220 100 L198 76
                        M220 100 L242 76
                        M220 78 L207 57
                        M220 78 L233 57
                      "
                      stroke={dimension.lightColor}
                      strokeOpacity=".15"
                    />
                  </g>

                  {/* Connection to centre */}

                  <path
                    d="M220 158 V165"
                    stroke={dimension.lightColor}
                    strokeWidth="1.5"
                    strokeDasharray="2 3"
                    opacity={isActive ? 1 : 0.3}
                  />

                  {/* Outer indicator */}

                  <circle
                    cx="220"
                    cy="16"
                    r={isActive ? 4 : 2}
                    fill={dimension.lightColor}
                    opacity={isActive ? 1 : 0.4}
                  />
                </g>
              );
            }
          )}

          {/* =====================================
              CENTRAL WELLNESS CORE
          ====================================== */}

          <circle
            cx="220"
            cy="221"
            r="63"
            stroke={active.lightColor}
            strokeOpacity=".2"
            strokeDasharray="2 5"
          />

          <circle
            cx="220"
            cy="221"
            r="59"
            fill="#092C36"
            stroke={active.lightColor}
            strokeOpacity=".3"
          />

          <circle
            cx="220"
            cy="221"
            r="51"
            fill={`url(#${id}-core)`}
            stroke={active.lightColor}
            strokeWidth="1.2"
          />

          <circle
            cx="220"
            cy="221"
            r="44"
            stroke="#FFFFFF"
            strokeOpacity=".12"
          />

          {/* Centre typography scales with SVG */}

          <text
            x="220"
            y="220"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="29"
            fontWeight="500"
            letterSpacing="-1"
          >
            YOU
          </text>

          <text
            x="220"
            y="239"
            textAnchor="middle"
            fill="#A5E6B5"
            fontSize="9"
            fontWeight="500"
            letterSpacing="2"
          >
            IN BALANCE
          </text>
        </svg>

        {/* =========================================
            INTERACTIVE PETAL BUTTONS
        ========================================== */}

        {lifestyleDimensions.map(
          (dimension, index) => {
            const Icon = dimension.icon;

            const position = petalPositions[index];

            const isActive = activeIndex === index;

            return (
              <button
                key={dimension.id}
                type="button"
                aria-label={`Explore ${dimension.title}`}
                aria-pressed={isActive}
                onClick={() => onSelect(index)}
                className="
                  group absolute z-10
                  flex
                  -translate-x-1/2
                  -translate-y-1/2
                  items-center justify-center
                  rounded-full
                  outline-none
                  focus-visible:ring-2
                  focus-visible:ring-white
                  focus-visible:ring-offset-2
                  focus-visible:ring-offset-[#10475D]
                "
                style={{
                  left: position.left,
                  top: position.top,

                  width: "clamp(34px, 12cqw, 56px)",
                  height: "clamp(34px, 12cqw, 56px)",
                }}
              >
                {/* Active icon halo */}

                <span
                  aria-hidden="true"
                  className="
                    pointer-events-none
                    absolute -inset-1.5
                    rounded-full border
                    transition-opacity duration-500
                    motion-reduce:transition-none
                  "
                  style={{
                    borderColor: dimension.lightColor,
                    opacity: isActive ? 0.4 : 0,
                  }}
                />

                {/* Icon surface */}

                <span
                  className="
                    relative flex h-full w-full
                    items-center justify-center
                    rounded-full border
                    backdrop-blur-sm
                    transition-all duration-500
                    motion-safe:group-hover:scale-110
                    motion-reduce:transition-none
                  "
                  style={{
                    color: dimension.lightColor,

                    borderColor: isActive
                      ? dimension.lightColor
                      : `${dimension.lightColor}65`,

                    backgroundColor: isActive
                      ? "#10475D"
                      : "#092C36E6",

                    boxShadow: isActive
                      ? `0 0 25px ${dimension.color}65`
                      : "none",
                  }}
                >
                  <Icon
                    strokeWidth={1.5}
                    aria-hidden="true"
                    className="h-[48%] w-[48%]"
                  />
                </span>

                {/* Independent label */}

                <span
                  className="
                    pointer-events-none
                    absolute left-1/2
                    top-full mt-0.5
                    -translate-x-1/2
                    whitespace-nowrap
                    font-medium leading-none
                    transition-colors duration-500
                    motion-reduce:transition-none
                  "
                  style={{
                    fontSize:
                      "clamp(9px, 2.7cqw, 10px)",

                    color: isActive
                      ? "#FFFFFF"
                      : "#B9DCD9",
                  }}
                >
                  {dimension.title}
                </span>
              </button>
            );
          }
        )}
      </div>

      {/* =========================================
          SCULPTURE FOOTER
      ========================================== */}

      <div className="mt-2 text-center sm:mt-3">
        <p
          className="
            text-[11px] font-medium
            text-[#D5E8E5]
            sm:text-[12px]
            xl:text-[13px]
          "
        >
          Six dimensions. One healthier you.
        </p>

        <p
          className="
            mt-1.5
            text-[10px]
            text-[#92B7BA]
            sm:text-[11px]
          "
        >
          Select a petal to explore
        </p>
      </div>
    </div>
  );
}