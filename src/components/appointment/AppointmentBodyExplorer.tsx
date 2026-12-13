
"use client";

import { useId, useState } from "react";
import type { MouseEvent } from "react";

/* =========================================================
   TYPES
========================================================= */

type BodyView = "front" | "back";

type Region = {
  id: string;
  name: string;
  group: string;
  title: string;
  description: string;
  concern: string;
  conditions: string[];
  front: [number, number];
  back: [number, number];
};

/* =========================================================
   BODY REGION DATA
========================================================= */

const regions: Region[] = [
  {
    id: "neck",
    name: "Neck",
    group: "Upper body",
    title: "Move with greater ease.",
    description:
      "Specialist assessment and personalised rehabilitation for neck discomfort, stiffness and movement limitations.",
    concern: "Back & neck pain",
    conditions: [
      "Cervical discomfort",
      "Muscle stiffness",
      "Postural concerns",
      "Restricted mobility",
    ],
    front: [160, 82],
    back: [160, 82],
  },
  {
    id: "shoulder",
    name: "Shoulder",
    group: "Upper body",
    title: "Restore confident movement.",
    description:
      "Explore specialist-led shoulder rehabilitation focused on mobility, strength and everyday function.",
    concern: "Joint & muscle pain",
    conditions: [
      "Rotator cuff injuries",
      "Frozen shoulder",
      "Shoulder instability",
      "Sports-related injuries",
    ],
    front: [207, 113],
    back: [207, 113],
  },
  {
    id: "elbow",
    name: "Elbow",
    group: "Upper body",
    title: "Rediscover your strength.",
    description:
      "Individualised assessment for elbow discomfort and rehabilitation tailored to your activity and recovery goals.",
    concern: "Joint & muscle pain",
    conditions: [
      "Tennis elbow",
      "Golfer's elbow",
      "Overuse injuries",
      "Joint stiffness",
    ],
    front: [230, 194],
    back: [230, 194],
  },
  {
    id: "wrist",
    name: "Wrist & Hand",
    group: "Upper body",
    title: "Get back to everyday life.",
    description:
      "Focused care for wrist and hand discomfort, supporting mobility, grip strength and functional recovery.",
    concern: "Joint & muscle pain",
    conditions: [
      "Wrist sprains",
      "Tendon-related concerns",
      "Overuse discomfort",
      "Post-injury stiffness",
    ],
    front: [250, 262],
    back: [250, 262],
  },
  {
    id: "back",
    name: "Back & Spine",
    group: "Spinal health",
    title: "Build a stronger foundation.",
    description:
      "Personalised spinal rehabilitation focused on movement, functional strength and managing back discomfort.",
    concern: "Back & neck pain",
    conditions: [
      "Lower back pain",
      "Postural concerns",
      "Disc-related symptoms",
      "Muscular discomfort",
    ],
    front: [160, 205],
    back: [160, 205],
  },
  {
    id: "hip",
    name: "Hip",
    group: "Lower body",
    title: "Find freedom in movement.",
    description:
      "Specialist assessment for hip discomfort with rehabilitation designed around your mobility and lifestyle.",
    concern: "Joint & muscle pain",
    conditions: [
      "Hip joint discomfort",
      "Muscle strains",
      "Mobility limitations",
      "Sports-related injuries",
    ],
    front: [186, 270],
    back: [186, 270],
  },
  {
    id: "knee",
    name: "Knee",
    group: "Lower body",
    title: "Take your next step.",
    description:
      "From sports injuries to everyday knee discomfort, discover personalised rehabilitation focused on your movement goals.",
    concern: "Joint & muscle pain",
    conditions: [
      "ACL and ligament injuries",
      "Meniscus-related concerns",
      "Runner's knee",
      "Post-surgical rehabilitation",
    ],
    front: [183, 370],
    back: [183, 370],
  },
  {
    id: "ankle",
    name: "Ankle & Foot",
    group: "Lower body",
    title: "Move forward with confidence.",
    description:
      "Targeted assessment and rehabilitation for ankle and foot concerns, supporting balance, strength and mobility.",
    concern: "Joint & muscle pain",
    conditions: [
      "Ankle sprains",
      "Achilles tendon concerns",
      "Plantar heel pain",
      "Sports-related injuries",
    ],
    front: [180, 462],
    back: [180, 462],
  },
];

/* =========================================================
   SELF-CONTAINED ICONS
========================================================= */

type IconName =
  | "arrow"
  | "check"
  | "phone"
  | "activity"
  | "info"
  | "rotate";

function Icon({
  name,
  size = 18,
  className = "",
}: {
  name: IconName;
  size?: number;
  className?: string;
}) {
  const paths: Record<IconName, React.ReactNode> = {
    arrow: (
      <>
        <path d="M7 17 17 7" />
        <path d="M7 7h10v10" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
    phone: (
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 3.1 5.2 2 2 0 0 1 5.1 3h3a2 2 0 0 1 2 1.7l.5 3a2 2 0 0 1-.6 2.1l-1.3 1.3a16 16 0 0 0 6.2 6.2l1.3-1.3a2 2 0 0 1 2.1-.6l3 .5a2 2 0 0 1 .7 1Z" />
    ),
    activity: (
      <path d="M2 12h5l3-8 4 16 3-8h5" />
    ),
    info: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 11v5M12 8h.01" />
      </>
    ),
    rotate: (
      <>
        <path d="M3 12a9 9 0 1 1 9 9" />
        <path d="M3 4v8h8" />
      </>
    ),
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

/* =========================================================
   DIMENSIONAL ANATOMICAL ILLUSTRATION
========================================================= */

function BodyIllustration({
  view,
}: {
  view: BodyView;
}) {
  const uid = useId();

  const skin = `${uid}-skin`;
  const head = `${uid}-head`;
  const muscle = `${uid}-muscle`;
  const rim = `${uid}-rim`;
  const shadow = `${uid}-shadow`;
  const platform = `${uid}-platform`;
  const highlight = `${uid}-highlight`;

  const isFront = view === "front";

  return (
    <svg
      viewBox="0 0 320 520"
      className="absolute inset-0 h-full w-full overflow-visible"
      aria-hidden="true"
    >
      <defs>
        {/* Blue-green metallic body shading */}

        <linearGradient
          id={skin}
          x1="65"
          y1="0"
          x2="255"
          y2="0"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#10475D" />
          <stop offset="17%" stopColor="#297EA2" />
          <stop offset="32%" stopColor="#86C4D3" />
          <stop offset="45%" stopColor="#D8EEE7" />
          <stop offset="56%" stopColor="#B7DDCB" />
          <stop offset="72%" stopColor="#69AA90" />
          <stop offset="88%" stopColor="#287552" />
          <stop offset="100%" stopColor="#103D35" />
        </linearGradient>

        <radialGradient
          id={head}
          cx="35%"
          cy="30%"
          r="85%"
        >
          <stop offset="0%" stopColor="#E0F4EF" />
          <stop offset="35%" stopColor="#ACD4D7" />
          <stop offset="70%" stopColor="#609C9C" />
          <stop offset="100%" stopColor="#22534F" />
        </radialGradient>

        <linearGradient
          id={muscle}
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#D4ECE5" />
          <stop offset="35%" stopColor="#91C4C6" />
          <stop offset="70%" stopColor="#508D91" />
          <stop offset="100%" stopColor="#245D63" />
        </linearGradient>

        <linearGradient id={rim}>
          <stop offset="0%" stopColor="#67CFFF" />
          <stop offset="50%" stopColor="#B6EEE0" />
          <stop offset="100%" stopColor="#4ADE80" />
        </linearGradient>

        <radialGradient id={platform}>
          <stop
            offset="0%"
            stopColor="#16A34A"
            stopOpacity="0.25"
          />
          <stop
            offset="100%"
            stopColor="#149DDB"
            stopOpacity="0"
          />
        </radialGradient>

        <linearGradient
          id={highlight}
          x1="0"
          y1="0"
          x2="1"
          y2="1"
        >
          <stop
            offset="0%"
            stopColor="#FFFFFF"
            stopOpacity="0.45"
          />
          <stop
            offset="100%"
            stopColor="#FFFFFF"
            stopOpacity="0"
          />
        </linearGradient>

        <filter
          id={shadow}
          x="-50%"
          y="-30%"
          width="200%"
          height="170%"
        >
          <feDropShadow
            dx="7"
            dy="12"
            stdDeviation="10"
            floodColor="#000000"
            floodOpacity="0.45"
          />
        </filter>
      </defs>

      {/* Floating dimensional platform */}

      <ellipse
        cx="160"
        cy="493"
        rx="118"
        ry="23"
        fill={`url(#${platform})`}
      />

      {[115, 92, 65].map((radius) => (
        <ellipse
          key={radius}
          cx="160"
          cy="493"
          rx={radius}
          ry={radius * 0.16}
          fill="none"
          stroke="#53CFA5"
          strokeOpacity="0.22"
          strokeWidth="0.8"
        />
      ))}

      <ellipse
        cx="160"
        cy="490"
        rx="49"
        ry="7"
        fill="#000000"
        opacity="0.35"
      />

      <g filter={`url(#${shadow})`}>
        {/* Ears */}

        <ellipse
          cx="135"
          cy="48"
          rx="6"
          ry="10"
          fill="#79AEB8"
        />

        <ellipse
          cx="185"
          cy="48"
          rx="6"
          ry="10"
          fill="#548F82"
        />

        {/* Head */}

        <path
          d="
            M160 12
            C141 12 134 27 135 45
            C135 62 145 75 160 79
            C175 75 185 62 185 45
            C186 27 179 12 160 12 Z
          "
          fill={`url(#${head})`}
          stroke={`url(#${rim})`}
          strokeWidth="0.7"
        />

        {/* Main anatomical silhouette */}

        <path
          d="
            M147 70
            L145 89
            C131 94 112 94 103 108
            C95 124 93 148 87 169
            L76 207
            L62 250
            C57 263 57 276 64 280
            C70 283 77 270 81 259
            L98 221
            L113 181
            L123 143

            C126 166 123 190 119 212
            C113 234 113 254 119 276
            L127 313
            L137 361
            C139 374 136 389 135 402
            L140 451
            L136 468
            L124 483
            C122 489 131 491 145 490
            C153 489 155 484 155 475
            L157 427
            L160 301

            L163 427
            L165 475
            C165 484 167 489 175 490
            C189 491 198 489 196 483
            L184 468
            L180 451
            L185 402
            C184 389 181 374 183 361
            L193 313
            L201 276
            C207 254 207 234 201 212
            C197 190 194 166 197 143

            L207 181
            L222 221
            L239 259
            C243 270 250 283 256 280
            C263 276 263 263 258 250
            L244 207
            L233 169
            C227 148 225 124 217 108
            C208 94 189 94 175 89
            L173 70 Z
          "
          fill={`url(#${skin})`}
          stroke={`url(#${rim})`}
          strokeWidth="0.9"
        />

        {/* Neck contours */}

        <path
          d="M147 78 153 99 M173 78 167 99"
          stroke="#376C73"
          strokeOpacity="0.6"
          strokeWidth="1.5"
          fill="none"
        />

        {isFront ? (
          <g>
            {/* Front facial contours */}

            <path
              d="
                M143 42 Q149 39 155 42
                M165 42 Q171 39 177 42
                M160 43 L157 55 L163 55
                M151 63 Q160 66 169 63
              "
              fill="none"
              stroke="#376C73"
              strokeOpacity="0.48"
              strokeWidth="1.2"
              strokeLinecap="round"
            />

            {/* Chest */}

            <path
              d="
                M157 109
                C143 97 125 102 119 120
                C115 137 130 147 157 141 Z

                M163 109
                C177 97 195 102 201 120
                C205 137 190 147 163 141 Z
              "
              fill={`url(#${muscle})`}
              stroke="#609B9C"
              strokeWidth="0.8"
            />

            {/* Shoulder muscles */}

            <path
              d="
                M116 104
                Q98 106 97 132
                Q106 143 118 129 Z

                M204 104
                Q222 106 223 132
                Q214 143 202 129 Z
              "
              fill={`url(#${muscle})`}
              opacity="0.9"
            />

            {/* Abdominal contours */}

            {[151, 171, 191, 211].map((y) => (
              <g key={y}>
                <path
                  d={`M157 ${y}
                      Q139 ${y - 7} 134 ${y + 3}
                      L137 ${y + 15}
                      Q148 ${y + 19} 157 ${y + 14} Z`}
                  fill={`url(#${muscle})`}
                  opacity="0.65"
                />

                <path
                  d={`M163 ${y}
                      Q181 ${y - 7} 186 ${y + 3}
                      L183 ${y + 15}
                      Q172 ${y + 19} 163 ${y + 14} Z`}
                  fill={`url(#${muscle})`}
                  opacity="0.65"
                />
              </g>
            ))}

            <path
              d="M160 109V231"
              stroke="#30676D"
              strokeOpacity="0.55"
              fill="none"
            />

            {/* Hip contours */}

            <path
              d="M123 235Q141 238 160 267Q179 238 197 235"
              stroke="#397B7B"
              strokeWidth="1.5"
              fill="none"
            />
          </g>
        ) : (
          <g>
            {/* Posterior head */}

            <path
              d="M140 33Q160 17 180 33"
              stroke="#487D80"
              strokeWidth="1.4"
              fill="none"
            />

            {/* Trapezius */}

            <path
              d="
                M148 91 L118 111
                L160 153 L202 111
                L172 91 L160 115 Z
              "
              fill={`url(#${muscle})`}
              stroke="#5B9A9A"
              strokeWidth="0.8"
            />

            {/* Shoulder blades */}

            <path
              d="
                M128 119
                C111 123 113 151 133 174
                L153 147 Z

                M192 119
                C209 123 207 151 187 174
                L167 147 Z
              "
              fill={`url(#${muscle})`}
              opacity="0.9"
            />

            {/* Back muscles */}

            <path
              d="
                M127 160
                Q143 178 154 184
                L154 235
                Q139 217 123 206 Z

                M193 160
                Q177 178 166 184
                L166 235
                Q181 217 197 206 Z
              "
              fill={`url(#${muscle})`}
              opacity="0.85"
            />

            {/* Spine */}

            <path
              d="M160 89V252"
              stroke="#2B5E64"
              strokeWidth="5"
              strokeLinecap="round"
            />

            {Array.from({ length: 16 }).map(
              (_, index) => (
                <rect
                  key={index}
                  x="156.5"
                  y={91 + index * 9.4}
                  width="7"
                  height="5.5"
                  rx="2"
                  fill="#A4D1CD"
                  opacity="0.85"
                />
              )
            )}

            {/* Gluteal contours */}

            <path
              d="
                M155 245
                C134 235 118 251 122 272
                C125 291 145 292 156 278 Z

                M165 245
                C186 235 202 251 198 272
                C195 291 175 292 164 278 Z
              "
              fill={`url(#${muscle})`}
              opacity="0.85"
            />
          </g>
        )}

        {/* Upper arm muscle definition */}

        <path
          d="
            M108 138
            Q96 147 92 178
            Q99 186 106 169
            L116 143 Z

            M212 138
            Q224 147 228 178
            Q221 186 214 169
            L204 143 Z
          "
          fill={`url(#${muscle})`}
          opacity="0.8"
        />

        {/* Forearm contours */}

        <path
          d="
            M87 192 Q79 218 69 252
            M96 196 Q87 226 76 253
            M233 192 Q241 218 251 252
            M224 196 Q233 226 244 253
          "
          fill="none"
          stroke="#4A8E95"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Thigh definition */}

        <path
          d="
            M124 286
            Q145 279 153 304
            L149 348
            Q139 359 135 335 Z

            M196 286
            Q175 279 167 304
            L171 348
            Q181 359 185 335 Z
          "
          fill={`url(#${muscle})`}
          opacity="0.85"
        />

        {/* Knee joints */}

        <ellipse
          cx="144"
          cy="370"
          rx="8"
          ry="13"
          fill="#B0D4CF"
          opacity="0.65"
        />

        <ellipse
          cx="176"
          cy="370"
          rx="8"
          ry="13"
          fill="#8FC0AF"
          opacity="0.65"
        />

        {/* Calf muscles */}

        <path
          d="
            M143 387
            Q132 410 143 448
            L150 425
            Q155 400 143 387 Z

            M177 387
            Q188 410 177 448
            L170 425
            Q165 400 177 387 Z
          "
          fill={`url(#${muscle})`}
          opacity="0.8"
        />

        {/* Soft surface highlights */}

        <path
          d="
            M110 112 Q101 130 99 151
            M127 289 Q130 318 137 339
            M142 391 L144 429
          "
          stroke={`url(#${highlight})`}
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
        />
      </g>
    </svg>
  );
}

/* =========================================================
   MAIN COMPONENT
========================================================= */

export default function AppointmentBodyExplorer() {
  const [view, setView] =
    useState<BodyView>("front");

  const [selectedId, setSelectedId] =
    useState<string>("knee");

  const [tilt, setTilt] = useState({
    x: 0,
    y: 0,
  });

  const activeRegion =
    regions.find(
      (region) => region.id === selectedId
    ) ?? regions[0]!;

  function selectRegion(region: Region) {
    setSelectedId(region.id);

    if (region.id === "back") {
      setView("back");
    }
  }

  /* Subtle pointer-responsive dimensional effect */

  function handleMouseMove(
    event: MouseEvent<HTMLDivElement>
  ) {
    if (
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
    ) {
      return;
    }

    const bounds =
      event.currentTarget.getBoundingClientRect();

    const x =
      (event.clientX - bounds.left) /
        bounds.width -
      0.5;

    const y =
      (event.clientY - bounds.top) /
        bounds.height -
      0.5;

    setTilt({
      x: y * -6,
      y: x * 8,
    });
  }

  /* Connect with appointment form */

  function handleBooking() {
    window.dispatchEvent(
      new CustomEvent("fitsol:select-concern", {
        detail: {
          concern: activeRegion.concern,
          region: activeRegion.name,
        },
      })
    );

    const target =
      document.getElementById("appointment-form") ??
      document.getElementById("appointment");

    target?.scrollIntoView({
      behavior: window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
        ? "auto"
        : "smooth",
      block: "start",
    });
  }

  return (
    <section
      id="body-explorer"
      aria-labelledby="body-explorer-heading"
      className="relative isolate overflow-hidden bg-[#061d24] text-white"
    >
      {/* =================================================
          FITSOL SIGNATURE BACKGROUND
      ================================================= */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(115deg,#061d24_0%,#092a32_48%,#0a332d_100%)]"
      />

      {/* Blue atmospheric light */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 -top-40 -z-10 h-[420px] w-[420px] rounded-full bg-[#149ddb]/10 blur-[120px]"
      />

      {/* Green atmospheric light */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -right-32 -z-10 h-[450px] w-[450px] rounded-full bg-[#16a34a]/15 blur-[120px]"
      />

      {/* Top gradient transition */}

      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#149ddb]/40 to-transparent"
      />

      {/* =================================================
          COMPACT MAIN CONTAINER
      ================================================= */}

        <div className="mx-auto w-full max-w-[1600px] px-5 py-8 sm:px-8 sm:py-9 md:px-8 md:py-8 lg:px-12 lg:py-9 xl:px-[6%] xl:py-10">
            <div className="grid grid-cols-1 items-center gap-7 md:grid-cols-[1.1fr_0.9fr] md:gap-5 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 xl:grid-cols-[1fr_1fr] xl:gap-14 2xl:gap-20">
          {/* =============================================
              LEFT — CONTENT
          ============================================= */}

          <div className="relative z-10 min-w-0">

            {/* Section eyebrow */}

            <div className="mb-3 flex items-center gap-3">
              <span className="h-px w-8 bg-gradient-to-r from-[#149ddb] to-[#4ade80]" />

              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#79dca6]">
                Understand your body
              </span>
            </div>

            {/* Compact editorial heading */}

            <h2
              id="body-explorer-heading"
              className="text-[clamp(2rem,3.2vw,3.4rem)] font-medium leading-[1.04] tracking-[-0.055em] text-[#f1f9f7]"
            >
              Every movement

              <span className="mt-1 block bg-gradient-to-r from-[#50bdf0] via-[#50d4bd] to-[#79e29b] bg-clip-text font-serif font-normal italic tracking-[-0.045em] text-transparent">
                begins with care.
              </span>
            </h2>

            <p className="mt-3 max-w-[540px] text-[13px] leading-relaxed text-[#aec7c8] sm:text-sm">
              Explore your area of discomfort and
              discover personalised sports medicine
              and orthopaedic rehabilitation at FitSol.
            </p>

            {/* =========================================
                REGION SELECTOR
            ========================================= */}

            <div className="mt-5">
              <p className="mb-2.5 text-xs font-medium text-[#d3e7e2]">
                Where do you feel discomfort?
              </p>

              <div className="flex max-w-[650px] flex-wrap gap-1.5">
                {regions.map((region) => {
                  const selected =
                    selectedId === region.id;

                  return (
                    <button
                      key={region.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() =>
                        selectRegion(region)
                      }
                      className={
                        "inline-flex min-h-[36px] items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-medium transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4ade80] " +
                        (selected
                          ? "border-[#4ade80]/60 bg-[#16a34a]/15 text-[#a1f2bc] shadow-[0_0_16px_rgba(22,163,74,0.12)]"
                          : "border-white/10 bg-white/[0.025] text-[#b5cece] hover:border-[#149ddb]/50 hover:bg-[#149ddb]/10 hover:text-white")
                      }
                    >
                      <span
                        className={
                          "h-1.5 w-1.5 shrink-0 rounded-full transition-colors " +
                          (selected
                            ? "bg-[#4ade80] shadow-[0_0_8px_#4ade80]"
                            : "bg-[#149ddb]/70")
                        }
                      />

                      {region.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* =========================================
                DYNAMIC REGION INFORMATION
            ========================================= */}

            <div
              aria-live="polite"
              className="mt-5 border-t border-white/10 pt-4"
            >
              {/* Compact region metadata */}

              <div className="flex items-center gap-2.5">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#16a34a]/10 text-[#79e29b]">
                  <Icon
                    name="activity"
                    size={16}
                  />
                </span>

                <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#79e29b]">
                  {activeRegion.name} care
                </span>

                <span className="h-3 w-px bg-white/15" />

                <span className="text-[10px] text-[#91b4b5]">
                  {activeRegion.group}
                </span>
              </div>

              <h3 className="mt-2 text-[clamp(1.4rem,2vw,1.9rem)] font-medium leading-tight tracking-[-0.04em] text-[#f1f9f7]">
                {activeRegion.title}
              </h3>

              <p className="mt-2 max-w-[550px] text-[13px] leading-relaxed text-[#aec7c8]">
                {activeRegion.description}
              </p>

              {/* Two-column condition list */}

              <ul className="mt-3 grid grid-cols-1 gap-x-4 gap-y-2 sm:grid-cols-2">
                {activeRegion.conditions.map(
                  (condition) => (
                    <li
                      key={condition}
                      className="flex items-start gap-2"
                    >
                      <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#16a34a]/15 text-[#79e29b]">
                        <Icon
                          name="check"
                          size={10}
                        />
                      </span>

                      <span className="text-xs leading-relaxed text-[#c3d8d6]">
                        {condition}
                      </span>
                    </li>
                  )
                )}
              </ul>
            </div>

            {/* =========================================
                COMPACT CTA
            ========================================= */}

            <div className="mt-5 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={handleBooking}
                className="group relative inline-flex min-h-[44px] items-center justify-center gap-6 overflow-hidden rounded-full bg-[linear-gradient(135deg,#0875ad_0%,#087f91_50%,#15803d_100%)] px-5 py-2.5 text-xs font-semibold text-white shadow-[0_8px_25px_rgba(8,155,146,0.22)] transition-all duration-300 hover:shadow-[0_8px_35px_rgba(8,155,146,0.4)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#79e29b]"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-5 top-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent"
                />

                Book a consultation

                <Icon
                  name="arrow"
                  size={16}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </button>

              <a
                href="tel:+919999454200"
                className="inline-flex min-h-[44px] items-center gap-2 text-xs font-medium text-[#aec7c8] transition-colors hover:text-[#79e29b]"
              >
                <Icon name="phone" size={14} />

                Talk to our team
              </a>
            </div>
          </div>

          {/* =============================================
              RIGHT — ANATOMICAL EXPERIENCE
          ============================================= */}

          <div
            onMouseMove={handleMouseMove}
            onMouseLeave={() =>
              setTilt({ x: 0, y: 0 })
            }
            className="relative isolate flex min-w-0 flex-col items-center justify-center"
          >
            {/* Soft ambient depth */}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-[12%] top-[15%] -z-10 h-[65%] w-[45%] rounded-full bg-[#149ddb]/20 blur-[70px]"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-[12%] top-[20%] -z-10 h-[60%] w-[45%] rounded-full bg-[#16a34a]/20 blur-[70px]"
            />

            {/* =========================================
                FRONT / BACK VIEW SWITCHER
            ========================================= */}

            <div className="relative z-30 mb-2 flex items-center gap-1 rounded-full border border-white/10 bg-[#061d24]/60 p-1 backdrop-blur-xl">
              {(
                ["front", "back"] as BodyView[]
              ).map((item) => (
                <button
                  key={item}
                  type="button"
                  aria-pressed={view === item}
                  onClick={() => {
                    setView(item);
                    setTilt({ x: 0, y: 0 });

                    if (
                      item === "front" &&
                      selectedId === "back"
                    ) {
                      setSelectedId("neck");
                    }
                  }}
                  className={
                    "min-w-[76px] rounded-full px-3 py-1.5 text-[11px] font-medium capitalize transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#79e29b] " +
                    (view === item
                      ? "bg-[linear-gradient(135deg,#10475d,#145c3e)] text-white shadow-lg"
                      : "text-[#9ebdbd] hover:text-white")
                  }
                >
                  {item} view
                </button>
              ))}
            </div>

            {/* =========================================
                COMPACT DIMENSIONAL BODY
            ========================================= */}

            <div className="relative w-full max-w-[250px] sm:max-w-[280px] md:max-w-[270px] lg:max-w-[300px] xl:max-w-[330px] 2xl:max-w-[360px] [perspective:1200px]">
              {/* Minimal orbital rings */}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-[46%] aspect-square w-[125%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#149ddb]/10"
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-[46%] aspect-square w-[105%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#4ade80]/10"
              />

              {/* Dimensional body model */}

              <div
                className="relative aspect-[320/520] w-full transition-transform duration-300 ease-out motion-reduce:transform-none"
                style={{
                  transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
                  transformStyle: "preserve-3d",
                }}
              >
                <BodyIllustration view={view} />

                {/* =====================================
                    INTERACTIVE ANATOMICAL HOTSPOTS
                ===================================== */}

                {regions.map((region) => {
                  if (
                    region.id === "back" &&
                    view === "front"
                  ) {
                    return null;
                  }

                  const point =
                    view === "front"
                      ? region.front
                      : region.back;

                  const selected =
                    selectedId === region.id;

                  const color = selected
                    ? "#4ADE80"
                    : "#38BDF8";

                  return (
                    <button
                      key={region.id}
                      type="button"
                      aria-label={`Explore ${region.name}`}
                      aria-pressed={selected}
                      onClick={() =>
                        selectRegion(region)
                      }
                      style={{
                        left: `${(point[0] / 320) * 100}%`,
                        top: `${(point[1] / 520) * 100}%`,
                        zIndex: selected ? 20 : 10,
                      }}
                      className="group absolute flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      {/* Ambient glow */}

                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute rounded-full blur-md transition-all duration-500"
                        style={{
                          width: selected ? 48 : 18,
                          height: selected ? 48 : 18,
                          backgroundColor: `${color}${selected ? "45" : "20"}`,
                        }}
                      />

                      {/* Joint ring */}

                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute rounded-full border transition-all duration-300"
                        style={{
                          width: selected ? 26 : 14,
                          height: selected ? 26 : 14,
                          borderColor: `${color}90`,
                          backgroundColor: `${color}10`,
                        }}
                      />

                      {/* Selected joint pulse */}

                      {selected && (
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute h-7 w-7 rounded-full border border-[#4ade80]/50 motion-safe:animate-ping"
                        />
                      )}

                      {/* Central marker */}

                      <span
                        className="relative rounded-full border border-white/80 transition-transform duration-300 group-hover:scale-125"
                        style={{
                          width: selected ? 10 : 6,
                          height: selected ? 10 : 6,
                          backgroundColor: color,
                          boxShadow: `0 0 10px ${color}`,
                        }}
                      />

                      {/* Single selected region label */}

                      {selected && (
                        <span
                          className={
                            "pointer-events-none absolute top-1/2 flex -translate-y-1/2 items-center gap-1 " +
                            (point[0] >= 160
                              ? "right-full flex-row-reverse"
                              : "left-full")
                          }
                        >
                          <span className="h-px w-2 bg-[#4ade80]/70 sm:w-4" />

                          <span className="whitespace-nowrap rounded-full border border-[#4ade80]/25 bg-[#092e2b]/95 px-2.5 py-1 text-[9px] font-medium text-[#a1f2bc] shadow-xl backdrop-blur-md">
                            {region.name}
                          </span>
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* =========================================
                MINIMAL INTERACTION HINT
            ========================================= */}

            <div className="relative z-20 flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#4ade80] shadow-[0_0_10px_#4ade80]" />

              <p className="text-[10px] tracking-wide text-[#a3c2c1]">
                Select a highlighted area to explore
              </p>
            </div>
          </div>
        </div>

        {/* =============================================
            COMPACT SECTION FOOTER
        ============================================= */}

        <div className="mt-5 flex flex-col gap-2 border-t border-white/10 pt-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex max-w-[650px] items-start gap-2">
            <Icon
              name="info"
              size={13}
              className="mt-0.5 shrink-0 text-[#64cbb5]"
            />

            <p className="text-[10px] leading-relaxed text-[#9ab8ba]">
              This interactive body map is for general
              information and does not replace a
              professional clinical assessment.
            </p>
          </div>

          <p className="text-[9px] font-medium uppercase tracking-[0.13em] text-[#79dca6]">
            Medical expertise. Compassionate care.
          </p>
        </div>
      </div>

      {/* Bottom brand transition */}

      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#16a34a]/40 to-transparent"
      />
    </section>
  );
}
