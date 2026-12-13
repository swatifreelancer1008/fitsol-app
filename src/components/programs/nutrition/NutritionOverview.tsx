
"use client";

import { useState } from "react";
import Link from "next/link";
import NutritionConditions from "./NutritionConditions";

import {
  Activity,
  Apple,
  ArrowRight,
  ArrowUpRight,
  Bone,
  Check,
  ChevronRight,
  Clock3,
  Fingerprint,
  HeartPulse,
  Pill,
  Plus,
  ShieldCheck,
  SlidersHorizontal,
  Stethoscope,
  Wallet,
} from "lucide-react";
import NutritionIntegratedWellness from "./NutritionIntegratedWellness";

/* =========================================
   PERSONALISATION PILLARS
========================================= */

const pillars = [
  {
    number: "01",
    title: "Your timelines.",
    description:
      "Nutrition that works around your daily schedule, professional commitments and lifestyle.",
    icon: Clock3,
    color: "#0876A5",
    background: "#E5F4FC",
  },
  {
    number: "02",
    title: "Your resources.",
    description:
      "Practical dietary guidance that considers food availability, preferences and resources.",
    icon: Wallet,
    color: "#087F91",
    background: "#E1F5F2",
  },
  {
    number: "03",
    title: "Your limitations.",
    description:
      "Individualised nutritional planning that respects your medical needs and personal circumstances.",
    icon: SlidersHorizontal,
    color: "#168344",
    background: "#E8F7ED",
  },
];

/* =========================================
   MEDICAL CONDITIONS
========================================= */

const conditions = [
  {
    number: "01",
    title: "Metabolic health",
    icon: Activity,
    color: "#149DDB",
    glow: "rgba(20,157,219,0.18)",
    heading: "Nutrition for metabolic health.",
    description:
      "Personalised medical nutrition considers your metabolic health, dietary patterns, activity levels and existing medical treatment to support appropriate nutritional choices.",
    conditions: [
      "Diabetes",
      "Obesity",
      "Metabolic disorders",
    ],
    focus:
      "Individualised dietary planning for metabolic health and sustainable lifestyle habits.",
  },
  {
    number: "02",
    title: "Hormonal health",
    icon: Fingerprint,
    color: "#38C6C0",
    glow: "rgba(56,198,192,0.18)",
    heading: "Nutrition for thyroid health.",
    description:
      "Nutritional requirements can vary with thyroid conditions. Our approach considers individual health needs, dietary habits and prescribed medical care when developing nutritional guidance.",
    conditions: [
      "Hypothyroidism",
      "Hyperthyroidism",
    ],
    focus:
      "Disease-specific nutritional guidance alongside appropriate medical management.",
  },
  {
    number: "03",
    title: "Heart health",
    icon: HeartPulse,
    color: "#56BCE9",
    glow: "rgba(86,188,233,0.18)",
    heading: "Nutrition for cardiovascular health.",
    description:
      "Medical nutrition can complement the management of hypertension through appropriate dietary choices that consider individual health requirements and existing treatment.",
    conditions: [
      "Hypertension",
    ],
    focus:
      "Practical dietary guidance that supports cardiovascular health and healthier everyday habits.",
  },
  {
    number: "04",
    title: "Bone & joint health",
    icon: Bone,
    color: "#86DEB6",
    glow: "rgba(134,222,182,0.18)",
    heading: "Nutrition for stronger foundations.",
    description:
      "Appropriate nutritional intake is an important consideration in bone and joint health. Personalised guidance takes into account your age, medical condition and individual nutritional requirements.",
    conditions: [
      "Osteoporosis",
      "Osteoarthritis",
    ],
    focus:
      "Nutritional considerations that complement bone and joint healthcare.",
  },
  {
    number: "05",
    title: "Nutrient deficiencies",
    icon: Pill,
    color: "#65D69B",
    glow: "rgba(101,214,155,0.18)",
    heading: "Understanding nutrient deficiencies.",
    description:
      "Vitamin and mineral deficiencies require an individualised approach. Medical nutrition considers dietary intake, identified deficiencies and relevant medical recommendations.",
    conditions: [
      "Vitamin deficiencies",
      "Mineral deficiencies",
    ],
    focus:
      "Personalised dietary planning based on individual nutrient requirements.",
  },
];

/* =========================================
   ANIMATED MEDICAL ILLUSTRATION
========================================= */

function MedicalIllustration({
  activeIndex,
}: {
  activeIndex: number;
}) {
  const activeCondition = conditions[activeIndex];

  return (
    <div
      aria-hidden="true"
      className="
        relative isolate mx-auto
        flex aspect-square w-full
        max-w-[220px]
        items-center justify-center

        sm:max-w-[250px]
        lg:max-w-[260px]
        xl:max-w-[300px]
      "
    >
      {/* Dynamic ambient glow */}

      <div
        className="
          pointer-events-none absolute
          inset-[12%] -z-10
          rounded-full blur-[45px]
          transition-colors duration-700
          motion-reduce:transition-none
        "
        style={{
          backgroundColor: activeCondition.glow,
        }}
      />

      {/* Medical orbital illustration */}

      <svg
        viewBox="0 0 300 300"
        fill="none"
        className="
          pointer-events-none absolute
          inset-0 h-full w-full
        "
      >
        <circle
          cx="150"
          cy="150"
          r="143"
          stroke="white"
          strokeOpacity="0.07"
        />

        <circle
          cx="150"
          cy="150"
          r="127"
          stroke="white"
          strokeOpacity="0.16"
          strokeDasharray="2 7"
        />

        <circle
          cx="150"
          cy="150"
          r="108"
          stroke={activeCondition.color}
          strokeOpacity="0.35"
          className="
            transition-colors duration-700
            motion-reduce:transition-none
          "
        />

        <circle
          cx="150"
          cy="150"
          r="88"
          stroke="white"
          strokeOpacity="0.1"
        />

        <ellipse
          cx="150"
          cy="150"
          rx="139"
          ry="59"
          transform="rotate(-35 150 150)"
          stroke={activeCondition.color}
          strokeOpacity="0.18"
          className="
            transition-colors duration-700
          "
        />

        <ellipse
          cx="150"
          cy="150"
          rx="139"
          ry="59"
          transform="rotate(35 150 150)"
          stroke={activeCondition.color}
          strokeOpacity="0.18"
          className="
            transition-colors duration-700
          "
        />

        {/* Orbital nodes */}

        <g
          className="
            origin-center
            motion-safe:animate-[spin_45s_linear_infinite]
          "
        >
          <circle
            cx="150"
            cy="23"
            r="4"
            fill={activeCondition.color}
          />

          <circle
            cx="277"
            cy="150"
            r="3"
            fill="#86DEB6"
          />

          <circle
            cx="150"
            cy="277"
            r="3"
            fill="#149DDB"
          />

          <circle
            cx="23"
            cy="150"
            r="2.5"
            fill="#86DEB6"
          />
        </g>

        {/* Clinical markers */}

        <path
          d="M150 0V13 M150 287V300
             M0 150H13 M287 150H300"
          stroke="white"
          strokeOpacity="0.3"
        />

        <path
          d="M43 43L51 51
             M249 249L257 257
             M43 257L51 249
             M249 51L257 43"
          stroke="white"
          strokeOpacity="0.18"
        />
      </svg>

      {/* Central glass sphere */}

      <div
        className="
          relative isolate flex
          aspect-square w-[57%]
          items-center justify-center
          overflow-hidden rounded-full

          border border-white/20

          bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.16),rgba(255,255,255,0.025)_65%)]

          shadow-[inset_0_0_35px_rgba(255,255,255,0.05),0_15px_40px_rgba(0,0,0,0.12)]
        "
      >
        <div
          className="
            absolute inset-0 -z-10
            rounded-full
            transition-colors duration-700
            motion-reduce:transition-none
          "
          style={{
            backgroundColor: activeCondition.glow,
          }}
        />

        {/* Stable icon crossfade */}

        <div className="relative h-[48%] w-[48%]">
          {conditions.map((condition, index) => {
            const Icon = condition.icon;
            const isActive = activeIndex === index;

            return (
              <Icon
                key={condition.number}
                strokeWidth={1.2}
                className={`
                  absolute inset-0 h-full w-full

                  transition-[opacity,transform]
                  duration-700
                  ease-[cubic-bezier(0.22,1,0.36,1)]
                  motion-reduce:transition-none

                  ${
                    isActive
                      ? "scale-100 rotate-0 opacity-100"
                      : "scale-75 -rotate-12 opacity-0"
                  }
                `}
                style={{
                  color: condition.color,
                  filter:
                    "drop-shadow(0 0 14px currentColor)",
                }}
              />
            );
          })}
        </div>
      </div>

      {/* Floating medical label */}

      <div
        className="
          absolute bottom-[2%] left-1/2
          -translate-x-1/2
          whitespace-nowrap rounded-full

          border border-white/15
          bg-[#103C40]/90

          px-3 py-1.5
          text-[9px] font-medium
          uppercase tracking-[0.15em]
          text-[#A5E5D0]

          backdrop-blur-md
        "
      >
        Medical nutrition / {activeCondition.number}
      </div>
    </div>
  );
}

/* =========================================
   MAIN NUTRITION OVERVIEW
========================================= */

export default function NutritionOverview() {
  const [activeIndex, setActiveIndex] = useState(0);

  const activeCondition = conditions[activeIndex];

  return (
    <section
      id="nutrition-overview"
      aria-labelledby="nutrition-overview-heading"
      className="
        relative isolate overflow-hidden
        scroll-mt-28
        bg-[#f5f3eb]
      "
    >
      {/* ===================================
          SEAMLESS SECTION BACKGROUND
      ==================================== */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          inset-0 -z-10 overflow-hidden
        "
      >
        {/* Base gradient */}

        <div
          className="
            absolute inset-0

            bg-[linear-gradient(180deg,#f5f3eb_0%,#f3f5ef_50%,#f4f6f0_100%)]
          "
        />

        {/* Blue ambient light */}

        <div
          className="
            absolute -left-48 top-[18%]
            h-[500px] w-[500px]
            rounded-full
            bg-[#149DDB]/[0.045]
            blur-[130px]
          "
        />

        {/* Green ambient light */}

        <div
          className="
            absolute -right-48 top-[25%]
            h-[550px] w-[550px]
            rounded-full
            bg-[#16A34A]/[0.055]
            blur-[140px]
          "
        />

        {/* Exact hero transition */}

        <div
          className="
            absolute inset-x-0 top-0
            h-[100px] sm:h-[140px]

            bg-[linear-gradient(to_bottom,#f5f3eb_0%,transparent_100%)]
          "
        />

        {/* Next section transition */}

        <div
          className="
            absolute inset-x-0 bottom-0
            h-[100px] sm:h-[140px]

            bg-[linear-gradient(to_top,#f4f6f0_0%,transparent_100%)]
          "
        />
      </div>

      {/* ===================================
          SHARED FITSOL CONTAINER
      ==================================== */}

      <div
        className="
          relative mx-auto w-full
          max-w-[1600px]

          px-5 sm:px-10 lg:px-16 xl:px-[6%]

          pb-8 pt-7
          sm:pb-10 sm:pt-9
          lg:pb-14 lg:pt-12
        "
      >
        {/* =================================
            01 — EDITORIAL INTRODUCTION
        ================================== */}

        <div
          className="
            grid items-center gap-5

            md:grid-cols-[1fr_1fr]
            md:gap-8

            lg:grid-cols-[1.05fr_0.95fr]
            lg:gap-14
            xl:gap-20
          "
        >
          {/* Left — Heading */}

          <div>
            <div
              className="
                mb-4 flex items-center
                gap-2.5 sm:gap-3
              "
            >
              <span
                aria-hidden="true"
                className="
                  h-[2px] w-7 shrink-0
                  sm:w-9

                  bg-[linear-gradient(90deg,#149DDB,#089B92,#16A34A)]
                "
              />

              <span
                className="
                  text-[9px] font-semibold
                  uppercase tracking-[0.15em]
                  text-[#087F91]

                  sm:text-[10px]
                  lg:text-[11px]
                "
              >
                FitSol Medical Nutrition Program
              </span>
            </div>

            <h2
              id="nutrition-overview-heading"
              className="
                text-[38px] font-medium
                leading-[1.04]
                tracking-[-0.055em]
                text-[#10475D]

                sm:text-[46px]
                md:text-[42px]
                lg:text-[54px]
                xl:text-[64px]
                2xl:text-[70px]
              "
            >
              Beyond diet.

              <span
                className="
                  mt-1 block
                  font-serif font-normal italic
                  tracking-[-0.045em]

                  bg-[linear-gradient(110deg,#0876A5_0%,#089B92_48%,#168344_100%)]
                  bg-clip-text text-transparent
                "
              >
                Towards better health.
              </span>
            </h2>

            <div
              className="
                mt-5 flex items-center
                gap-3
              "
            >
              <div
                className="
                  flex h-10 w-10 shrink-0
                  items-center justify-center
                  rounded-full

                  border border-[#087F91]/15
                  bg-[#E1F5F2]
                  text-[#087F91]
                "
              >
                <Stethoscope
                  size={19}
                  strokeWidth={1.6}
                />
              </div>

              <div>
                <p
                  className="
                    text-[12px] font-semibold
                    text-[#10475D]
                    sm:text-[13px]
                  "
                >
                  Nutrition with a medical perspective.
                </p>

                <p
                  className="
                    mt-0.5 text-[11px]
                    text-[#587C89]
                  "
                >
                  Individual needs. Personalised care.
                </p>
              </div>
            </div>
          </div>

          {/* Right — Original FMNP content */}

          <div
            className="
              md:border-l
              md:border-[#10475D]/10
              md:pl-7
              lg:pl-9
              xl:pl-12
            "
          >
            <p
              className="
                text-[14px] leading-[1.85]
                text-[#456A76]
                lg:text-[15px]
              "
            >
              Modern lifestyles, reduced physical
              activity and irregular dietary patterns
              have increased the need for personalised
              nutrition across all age groups and
              working profiles.
            </p>

            <p
              className="
                mt-3 text-[14px]
                leading-[1.85]
                text-[#456A76]
                lg:text-[15px]
              "
            >
              At{" "}
              <strong
                className="
                  font-semibold text-[#10475D]
                "
              >
                FitSol, our Medical Nutrition Program
                (FMNP) in South Delhi
              </strong>{" "}
              takes a medical approach to nutrition,
              focusing on individual health needs,
              lifestyle conditions and disease-specific
              dietary guidance.
            </p>

            <p
              className="
                mt-3 text-[14px]
                leading-[1.85]
                text-[#456A76]
                lg:text-[15px]
              "
            >
              Rather than a standardised diet plan,
              our approach considers your medical
              requirements and everyday circumstances
              to support sustainable nutritional
              well-being.
            </p>
          </div>
        </div>

                
                
        {/* =========================================
            02 — PERSONALISATION PILLARS
            COMPACT DARK EDITORIAL CARDS
        ========================================= */}

        <div
        className="
            mt-6 grid grid-cols-1
            items-stretch gap-3

            sm:mt-7 sm:grid-cols-3
            sm:gap-3

            lg:mt-8 lg:gap-4
            xl:gap-5
        "
        >
        {pillars.map((pillar, index) => {
            const Icon = pillar.icon;

            const themes = [
            {
                background:
                "linear-gradient(135deg,#092C36 0%,#0D3C4D 55%,#10475D 100%)",
                accent: "#65C8F5",
                glow: "rgba(20,157,219,0.20)",
                border: "rgba(101,200,245,0.20)",
                label: "Time & lifestyle",
            },
            {
                background:
                "linear-gradient(135deg,#092F35 0%,#0D403F 55%,#0C514D 100%)",
                accent: "#62DED1",
                glow: "rgba(8,155,146,0.22)",
                border: "rgba(98,222,209,0.20)",
                label: "Practical nutrition",
            },
            {
                background:
                "linear-gradient(135deg,#10352D 0%,#124536 55%,#14543C 100%)",
                accent: "#9BE6BB",
                glow: "rgba(22,163,74,0.22)",
                border: "rgba(155,230,187,0.20)",
                label: "Individual health",
            },
            ];

            const theme = themes[index % themes.length]!;

            return (
            <article
                key={pillar.number}
                className="
                group relative isolate
                flex h-full min-w-0
                overflow-hidden

                rounded-[18px] border
                p-4

                sm:rounded-[20px] sm:p-4
                lg:p-5
                xl:rounded-[22px] xl:p-5

                shadow-[0_8px_24px_rgba(9,44,54,0.09)]

                transition-[transform,box-shadow]
                duration-500
                ease-[cubic-bezier(0.22,1,0.36,1)]

                hover:shadow-[0_14px_35px_rgba(9,44,54,0.16)]
                motion-safe:hover:-translate-y-0.5
                motion-reduce:transition-none
                "
                style={{
                background: theme.background,
                borderColor: theme.border,
                }}
            >
                {/* =================================
                    DECORATIVE BACKGROUND
                ================================== */}

                <div
                aria-hidden="true"
                className="
                    pointer-events-none absolute
                    inset-0 -z-10 overflow-hidden
                "
                >
                {/* Ambient glow */}

                <div
                    className="
                    absolute -right-16 -top-20
                    h-[220px] w-[220px]
                    rounded-full blur-[55px]

                    opacity-70

                    transition-[opacity,transform]
                    duration-700

                    group-hover:opacity-100
                    motion-safe:group-hover:scale-125
                    motion-reduce:transition-none
                    "
                    style={{
                    backgroundColor: theme.glow,
                    }}
                />

                {/* Subtle orbital pattern */}

                <svg
                    viewBox="0 0 240 240"
                    fill="none"
                    className="
                    absolute -right-24 -top-24
                    h-[240px] w-[240px]

                    opacity-[0.12]

                    transition-transform duration-1000
                    motion-safe:group-hover:scale-110
                    motion-reduce:transition-none
                    "
                    style={{
                    color: theme.accent,
                    }}
                >
                    {Array.from({ length: 7 }).map(
                    (_, orbitIndex) => (
                        <circle
                        key={orbitIndex}
                        cx="120"
                        cy="120"
                        r={30 + orbitIndex * 14}
                        stroke="currentColor"
                        strokeWidth="0.8"
                        />
                    )
                    )}
                </svg>

                {/* Oversized background number */}

                <span
                    className="
                    absolute -bottom-5 -right-1
                    select-none

                    text-[100px] font-semibold
                    leading-none tracking-[-0.09em]
                    text-white/[0.045]

                    lg:text-[115px]
                    xl:text-[130px]

                    transition-[color,transform]
                    duration-700

                    group-hover:text-white/[0.075]
                    motion-safe:group-hover:-translate-x-1
                    motion-reduce:transition-none
                    "
                >
                    {pillar.number}
                </span>
                </div>

                {/* =================================
                    TOP ILLUMINATED EDGE
                ================================== */}

                <span
                aria-hidden="true"
                className="
                    absolute inset-x-0 top-0
                    h-[1px] opacity-70

                    transition-opacity duration-500
                    group-hover:opacity-100
                "
                style={{
                    background: `linear-gradient(
                    90deg,
                    transparent,
                    ${theme.accent},
                    transparent
                    )`,
                }}
                />

                {/* =================================
                    COMPACT CONTENT LAYOUT
                ================================== */}

                <div
                className="
                    flex w-full min-w-0
                    items-start gap-3

                    sm:flex-col sm:gap-3

                    lg:flex-row lg:gap-3
                    xl:gap-4
                "
                >
                {/* ===============================
                    COMPACT ICON SPHERE
                ================================ */}

                <div
                    className="
                    relative flex shrink-0
                    items-center justify-center

                    h-[58px] w-[58px]

                    sm:h-[54px] sm:w-[54px]
                    lg:h-[58px] lg:w-[58px]
                    xl:h-[66px] xl:w-[66px]
                    "
                >
                    {/* Icon glow */}

                    <div
                    aria-hidden="true"
                    className="
                        absolute inset-1
                        rounded-full blur-[15px]

                        transition-transform duration-700
                        motion-safe:group-hover:scale-125
                        motion-reduce:transition-none
                    "
                    style={{
                        backgroundColor: theme.glow,
                    }}
                    />

                    {/* Outer orbital ring */}

                    <div
                    aria-hidden="true"
                    className="
                        absolute inset-0
                        rounded-full border border-dashed

                        transition-transform duration-1000

                        motion-safe:group-hover:rotate-45
                        motion-reduce:transition-none
                    "
                    style={{
                        borderColor: theme.border,
                    }}
                    >
                    <span
                        className="
                        absolute right-[9%] top-[10%]
                        h-1 w-1 rounded-full
                        "
                        style={{
                        backgroundColor: theme.accent,
                        boxShadow: `0 0 8px ${theme.accent}`,
                        }}
                    />
                    </div>

                    {/* Inner glass surface */}

                    <div
                    className="
                        relative flex
                        h-[76%] w-[76%]
                        items-center justify-center
                        rounded-full border

                        bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.16),rgba(255,255,255,0.025)_75%)]

                        shadow-[inset_0_0_12px_rgba(255,255,255,0.06),0_5px_15px_rgba(0,0,0,0.12)]

                        transition-transform duration-500

                        motion-safe:group-hover:scale-105
                        motion-reduce:transition-none
                    "
                    style={{
                        borderColor: theme.border,
                        color: theme.accent,
                    }}
                    >
                    <Icon
                        aria-hidden="true"
                        strokeWidth={1.5}
                        className="
                        h-[22px] w-[22px]

                        lg:h-[24px] lg:w-[24px]
                        xl:h-[27px] xl:w-[27px]
                        "
                    />
                    </div>
                </div>

                {/* ===============================
                    TEXT CONTENT
                ================================ */}

                <div className="min-w-0 flex-1">
                    {/* Category label */}

                    <div
                    className="
                        mb-1.5 flex items-center
                        gap-1.5
                    "
                    >
                    <span
                        aria-hidden="true"
                        className="
                        h-px w-3 shrink-0
                        "
                        style={{
                        backgroundColor: theme.accent,
                        }}
                    />

                    <span
                        className="
                        text-[8px] font-semibold
                        uppercase tracking-[0.13em]

                        xl:text-[9px]
                        "
                        style={{
                        color: theme.accent,
                        }}
                    >
                        {theme.label}
                    </span>
                    </div>

                    {/* Card heading */}

                    <h3
                    className="
                        text-[22px] font-medium
                        leading-[1.15]
                        tracking-[-0.04em]
                        text-white

                        sm:text-[21px]
                        lg:text-[22px]
                        xl:text-[25px]
                        2xl:text-[27px]
                    "
                    >
                    {pillar.title}
                    </h3>

                    {/* Card description */}

                    <p
                    className="
                        mt-2 text-[12px]
                        leading-[1.7]
                        text-[#C6DEDC]

                        xl:text-[13px]
                    "
                    >
                    {pillar.description}
                    </p>

                    {/* Minimal decorative accent */}

                    <div
                    aria-hidden="true"
                    className="
                        mt-3 h-px w-10
                        origin-left rounded-full

                        opacity-50

                        transition-[transform,opacity]
                        duration-700

                        group-hover:opacity-100
                        motion-safe:group-hover:scale-x-150
                        motion-reduce:transition-none
                    "
                    style={{
                        background: `linear-gradient(
                        90deg,
                        ${theme.accent},
                        transparent
                        )`,
                    }}
                    />
                </div>
                </div>

                {/* =================================
                    BOTTOM HOVER ACCENT
                ================================== */}

                <span
                aria-hidden="true"
                className="
                    absolute inset-x-0 bottom-0
                    h-[2px] origin-left scale-x-0

                    transition-transform duration-700
                    ease-[cubic-bezier(0.22,1,0.36,1)]

                    motion-safe:group-hover:scale-x-100
                "
                style={{
                    background: `linear-gradient(
                    90deg,
                    ${theme.accent},
                    transparent
                    )`,
                }}
                />
            </article>
            );
        })}
        </div>



        <NutritionConditions />
        <NutritionIntegratedWellness/>

        
      </div>
    </section>
  );
}
