
"use client";

import { useState } from "react";
import Image from "next/image";

import {
  Activity,
  Fingerprint,
  HeartPulse,
  Bone,
  Pill,
  ArrowLeft,
  ArrowRight,
  Check,
  ShieldCheck,
} from "lucide-react";

/* =========================================
   MEDICAL CONDITIONS DATA
========================================= */

const conditions = [
  {
    number: "01",
    title: "Metabolic health",
    icon: Activity,
    color: "#149DDB",
    image: "/programs/metabolic-health.png",
    heading: "A healthier metabolic balance.",
    description:
      "Individualised nutritional guidance that considers your metabolic health, dietary patterns, activity levels and existing medical treatment.",
    conditions: [
      "Diabetes",
      "Obesity",
      "Metabolic disorders",
    ],
    focus:
      "Personalised dietary planning and sustainable eating habits.",
  },
  {
    number: "02",
    title: "Thyroid health",
    icon: Fingerprint,
    color: "#089B92",
    image: "/programs/thyroid-health.png",
    heading: "Nutrition for your thyroid health.",
    description:
      "Nutritional guidance that considers your thyroid condition, individual requirements, dietary preferences and prescribed medical care.",
    conditions: [
      "Hypothyroidism",
      "Hyperthyroidism",
    ],
    focus:
      "Disease-specific dietary guidance alongside appropriate medical management.",
  },
  {
    number: "03",
    title: "Heart health",
    icon: HeartPulse,
    color: "#149DDB",
    image: "/programs/heart-health.png",
    heading: "Nourish a healthier heart.",
    description:
      "Appropriate dietary choices that complement cardiovascular healthcare and consider your individual medical needs and everyday eating habits.",
    conditions: [
      "Hypertension",
    ],
    focus:
      "Heart-conscious nutritional choices and sustainable lifestyle habits.",
  },
  {
    number: "04",
    title: "Bone & joint health",
    icon: Bone,
    color: "#16A34A",
    image: "/programs/bone-joint-health.png",
    heading: "Nourishment for stronger foundations.",
    description:
      "Personalised nutritional guidance that considers your bone health, joint health, age and individual dietary requirements.",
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
    color: "#16A34A",
    image: "/programs/nutrient-deficiencies.png",
    heading: "Give your body what it needs.",
    description:
      "An individualised approach that considers dietary intake, identified vitamin and mineral deficiencies and relevant medical recommendations.",
    conditions: [
      "Vitamin deficiencies",
      "Mineral deficiencies",
    ],
    focus:
      "Personalised dietary planning based on individual nutrient requirements.",
  },
];

/* =========================================
   MEDICAL CONDITIONS EXPLORER
========================================= */

export default function NutritionConditions() {
  const [activeIndex, setActiveIndex] = useState(0);

  const activeCondition = conditions[activeIndex]!;

  const nextCondition = () => {
    setActiveIndex(
      (previous) => (previous + 1) % conditions.length
    );
  };

  const previousCondition = () => {
    setActiveIndex(
      (previous) =>
        (previous - 1 + conditions.length) %
        conditions.length
    );
  };

  return (
    <div
      className="
        relative isolate mt-7
        overflow-hidden

        rounded-[22px]
        border border-[#D5E3DC]

        bg-[linear-gradient(135deg,#F8FAF6_0%,#F1F9F7_48%,#EAF4EC_100%)]

        p-4 sm:mt-9 sm:p-6
        lg:mt-10 lg:p-8
        xl:p-10

        sm:rounded-[26px]
        lg:rounded-[30px]
      "
    >
      {/* ===================================
          AMBIENT BACKGROUND
      ==================================== */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          inset-0 -z-10 overflow-hidden
        "
      >
        <div
          className="
            absolute -left-40 -top-40
            h-[450px] w-[450px]
            rounded-full bg-[#149DDB]/[0.055]
            blur-[110px]
          "
        />

        <div
          className="
            absolute -bottom-40 -right-40
            h-[500px] w-[500px]
            rounded-full bg-[#16A34A]/[0.07]
            blur-[120px]
          "
        />

        <svg
          viewBox="0 0 500 500"
          fill="none"
          className="
            absolute -right-48 -top-48
            h-[500px] w-[500px]
            text-[#087F91]/[0.055]
          "
        >
          {Array.from({ length: 12 }).map(
            (_, index) => (
              <circle
                key={index}
                cx="250"
                cy="250"
                r={40 + index * 18}
                stroke="currentColor"
              />
            )
          )}
        </svg>
      </div>

      {/* ===================================
          01 — EDITORIAL HEADER
      ==================================== */}

      <div
        className="
          grid items-end gap-4

          md:grid-cols-[1.15fr_0.85fr]
          md:gap-8
          lg:gap-12
          xl:gap-16
        "
      >
        <div>
          <div
            className="
              mb-3 flex items-center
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
              "
            >
              Disease-specific medical nutrition
            </span>
          </div>

          <h3
            className="
              text-[30px] font-medium
              leading-[1.08]
              tracking-[-0.05em]
              text-[#10475D]

              sm:text-[38px]
              md:text-[34px]
              lg:text-[44px]
              xl:text-[52px]
            "
          >
            Every condition is different.

            <span
              className="
                mt-1 block
                font-serif font-normal italic
                tracking-[-0.04em]

                bg-[linear-gradient(110deg,#0876A5_0%,#089B92_48%,#168344_100%)]
                bg-clip-text text-transparent
              "
            >
              So is your nutrition.
            </span>
          </h3>
        </div>

        <p
          className="
            max-w-[480px]
            text-[13px] leading-[1.85]
            text-[#456A76]

            lg:text-[14px]
            xl:text-[15px]
          "
        >
          Different medical conditions require
          different nutritional considerations.
          FitSol&apos;s Medical Nutrition Program
          focuses on personalised, disease-specific
          dietary guidance that complements
          existing medical treatment.
        </p>
      </div>

      {/* ===================================
          02 — HORIZONTAL CONDITION NAVIGATOR
      ==================================== */}

      <div className="mt-7 sm:mt-8 lg:mt-10">
        <div
          className="
            mb-4 flex items-center
            justify-between gap-3
          "
        >
          <p
            className="
              text-[9px] font-semibold
              uppercase tracking-[0.15em]
              text-[#087F91]
              sm:text-[10px]
            "
          >
            Explore medical conditions
          </p>

          <span
            className="
              hidden text-[11px]
              text-[#587C89]
              sm:block
            "
          >
            Select a health concern
          </span>
        </div>

        <div
          role="group"
          aria-label="Medical nutrition conditions"
          className="
            relative grid
            grid-cols-3 gap-x-2 gap-y-4

            sm:grid-cols-5 sm:gap-0
          "
        >
          {/* Desktop continuous baseline */}

          <div
            aria-hidden="true"
            className="
              absolute inset-x-0 bottom-0
              hidden h-[2px]
              rounded-full bg-[#D2E2DB]
              sm:block
            "
          />

          {/* Animated sliding indicator */}

          <div
            aria-hidden="true"
            className="
              absolute bottom-0 left-0
              hidden h-[3px] w-1/5
              rounded-full

              bg-[linear-gradient(90deg,#149DDB,#089B92,#16A34A)]

              transition-transform
              duration-700
              ease-[cubic-bezier(0.22,1,0.36,1)]

              motion-reduce:transition-none
              sm:block
            "
            style={{
              transform: `translateX(${activeIndex * 100}%)`,
            }}
          />

          {conditions.map((condition, index) => {
            const Icon = condition.icon;
            const isActive = activeIndex === index;

            return (
              <button
                key={condition.number}
                type="button"
                aria-pressed={isActive}
                aria-controls="nutrition-condition-panel"
                onClick={() => setActiveIndex(index)}
                className="
                  group relative flex min-w-0
                  cursor-pointer flex-col
                  items-center justify-start
                  gap-2 px-1 pb-3 text-center

                  sm:gap-3 sm:px-2 sm:pb-5
                  lg:pb-6

                  focus-visible:outline-2
                  focus-visible:outline-offset-4
                  focus-visible:outline-[#087F91]
                "
              >
                {/* Icon sphere */}

                <span
                  className={`
                    relative isolate flex
                    h-[48px] w-[48px]
                    shrink-0 items-center
                    justify-center
                    overflow-hidden rounded-full
                    border

                    sm:h-[56px] sm:w-[56px]
                    lg:h-[66px] lg:w-[66px]

                    transition-[background-color,border-color,color,box-shadow,transform]
                    duration-500
                    ease-[cubic-bezier(0.22,1,0.36,1)]

                    motion-reduce:transition-none
                    motion-safe:group-hover:-translate-y-1

                    ${
                      isActive
                        ? "border-transparent bg-[#087F91] text-white shadow-[0_8px_24px_rgba(8,127,145,0.22)]"
                        : "border-[#D1E3DB] bg-white/80 text-[#087F91]"
                    }
                  `}
                >
                  {/* Brand gradient crossfade */}

                  <span
                    aria-hidden="true"
                    className={`
                      absolute inset-0 -z-10

                      bg-[linear-gradient(135deg,#149DDB_0%,#089B92_50%,#16A34A_100%)]

                      transition-opacity duration-500

                      ${
                        isActive
                          ? "opacity-100"
                          : "opacity-0"
                      }
                    `}
                  />

                  <Icon
                    strokeWidth={1.5}
                    className="
                      h-[22px] w-[22px]
                      sm:h-[25px] sm:w-[25px]
                      lg:h-[29px] lg:w-[29px]
                    "
                  />
                </span>

                <span
                  className={`
                    text-[11px]
                    leading-snug
                    transition-colors duration-300

                    sm:text-[12px]
                    lg:text-[14px]

                    ${
                      isActive
                        ? "font-semibold text-[#10475D]"
                        : "font-medium text-[#587C89]"
                    }
                  `}
                >
                  {condition.title}
                </span>

                {/* Mobile active indicator */}

                <span
                  aria-hidden="true"
                  className={`
                    absolute inset-x-2 bottom-0
                    h-[2px] rounded-full
                    transition-colors duration-500

                    sm:hidden

                    ${
                      isActive
                        ? "bg-[#089B92]"
                        : "bg-[#D5E3DC]"
                    }
                  `}
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* ===================================
          03 — EDITORIAL CONTENT PANEL
      ==================================== */}

      <div
        id="nutrition-condition-panel"
        className="
          relative isolate mt-5
          grid min-w-0 overflow-hidden

          rounded-[18px]
          border border-[#D5E3DC]
          bg-white

          shadow-[0_12px_40px_rgba(16,71,93,0.055)]

          sm:mt-6 sm:rounded-[22px]

          md:grid-cols-[0.9fr_1.1fr]

          lg:grid-cols-[0.95fr_1.05fr]
          lg:rounded-[24px]
        "
      >
        {/* ===============================
            LEFT — IMMERSIVE PHOTOGRAPHY
        ================================ */}

        <div
          className="
            group relative isolate
            min-w-0 overflow-hidden

            aspect-[1.6/1]
            bg-[#10483C]

            sm:aspect-[2/1]

            md:aspect-auto
            md:min-h-[370px]

            lg:min-h-[360px]
            xl:min-h-[390px]
          "
        >
          {/* Stable image crossfade */}

          {conditions.map((condition, index) => {
            const isActive = activeIndex === index;

            return (
              <div
                key={condition.number}
                aria-hidden={!isActive}
                className={`
                  absolute inset-0

                  transition-[opacity,transform]
                  duration-[1000ms]
                  ease-[cubic-bezier(0.22,1,0.36,1)]

                  motion-reduce:transition-none

                  ${
                    isActive
                      ? "z-10 scale-100 opacity-100"
                      : "z-0 scale-[1.06] opacity-0"
                  }
                `}
              >
                <Image
                  src={condition.image}
                  alt={`${condition.title} — illustrative nutritious food composition`}
                  fill
                  sizes="
                    (max-width: 767px) 100vw,
                    45vw
                  "
                  className="
                    object-cover object-center

                    transition-transform
                    duration-[1500ms]

                    motion-safe:group-hover:scale-[1.035]
                    motion-reduce:transition-none
                  "
                />
              </div>
            );
          })}

          {/* Photographic gradient overlay */}

          <div
            aria-hidden="true"
            className="
              absolute inset-0 z-20

              bg-[linear-gradient(180deg,rgba(5,39,49,0.3)_0%,transparent_35%,rgba(5,39,49,0.12)_55%,rgba(5,39,49,0.85)_100%)]
            "
          />

          {/* Clinical index */}

          <div
            className="
              absolute left-4 top-4 z-30
              flex items-center gap-2

              rounded-full
              border border-white/30
              bg-black/15

              px-3 py-2
              backdrop-blur-md

              sm:left-6 sm:top-6
            "
          >
            <span
              className="
                h-1.5 w-1.5 rounded-full
                bg-[#86DEB6]
              "
            />

            <span
              className="
                text-[9px] font-medium
                uppercase tracking-[0.14em]
                text-white
              "
            >
              Clinical focus / {activeCondition.number}
            </span>
          </div>

          {/* Large editorial caption */}

          <div
            className="
              absolute inset-x-0 bottom-0
              z-30 p-5 sm:p-6
              lg:p-8
            "
          >
            <p
              className="
                text-[9px] font-medium
                uppercase tracking-[0.2em]
                text-[#C2E9D6]
              "
            >
              FitSol Medical Nutrition
            </p>

            <p
              className="
                mt-2 font-serif
                text-[29px] italic
                leading-tight text-white

                sm:text-[36px]
                lg:text-[42px]
              "
            >
              Food with purpose.
            </p>

            <div
              className="
                mt-3 h-[2px] w-12
                rounded-full
                bg-[#86DEB6]
              "
            />
          </div>
        </div>

        {/* ===============================
            RIGHT — CLINICAL INFORMATION
        ================================ */}

        <div
          className="
            relative isolate flex
            min-w-0 flex-col justify-center
            overflow-hidden

            p-5 sm:p-7
            lg:p-8 xl:p-10
          "
        >
          {/* Large decorative condition number */}

          <div
            aria-hidden="true"
            className="
              pointer-events-none absolute
              -right-1 -top-8 -z-10

              select-none
              text-[140px] font-semibold
              leading-none tracking-[-0.08em]
              text-[#087F91]/[0.035]

              sm:text-[180px]
              lg:text-[210px]
            "
          >
            {activeCondition.number}
          </div>

          {/* Stable content grid */}

          <div className="grid min-w-0">
            {conditions.map((condition, index) => {
              const Icon = condition.icon;
              const isActive = activeIndex === index;

              return (
                <article
                  key={condition.number}
                  aria-hidden={!isActive}
                  className={`
                    col-start-1 row-start-1
                    min-w-0 self-center

                    transition-[opacity,transform,visibility]
                    duration-500
                    ease-[cubic-bezier(0.22,1,0.36,1)]

                    motion-reduce:transition-none

                    ${
                      isActive
                        ? "visible z-10 translate-y-0 opacity-100"
                        : "invisible pointer-events-none translate-y-3 opacity-0"
                    }
                  `}
                >
                  {/* Category label */}

                  <div
                    className="
                      flex items-center gap-2.5
                    "
                  >
                    <span
                      className="
                        flex h-9 w-9 shrink-0
                        items-center justify-center
                        rounded-full
                        bg-[#E1F5F2]
                        text-[#087F91]
                      "
                    >
                      <Icon
                        size={18}
                        strokeWidth={1.6}
                      />
                    </span>

                    <span
                      className="
                        text-[10px] font-semibold
                        uppercase tracking-[0.14em]
                        text-[#087F91]
                      "
                    >
                      {condition.title}
                    </span>
                  </div>

                  <h4
                    className="
                      mt-4 text-[29px]
                      font-medium leading-[1.12]
                      tracking-[-0.045em]
                      text-[#10475D]

                      sm:text-[34px]
                      md:text-[30px]
                      lg:text-[36px]
                      xl:text-[42px]
                    "
                  >
                    {condition.heading}
                  </h4>

                  <p
                    className="
                      mt-3 text-[13px]
                      leading-[1.85]
                      text-[#456A76]

                      lg:text-[14px]
                    "
                  >
                    {condition.description}
                  </p>

                  {/* Condition list */}

                  <div
                    className="
                      mt-5 border-y
                      border-[#DCE8E1]
                      py-4
                    "
                  >
                    <p
                      className="
                        mb-3 text-[9px]
                        font-semibold uppercase
                        tracking-[0.15em]
                        text-[#087F91]
                      "
                    >
                      Medical conditions
                    </p>

                    <ul
                      className="
                        grid grid-cols-1 gap-2.5
                        sm:grid-cols-2
                        md:grid-cols-1
                        xl:grid-cols-2
                      "
                    >
                      {condition.conditions.map(
                        (item, itemIndex) => (
                          <li
                            key={item}
                            className={`
                              flex items-center gap-2
                              text-[12px] font-medium
                              leading-relaxed
                              text-[#10475D]

                              transition-[opacity,transform]
                              duration-500
                              motion-reduce:transition-none

                              ${
                                isActive
                                  ? "translate-x-0 opacity-100"
                                  : "translate-x-2 opacity-0"
                              }
                            `}
                            style={{
                              transitionDelay: isActive
                                ? `${itemIndex * 70}ms`
                                : "0ms",
                            }}
                          >
                            <span
                              className="
                                flex h-5 w-5 shrink-0
                                items-center
                                justify-center
                                rounded-full
                                bg-[#E8F7ED]
                                text-[#168344]
                              "
                            >
                              <Check
                                size={12}
                                strokeWidth={2}
                              />
                            </span>

                            {item}
                          </li>
                        )
                      )}
                    </ul>
                  </div>

                  {/* Nutritional focus */}

                  <div className="mt-4">
                    <p
                      className="
                        text-[9px] font-semibold
                        uppercase tracking-[0.15em]
                        text-[#087F91]
                      "
                    >
                      Nutritional focus
                    </p>

                    <p
                      className="
                        mt-1.5 text-[12px]
                        leading-[1.75]
                        text-[#456A76]

                        lg:text-[13px]
                      "
                    >
                      {condition.focus}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>

          <span
            aria-live="polite"
            className="sr-only"
          >
            {activeCondition.heading}
          </span>
        </div>
      </div>

      {/* ===================================
          04 — EDITORIAL NAVIGATION
      ==================================== */}

      <div
        className="
          mt-4 flex items-center
          justify-between gap-4
          sm:mt-5
        "
      >
        {/* Progress counter */}

        <div className="flex items-center gap-3">
          <div className="flex items-baseline gap-1.5">
            <span
              className="
                text-[25px] font-medium
                leading-none tabular-nums
                tracking-[-0.05em]
                text-[#10475D]

                sm:text-[30px]
              "
            >
              {activeCondition.number}
            </span>

            <span
              className="
                text-[11px] tabular-nums
                text-[#91ADA8]
              "
            >
              / 05
            </span>
          </div>

          <div
            aria-hidden="true"
            className="
              h-[3px] w-16 overflow-hidden
              rounded-full bg-[#D5E3DC]

              sm:w-24 lg:w-32
            "
          >
            <div
              className="
                h-full rounded-full

                bg-[linear-gradient(90deg,#149DDB,#089B92,#16A34A)]

                transition-[width] duration-700
                ease-[cubic-bezier(0.22,1,0.36,1)]

                motion-reduce:transition-none
              "
              style={{
                width: `${
                  ((activeIndex + 1) /
                    conditions.length) *
                  100
                }%`,
              }}
            />
          </div>
        </div>

        {/* Navigation arrows */}

        <div className="flex items-center gap-2">
          <span
            className="
              mr-2 hidden text-[11px]
              text-[#587C89] sm:block
            "
          >
            Explore conditions
          </span>

          <button
            type="button"
            aria-label="Previous medical condition"
            onClick={previousCondition}
            className="
              group flex h-10 w-10
              cursor-pointer items-center
              justify-center rounded-full

              border border-[#087F91]/25
              bg-white/60 text-[#087F91]

              transition-colors duration-300
              hover:border-[#10475D]
              hover:bg-[#10475D]
              hover:text-white

              focus-visible:outline-2
              focus-visible:outline-offset-3
              focus-visible:outline-[#087F91]

              sm:h-11 sm:w-11
            "
          >
            <ArrowLeft
              size={18}
              strokeWidth={1.6}
              className="
                transition-transform duration-300
                motion-safe:group-hover:-translate-x-0.5
              "
            />
          </button>

          <button
            type="button"
            aria-label="Next medical condition"
            onClick={nextCondition}
            className="
              group flex h-10 w-10
              cursor-pointer items-center
              justify-center rounded-full

              bg-[#10475D] text-white

              transition-colors duration-300
              hover:bg-[#087F91]

              focus-visible:outline-2
              focus-visible:outline-offset-3
              focus-visible:outline-[#087F91]

              sm:h-11 sm:w-11
            "
          >
            <ArrowRight
              size={18}
              strokeWidth={1.6}
              className="
                transition-transform duration-300
                motion-safe:group-hover:translate-x-0.5
              "
            />
          </button>
        </div>
      </div>

      {/* ===================================
          05 — MEDICAL GUIDANCE NOTE
      ==================================== */}

      <div
        className="
          mt-5 flex items-start gap-3
          border-t border-[#087F91]/15
          pt-5

          sm:mt-6 sm:items-center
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
          <ShieldCheck
            size={21}
            strokeWidth={1.5}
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
            Complementing medical treatment,
            not replacing it.
          </p>

          <p
            className="
              mt-1 text-[11px]
              leading-[1.7]
              text-[#587C89]
            "
          >
            Medical nutrition is an adjunct to
            appropriate healthcare. Any changes to
            prescribed medication should be made
            only in consultation with your treating
            physician.
          </p>
        </div>
      </div>
    </div>
  );
}
