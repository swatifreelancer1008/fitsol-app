"use client";

import { useId } from "react";
import { ScanLine } from "lucide-react";
import {
  healthSystems,
  type HealthSystem,
} from "./exercise-data";

interface ExerciseAnatomyProps {
  system: HealthSystem;
  activeIndex: number;
  onSelect: (index: number) => void;
}

const bodyPath = `
  M137 68
  L135 83
  C116 82 101 88 92 103
  L70 145
  L48 194
  Q43 207 52 211
  Q59 215 67 202
  L94 157
  L112 126
  L115 164
  L109 205
  Q105 221 111 239
  L113 280
  L102 340
  Q101 351 114 352
  Q125 352 129 340
  L141 284
  L150 235
  L159 284
  L171 340
  Q175 352 186 352
  Q199 351 198 340
  L187 280
  L189 239
  Q195 221 191 205
  L185 164
  L188 126
  L206 157
  L233 202
  Q241 215 248 211
  Q257 207 252 194
  L230 145
  L208 103
  C199 88 184 82 165 83
  L163 68 Z
`;

const cardiovascularPath = `
  M150 120 L150 215
  M150 132 Q120 120 105 139 L58 200
  M150 132 Q180 120 195 139 L242 200
  M150 215 L127 280 L114 342
  M150 215 L173 280 L186 342
  M150 120 L150 78 L150 46
`;

const skeletalPath = `
  M150 83 L150 216
  M150 96 L110 103 L88 149 L58 200
  M150 96 L190 103 L212 149 L242 200
  M120 214 L126 282 L114 342
  M180 214 L174 282 L186 342
  M120 214 Q150 231 180 214
`;

const nervePath = `
  M150 44 L150 218
  M150 101 L110 110 L85 155 L58 200
  M150 101 L190 110 L215 155 L242 200
  M150 218 L126 282 L114 342
  M150 218 L174 282 L186 342
`;

const hotspotPositions = [
  { x: 151, y: 125 },
  { x: 110, y: 103 },
  { x: 150, y: 182 },
  { x: 174, y: 282 },
  { x: 150, y: 42 },
];

export default function ExerciseAnatomy({
  system,
  activeIndex,
  onSelect,
}: ExerciseAnatomyProps) {
  const uid = useId().replace(/:/g, "");

  const gradientId = `${uid}-body`;
  const glowId = `${uid}-glow`;
  const ambientId = `${uid}-ambient`;
  const gridId = `${uid}-grid`;

  return (
    <div
      className="
        relative isolate flex h-full min-w-0
        flex-col overflow-hidden
        rounded-[20px]
        bg-[linear-gradient(150deg,#082C38_0%,#10475D_52%,#10483C_100%)]
        px-3 pb-4 pt-4
        sm:px-5 sm:pt-5
        lg:rounded-none
      "
    >
      {/* Ambient illumination */}

      <div
        className="
          pointer-events-none absolute
          left-1/2 top-[42%] -z-10
          h-[300px] w-[300px]
          -translate-x-1/2 -translate-y-1/2
          rounded-full opacity-20 blur-[80px]
          transition-colors duration-1000
          motion-reduce:transition-none
        "
        style={{ backgroundColor: system.color }}
      />

      <div
        className="
          pointer-events-none absolute inset-0
          -z-10 opacity-[0.035]
          bg-[linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)]
          bg-[size:28px_28px]
        "
      />

      {/* Visual header */}

      <div className="relative z-10 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ScanLine
            size={15}
            className="text-[#86DEB6]"
          />

          <span className="text-[9px] font-medium uppercase tracking-[0.18em] text-[#B6DCD8]">
            Human performance
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <span
            className="h-1.5 w-1.5 rounded-full transition-colors duration-500"
            style={{
              backgroundColor: system.lightColor,
              boxShadow: `0 0 12px ${system.lightColor}`,
            }}
          />

          <span className="text-[9px] text-[#A5C9CB]">
            Interactive
          </span>
        </div>
      </div>

      {/* Anatomy visual */}

      <div
        className="
          relative mx-auto flex w-full max-w-[340px]
          flex-1 items-center justify-center
          lg:max-w-[360px]
        "
      >
        <div className="relative w-full">
          <svg
            viewBox="0 0 300 390"
            className="block h-auto w-full"
            aria-hidden="true"
          >
            <defs>
              <linearGradient
                id={gradientId}
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop
                  offset="0%"
                  stopColor="#C4F1F4"
                  stopOpacity=".48"
                />

                <stop
                  offset="45%"
                  stopColor="#149DDB"
                  stopOpacity=".13"
                />

                <stop
                  offset="100%"
                  stopColor="#16A34A"
                  stopOpacity=".35"
                />
              </linearGradient>

              <radialGradient id={ambientId}>
                <stop
                  offset="0%"
                  stopColor={system.lightColor}
                  stopOpacity=".2"
                />

                <stop
                  offset="100%"
                  stopColor={system.color}
                  stopOpacity="0"
                />
              </radialGradient>

              <filter
                id={glowId}
                x="-100%"
                y="-100%"
                width="300%"
                height="300%"
              >
                <feGaussianBlur
                  stdDeviation="4"
                  result="blur"
                />

                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>

              <pattern
                id={gridId}
                width="10"
                height="10"
                patternUnits="userSpaceOnUse"
              >
                <circle
                  cx="1"
                  cy="1"
                  r=".6"
                  fill="#B9E5E4"
                  opacity=".2"
                />
              </pattern>
            </defs>

            {/* Background illumination */}

            <ellipse
              cx="150"
              cy="190"
              rx="145"
              ry="185"
              fill={`url(#${ambientId})`}
            />

            {/* Symmetrical anatomical scanning field */}
            <g pointerEvents="none" fill="none">
              {[
                { rx: 44, ry: 57, opacity: 0.18 },
                { rx: 66, ry: 86, opacity: 0.15 },
                { rx: 88, ry: 114, opacity: 0.12 },
                { rx: 110, ry: 143, opacity: 0.09 },
                { rx: 132, ry: 172, opacity: 0.06 },
              ].map((ring, index) => (
                <ellipse
                  key={ring.rx}
                  cx="150"
                  cy="190"
                  rx={ring.rx}
                  ry={ring.ry}
                  stroke="#A5E5D0"
                  strokeOpacity={ring.opacity}
                  strokeWidth="0.8"
                  strokeDasharray={index === 1 || index === 3 ? "3 6" : undefined}
                />
              ))}
              <ellipse
                cx="150"
                cy="190"
                rx="140"
                ry="182"
                stroke="#83D6FA"
                strokeOpacity="0.05"
                strokeWidth="0.6"
                strokeDasharray="1 5"
              />
              {/* Faded anatomical reference axes */}
              <path
                d="M150 12 V368 M12 190 H288"
                stroke="#A5E5D0"
                strokeOpacity="0.09"
                strokeWidth="0.6"
                strokeDasharray="3 6"
              />
            </g>

            {Array.from({ length: 12 }).map(
              (_, index) => (
                <path
                  key={index}
                  d={`M15 ${35 + index * 27} H${index % 3 === 0 ? 25 : 20}`}
                  stroke="#A5E5D0"
                  strokeOpacity=".35"
                />
              )
            )}

            {/* Human silhouette */}

            <ellipse
              cx="150"
              cy="43"
              rx="24"
              ry="29"
              fill={`url(#${gradientId})`}
              stroke="#C5F2EB"
              strokeOpacity=".8"
              strokeWidth="1.2"
            />

            <path
              d={bodyPath}
              fill={`url(#${gradientId})`}
              stroke="#B5E9E2"
              strokeOpacity=".8"
              strokeWidth="1.2"
            />

            <path
              d={bodyPath}
              fill={`url(#${gridId})`}
            />

            {/* Anatomical contour details */}

            <g
              fill="none"
              stroke="#B9E8E3"
              strokeOpacity=".28"
              strokeWidth=".8"
            >
              <path d="M150 83 V224" />
              <path d="M115 110 Q150 132 185 110" />
              <path d="M116 139 Q150 155 184 139" />
              <path d="M114 171 Q150 186 186 171" />
              <path d="M111 202 Q150 220 189 202" />
              <path d="M110 103 L88 149 L58 200" />
              <path d="M190 103 L212 149 L242 200" />
              <path d="M127 235 L126 282 L114 342" />
              <path d="M173 235 L174 282 L186 342" />
            </g>

            {/* Cardiovascular system */}

            <g
              className="transition-opacity duration-700 motion-reduce:transition-none"
              opacity={activeIndex === 0 ? 1 : 0}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path
                d={cardiovascularPath}
                stroke="#65C8F5"
                strokeWidth="10"
                strokeOpacity=".12"
                fill="none"
              />

              <path
                d={cardiovascularPath}
                stroke="#65C8F5"
                strokeWidth="1.8"
                fill="none"
                filter={`url(#${glowId})`}
              />

              <path
                d="
                  M151 141
                  C142 132 131 125 136 115
                  C141 106 150 110 153 116
                  C158 106 169 111 169 120
                  C169 130 159 137 151 141Z
                "
                fill="#65C8F5"
                fillOpacity=".65"
                stroke="#D5F5FF"
                filter={`url(#${glowId})`}
              />

              <path
                d="M132 124 H143 L147 115 L153 133 L159 124 H172"
                stroke="white"
                strokeWidth="1.5"
                fill="none"
              />
            </g>

            {/* Musculoskeletal system */}

            <g
              className="transition-opacity duration-700 motion-reduce:transition-none"
              opacity={activeIndex === 1 ? 1 : 0}
            >
              <path
                d={skeletalPath}
                stroke="#9BE6BB"
                strokeWidth="8"
                strokeOpacity=".2"
                strokeLinecap="round"
                fill="none"
              />

              <path
                d={skeletalPath}
                stroke="#9BE6BB"
                strokeWidth="2.5"
                strokeLinecap="round"
                fill="none"
                filter={`url(#${glowId})`}
              />

              {[
                [110, 103],
                [190, 103],
                [88, 149],
                [212, 149],
                [126, 282],
                [174, 282],
              ].map(([x, y], index) => (
                <circle
                  key={index}
                  cx={x}
                  cy={y}
                  r="6"
                  fill="#9BE6BB"
                  fillOpacity=".55"
                  stroke="#D1F7DF"
                />
              ))}

              <g
                fill="#16A34A"
                fillOpacity=".35"
                stroke="#9BE6BB"
                strokeOpacity=".7"
              >
                <path d="M117 226 Q136 218 136 244 L126 270 Q113 254 117 226Z" />
                <path d="M183 226 Q164 218 164 244 L174 270 Q187 254 183 226Z" />
                <path d="M101 110 Q113 101 116 116 L92 148 Q87 130 101 110Z" />
                <path d="M199 110 Q187 101 184 116 L208 148 Q213 130 199 110Z" />
              </g>
            </g>

            {/* Metabolic system */}

            <g
              className="transition-opacity duration-700 motion-reduce:transition-none"
              opacity={activeIndex === 2 ? 1 : 0}
            >
              <ellipse
                cx="150"
                cy="180"
                rx="43"
                ry="47"
                fill="#089B92"
                fillOpacity=".2"
                stroke="#62DED1"
                strokeDasharray="4 5"
              />

              <path
                d="
                  M128 153
                  Q150 142 174 153
                  L178 170
                  Q151 185 124 171Z
                "
                fill="#62DED1"
                fillOpacity=".5"
                stroke="#B5F5E9"
              />

              <path
                d="
                  M137 181
                  C125 191 170 187 162 198
                  C151 210 126 194 135 211
                  Q150 223 168 209
                "
                fill="none"
                stroke="#62DED1"
                strokeWidth="4"
                strokeLinecap="round"
                filter={`url(#${glowId})`}
              />

              {[22, 32, 42].map((r) => (
                <circle
                  key={r}
                  cx="150"
                  cy="182"
                  r={r}
                  fill="none"
                  stroke="#62DED1"
                  strokeOpacity=".35"
                />
              ))}
            </g>

            {/* Neuromotor system */}

            <g
              className="transition-opacity duration-700 motion-reduce:transition-none"
              opacity={activeIndex === 3 ? 1 : 0}
            >
              <path
                d={nervePath}
                fill="none"
                stroke="#80D8F5"
                strokeWidth="7"
                strokeOpacity=".15"
              />

              <path
                d={nervePath}
                fill="none"
                stroke="#80D8F5"
                strokeWidth="1.8"
                strokeDasharray="4 3"
                strokeLinecap="round"
                filter={`url(#${glowId})`}
              />

              {Array.from({ length: 8 }).map(
                (_, index) => (
                  <circle
                    key={index}
                    cx="150"
                    cy={90 + index * 16}
                    r="3"
                    fill="#80D8F5"
                  />
                )
              )}

              <ellipse
                cx="150"
                cy="350"
                rx="82"
                ry="13"
                fill="#149DDB"
                fillOpacity=".1"
                stroke="#80D8F5"
                strokeDasharray="3 5"
              />
            </g>

            {/* Mental wellbeing system */}

            <g
              className="transition-opacity duration-700 motion-reduce:transition-none"
              opacity={activeIndex === 4 ? 1 : 0}
            >
              <path
                d="
                  M150 25
                  C141 16 127 25 128 35
                  C119 43 129 55 137 55
                  C141 64 150 58 150 52
                  C150 58 159 64 163 55
                  C171 55 181 43 172 35
                  C173 25 159 16 150 25Z
                "
                fill="#86DEB6"
                fillOpacity=".5"
                stroke="#C6F7D9"
                filter={`url(#${glowId})`}
              />

              <g
                fill="none"
                stroke="#D6FBE5"
                strokeWidth="1.2"
              >
                <path d="M150 25 V54" />
                <path d="M134 30 Q145 35 137 42" />
                <path d="M166 30 Q155 35 163 42" />
                <path d="M132 46 Q142 43 145 51" />
                <path d="M168 46 Q158 43 155 51" />
              </g>

              {[34, 44, 54].map((r) => (
                <circle
                  key={r}
                  cx="150"
                  cy="43"
                  r={r}
                  stroke="#86DEB6"
                  strokeOpacity=".25"
                  fill="none"
                />
              ))}
            </g>

            {/* Active region illumination */}

            {system.hotspots.map((point, index) => (
              <g key={`${system.id}-${index}`}>
                <circle
                  cx={point.x}
                  cy={point.y}
                  r="24"
                  fill={system.lightColor}
                  opacity=".08"
                />

                <circle
                  cx={point.x}
                  cy={point.y}
                  r="16"
                  fill="none"
                  stroke={system.lightColor}
                  strokeOpacity=".6"
                />

                <circle
                  cx={point.x}
                  cy={point.y}
                  r="4"
                  fill={system.lightColor}
                  filter={`url(#${glowId})`}
                />
              </g>
            ))}

            {/* Holographic platform */}

            {[35, 58, 82, 106].map((radius) => (
              <ellipse
                key={radius}
                cx="150"
                cy="365"
                rx={radius}
                ry={(radius / 10).toFixed(1)}
                fill="none"
                stroke={system.lightColor}
                strokeOpacity=".25"
              />
            ))}
          </svg>

          {/* Accessible interactive hotspots */}

          {hotspotPositions.map((point, index) => {
            const item = healthSystems[index];
            const isActive = activeIndex === index;

            return (
              <button
                key={item.id}
                type="button"
                aria-label={`Explore ${item.title}`}
                aria-pressed={isActive}
                onClick={() => onSelect(index)}
                className="
                  group absolute z-20
                  flex h-9 w-9
                  -translate-x-1/2 -translate-y-1/2
                  items-center justify-center
                  rounded-full
                  outline-none
                  focus-visible:ring-2
                  focus-visible:ring-white
                "
                style={{
                  left: `${(point.x / 300) * 100}%`,
                  top: `${(point.y / 390) * 100}%`,
                }}
              >
                {isActive && (
                  <span
                    className="
                      absolute inset-0 rounded-full
                      opacity-25
                      motion-safe:animate-ping
                    "
                    style={{
                      backgroundColor: item.lightColor,
                    }}
                  />
                )}

                <span
                  className="
                    relative h-3 w-3 rounded-full
                    border-2 border-white/80
                    transition-transform duration-300
                    group-hover:scale-150
                    motion-reduce:transition-none
                  "
                  style={{
                    backgroundColor: item.lightColor,
                    boxShadow: `0 0 14px ${item.lightColor}`,
                    opacity: isActive ? 1 : 0.55,
                  }}
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* Visual footer */}

      <div className="relative z-10 text-center">
        <div className="flex items-center justify-center gap-2">
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{
              backgroundColor: system.lightColor,
            }}
          />

          <span
            className="text-[10px] font-medium uppercase tracking-[0.16em]"
            style={{ color: system.lightColor }}
          >
            {system.subtitle}
          </span>
        </div>

        <p className="mt-2 text-[10px] text-[#A7C6CC]">
          Select a hotspot to explore
        </p>

        <p className="mt-1 text-[9px] text-[#91B3BC]">
          Illustrative anatomy · Not a diagnostic tool
        </p>
      </div>
    </div>
  );
}