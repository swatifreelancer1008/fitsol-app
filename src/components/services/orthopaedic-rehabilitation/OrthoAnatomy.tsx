
"use client";

import Image from "next/image";

import {
  orthoCareAreas,
  ORTHO_ANATOMY_IMAGE,
} from "./ortho-data";

type OrthoAnatomyProps = {
  activeIndex: number;
  onSelect: (index: number) => void;
};

export default function OrthoAnatomy({
  activeIndex,
  onSelect,
}: OrthoAnatomyProps) {
  const active = orthoCareAreas[activeIndex];

  return (
    <div
      className="
        relative isolate
        flex h-full min-w-0 flex-col
        overflow-hidden

        rounded-[20px]
        border border-[#10475D]/10

        bg-[#EAF3EF]

        sm:rounded-[24px]
      "
    >
      {/* ========================================
          BACKGROUND COMPOSITION
      ======================================== */}

      <AnatomyBackground />

      {/* ========================================
          TOP CLINICAL LABEL
      ======================================== */}

      <div
        className="
          relative z-20
          flex items-center justify-between
          gap-2

          px-4 pt-4
          sm:px-5 sm:pt-5
        "
      >
        <div className="flex items-center gap-2">
          <span
            className="
              h-1.5 w-1.5 rounded-full
              transition-colors duration-500
            "
            style={{
              backgroundColor: active.color,
            }}
          />

          <span
            className="
              text-[9px]
              font-semibold uppercase
              tracking-[0.15em]
              text-[#087F91]
            "
          >
            Human mobility
          </span>
        </div>

        <span
          className="
            text-[10px]
            font-medium
            tabular-nums
            tracking-[0.12em]
            text-[#52727D]
          "
        >
          {active.number} / 06
        </span>
      </div>

      {/* ========================================
          CENTRAL ANATOMICAL VISUAL
      ======================================== */}

      <div
        className="
          relative z-10
          flex flex-1 items-center justify-center

          px-3 py-3

          sm:px-4
          lg:px-2
        "
      >
        <div
          className="
            relative isolate

            aspect-[3/4]
            w-full
            max-w-[225px]

            sm:max-w-[260px]
            md:max-w-[280px]
            lg:max-w-[300px]
            xl:max-w-[330px]
          "
        >
          {/* DYNAMIC AMBIENT LIGHT */}

          <div
            aria-hidden="true"
            className="
              pointer-events-none
              absolute inset-[12%]

              rounded-full
              opacity-20
              blur-[50px]

              transition-colors duration-700
            "
            style={{
              backgroundColor: active.lightColor,
            }}
          />

          {/* REALISTIC TRANSPARENT ANATOMY */}

          <Image
            src='/services/ortho-overview.png'
            alt="Human musculoskeletal anatomy showing the spine, shoulder, hip, knee and ankle joints"
            fill
            sizes="
              (max-width: 767px) 225px,
              (max-width: 1023px) 280px,
              330px
            "
            className="
              pointer-events-none
              select-none

              object-contain
              object-center

              drop-shadow-[0_12px_18px_rgba(16,71,93,0.12)]
            "
          />

          {/* ========================================
              INTERACTIVE ANATOMICAL HOTSPOTS
          ======================================== */}

          <div className="absolute inset-0 z-20">
            {orthoCareAreas.map((area, areaIndex) => {
              // Post-operative care is not limited
              // to a specific anatomical joint.
              if (area.id === "post-operative") {
                return null;
              }

              const isActive =
                activeIndex === areaIndex;

              return area.hotspots.map(
                (hotspot, hotspotIndex) => (
                  <button
                    key={`${area.id}-${hotspotIndex}`}
                    type="button"
                    aria-label={`Explore ${area.title}`}
                    aria-pressed={isActive}
                    onClick={() => onSelect(areaIndex)}
                    className={`
                      group absolute

                      flex h-11 w-11
                      -translate-x-1/2
                      -translate-y-1/2
                      items-center justify-center

                      rounded-full
                      cursor-pointer

                      transition-all duration-500

                      focus-visible:outline-none
                      focus-visible:ring-2
                      focus-visible:ring-[#10475D]

                      ${
                        isActive
                          ? "z-30"
                          : "z-10"
                      }
                    `}
                    style={{
                      left: `${hotspot.x}%`,
                      top: `${hotspot.y}%`,
                    }}
                  >
                    {/* SOFT OUTER GLOW */}

                    <span
                      aria-hidden="true"
                      className={`
                        absolute
                        h-10 w-10
                        rounded-full

                        transition-all duration-500

                        ${
                          isActive
                            ? "scale-100 opacity-25"
                            : "scale-50 opacity-0"
                        }
                      `}
                      style={{
                        backgroundColor: area.color,
                      }}
                    />

                    {/* ANIMATED PULSE */}

                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="
                          absolute
                          h-6 w-6

                          animate-ping
                          rounded-full
                          opacity-30

                          motion-reduce:animate-none
                        "
                        style={{
                          backgroundColor: area.color,
                        }}
                      />
                    )}

                    {/* OUTER CLINICAL RING */}

                    <span
                      aria-hidden="true"
                      className={`
                        absolute
                        rounded-full border

                        transition-all duration-500

                        ${
                          isActive
                            ? "h-7 w-7 opacity-100"
                            : "h-4 w-4 opacity-50 group-hover:h-6 group-hover:w-6"
                        }
                      `}
                      style={{
                        borderColor: area.color,
                      }}
                    />

                    {/* CENTRAL HOTSPOT */}

                    <span
                      aria-hidden="true"
                      className={`
                        relative
                        rounded-full
                        border-2 border-white

                        transition-all duration-500

                        ${
                          isActive
                            ? "h-3.5 w-3.5"
                            : "h-2.5 w-2.5 group-hover:scale-125"
                        }
                      `}
                      style={{
                        backgroundColor: area.color,
                        boxShadow: isActive
                          ? `0 0 14px ${area.color}80`
                          : "0 2px 5px rgba(16,71,93,0.15)",
                      }}
                    />
                  </button>
                )
              );
            })}
          </div>
        </div>
      </div>

      {/* ========================================
          BOTTOM ACTIVE REGION LABEL
      ======================================== */}

      <div
        className="
          relative z-20

          mx-3 mb-3
          overflow-hidden

          rounded-[12px]
          border border-white/80

          bg-white/75
          backdrop-blur-md

          shadow-[0_4px_18px_rgba(16,71,93,0.05)]

          sm:mx-4 sm:mb-4
        "
      >
        {/* ACTIVE GRADIENT LINE */}

        <div
          aria-hidden="true"
          className="absolute inset-y-0 left-0 w-[3px]"
          style={{
            background: active.gradient,
          }}
        />

        <div className="flex items-center gap-3 px-4 py-3">
          <div
            className="
              flex h-9 w-9 shrink-0
              items-center justify-center

              rounded-[10px]

              transition-colors duration-500
            "
            style={{
              backgroundColor: active.softColor,
              color: active.darkColor,
            }}
          >
            <active.icon
              size={18}
              strokeWidth={1.7}
              aria-hidden="true"
            />
          </div>

          <div className="min-w-0 flex-1">
            <p
              className="
                text-[8px]
                font-semibold uppercase
                tracking-[0.15em]
                text-[#78958F]
              "
            >
              Selected area
            </p>

            <p
              className="
                mt-0.5
                text-[13px]
                font-semibold
                tracking-[-0.025em]
                text-[#10475D]

                sm:text-[14px]
              "
            >
              {active.title}
            </p>
          </div>

          <span
            aria-hidden="true"
            className="
              h-2 w-2 shrink-0
              rounded-full
              transition-colors duration-500
            "
            style={{
              backgroundColor: active.color,
            }}
          />
        </div>
      </div>
    </div>
  );
}

/* ============================================
   ANATOMICAL BACKGROUND
============================================ */

function AnatomyBackground() {
  return (
    <div
      aria-hidden="true"
      className="
        pointer-events-none
        absolute inset-0
        -z-10
        overflow-hidden
      "
    >
      {/* BASE FITSOL GRADIENT */}

      <div
        className="
          absolute inset-0

          bg-[linear-gradient(145deg,#E5F4FC_0%,#EAF5F1_45%,#E3F1E5_100%)]
        "
      />

      {/* FADED TECHNICAL GRID */}

      <div
        className="
          absolute inset-0
          opacity-[0.045]

          bg-[linear-gradient(to_right,#10475D_1px,transparent_1px),linear-gradient(to_bottom,#10475D_1px,transparent_1px)]

          bg-[size:30px_30px]
        "
        style={{
          maskImage:
            "radial-gradient(ellipse at center, black 0%, transparent 78%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at center, black 0%, transparent 78%)",
        }}
      />

      {/* BLUE GRADIENT FIGURE */}

      <div
        className="
          absolute
          -left-[20%] top-[10%]

          h-[75%] w-[100%]
          -rotate-[24deg]

          rounded-[48%_52%_65%_35%]

          bg-[linear-gradient(145deg,rgba(20,157,219,0.10),rgba(20,157,219,0.01))]
        "
      />

      {/* GREEN GRADIENT FIGURE */}

      <div
        className="
          absolute
          -right-[30%] top-[22%]

          h-[75%] w-[100%]
          rotate-[24deg]

          rounded-[58%_42%_39%_61%]

          bg-[linear-gradient(145deg,rgba(22,163,74,0.09),rgba(22,163,74,0.01))]
        "
      />

      {/* SOFT CENTRAL ILLUMINATION */}

      <div
        className="
          absolute
          left-1/2 top-[45%]

          h-[65%] w-[70%]

          -translate-x-1/2
          -translate-y-1/2

          rounded-full
          bg-white/50
          blur-[45px]
        "
      />

      {/* FADED CONCENTRIC RINGS */}

      <svg
        viewBox="0 0 400 480"
        fill="none"
        preserveAspectRatio="xMidYMid meet"
        className="
          absolute inset-0
          h-full w-full
        "
      >
        <circle
          cx="200"
          cy="235"
          r="75"
          stroke="#087F91"
          strokeOpacity="0.12"
        />

        <circle
          cx="200"
          cy="235"
          r="110"
          stroke="#087F91"
          strokeOpacity="0.09"
        />

        <circle
          cx="200"
          cy="235"
          r="145"
          stroke="#087F91"
          strokeOpacity="0.07"
        />

        <circle
          cx="200"
          cy="235"
          r="180"
          stroke="#087F91"
          strokeOpacity="0.045"
        />

        {/* CLINICAL REFERENCE AXES */}

        <path
          d="M200 35 V435"
          stroke="#087F91"
          strokeOpacity="0.09"
          strokeDasharray="3 7"
        />

        <path
          d="M20 235 H380"
          stroke="#087F91"
          strokeOpacity="0.09"
          strokeDasharray="3 7"
        />

        {/* SUBTLE REFERENCE MARKERS */}

        <circle
          cx="200"
          cy="90"
          r="2.5"
          fill="#149DDB"
          fillOpacity="0.35"
        />

        <circle
          cx="345"
          cy="235"
          r="2.5"
          fill="#089B92"
          fillOpacity="0.35"
        />

        <circle
          cx="200"
          cy="380"
          r="2.5"
          fill="#16A34A"
          fillOpacity="0.35"
        />

        <circle
          cx="55"
          cy="235"
          r="2.5"
          fill="#149DDB"
          fillOpacity="0.25"
        />
      </svg>

      {/* TOP AND BOTTOM SOFT FADES */}

      <div
        className="
          absolute inset-x-0 top-0
          h-16
          bg-gradient-to-b
          from-[#EAF3EF]/70
          to-transparent
        "
      />

      <div
        className="
          absolute inset-x-0 bottom-0
          h-20
          bg-gradient-to-t
          from-[#EAF3EF]
          to-transparent
        "
      />
    </div>
  );
}
