
"use client";

import { useState } from "react";
import Link from "next/link";

import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronRight,
  CheckCircle2,
  MapPin,
  Stethoscope,
} from "lucide-react";

import OrthoAnatomy from "./OrthoAnatomy";

import {
  orthoCareAreas,
  ORTHO_DEFAULT_INDEX,
} from "./ortho-data";

export default function OrthoOverview() {
  const [activeIndex, setActiveIndex] = useState(
    ORTHO_DEFAULT_INDEX
  );

  const total = orthoCareAreas.length;
  const active = orthoCareAreas[activeIndex];

  const handlePrevious = () => {
    setActiveIndex((current) =>
      (current - 1 + total) % total
    );
  };

  const handleNext = () => {
    setActiveIndex((current) =>
      (current + 1) % total
    );
  };

  return (
    <section
      id="ortho-overview"
      aria-labelledby="ortho-overview-heading"
      className="
        relative isolate
        scroll-mt-28
        overflow-hidden
        bg-[#f5f3eb]
      "
    >
      <SectionBackground />

      <div
        className="
          relative z-10
          mx-auto w-full max-w-[1600px]

          px-5
          sm:px-10
          lg:px-16
          xl:px-[6%]

          pb-9 pt-8
          sm:pb-11 sm:pt-10
          lg:pb-14 lg:pt-12
        "
      >
        {/* =====================================
            SECTION INTRODUCTION
        ===================================== */}

        <div
          className="
            grid items-end gap-5

            md:grid-cols-[1fr_0.9fr]
            md:gap-8

            lg:grid-cols-[1fr_0.85fr]
            lg:gap-14
          "
        >
          <div>
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="
                  h-[2px] w-8
                  bg-gradient-to-r
                  from-[#149DDB]
                  to-[#16A34A]
                "
              />

              <span
                className="
                  text-[9px]
                  font-semibold uppercase
                  tracking-[0.16em]
                  text-[#087F91]

                  sm:text-[10px]
                  lg:text-[11px]
                "
              >
                Orthopaedic rehabilitation in South Delhi
              </span>
            </div>

            <h2
              id="ortho-overview-heading"
              className="
                mt-4

                text-[36px]
                font-medium
                leading-[1.04]
                tracking-[-0.055em]
                text-[#10475D]

                sm:text-[44px]
                lg:text-[52px]
                xl:text-[60px]
              "
            >
              Beyond pain.

              <span
                className="
                  block

                  bg-gradient-to-r
                  from-[#087FA8]
                  via-[#089B92]
                  to-[#168344]

                  bg-clip-text
                  font-serif italic
                  text-transparent
                "
              >
                Back to living.
              </span>
            </h2>
          </div>

          <div
            className="
              max-w-[580px]
              md:pb-1
            "
          >
            <p
              className="
                text-[13px]
                leading-[1.85]
                text-[#526F75]

                sm:text-[14px]
                lg:text-[15px]
              "
            >
              At FitSol, our specialist-led orthopaedic
              rehabilitation brings together clinical
              assessment, movement science and personalised
              therapeutic exercise to support joint health,
              mobility and functional recovery.
            </p>

            <p
              className="
                mt-2
                text-[12px]
                leading-[1.8]
                text-[#607B7C]

                sm:text-[13px]
              "
            >
              From musculoskeletal conditions to recovery
              after orthopaedic surgery, your care is shaped
              around your individual needs and everyday goals.
            </p>
          </div>
        </div>

        {/* SECTION DIVIDER */}

        <div
          aria-hidden="true"
          className="
            relative mt-6 h-px
            bg-[#10475D]/10
            sm:mt-7
            lg:mt-8
          "
        >
          <div
            className="
              absolute left-0 top-0
              h-[2px] w-16

              bg-gradient-to-r
              from-[#149DDB]
              via-[#089B92]
              to-[#16A34A]
            "
          />
        </div>

        {/* =====================================
            INTERACTIVE CLINICAL EXPLORER
        ===================================== */}

        <div
          className="
            mt-5 grid items-stretch gap-3

            md:grid-cols-[0.9fr_1.1fr]
            md:gap-4

            lg:mt-6
            lg:grid-cols-[0.85fr_1fr_1.15fr]

            xl:gap-5
          "
        >
          {/* =====================================
              LEFT: CARE AREA NAVIGATION
          ===================================== */}

          <div
            className="
              flex min-w-0 flex-col

              md:col-span-2
              lg:col-span-1
            "
          >
            <div
              className="
                mb-3 flex items-center
                justify-between gap-2
                px-1
              "
            >
              <span
                className="
                  text-[10px]
                  font-semibold uppercase
                  tracking-[0.16em]
                  text-[#087F91]
                "
              >
                Explore areas of care
              </span>

              <span
                className="
                  text-[10px]
                  font-medium
                  text-[#78958F]
                "
              >
                06 areas
              </span>
            </div>

            <div
              role="group"
              aria-label="Orthopaedic rehabilitation areas"
              className="
                relative grid flex-1
                grid-cols-2 gap-2

                md:grid-cols-3
                md:gap-2.5

                lg:grid-cols-1
              "
            >
              {orthoCareAreas.map((area, index) => {
                const Icon = area.icon;
                const isActive = index === activeIndex;

                return (
                  <button
                    key={area.id}
                    type="button"
                    aria-pressed={isActive}
                    aria-controls="ortho-care-details"
                    onClick={() => setActiveIndex(index)}
                    className={`
                      group relative isolate
                      flex min-w-0 items-center
                      gap-2 overflow-hidden

                      rounded-[13px]
                      border
                      px-2.5 py-3

                      text-left
                      cursor-pointer

                      transition-all duration-500
                      motion-reduce:transition-none

                      focus-visible:outline-none
                      focus-visible:ring-2
                      focus-visible:ring-[#149DDB]
                      focus-visible:ring-offset-2

                      sm:gap-3
                      sm:px-3

                      lg:rounded-[15px]
                      lg:px-3.5
                      lg:py-3.5

                      ${
                        isActive
                          ? "border-[#10475D] bg-[#10475D] shadow-[0_7px_20px_rgba(16,71,93,0.14)]"
                          : "border-[#10475D]/10 bg-white shadow-[0_3px_12px_rgba(16,71,93,0.035)] hover:border-[#089B92]/40 hover:bg-[#F8FCFA]"
                      }
                    `}
                  >
                    {/* ACTIVE BACKGROUND GRADIENT */}

                    <span
                      aria-hidden="true"
                      className={`
                        pointer-events-none
                        absolute inset-0 -z-10

                        bg-[linear-gradient(120deg,#10475D_0%,#0C6469_100%)]

                        transition-opacity duration-500

                        ${
                          isActive
                            ? "opacity-100"
                            : "opacity-0"
                        }
                      `}
                    />

                    {/* ACTIVE LEFT INDICATOR */}

                    <span
                      aria-hidden="true"
                      className={`
                        absolute inset-y-3 left-0
                        w-[3px] rounded-r-full

                        transition-opacity duration-300

                        ${
                          isActive
                            ? "opacity-100"
                            : "opacity-0"
                        }
                      `}
                      style={{
                        background: area.gradient,
                      }}
                    />

                    {/* ICON CONTAINER */}

                    <span
                      className="
                        flex h-9 w-9 shrink-0
                        items-center justify-center

                        rounded-[10px]

                        transition-colors duration-500

                        sm:h-10 sm:w-10
                        lg:h-11 lg:w-11
                      "
                      style={{
                        backgroundColor: isActive
                          ? "rgba(255,255,255,0.12)"
                          : area.softColor,

                        color: isActive
                          ? area.lightColor
                          : area.darkColor,
                      }}
                    >
                      <Icon
                        size={19}
                        strokeWidth={1.7}
                        aria-hidden="true"
                      />
                    </span>

                    {/* NAVIGATION LABEL */}

                    <span className="min-w-0 flex-1">
                      <span
                        className={`
                          block
                          text-[11px]
                          font-semibold
                          leading-[1.35]
                          tracking-[-0.02em]

                          transition-colors duration-300

                          sm:text-[12px]
                          xl:text-[14px]

                          ${
                            isActive
                              ? "text-white"
                              : "text-[#10475D]"
                          }
                        `}
                      >
                        {area.title}
                      </span>

                      <span
                        className={`
                          mt-1 hidden
                          text-[10px]
                          leading-[1.4]

                          sm:block

                          ${
                            isActive
                              ? "text-white/65"
                              : "text-[#78918E]"
                          }
                        `}
                      >
                        {area.subtitle}
                      </span>
                    </span>

                    <ChevronRight
                      size={15}
                      strokeWidth={1.6}
                      aria-hidden="true"
                      className={`
                        hidden shrink-0
                        transition-all duration-300

                        xl:block

                        ${
                          isActive
                            ? "translate-x-0.5 text-white"
                            : "text-[#9CB4AD]"
                        }
                      `}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* =====================================
              CENTER: ANATOMICAL EXPLORER
          ===================================== */}

          <div className="min-w-0">
            <OrthoAnatomy
              activeIndex={activeIndex}
              onSelect={setActiveIndex}
            />
          </div>

          {/* =====================================
              RIGHT: CLINICAL INFORMATION
          ===================================== */}

          <div
            id="ortho-care-details"
            className="
              relative isolate
              flex min-w-0 flex-col
              overflow-hidden

              rounded-[20px]
              border border-[#10475D]/10
              bg-white

              shadow-[0_8px_30px_rgba(16,71,93,0.055)]

              sm:rounded-[24px]
            "
          >
            {/* DYNAMIC TOP GRADIENT */}

            <div
              aria-hidden="true"
              className="
                absolute inset-x-0 top-0
                h-[3px]
              "
              style={{
                background: active.gradient,
              }}
            />

            {/* SOFT TOP-RIGHT HIGHLIGHT */}

            <div
              aria-hidden="true"
              className="
                pointer-events-none
                absolute -right-20 -top-20
                -z-10

                h-56 w-56
                rounded-full
                opacity-60
                blur-[60px]

                transition-colors duration-700
              "
              style={{
                backgroundColor: active.softColor,
              }}
            />

            {/* =====================================
                OVERLAPPING CONTENT PANELS

                All panels occupy the same grid cell.
                This keeps the card height stable.
            ===================================== */}

            <div
              className="
                grid flex-1

                px-5 pb-4 pt-5
                sm:px-6 sm:pt-6
                lg:px-5
                xl:px-7 xl:pt-7
              "
            >
              {orthoCareAreas.map((area, index) => {
                const Icon = area.icon;
                const isActive = index === activeIndex;

                return (
                  <article
                    key={area.id}
                    aria-hidden={!isActive}
                    inert={!isActive}
                    className={`
                      col-start-1 row-start-1
                      flex min-w-0 flex-col

                      transition-[opacity,transform,visibility]
                      duration-500
                      ease-out

                      motion-reduce:transform-none
                      motion-reduce:transition-none

                      ${
                        isActive
                          ? "visible translate-y-0 opacity-100"
                          : "invisible translate-y-2 opacity-0"
                      }
                    `}
                  >
                    {/* ICON AND NUMBER */}

                    <div className="flex items-center justify-between">
                      <div
                        className="
                          flex h-12 w-12
                          items-center justify-center

                          rounded-[14px]

                          sm:h-14 sm:w-14
                        "
                        style={{
                          backgroundColor: area.softColor,
                          color: area.darkColor,
                        }}
                      >
                        <Icon
                          size={25}
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                      </div>

                      <div className="flex items-baseline gap-1">
                        <span
                          className="
                            text-[26px]
                            font-light
                            leading-none
                            tracking-[-0.06em]

                            sm:text-[30px]
                          "
                          style={{
                            color: area.darkColor,
                          }}
                        >
                          {area.number}
                        </span>

                        <span
                          className="
                            text-[11px]
                            font-medium
                            text-[#9CB0AA]
                          "
                        >
                          / 06
                        </span>
                      </div>
                    </div>

                    {/* CLINICAL CATEGORY */}

                    <p
                      className="
                        mt-5
                        text-[9px]
                        font-semibold uppercase
                        tracking-[0.16em]

                        sm:text-[10px]
                      "
                      style={{
                        color: area.darkColor,
                      }}
                    >
                      {area.title}
                    </p>

                    {/* HEADING */}

                    <h3
                      className="
                        mt-2
                        max-w-[420px]

                        text-[25px]
                        font-medium
                        leading-[1.12]
                        tracking-[-0.045em]
                        text-[#10475D]

                        sm:text-[28px]
                        lg:text-[27px]
                        xl:text-[32px]
                      "
                    >
                      {area.heading}
                    </h3>

                    {/* DESCRIPTION */}

                    <p
                      className="
                        mt-3

                        text-[12px]
                        leading-[1.8]
                        text-[#607B7C]

                        sm:text-[13px]
                        xl:text-[14px]
                      "
                    >
                      {area.description}
                    </p>

                    {/* TREATMENT FOCUS */}

                    <div
                      className="
                        mt-5 border-t
                        border-[#10475D]/10
                        pt-4
                      "
                    >
                      <p
                        className="
                          text-[9px]
                          font-semibold uppercase
                          tracking-[0.15em]
                          text-[#78958F]
                        "
                      >
                        Rehabilitation focus
                      </p>

                      <ul className="mt-3 space-y-2.5">
                        {area.benefits.map((benefit, i) => (
                          <li
                            key={benefit}
                            className={`
                              flex items-start gap-2.5

                              transition-[opacity,transform]
                              duration-500

                              motion-reduce:transform-none
                              motion-reduce:transition-none

                              ${
                                isActive
                                  ? "translate-x-0 opacity-100"
                                  : "translate-x-2 opacity-0"
                              }
                            `}
                            style={{
                              transitionDelay: isActive
                                ? `${i * 70}ms`
                                : "0ms",
                            }}
                          >
                            <CheckCircle2
                              size={15}
                              strokeWidth={1.7}
                              aria-hidden="true"
                              className="mt-0.5 shrink-0"
                              style={{
                                color: area.darkColor,
                              }}
                            />

                            <span
                              className="
                                text-[12px]
                                leading-[1.55]
                                text-[#45666D]

                                xl:text-[13px]
                              "
                            >
                              {benefit}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* CLINICAL FOCUS STRIP */}

                    <div className="mt-auto pt-5">
                      <div
                        className="
                          flex items-center gap-2.5

                          rounded-[10px]
                          px-3 py-2.5
                        "
                        style={{
                          backgroundColor: area.softColor,
                        }}
                      >
                        <Stethoscope
                          size={15}
                          strokeWidth={1.6}
                          aria-hidden="true"
                          className="shrink-0"
                          style={{
                            color: area.darkColor,
                          }}
                        />

                        <span
                          className="
                            text-[10px]
                            font-medium
                            leading-relaxed

                            xl:text-[11px]
                          "
                          style={{
                            color: area.darkColor,
                          }}
                        >
                          {area.focus}
                        </span>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* =====================================
                PROGRESS AND NAVIGATION
            ===================================== */}

            <div
              className="
                mx-5 border-t
                border-[#10475D]/10

                pb-5 pt-4

                sm:mx-6
                lg:mx-5
                xl:mx-7
              "
            >
              <div className="flex items-center gap-4">
                {/* PROGRESS INDICATOR */}

                <div className="min-w-0 flex-1">
                  <div className="mb-2 flex items-center justify-between">
                    <span
                      className="
                        text-[9px]
                        font-semibold uppercase
                        tracking-[0.13em]
                        text-[#78958F]
                      "
                    >
                      Explore care
                    </span>

                    <span
                      className="
                        text-[10px]
                        font-medium tabular-nums
                      "
                      style={{
                        color: active.darkColor,
                      }}
                    >
                      {activeIndex + 1}/{total}
                    </span>
                  </div>

                  <div
                    className="
                      h-[3px] overflow-hidden
                      rounded-full bg-[#E4ECE8]
                    "
                  >
                    <div
                      className="
                        h-full rounded-full
                        transition-[width,background-color]
                        duration-500
                        ease-out
                        motion-reduce:transition-none
                      "
                      style={{
                        width: `${
                          ((activeIndex + 1) / total) * 100
                        }%`,
                        background: active.gradient,
                      }}
                    />
                  </div>
                </div>

                {/* PREVIOUS BUTTON */}

                <button
                  type="button"
                  aria-label="Previous rehabilitation area"
                  onClick={handlePrevious}
                  className="
                    flex h-11 w-11 shrink-0
                    items-center justify-center

                    cursor-pointer rounded-full
                    border border-[#10475D]/15

                    text-[#10475D]

                    transition-all duration-300

                    hover:border-[#087F91]
                    hover:bg-[#E1F5F2]

                    focus-visible:outline-none
                    focus-visible:ring-2
                    focus-visible:ring-[#149DDB]
                  "
                >
                  <ArrowLeft
                    size={17}
                    strokeWidth={1.7}
                    aria-hidden="true"
                  />
                </button>

                {/* NEXT BUTTON */}

                <button
                  type="button"
                  aria-label="Next rehabilitation area"
                  onClick={handleNext}
                  className="
                    flex h-11 w-11 shrink-0
                    items-center justify-center

                    cursor-pointer rounded-full
                    text-white

                    shadow-[0_5px_12px_rgba(16,71,93,0.12)]

                    transition-all duration-300

                    hover:brightness-110

                    focus-visible:outline-none
                    focus-visible:ring-2
                    focus-visible:ring-[#149DDB]
                    focus-visible:ring-offset-2
                  "
                  style={{
                    background: active.gradient,
                  }}
                >
                  <ArrowRight
                    size={17}
                    strokeWidth={1.7}
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* ACCESSIBLE SELECTION ANNOUNCEMENT */}

        <p
          className="sr-only"
          aria-live="polite"
          aria-atomic="true"
        >
          Selected rehabilitation area: {active.title}.
          {active.heading}
        </p>

        {/* =====================================
            BOTTOM EDITORIAL STRIP
        ===================================== */}

        <div
          className="
            mt-5 flex flex-col
            items-start justify-between gap-4

            border-t border-[#10475D]/10
            pt-4

            sm:flex-row sm:items-center
            lg:mt-6 lg:pt-5
          "
        >
          <div className="flex items-start gap-2.5">
            <MapPin
              size={16}
              strokeWidth={1.7}
              className="mt-0.5 shrink-0 text-[#089B92]"
              aria-hidden="true"
            />

            <div>
              <p
                className="
                  text-[11px]
                  font-medium
                  text-[#10475D]

                  sm:text-[12px]
                "
              >
                Specialist-led orthopaedic rehabilitation
              </p>

              <p
                className="
                  mt-0.5
                  text-[10px]
                  text-[#78918E]

                  sm:text-[11px]
                "
              >
                FitSol, Panchsheel Enclave, South Delhi
              </p>
            </div>
          </div>

          <Link
            href="/contact"
            className="
              group inline-flex min-h-11
              items-center gap-3

              text-[12px]
              font-semibold
              text-[#10475D]

              transition-colors duration-300
              hover:text-[#087F91]

              focus-visible:outline-none
              focus-visible:ring-2
              focus-visible:ring-[#149DDB]
              focus-visible:ring-offset-2

              sm:text-[13px]
            "
          >
            Talk to our specialist

            <span
              className="
                flex h-9 w-9
                items-center justify-center

                rounded-full
                border border-[#10475D]/15

                transition-all duration-300

                group-hover:border-[#10475D]
                group-hover:bg-[#10475D]
                group-hover:text-white
              "
            >
              <ArrowUpRight
                size={16}
                strokeWidth={1.7}
                aria-hidden="true"
              />
            </span>
          </Link>
        </div>

        {/* CLINICAL DISCLAIMER */}

        <p
          className="
            mt-3
            text-[10px]
            leading-relaxed
            text-[#607B7C]
          "
        >
          The anatomical explorer is for educational purposes.
          Rehabilitation recommendations depend on an individual
          clinical assessment.
        </p>
      </div>
    </section>
  );
}

/* ============================================
   SEAMLESS SECTION BACKGROUND
============================================ */

function SectionBackground() {
  return (
    <div
      aria-hidden="true"
      className="
        pointer-events-none
        absolute inset-0
        -z-10 overflow-hidden
      "
    >
      {/* BASE GRADIENT */}

      <div
        className="
          absolute inset-0

          bg-[linear-gradient(180deg,#f5f3eb_0%,#f1f6f2_50%,#f4f6f0_100%)]
        "
      />

      {/* SOFT BLUE AMBIENT LIGHT */}

      <div
        className="
          absolute -left-40 top-[15%]

          h-[420px] w-[420px]
          rounded-full

          bg-[#149DDB]/[0.045]
          blur-[120px]
        "
      />

      {/* SOFT GREEN AMBIENT LIGHT */}

      <div
        className="
          absolute -right-40 top-[30%]

          h-[450px] w-[450px]
          rounded-full

          bg-[#16A34A]/[0.045]
          blur-[130px]
        "
      />

      {/* MATCH HERO BOTTOM COLOUR */}

      <div
        className="
          absolute inset-x-0 top-0

          h-[90px]
          sm:h-[120px]

          bg-gradient-to-b
          from-[#f5f3eb]
          to-transparent
        "
      />

      {/* TRANSITION TO NEXT SECTION */}

      <div
        className="
          absolute inset-x-0 bottom-0

          h-[100px]
          sm:h-[140px]

          bg-gradient-to-t
          from-[#f4f6f0]
          to-transparent
        "
      />
    </div>
  );
}
