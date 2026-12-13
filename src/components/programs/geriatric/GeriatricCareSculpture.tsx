"use client";

import { useId } from "react";
import { HeartHandshake } from "lucide-react";

import { geriatricCare } from "./geriatric-data";

type GeriatricCareSculptureProps = {
  activeIndex: number;
  onSelect: (index: number) => void;
};

/* =========================================
   SYMMETRICAL PENTAGON GEOMETRY
========================================= */

const centre = {
  x: 240,
  y: 230,
};

const nodePositions = [
  { x: 240, y: 65 },
  { x: 407, y: 179 },
  { x: 343, y: 364 },
  { x: 137, y: 364 },
  { x: 73, y: 179 },
];

const nodeLabels = [
  ["Medical care"],
  ["Joint & bone", "health"],
  ["Medical", "nutrition"],
  ["Medical", "exercise"],
  ["Lifestyle", "counselling"],
];

const orbitalRings = [
  { rx: 85, ry: 73, opacity: 0.25 },
  { rx: 110, ry: 95, opacity: 0.19 },
  { rx: 135, ry: 117, opacity: 0.15 },
  { rx: 160, ry: 139, opacity: 0.11 },
  { rx: 185, ry: 161, opacity: 0.08 },
];

export default function GeriatricCareSculpture({
  activeIndex,
  onSelect,
}: GeriatricCareSculptureProps) {
  const uid = useId();

  const active = geriatricCare[activeIndex];

  return (
    <div
      className="
        relative isolate
        flex w-full min-w-0
        flex-col items-center justify-center
        self-stretch
        py-3 sm:py-4
      "
    >
      {/* =====================================
          AMBIENT COLOUR
      ====================================== */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute left-1/2 top-1/2 -z-10
          h-[75%] w-[85%]
          -translate-x-1/2 -translate-y-1/2
          rounded-full blur-[90px]
          transition-colors duration-700
          motion-reduce:transition-none
        "
        style={{
          backgroundColor: `${active.color}18`,
        }}
      />

      {/* =====================================
          SCULPTURE HEADER
      ====================================== */}

      <div
        className="
          flex items-center justify-center gap-2
          text-center text-[10px]
          font-medium uppercase
          tracking-[0.16em]
          text-[#C3E1DE]
          sm:text-[11px]
        "
      >
        <span
          className="
            h-1.5 w-1.5 shrink-0
            rounded-full
            transition-colors duration-500
          "
          style={{
            backgroundColor: active.lightColor,
            boxShadow: `0 0 12px ${active.color}`,
          }}
        />

        Integrated care ecosystem
      </div>

      {/* =====================================
          RESPONSIVE SVG CANVAS
      ====================================== */}

      <div
        className="
          relative mx-auto mt-3
          w-full min-w-0
          max-w-[500px]
        "
      >
        <svg
          viewBox="0 0 480 445"
          width="480"
          height="445"
          fill="none"
          preserveAspectRatio="xMidYMid meet"
          aria-label="FitSol integrated geriatric care ecosystem"
          className="block h-auto w-full"
        >
          <defs>
            {/* Ambient radial light */}

            <radialGradient id={`${uid}-ambient`}>
              <stop
                offset="0%"
                stopColor={active.color}
                stopOpacity=".2"
              />

              <stop
                offset="65%"
                stopColor={active.color}
                stopOpacity=".04"
              />

              <stop
                offset="100%"
                stopColor={active.color}
                stopOpacity="0"
              />
            </radialGradient>

            {/* Main architectural foundation */}

            <linearGradient
              id={`${uid}-foundation`}
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop
                offset="0%"
                stopColor="#246476"
              />

              <stop
                offset="48%"
                stopColor="#164B57"
              />

              <stop
                offset="100%"
                stopColor="#10483C"
              />
            </linearGradient>

            {/* Foundation thickness */}

            <linearGradient
              id={`${uid}-depth`}
              x1="0%"
              y1="0%"
              x2="0%"
              y2="100%"
            >
              <stop
                offset="0%"
                stopColor="#164650"
              />

              <stop
                offset="100%"
                stopColor="#061F29"
              />
            </linearGradient>

            {/* Central medallion */}

            <linearGradient
              id={`${uid}-centre`}
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop
                offset="0%"
                stopColor="#327582"
              />

              <stop
                offset="50%"
                stopColor="#10475D"
              />

              <stop
                offset="100%"
                stopColor="#10483C"
              />
            </linearGradient>

            {/* Individual medallion gradients */}

            {geriatricCare.map((item) => (
              <linearGradient
                key={item.id}
                id={`${uid}-${item.id}`}
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop
                  offset="0%"
                  stopColor={item.color}
                  stopOpacity=".45"
                />

                <stop
                  offset="100%"
                  stopColor="#092C36"
                />
              </linearGradient>
            ))}

            {/* Soft architectural shadow */}

            <filter
              id={`${uid}-shadow`}
              x="-50%"
              y="-50%"
              width="200%"
              height="200%"
            >
              <feGaussianBlur stdDeviation="9" />
            </filter>

            {/* Active node illumination */}

            <filter
              id={`${uid}-glow`}
              x="-100%"
              y="-100%"
              width="300%"
              height="300%"
            >
              <feGaussianBlur stdDeviation="6" />
            </filter>
          </defs>

          {/* =================================
              AMBIENT LIGHT
          ================================== */}

          <ellipse
            cx="240"
            cy="230"
            rx="235"
            ry="210"
            fill={`url(#${uid}-ambient)`}
            pointerEvents="none"
          />

          {/* =================================
              UNIFIED ARCHITECTURAL FOUNDATION
          ================================== */}

          <g
            aria-hidden="true"
            pointerEvents="none"
          >
            {/* Ground shadow */}

            <ellipse
              cx="240"
              cy="255"
              rx="192"
              ry="151"
              fill="#061F29"
              opacity=".45"
              filter={`url(#${uid}-shadow)`}
            />

            {/* Architectural thickness */}

            <path
              d="
                M50 230
                V246
                A190 165 0 0 0 430 246
                V230
                Z
              "
              fill={`url(#${uid}-depth)`}
              stroke="#A5E5D0"
              strokeOpacity=".15"
              strokeWidth=".8"
            />

            {/* Bottom edge highlight */}

            <path
              d="M50 246 A190 165 0 0 0 430 246"
              stroke="#83D6FA"
              strokeOpacity=".12"
              strokeWidth=".8"
            />

            {/* Unified top surface */}

            <ellipse
              cx="240"
              cy="230"
              rx="190"
              ry="165"
              fill={`url(#${uid}-foundation)`}
              fillOpacity=".65"
              stroke="#A5E5D0"
              strokeOpacity=".35"
              strokeWidth="1"
            />

            {/* Outer bevel */}

            <ellipse
              cx="240"
              cy="230"
              rx="185"
              ry="161"
              stroke="#83D6FA"
              strokeOpacity=".12"
              strokeWidth=".8"
            />

            {/* =================================
                PERFECTLY ALIGNED ORBITAL RINGS
            ================================== */}

            {orbitalRings.map((ring, index) => (
              <ellipse
                key={ring.rx}
                cx={centre.x}
                cy={centre.y}
                rx={ring.rx}
                ry={ring.ry}
                stroke="#A5E5D0"
                strokeWidth=".85"
                strokeOpacity={ring.opacity}
                strokeDasharray={
                  index % 2 === 0
                    ? "3 6"
                    : undefined
                }
              />
            ))}

            {/* Subtle technical alignment */}

            <path
              d="
                M240 65 V395
                M50 230 H430
              "
              stroke="#A5E5D0"
              strokeOpacity=".075"
              strokeWidth=".7"
              strokeDasharray="3 7"
            />

            {/* Outer alignment points */}

            <circle
              cx="240"
              cy="395"
              r="2.5"
              fill="#A5E5D0"
              opacity=".35"
            />

            <circle
              cx="50"
              cy="230"
              r="2.5"
              fill="#A5E5D0"
              opacity=".35"
            />

            <circle
              cx="430"
              cy="230"
              r="2.5"
              fill="#A5E5D0"
              opacity=".35"
            />
          </g>

          {/* =================================
              RADIAL HEALTHCARE CONNECTIONS
          ================================== */}

          <g
            aria-hidden="true"
            pointerEvents="none"
          >
            {nodePositions.map((position, index) => {
              const item = geriatricCare[index];

              const isActive =
                activeIndex === index;

              return (
                <g key={item.id}>
                  {/* Illuminated active pathway */}

                  <path
                    d={`
                      M${centre.x} ${centre.y}
                      L${position.x} ${position.y}
                    `}
                    stroke={item.color}
                    strokeWidth="8"
                    strokeOpacity={
                      isActive ? ".35" : "0"
                    }
                    filter={`url(#${uid}-glow)`}
                    className="
                      transition-opacity duration-500
                      motion-reduce:transition-none
                    "
                  />

                  {/* Main connecting pathway */}

                  <path
                    d={`
                      M${centre.x} ${centre.y}
                      L${position.x} ${position.y}
                    `}
                    stroke={item.lightColor}
                    strokeWidth={
                      isActive ? "1.8" : "1"
                    }
                    strokeOpacity={
                      isActive ? ".9" : ".3"
                    }
                    strokeDasharray={
                      isActive ? undefined : "3 5"
                    }
                    className="
                      transition-all duration-500
                      motion-reduce:transition-none
                    "
                  />
                </g>
              );
            })}
          </g>

          {/* =================================
              CENTRAL INDIVIDUAL MEDALLION
          ================================== */}

          <g
            aria-hidden="true"
            pointerEvents="none"
          >
            {/* Central shadow */}

            <circle
              cx="240"
              cy="237"
              r="72"
              fill="#061F29"
              opacity=".35"
              filter={`url(#${uid}-shadow)`}
            />

            {/* Ambient illumination */}

            <circle
              cx="240"
              cy="230"
              r="77"
              fill={active.color}
              fillOpacity=".08"
              className="
                transition-colors duration-700
                motion-reduce:transition-none
              "
            />

            {/* Outer central orbit */}

            <circle
              cx="240"
              cy="230"
              r="78"
              stroke="#A5E6B5"
              strokeOpacity=".25"
              strokeDasharray="3 6"
              strokeWidth=".9"
            />

            {/* Structural outer edge */}

            <circle
              cx="240"
              cy="230"
              r="70"
              fill="#092C36"
              stroke="#A5E6B5"
              strokeOpacity=".25"
              strokeWidth="1"
            />

            {/* Main central surface */}

            <circle
              cx="240"
              cy="230"
              r="64"
              fill={`url(#${uid}-centre)`}
              stroke="#A5E6B5"
              strokeOpacity=".9"
              strokeWidth="1.4"
            />

            {/* Inner bevel */}

            <circle
              cx="240"
              cy="230"
              r="57"
              stroke="#FFFFFF"
              strokeOpacity=".12"
              strokeWidth=".8"
            />

            {/* Central icon */}

            <HeartHandshake
              x={220}
              y={187}
              width={40}
              height={40}
              color="#A5E6B5"
              strokeWidth={1.35}
            />

            {/* Main central title */}

            <text
              x="240"
              y="250"
              textAnchor="middle"
              fontSize="31"
              fontWeight="500"
              letterSpacing="-1.5"
              fill="#FFFFFF"
            >
              YOU
            </text>

            <text
              x="240"
              y="267"
              textAnchor="middle"
              fontSize="9"
              fontWeight="500"
              letterSpacing="1.4"
              fill="#C3E1DE"
            >
              AT THE CENTRE
            </text>
          </g>

          {/* =================================
              FIVE HEALTHCARE MEDALLIONS
          ================================== */}

          {geriatricCare.map((item, index) => {
            const position = nodePositions[index];

            const Icon = item.icon;

            const isActive =
              activeIndex === index;

            return (
              <g
                key={item.id}
                transform={`
                  translate(${position.x} ${position.y})
                `}
                role="button"
                tabIndex={0}
                aria-label={`Explore ${item.title}`}
                aria-pressed={isActive}
                onClick={() => onSelect(index)}
                onKeyDown={(event) => {
                  if (
                    event.key === "Enter" ||
                    event.key === " "
                  ) {
                    event.preventDefault();
                    onSelect(index);
                  }
                }}
                className="
                  group cursor-pointer outline-none
                "
              >
                {/* Interactive area */}

                <rect
                  x="-65"
                  y="-44"
                  width="130"
                  height="110"
                  fill="transparent"
                />

                {/* Active ambient glow */}

                <circle
                  cx="0"
                  cy="0"
                  r="42"
                  fill={item.color}
                  fillOpacity={
                    isActive ? ".35" : ".025"
                  }
                  filter={`url(#${uid}-glow)`}
                  className="
                    transition-all duration-500
                    motion-reduce:transition-none
                  "
                />

                {/* Outer orbital ring */}

                <circle
                  cx="0"
                  cy="0"
                  r="43"
                  stroke={item.lightColor}
                  strokeOpacity={
                    isActive ? ".5" : ".15"
                  }
                  strokeWidth=".8"
                  strokeDasharray="3 5"
                  className="
                    transition-all duration-500
                    motion-reduce:transition-none
                  "
                />

                {/* Structural outer edge */}

                <circle
                  cx="0"
                  cy="0"
                  r="37"
                  fill="#092C36"
                  stroke={item.lightColor}
                  strokeOpacity={
                    isActive ? ".6" : ".2"
                  }
                  strokeWidth="1"
                />

                {/* Main medallion surface */}

                <circle
                  cx="0"
                  cy="0"
                  r="33"
                  fill={`url(#${uid}-${item.id})`}
                  stroke={item.lightColor}
                  strokeOpacity={
                    isActive ? "1" : ".7"
                  }
                  strokeWidth={
                    isActive ? "1.8" : "1"
                  }
                  className="
                    transition-all duration-500
                    group-hover:stroke-opacity-100
                    group-focus-visible:stroke-[3px]
                    motion-reduce:transition-none
                  "
                />

                {/* Inner surface bevel */}

                <circle
                  cx="0"
                  cy="0"
                  r="27"
                  stroke="#FFFFFF"
                  strokeOpacity=".09"
                  strokeWidth=".8"
                />

                {/* Healthcare icon */}

                <Icon
                  x={-16}
                  y={-16}
                  width={32}
                  height={32}
                  color={item.lightColor}
                  strokeWidth={1.5}
                  aria-hidden="true"
                  pointerEvents="none"
                />

                {/* Active status indicator */}

                <circle
                  cx="0"
                  cy="-43"
                  r="2.8"
                  fill={item.lightColor}
                  opacity={isActive ? 1 : 0.3}
                  className="
                    transition-opacity duration-500
                    motion-reduce:transition-none
                  "
                />

                {/* Healthcare labels */}

                <text
                  x="0"
                  y="55"
                  textAnchor="middle"
                  fontSize="14"
                  fontWeight={
                    isActive ? "600" : "500"
                  }
                  fill={
                    isActive
                      ? "#FFFFFF"
                      : "#D0E5E3"
                  }
                  pointerEvents="none"
                  className="
                    transition-colors duration-500
                    motion-reduce:transition-none
                  "
                >
                  {nodeLabels[index].map(
                    (line, lineIndex) => (
                      <tspan
                        key={line}
                        x="0"
                        dy={lineIndex === 0 ? 0 : 16}
                      >
                        {line}
                      </tspan>
                    )
                  )}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* =====================================
          SCULPTURE FOOTER
      ====================================== */}

      <div className="mt-2 text-center">
        <p
          className="
            text-[10px] font-medium
            uppercase tracking-[0.13em]
            text-[#C3E1DE]
            sm:text-[11px]
          "
        >
          Five disciplines. One connected approach.
        </p>

        <p
          className="
            mt-1.5 text-[12px]
            leading-relaxed text-[#B9D4D7]
          "
        >
          Select a healthcare dimension to explore.
        </p>
      </div>
    </div>
  );
}