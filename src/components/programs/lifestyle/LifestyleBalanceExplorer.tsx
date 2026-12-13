"use client";

import {
  useState,
  useRef,
} from "react";

import {
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  Check,
  HeartHandshake,
  Sparkles,
} from "lucide-react";

import LifestyleSculpture from "./LifestyleSculpture";

import {
  lifestyleDimensions,
} from "./lifestyle-data";

const total = lifestyleDimensions.length;

export default function LifestyleBalanceExplorer() {
  const [activeIndex, setActiveIndex] =
    useState(0);

  const touchStart = useRef<number | null>(
    null
  );

  const active =
    lifestyleDimensions[activeIndex];

  function selectDimension(index: number) {
    setActiveIndex(
      (index + total) % total
    );
  }

  return (
    <section
      id="lifestyle-balance-explorer"
      aria-labelledby="lifestyle-balance-heading"
      className="
        relative isolate
        mt-7 overflow-hidden
        scroll-mt-28
        rounded-[22px]
        bg-[linear-gradient(135deg,#092C36_0%,#10475D_48%,#10483C_100%)]
        p-4
        shadow-[0_20px_60px_rgba(16,71,93,0.12)]
        sm:mt-9 sm:rounded-[26px] sm:p-6
        lg:mt-10 lg:rounded-[30px] lg:p-7
        xl:p-9
      "
    >
      {/* =========================================
          ARCHITECTURAL BACKGROUND
      ========================================== */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute inset-0 -z-10
          overflow-hidden
        "
      >

        {/* =========================================
            FADED 3D ARCHITECTURAL GRID
        ========================================== */}

        <div
          aria-hidden="true"
          className="
            pointer-events-none
            absolute inset-0
            overflow-hidden
          "
        >
          {/* 01 — Subtle background grid */}

          <div
            className="
              absolute inset-0
              opacity-[0.035]
              bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)]
              bg-[size:48px_48px]
              sm:bg-[size:56px_56px]
              lg:bg-[size:64px_64px]
              [mask-image:radial-gradient(ellipse_at_center,black_10%,transparent_85%)]
            "
          />

          {/* 02 — Three-dimensional perspective floor */}

          <div
            className="
              absolute inset-x-0 bottom-0
              h-[65%]
              overflow-hidden
              opacity-[0.12]
              [perspective:500px]
              [mask-image:linear-gradient(to_bottom,transparent_0%,black_45%,transparent_100%)]
            "
          >
            <div
              className="
                absolute
                -inset-x-[60%]
                bottom-0
                h-[180%]
                origin-bottom
                bg-[linear-gradient(to_right,#83D6FA_1px,transparent_1px),linear-gradient(to_bottom,#A5E6B5_1px,transparent_1px)]
                bg-[size:48px_48px]
                sm:bg-[size:56px_56px]
                lg:bg-[size:64px_64px]
                [transform:rotateX(65deg)]
              "
            />
          </div>

          {/* 03 — Soft central depth illumination */}

          <div
            className="
              absolute inset-0
              bg-[radial-gradient(ellipse_at_50%_65%,rgba(20,157,219,0.07)_0%,rgba(8,155,146,0.035)_35%,transparent_70%)]
            "
          />

          {/* 04 — Faded architectural edges */}

          <div
            className="
              absolute inset-0
              bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(9,44,54,0.18)_100%)]
            "
          />
        </div>

        {/* Blue ambient light */}

        <div
          className="
            absolute -left-28 top-0
            h-[450px] w-[450px]
            rounded-full
            bg-[#149DDB]/15
            blur-[120px]
          "
        />

        {/* Green ambient light */}

        <div
          className="
            absolute -right-24 -bottom-28
            h-[500px] w-[500px]
            rounded-full
            bg-[#16A34A]/15
            blur-[130px]
          "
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
      </div>

      {/* =========================================
          SECTION HEADER
      ========================================== */}

      <div
        className="
          grid items-end gap-4
          lg:grid-cols-[1.15fr_0.85fr]
          lg:gap-8
          xl:gap-14
        "
      >
        <div>
          <div className="flex items-center gap-2.5">
            <span
              className="
                h-1.5 w-1.5
                rounded-full
                bg-[#86DEB6]
                shadow-[0_0_12px_#86DEB6]
              "
            />

            <span
              className="
                text-[9px] font-medium
                uppercase tracking-[0.18em]
                text-[#B9DCD9]
                sm:text-[10px]
                xl:text-[11px]
              "
            >
              The science of balanced living
            </span>
          </div>

          <h3
            id="lifestyle-balance-heading"
            className="
              mt-3
              text-[30px] font-medium
              leading-[1.12]
              tracking-[-0.045em]
              text-white
              sm:text-[38px]
              lg:text-[40px]
              xl:text-[46px]
            "
          >
            Everything is connected.

            <span
              className="
                mt-1 block
                bg-gradient-to-r
                from-[#83D6FA]
                via-[#72E4D5]
                to-[#A5E6B5]
                bg-clip-text
                font-serif italic
                font-normal
                text-transparent
              "
            >
              And it begins with you.
            </span>
          </h3>
        </div>

        <div className="lg:pb-1">
          <p
            className="
              max-w-[490px]
              text-[12px]
              leading-[1.85]
              text-[#C1DDDD]
              sm:text-[14px]
              xl:text-[15px]
            "
          >
            Healthy living is not defined by one
            habit alone. Explore six interconnected
            dimensions of lifestyle counselling
            that can support a healthier, more
            balanced way of life.
          </p>

          <div
            className="
              mt-3 flex items-center gap-2
              text-[10px]
              text-[#9DE6BB]
              sm:text-[11px]
            "
          >
            <Sparkles
              size={14}
              strokeWidth={1.5}
              aria-hidden="true"
            />

            Interactive wellness experience
          </div>
        </div>
      </div>

      {/* =========================================
          MAIN INTERACTIVE GRID
      ========================================== */}

      <div
        className="
          relative mt-6
          grid min-w-0
          overflow-hidden
          rounded-[18px]
          border border-white/10
          bg-[#092C36]/25
          sm:mt-7 sm:rounded-[22px]
          lg:grid-cols-[0.72fr_1.18fr_1.35fr]
          xl:grid-cols-[0.78fr_1.2fr_1.4fr]
        "
      >
        {/* =========================================
            COLUMN 01 — DIMENSION NAVIGATION
        ========================================== */}

        <div
          className="
            relative min-w-0
            border-b border-white/10
            p-3
            sm:p-4
            lg:flex lg:flex-col
            lg:justify-center
            lg:border-b-0 lg:border-r
            lg:p-3
            xl:p-4
          "
        >
          <div
            className="
              mb-3 flex items-center
              justify-between gap-2
              lg:mb-4
            "
          >
            <span
              className="
                text-[9px] font-medium
                uppercase tracking-[0.15em]
                text-[#A9D1D0]
              "
            >
              Explore wellness
            </span>

            <span className="text-[10px] text-[#A9D1D0]">
              06
            </span>
          </div>

          <div
            className="
              relative grid
              grid-cols-3 gap-2
              sm:grid-cols-6
              lg:grid-cols-1
            "
          >
            {/* Sliding desktop active indicator */}

            <div
              aria-hidden="true"
              className="
                pointer-events-none
                absolute inset-x-0 top-0
                hidden rounded-[12px]
                border border-white/15
                bg-white/10
                transition-transform
                duration-500
                ease-[cubic-bezier(0.22,1,0.36,1)]
                motion-reduce:transition-none
                lg:block
              "
              style={{
                height:
                  "calc((100% - 40px) / 6)",

                transform: `translateY(calc(${
                  activeIndex * 100
                }% + ${
                  activeIndex * 8
                }px))`,
              }}
            />

            {lifestyleDimensions.map(
              (dimension, index) => {
                const Icon = dimension.icon;

                const isActive =
                  activeIndex === index;

                return (
                  <button
                    key={dimension.id}
                    type="button"
                    aria-pressed={isActive}
                    aria-controls="lifestyle-dimension-content"
                    onClick={() =>
                      selectDimension(index)
                    }
                    className={`
                      group relative z-10
                      flex min-w-0
                      flex-col items-center
                      justify-center
                      gap-2
                      rounded-[12px]
                      border
                      px-1.5 py-3
                      text-center
                      transition-colors
                      duration-300
                      focus-visible:outline-none
                      focus-visible:ring-2
                      focus-visible:ring-[#83D6FA]
                      motion-reduce:transition-none
                      lg:h-[66px]
                      lg:flex-row
                      lg:justify-start
                      lg:gap-2.5
                      lg:border-transparent
                      lg:bg-transparent
                      lg:px-2.5
                      lg:text-left
                      xl:h-[72px]
                      xl:gap-3
                      xl:px-3
                      ${
                        isActive
                          ? "border-white/20 bg-white/10"
                          : "border-white/[0.07] bg-white/[0.025] hover:bg-white/[0.06]"
                      }
                    `}
                  >
                    {/* Active accent */}

                    <span
                      aria-hidden="true"
                      className="
                        absolute bottom-2 top-2
                        left-0 hidden w-[2px]
                        rounded-full
                        transition-opacity
                        duration-300
                        lg:block
                      "
                      style={{
                        backgroundColor:
                          dimension.lightColor,

                        opacity: isActive ? 1 : 0,
                      }}
                    />

                    {/* Icon */}

                    <span
                      className="
                        flex h-9 w-9 shrink-0
                        items-center justify-center
                        rounded-[10px]
                        border
                        transition-all duration-500
                        motion-safe:group-hover:scale-105
                        motion-reduce:transition-none
                        xl:h-10 xl:w-10
                      "
                      style={{
                        color: dimension.lightColor,

                        backgroundColor:
                          `${dimension.color}${
                            isActive ? "35" : "15"
                          }`,

                        borderColor:
                          `${dimension.lightColor}${
                            isActive ? "50" : "18"
                          }`,
                      }}
                    >
                      <Icon
                        size={19}
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                    </span>

                    <span className="min-w-0">
                      <span
                        className={`
                          block text-[11px]
                          font-medium
                          leading-tight
                          sm:text-[10px]
                          lg:text-[12px]
                          xl:text-[13px]
                          ${
                            isActive
                              ? "text-white"
                              : "text-[#B9DCD9]"
                          }
                        `}
                      >
                        {dimension.title}
                      </span>

                      <span
                        className="
                          mt-1 hidden
                          text-[9px]
                          leading-tight
                          text-[#9ABDBF]
                          xl:block
                        "
                      >
                        {dimension.subtitle}
                      </span>
                    </span>

                    <ChevronRight
                      size={13}
                      aria-hidden="true"
                      className={`
                        ml-auto hidden shrink-0
                        text-[#A5E6B5]
                        transition-opacity
                        xl:block
                        ${
                          isActive
                            ? "opacity-100"
                            : "opacity-0"
                        }
                      `}
                    />
                  </button>
                );
              }
            )}
          </div>
        </div>

        {/* =========================================
            SCULPTURE & INFORMATION
        ========================================== */}

        <div
          className="
            grid min-w-0
            md:grid-cols-[0.95fr_1.05fr]
            lg:contents
          "
        >
          {/* COLUMN 02 — Interactive sculpture */}

          <div
            className="
              relative
              flex w-full min-w-0
              items-center justify-center
              overflow-hidden
              px-2 py-5
              sm:px-4
              lg:px-2 lg:py-6
              xl:px-4
            "
          >
            <LifestyleSculpture
              activeIndex={activeIndex}
              onSelect={selectDimension}
            />
          </div>

          {/* =========================================
              COLUMN 03 — DYNAMIC INFORMATION
          ========================================== */}

          <div
            id="lifestyle-dimension-content"
            className="
              relative isolate
              m-2 min-w-0
              overflow-hidden
              rounded-[15px]
              bg-[linear-gradient(145deg,#FFFFFF_0%,#F1F9F7_70%,#E8F4EB_100%)]
              p-5
              sm:m-3 sm:p-6
              lg:ml-0 lg:p-5
              xl:p-7
            "
            onTouchStart={(event) => {
              touchStart.current =
                event.touches[0].clientX;
            }}
            onTouchEnd={(event) => {
              if (
                touchStart.current === null
              ) {
                return;
              }

              const distance =
                touchStart.current -
                event.changedTouches[0].clientX;

              if (Math.abs(distance) > 60) {
                selectDimension(
                  activeIndex +
                    (distance > 0 ? 1 : -1)
                );
              }

              touchStart.current = null;
            }}
            onTouchCancel={() => {
              touchStart.current = null;
            }}
          >
            {/* Dynamic ambient colour */}

            <div
              aria-hidden="true"
              className="
                pointer-events-none
                absolute -right-20 -top-20
                -z-10
                h-[240px] w-[240px]
                rounded-full
                opacity-[0.09]
                blur-[65px]
                transition-colors duration-700
              "
              style={{
                backgroundColor: active.color,
              }}
            />

            {/* Large editorial number */}

            <span
              aria-hidden="true"
              className="
                pointer-events-none
                absolute right-3 top-1
                -z-10
                text-[100px] font-medium
                leading-none
                tracking-[-0.09em]
                opacity-[0.055]
                sm:text-[120px]
              "
              style={{
                color: active.darkColor,
              }}
            >
              {active.number}
            </span>

            {/* Stable overlapping content */}

            <div className="relative grid">
              {lifestyleDimensions.map(
                (dimension, index) => {
                  const Icon = dimension.icon;

                  const isActive =
                    index === activeIndex;

                  return (
                    <article
                      key={dimension.id}
                      aria-hidden={!isActive}
                      inert={!isActive}
                      className={`
                        col-start-1 row-start-1
                        flex min-w-0 flex-col
                        justify-center
                        transition-[opacity,transform,visibility]
                        duration-500
                        ease-[cubic-bezier(0.22,1,0.36,1)]
                        motion-reduce:transform-none
                        motion-reduce:transition-none
                        ${
                          isActive
                            ? "visible z-10 translate-y-0 opacity-100"
                            : "invisible z-0 translate-y-2 opacity-0"
                        }
                      `}
                    >
                      {/* Dimension label */}

                      <div className="flex items-center gap-3">
                        <span
                          className="
                            flex h-12 w-12
                            shrink-0
                            items-center
                            justify-center
                            rounded-[13px]
                            sm:h-14 sm:w-14
                          "
                          style={{
                            color:
                              dimension.darkColor,

                            backgroundColor:
                              dimension.softColor,
                          }}
                        >
                          <Icon
                            size={27}
                            strokeWidth={1.5}
                            aria-hidden="true"
                          />
                        </span>

                        <div>
                          <p
                            className="
                              text-[9px] font-semibold
                              uppercase
                              tracking-[0.15em]
                            "
                            style={{
                              color:
                                dimension.darkColor,
                            }}
                          >
                            Dimension{" "}
                            {dimension.number} / 06
                          </p>

                          <p
                            className="
                              mt-1
                              text-[12px]
                              font-medium
                              text-[#52727D]
                            "
                          >
                            {dimension.subtitle}
                          </p>
                        </div>
                      </div>

                      {/* Heading */}

                      <h4
                        className="
                          mt-5
                          text-[28px]
                          font-medium
                          leading-[1.12]
                          tracking-[-0.045em]
                          text-[#10475D]
                          sm:text-[32px]
                          lg:text-[28px]
                          xl:text-[35px]
                        "
                      >
                        {dimension.heading}
                      </h4>

                      {/* Description */}

                      <p
                        className="
                          mt-3
                          text-[13px]
                          leading-[1.85]
                          text-[#52727D]
                          xl:text-[14px]
                        "
                      >
                        {dimension.description}
                      </p>

                      {/* Divider */}

                      <div
                        className="
                          mt-5 h-px w-full
                          bg-[#D8E7DF]
                        "
                      />

                      {/* Benefits */}

                      <p
                        className="
                          mt-4
                          text-[9px] font-semibold
                          uppercase
                          tracking-[0.15em]
                          text-[#67858D]
                        "
                      >
                        Areas of focus
                      </p>

                      <ul className="mt-3 space-y-3">
                        {dimension.benefits.map(
                          (benefit, benefitIndex) => (
                            <li
                              key={benefit}
                              className={`
                                flex items-center
                                gap-2.5
                                text-[12px]
                                font-medium
                                text-[#10475D]
                                transition-[opacity,transform]
                                duration-500
                                motion-reduce:transform-none
                                motion-reduce:transition-none
                                xl:text-[13px]
                                ${
                                  isActive
                                    ? "translate-y-0 opacity-100"
                                    : "translate-y-2 opacity-0"
                                }
                              `}
                              style={{
                                transitionDelay:
                                  isActive
                                    ? `${
                                        80 +
                                        benefitIndex *
                                          65
                                      }ms`
                                    : "0ms",
                              }}
                            >
                              <span
                                className="
                                  flex h-5 w-5
                                  shrink-0
                                  items-center
                                  justify-center
                                  rounded-full
                                "
                                style={{
                                  backgroundColor:
                                    dimension.softColor,

                                  color:
                                    dimension.darkColor,
                                }}
                              >
                                <Check
                                  size={12}
                                  strokeWidth={2}
                                  aria-hidden="true"
                                />
                              </span>

                              {benefit}
                            </li>
                          )
                        )}
                      </ul>

                      {/* Personalised counselling focus */}

                      <div
                        className="
                          mt-5
                          rounded-[10px]
                          border-l-2
                          p-3
                          xl:p-4
                        "
                        style={{
                          borderColor:
                            dimension.color,

                          backgroundColor:
                            dimension.softColor,
                        }}
                      >
                        <div className="flex items-center gap-2">
                          <HeartHandshake
                            size={15}
                            strokeWidth={1.6}
                            style={{
                              color:
                                dimension.darkColor,
                            }}
                            aria-hidden="true"
                          />

                          <p
                            className="
                              text-[9px]
                              font-semibold
                              uppercase
                              tracking-[0.1em]
                            "
                            style={{
                              color:
                                dimension.darkColor,
                            }}
                          >
                            Counselling focus
                          </p>
                        </div>

                        <p
                          className="
                            mt-2
                            text-[11px]
                            leading-relaxed
                            text-[#10475D]
                            xl:text-[12px]
                          "
                        >
                          {dimension.focus}
                        </p>
                      </div>
                    </article>
                  );
                }
              )}
            </div>

            {/* =========================================
                PROGRESS & NAVIGATION
            ========================================== */}

            <div
              className="
                mt-5 flex items-center
                gap-3
                border-t border-[#D5E3DC]
                pt-4
                xl:gap-4
              "
            >
              <div className="shrink-0">
                <span
                  className="
                    text-[26px]
                    font-medium
                    leading-none
                    tracking-[-0.06em]
                    text-[#10475D]
                  "
                >
                  {active.number}
                </span>

                <span
                  className="
                    ml-1 text-[10px]
                    text-[#67858D]
                  "
                >
                  / 06
                </span>
              </div>

              {/* Progress segments */}

              <div className="flex flex-1 gap-1">
                {lifestyleDimensions.map(
                  (dimension, index) => (
                    <button
                      key={dimension.id}
                      type="button"
                      aria-label={`Select ${dimension.title}`}
                      aria-pressed={
                        activeIndex === index
                      }
                      onClick={() =>
                        selectDimension(index)
                      }
                      className="
                        flex h-8 flex-1
                        items-center
                        rounded-sm
                        focus-visible:outline-none
                        focus-visible:ring-2
                        focus-visible:ring-[#087F91]
                      "
                    >
                      <span
                        className="
                          h-[3px] w-full
                          rounded-full
                          transition-colors
                          duration-500
                        "
                        style={{
                          backgroundColor:
                            activeIndex === index
                              ? active.color
                              : "#D5E3DC",
                        }}
                      />
                    </button>
                  )
                )}
              </div>

              {/* Previous */}

              <button
                type="button"
                aria-label="Previous wellness dimension"
                onClick={() =>
                  selectDimension(activeIndex - 1)
                }
                className="
                  flex h-9 w-9
                  shrink-0 items-center
                  justify-center
                  rounded-full
                  border border-[#D0E2D9]
                  text-[#10475D]
                  transition-colors
                  hover:bg-[#E1F5F2]
                  focus-visible:outline-none
                  focus-visible:ring-2
                  focus-visible:ring-[#087F91]
                "
              >
                <ArrowLeft
                  size={16}
                  strokeWidth={1.7}
                  aria-hidden="true"
                />
              </button>

              {/* Next */}

              <button
                type="button"
                aria-label="Next wellness dimension"
                onClick={() =>
                  selectDimension(activeIndex + 1)
                }
                className="
                  flex h-9 w-9
                  shrink-0 items-center
                  justify-center
                  rounded-full
                  bg-[linear-gradient(135deg,#087FA8,#089B92,#168344)]
                  text-white
                  transition-transform
                  motion-safe:hover:scale-105
                  motion-reduce:transition-none
                  focus-visible:outline-none
                  focus-visible:ring-2
                  focus-visible:ring-[#087F91]
                  focus-visible:ring-offset-2
                "
              >
                <ArrowRight
                  size={16}
                  strokeWidth={1.7}
                  aria-hidden="true"
                />
              </button>
            </div>

            <p
              aria-live="polite"
              aria-atomic="true"
              className="sr-only"
            >
              {active.title}. {active.heading}
            </p>
          </div>
        </div>
      </div>

      {/* =========================================
          SECTION FOOTER
      ========================================== */}

      <div
        className="
          mt-4 flex flex-wrap
          items-center
          justify-between
          gap-2
          px-1
          sm:mt-5
        "
      >
        <div className="flex items-center gap-2">
          <HeartHandshake
            size={15}
            strokeWidth={1.5}
            className="shrink-0 text-[#9DE6BB]"
            aria-hidden="true"
          />

          <p
            className="
              text-[10px]
              text-[#B9DCD9]
              sm:text-[11px]
            "
          >
            Personalised guidance.
            Whole-person well-being.
          </p>
        </div>

        <p
          className="
            text-[9px]
            text-[#9ABDBF]
            sm:text-[10px]
          "
        >
          Explore at your own pace.
        </p>
      </div>
    </section>
  );
}