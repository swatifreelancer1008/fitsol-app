"use client";

import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ShieldCheck,
  Activity,
} from "lucide-react";

import ExerciseAnatomy from "./ExerciseAnatomy";
import { healthSystems } from "./exercise-data";

export default function ExerciseHealthExplorer() {
  const [activeIndex, setActiveIndex] = useState(0);

  const system = healthSystems[activeIndex];

  const selectSystem = (index: number) => {
    setActiveIndex(
      (index + healthSystems.length) %
        healthSystems.length
    );
  };

  return (
    <section
      id="exercise-health-explorer"
      aria-labelledby="health-explorer-heading"
      className="
        relative isolate mt-7 scroll-mt-28
        overflow-hidden
        rounded-[22px]
        border border-[#D1E3DC]
        bg-[linear-gradient(135deg,#F9FCFA_0%,#EDF7F7_48%,#E8F4EB_100%)]
        p-4
        sm:mt-9 sm:rounded-[26px] sm:p-6
        lg:mt-10 lg:rounded-[30px] lg:p-7
        xl:p-9
      "
    >
      {/* Ambient background */}

      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -right-24 -top-32 h-[400px] w-[400px] rounded-full bg-[#149DDB]/10 blur-[100px]" />

        <div className="absolute -bottom-24 left-0 h-[350px] w-[350px] rounded-full bg-[#16A34A]/10 blur-[100px]" />

        <svg
          viewBox="0 0 400 400"
          className="absolute -right-28 -top-40 w-[450px] text-[#089B92] opacity-[0.07]"
          fill="none"
          aria-hidden="true"
        >
          {Array.from({ length: 12 }).map(
            (_, index) => (
              <circle
                key={index}
                cx="200"
                cy="200"
                r={30 + index * 15}
                stroke="currentColor"
              />
            )
          )}
        </svg>
      </div>

      {/* Section heading */}

      <div className="grid items-end gap-4 lg:grid-cols-[1.3fr_0.7fr] lg:gap-8">
        <div>
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-gradient-to-r from-[#149DDB] to-[#16A34A]" />

            <span className="text-[10px] font-semibold uppercase tracking-[0.19em] text-[#087F91]">
              The science of human movement
            </span>
          </div>

          <h2
            id="health-explorer-heading"
            className="
              mt-3 text-[32px] font-medium
              leading-[1.1] tracking-[-0.05em]
              text-[#10475D]
              sm:text-[42px]
              lg:text-[44px]
              xl:text-[50px]
            "
          >
            Built to move.
            <br />

            <span className="bg-gradient-to-r from-[#087FA8] via-[#089B92] to-[#168344] bg-clip-text font-serif italic text-transparent">
              Designed to thrive.
            </span>
          </h2>
        </div>

        <div>
          <p className="max-w-[520px] text-[13px] leading-[1.8] text-[#456A76] sm:text-[14px] lg:text-[15px]">
            Discover how appropriate physical activity
            supports five interconnected systems of
            your body - from cardiovascular health
            and muscular strength to balance,
            metabolism and mental well-being.
          </p>

          <div className="mt-3 flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-[#16A34A] opacity-30 motion-safe:animate-ping" />

              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#16A34A]" />
            </span>

            <span className="text-[10px] font-medium text-[#087F79]">
              Interactive human health explorer
            </span>
          </div>
        </div>
      </div>

      {/* Main explorer */}

      <div
        className="
          relative mt-6 overflow-hidden
          rounded-[18px]
          border border-[#D4E4DE]
          bg-white/80
          shadow-[0_12px_40px_rgba(16,71,93,0.06)]
          sm:mt-7 sm:rounded-[22px]
          lg:grid
          lg:grid-cols-[0.8fr_1.05fr_1.45fr]
          xl:grid-cols-[0.82fr_1.1fr_1.48fr]
        "
      >
        {/* System navigation */}

        <div
          className="
            relative min-w-0
            border-b border-[#DCE9E4]
            bg-[#F8FBF9]
            p-3
            sm:p-4
            lg:flex lg:flex-col
            lg:justify-center lg:border-b-0
            lg:p-3 xl:p-4
          "
        >
          <div className="mb-3 flex items-center justify-between lg:mb-5">
            <span className="text-[9px] font-semibold uppercase tracking-[0.17em] text-[#66868B]">
              Explore systems
            </span>

            <span className="text-[10px] text-[#78949A]">
              05
            </span>
          </div>

          <div
            role="group"
            aria-label="Health systems"
            className="
              grid grid-cols-2 gap-2
              sm:grid-cols-5
              lg:grid-cols-1 lg:gap-2.5
            "
          >
            {healthSystems.map((item, index) => {
              const Icon = item.icon;
              const isActive = index === activeIndex;

              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => selectSystem(index)}
                  className="
                    group relative isolate
                    flex min-w-0 items-center
                    gap-2 overflow-hidden
                    rounded-[12px] border
                    p-2.5 text-left
                    transition-[background-color,border-color,box-shadow]
                    duration-500
                    focus-visible:outline-none
                    focus-visible:ring-2
                    focus-visible:ring-[#149DDB]
                    sm:flex-col sm:justify-center
                    sm:gap-2 sm:text-center
                    lg:flex-row lg:justify-start
                    lg:text-left
                    xl:gap-3 xl:p-3
                    motion-reduce:transition-none
                  "
                  style={{
                    backgroundColor: isActive
                      ? item.softColor
                      : "#FFFFFF",
                    borderColor: isActive
                      ? `${item.color}65`
                      : "#E0EAE5",
                    boxShadow: isActive
                      ? `0 5px 18px ${item.color}12`
                      : "none",
                  }}
                >
                  <span
                    className="
                      absolute inset-y-2 left-0
                      hidden w-[3px] rounded-r-full
                      transition-opacity duration-500
                      lg:block
                    "
                    style={{
                      backgroundColor: item.color,
                      opacity: isActive ? 1 : 0,
                    }}
                  />

                  <span
                    className="
                      flex h-9 w-9 shrink-0
                      items-center justify-center
                      rounded-[10px]
                      transition-[background-color,color,transform]
                      duration-500
                      motion-safe:group-hover:scale-105
                      sm:h-10 sm:w-10
                      lg:h-9 lg:w-9
                      xl:h-11 xl:w-11
                      motion-reduce:transition-none
                    "
                    style={{
                      backgroundColor: isActive
                        ? item.darkColor
                        : item.softColor,
                      color: isActive
                        ? "#FFFFFF"
                        : item.darkColor,
                    }}
                  >
                    <Icon
                      size={19}
                      strokeWidth={1.7}
                    />
                  </span>

                  <span className="min-w-0 flex-1">
                    <span
                      className="
                        block text-[11px]
                        font-semibold leading-snug
                        text-[#10475D]
                        xl:text-[12px]
                      "
                    >
                      {item.title}
                    </span>

                    <span className="mt-1 hidden text-[9px] leading-relaxed text-[#67858D] xl:block">
                      {item.subtitle}
                    </span>
                  </span>

                  <ArrowUpRight
                    size={12}
                    className="
                      hidden shrink-0
                      transition-opacity duration-300
                      xl:block
                    "
                    style={{
                      color: item.darkColor,
                      opacity: isActive ? 1 : 0.3,
                    }}
                  />
                </button>
              );
            })}
          </div>

          <div className="mt-5 hidden items-center gap-2 border-t border-[#DCE9E4] pt-4 lg:flex">
            <Activity
              size={15}
              className="shrink-0 text-[#089B92]"
            />

            <p className="text-[10px] leading-relaxed text-[#67858D]">
              One body. Connected systems.
            </p>
          </div>
        </div>

        {/* Anatomy and information */}

        <div className="grid min-w-0 md:grid-cols-[0.85fr_1.15fr] lg:contents">
          <div className="min-w-0 p-2 sm:p-3 md:p-0">
            <ExerciseAnatomy
              system={system}
              activeIndex={activeIndex}
              onSelect={selectSystem}
            />
          </div>

          {/* Clinical information */}

          <div
            className="
              relative isolate min-w-0
              overflow-hidden
              bg-white
              p-5
              sm:p-6
              lg:p-5
              xl:p-7
            "
          >
            <div
              className="
                pointer-events-none absolute
                -right-20 -top-20 -z-10
                h-[230px] w-[230px]
                rounded-full opacity-10
                blur-[65px]
                transition-colors duration-700
              "
              style={{
                backgroundColor: system.color,
              }}
            />

            {/* Same grid cell keeps height stable */}

            <div className="grid">
              {healthSystems.map((item, index) => {
                const Icon = item.icon;
                const isActive =
                  index === activeIndex;

                return (
                  <article
                    key={item.id}
                    aria-hidden={!isActive}
                    inert={!isActive}
                    className={`
                      col-start-1 row-start-1
                      flex min-w-0 flex-col
                      justify-center
                      transition-[opacity,transform,visibility]
                      duration-500
                      ease-[cubic-bezier(0.22,1,0.36,1)]
                      motion-reduce:transition-none
                      ${
                        isActive
                          ? "visible z-10 translate-y-0 opacity-100"
                          : "invisible z-0 translate-y-2 opacity-0"
                      }
                    `}
                  >
                    <span
                      className="
                        pointer-events-none absolute
                        -right-1 -top-5
                        select-none text-[100px]
                        font-light leading-none
                        tracking-[-0.1em]
                        xl:text-[130px]
                      "
                      style={{
                        color: `${item.color}09`,
                      }}
                      aria-hidden="true"
                    >
                      {item.number}
                    </span>

                    <div className="relative flex items-center gap-3">
                      <div
                        className="
                          flex h-11 w-11 shrink-0
                          items-center justify-center
                          rounded-[13px]
                          sm:h-12 sm:w-12
                        "
                        style={{
                          backgroundColor:
                            item.softColor,
                          color: item.darkColor,
                        }}
                      >
                        <Icon
                          size={23}
                          strokeWidth={1.7}
                        />
                      </div>

                      <div>
                        <p
                          className="text-[9px] font-semibold uppercase tracking-[0.17em]"
                          style={{
                            color: item.darkColor,
                          }}
                        >
                          System {item.number} / 05
                        </p>

                        <p className="mt-1 text-[11px] text-[#78949A]">
                          {item.subtitle}
                        </p>
                      </div>
                    </div>

                    <h3
                      className="
                        relative mt-4
                        text-[27px] font-medium
                        leading-[1.15]
                        tracking-[-0.045em]
                        text-[#10475D]
                        sm:text-[30px]
                        lg:text-[29px]
                        xl:text-[34px]
                      "
                    >
                      {item.heading}
                    </h3>

                    <p className="mt-3 text-[13px] leading-[1.8] text-[#52727D] xl:text-[14px]">
                      {item.description}
                    </p>

                    {/* Health benefits */}

                    <div className="mt-4 border-t border-[#E0EAE5] pt-4">
                      <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-[#67858D]">
                        Potential health benefits
                      </p>

                      <div className="mt-3 grid gap-x-3 gap-y-2.5 sm:grid-cols-2 md:grid-cols-1 xl:grid-cols-2">
                        {item.benefits.map(
                          (benefit, benefitIndex) => (
                            <div
                              key={benefit}
                              className={`
                                flex items-center gap-2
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
                                  ? `${benefitIndex * 65}ms`
                                  : "0ms",
                              }}
                            >
                              <span
                                className="
                                  flex h-[18px] w-[18px]
                                  shrink-0 items-center
                                  justify-center rounded-full
                                "
                                style={{
                                  backgroundColor:
                                    item.softColor,
                                  color: item.darkColor,
                                }}
                              >
                                <Check
                                  size={11}
                                  strokeWidth={2}
                                />
                              </span>

                              <span className="text-[11px] leading-relaxed text-[#456A76] xl:text-[12px]">
                                {benefit}
                              </span>
                            </div>
                          )
                        )}
                      </div>
                    </div>

                    {/* Movement approaches */}

                    <div className="mt-5">
                      <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-[#67858D]">
                        Movement approaches
                      </p>

                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {item.exercises.map(
                          (exercise) => (
                            <span
                              key={exercise}
                              className="
                                rounded-full border
                                px-2.5 py-1.5
                                text-[10px] font-medium
                              "
                              style={{
                                backgroundColor:
                                  item.softColor,
                                borderColor: `${item.color}20`,
                                color: item.darkColor,
                              }}
                            >
                              {exercise}
                            </span>
                          )
                        )}
                      </div>
                    </div>

                    {/* Medical considerations */}

                    <div
                      className="
                        mt-5 rounded-r-[10px]
                        border-l-2 p-3
                      "
                      style={{
                        backgroundColor: `${item.color}08`,
                        borderColor: item.color,
                      }}
                    >
                      <p
                        className="text-[9px] font-semibold uppercase tracking-[0.14em]"
                        style={{
                          color: item.darkColor,
                        }}
                      >
                        Clinical considerations
                      </p>

                      <p className="mt-1.5 text-[11px] leading-[1.7] text-[#52727D] xl:text-[12px]">
                        {item.consideration}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Navigation footer */}

      <div className="mt-5 flex items-center justify-between gap-3 sm:mt-6">
        <div className="flex items-center gap-3">
          <div className="flex items-baseline gap-1">
            <span
              className="
                text-[29px] font-medium
                leading-none tracking-[-0.06em]
                transition-colors duration-500
              "
              style={{ color: system.darkColor }}
            >
              {system.number}
            </span>

            <span className="text-[11px] text-[#78949A]">
              / 05
            </span>
          </div>

          <div className="flex items-center gap-1">
            {healthSystems.map((item, index) => (
              <button
                key={item.id}
                type="button"
                aria-label={`Explore ${item.title}`}
                aria-pressed={index === activeIndex}
                onClick={() => selectSystem(index)}
                className="flex h-8 items-center justify-center"
              >
                <span
                  className="
                    h-[4px] rounded-full
                    transition-[width,background-color]
                    duration-500
                    motion-reduce:transition-none
                  "
                  style={{
                    width:
                      index === activeIndex
                        ? "28px"
                        : "8px",
                    backgroundColor:
                      index === activeIndex
                        ? system.color
                        : "#C9DDD5",
                  }}
                />
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="mr-2 hidden text-[11px] text-[#67858D] sm:block">
            Explore health systems
          </span>

          <button
            type="button"
            aria-label="Previous health system"
            onClick={() =>
              selectSystem(activeIndex - 1)
            }
            className="
              flex h-10 w-10 items-center
              justify-center rounded-full
              border border-[#C9DDD5]
              bg-white/70 text-[#10475D]
              transition-colors duration-300
              hover:bg-white
              focus-visible:ring-2
              focus-visible:ring-[#149DDB]
            "
          >
            <ArrowLeft size={17} />
          </button>

          <button
            type="button"
            aria-label="Next health system"
            onClick={() =>
              selectSystem(activeIndex + 1)
            }
            className="
              flex h-10 w-10 items-center
              justify-center rounded-full
              text-white
              transition-colors duration-500
              focus-visible:ring-2
              focus-visible:ring-[#149DDB]
            "
            style={{
              backgroundColor: system.darkColor,
            }}
          >
            <ArrowRight size={17} />
          </button>
        </div>
      </div>

      <span
        className="sr-only"
        aria-live="polite"
        aria-atomic="true"
      >
        {system.title}. {system.heading}
      </span>

      {/* Medical disclaimer */}

      <div className="mt-5 flex items-start gap-3 border-t border-[#D2E4DC] pt-4 sm:items-center">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#CBE7E2] bg-[#E1F5F2] text-[#087F91]">
          <ShieldCheck
            size={19}
            strokeWidth={1.7}
          />
        </div>

        <div>
          <p className="text-[12px] font-semibold text-[#10475D] sm:text-[13px]">
            Complementing medical care, not replacing
            it.
          </p>

          <p className="mt-1 text-[11px] leading-relaxed text-[#67858D]">
            Exercise recommendations should be adapted
            to individual medical needs, physical
            abilities and professional guidance.
          </p>
        </div>
      </div>
    </section>
  );
}