"use client";

import { useState, useRef } from "react";
import Link from "next/link";

import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  HeartHandshake,
  Sparkles,
} from "lucide-react";

import { geriatricCare } from "./geriatric-data";
import GeriatricCareSculpture from "./GeriatricCareSculpture";

export default function GeriatricCareExplorer() {
  const [activeIndex, setActiveIndex] = useState(0);

  const touchStart = useRef<number | null>(null);

  const total = geriatricCare.length;
  const active = geriatricCare[activeIndex];

  function selectCare(index: number) {
    setActiveIndex((index + total) % total);
  }

  return (
    <section
      id="geriatric-care-explorer"
      aria-labelledby="geriatric-care-heading"
      className="
        relative isolate mt-7
        scroll-mt-28 overflow-hidden
        rounded-[22px]
        bg-[linear-gradient(135deg,#092C36_0%,#10475D_48%,#10483C_100%)]
        p-4
        shadow-[0_18px_50px_rgba(9,44,54,0.12)]
        sm:mt-9 sm:rounded-[26px] sm:p-5
        lg:mt-10 lg:rounded-[30px] lg:p-6
        xl:p-8
      "
    >
      {/* =====================================
          FADED ARCHITECTURAL BACKGROUND
      ====================================== */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute inset-0 -z-10 overflow-hidden
        "
      >
        {/* Ambient blue light */}

        <div
          className="
            absolute -left-40 top-[15%]
            h-[450px] w-[450px]
            rounded-full bg-[#149DDB]/10
            blur-[130px]
          "
        />

        {/* Ambient green light */}

        <div
          className="
            absolute -bottom-40 -right-40
            h-[500px] w-[500px]
            rounded-full bg-[#16A34A]/10
            blur-[140px]
          "
        />

        {/* Faded technical wall grid */}

        <div
          className="
            absolute inset-0
            opacity-[0.045]
            bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)]
            bg-[size:48px_48px]
            lg:bg-[size:56px_56px]
            [mask-image:radial-gradient(ellipse_at_center,black_10%,transparent_90%)]
          "
        />

        {/* Subtle perspective floor grid */}

        <div
          className="
            absolute inset-x-0 bottom-0
            h-[60%] overflow-hidden
            opacity-[0.075]
            [perspective:650px]
            [mask-image:linear-gradient(to_bottom,transparent_0%,black_45%,transparent_100%)]
          "
        >
          <div
            className="
              absolute -inset-x-[60%]
              bottom-0 h-[180%]
              origin-bottom
              bg-[linear-gradient(to_right,#83D6FA_1px,transparent_1px),linear-gradient(to_bottom,#A5E6B5_1px,transparent_1px)]
              bg-[size:56px_56px]
              [transform:rotateX(68deg)]
            "
          />
        </div>

        {/* Simple faded contours */}

        <svg
          viewBox="0 0 500 500"
          fill="none"
          className="
            absolute -right-44 -top-48
            h-[500px] w-[500px]
            opacity-[0.07]
            [mask-image:radial-gradient(ellipse_at_top_right,black_0%,transparent_85%)]
          "
        >
          {Array.from({ length: 8 }).map(
            (_, index) => (
              <circle
                key={index}
                cx="320"
                cy="180"
                r={50 + index * 28}
                stroke="#A5E6B5"
                strokeWidth=".7"
              />
            )
          )}
        </svg>
      </div>

      {/* =====================================
          EDITORIAL HEADER
      ====================================== */}

      <div
        className="
          flex items-center justify-between gap-3
        "
      >
        <div className="flex items-center gap-2">
          <span
            className="
              h-1.5 w-1.5 shrink-0
              rounded-full bg-[#A5E6B5]
            "
          />

          <span
            className="
              text-[9px] font-medium
              uppercase tracking-[0.14em]
              text-[#C3E1DE]
              sm:text-[11px]
            "
          >
            The FitSol integrated care ecosystem
          </span>
        </div>

        <span
          className="
            shrink-0 text-[10px]
            text-[#B9D4D7]
            sm:text-[12px]
          "
        >
          05 care dimensions
        </span>
      </div>

      <div
        className="
          mt-4 grid items-end gap-4
          md:grid-cols-[minmax(0,1fr)_minmax(0,0.7fr)]
          lg:gap-8
        "
      >
        <h2
          id="geriatric-care-heading"
          className="
            text-[30px] font-medium
            leading-[1.1]
            tracking-[-0.045em]
            text-white
            sm:text-[38px]
            lg:text-[42px]
            xl:text-[48px]
          "
        >
          Every aspect of ageing.

          <span
            className="
              mt-1 block
              bg-gradient-to-r
              from-[#83D6FA]
              via-[#72E4D5]
              to-[#A5E6B5]
              bg-clip-text
              font-serif font-normal italic
              text-transparent
            "
          >
            Beautifully connected.
          </span>
        </h2>

        <div className="min-w-0">
          <p
            className="
              max-w-[430px]
              text-[14px] leading-[1.75]
              text-[#D0E4E3]
              sm:text-[15px]
            "
          >
            Multiple healthcare disciplines working
            together towards one purpose — your
            quality of life, independence and
            everyday well-being.
          </p>

          <div
            className="
              mt-3 flex items-center gap-2
              text-[11px] font-medium
              text-[#A5E6B5]
              sm:text-[12px]
            "
          >
            <Sparkles
              size={14}
              strokeWidth={1.5}
              aria-hidden="true"
            />

            Interactive healthy ageing experience
          </div>
        </div>
      </div>

      {/* =====================================
          MAIN THREE-COLUMN EXPLORER
      ====================================== */}

      <div
        className="
          relative mt-6 grid min-w-0
          overflow-hidden
          rounded-[18px]
          border border-white/10
          bg-[#092C36]/25
          sm:mt-7 sm:rounded-[22px]
          lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.45fr)_minmax(0,1.5fr)]
          xl:grid-cols-[minmax(0,0.85fr)_minmax(0,1.5fr)_minmax(0,1.55fr)]
        "
      >
        {/* ===================================
            LEFT HEALTHCARE SELECTORS
        ==================================== */}

        <div
          className="
            relative min-w-0
            border-b border-white/10
            p-3 sm:p-4
            lg:flex lg:flex-col
            lg:justify-center
            lg:border-b-0 lg:border-r
            lg:p-3 xl:p-4
          "
        >
          <div
            className="
              mb-3 flex items-center
              justify-between gap-2
            "
          >
            <span
              className="
                text-[10px] font-medium
                uppercase tracking-[0.14em]
                text-[#C3E1DE]
              "
            >
              Explore care
            </span>

            <span
              className="
                text-[11px] text-[#B9D4D7]
              "
            >
              05
            </span>
          </div>

          <div
            className="
              relative grid grid-cols-2 gap-2
              sm:grid-cols-5
              lg:grid-cols-1
            "
          >
            {/* Sliding desktop active background */}

            <div
              aria-hidden="true"
              className="
                pointer-events-none
                absolute inset-x-0 top-0
                hidden rounded-[12px]
                border border-white/20
                bg-white/[0.09]
                transition-[transform,border-color]
                duration-500
                ease-[cubic-bezier(0.22,1,0.36,1)]
                motion-reduce:transition-none
                lg:block
              "
              style={{
                height: "calc((100% - 32px) / 5)",
                transform: `translateY(calc(${activeIndex * 100}% + ${activeIndex * 8}px))`,
                borderColor: `${active.lightColor}60`,
              }}
            />

            {geriatricCare.map((item, index) => {
              const Icon = item.icon;

              const isActive =
                activeIndex === index;

              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => selectCare(index)}
                  className={`
                    group relative z-10
                    flex min-w-0
                    min-h-[76px]
                    flex-col items-center
                    justify-center gap-2
                    overflow-hidden rounded-[12px]
                    border px-2 py-3
                    text-center
                    transition-all duration-500
                    focus-visible:outline-none
                    focus-visible:ring-2
                    focus-visible:ring-[#A5E6B5]
                    motion-reduce:transition-none
                    sm:min-h-[88px]
                    lg:h-[76px] lg:min-h-0
                    lg:flex-row lg:justify-start
                    lg:gap-2.5 lg:px-2.5 lg:py-2
                    lg:text-left
                    xl:gap-3 xl:px-3
                    ${
                      isActive
                        ? "border-white/20 bg-white/10 text-white lg:border-transparent lg:bg-transparent"
                        : "border-white/10 bg-white/[0.025] text-[#C3E1DE] hover:bg-white/[0.07]"
                    }
                    ${
                      index === total - 1
                        ? "col-span-2 sm:col-span-1"
                        : ""
                    }
                  `}
                >
                  {/* Active left accent */}

                  <span
                    aria-hidden="true"
                    className="
                      absolute inset-y-3 left-0
                      w-[2px] rounded-full
                      transition-opacity duration-500
                      motion-reduce:transition-none
                    "
                    style={{
                      backgroundColor:
                        item.lightColor,
                      opacity: isActive ? 1 : 0,
                    }}
                  />

                  {/* Healthcare icon */}

                  <div
                    className="
                      flex h-10 w-10 shrink-0
                      items-center justify-center
                      rounded-[10px]
                      transition-colors duration-500
                      motion-reduce:transition-none
                      lg:h-9 lg:w-9
                      xl:h-11 xl:w-11
                    "
                    style={{
                      color: isActive
                        ? "#FFFFFF"
                        : item.lightColor,
                      backgroundColor: isActive
                        ? item.darkColor
                        : `${item.lightColor}15`,
                    }}
                  >
                    <Icon
                      aria-hidden="true"
                      strokeWidth={1.5}
                      className="
                        h-5 w-5 xl:h-6 xl:w-6
                      "
                    />
                  </div>

                  {/* Selector label */}

                  <div className="min-w-0 flex-1">
                    <span
                      className="
                        block text-[12px]
                        font-semibold leading-[1.35]
                        xl:text-[13px]
                      "
                    >
                      {item.title}
                    </span>

                    <span
                      className="
                        mt-1 hidden
                        text-[10px] leading-[1.4]
                        text-[#B9D4D7]
                        xl:block
                      "
                    >
                      {item.subtitle}
                    </span>
                  </div>

                  <ArrowUpRight
                    aria-hidden="true"
                    size={13}
                    strokeWidth={1.5}
                    className={`
                      hidden shrink-0 xl:block
                      transition-opacity duration-500
                      motion-reduce:transition-none
                      ${
                        isActive
                          ? "opacity-100"
                          : "opacity-30"
                      }
                    `}
                  />
                </button>
              );
            })}
          </div>

          <div
            className="
              mt-4 hidden items-center gap-2
              border-t border-white/10 pt-4
              lg:flex
            "
          >
            <HeartHandshake
              aria-hidden="true"
              size={16}
              strokeWidth={1.5}
              className="shrink-0 text-[#A5E6B5]"
            />

            <span
              className="
                text-[11px] leading-relaxed
                text-[#B9D4D7]
              "
            >
              Healthcare designed around you.
            </span>
          </div>
        </div>

        {/* ===================================
            SCULPTURE + INFORMATION WRAPPER
        ==================================== */}

        <div
          className="
            grid min-w-0
            md:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]
            lg:contents
          "
        >
          {/* Central architectural sculpture */}

          <div
            className="
              relative flex w-full min-w-0
              items-center justify-center
              overflow-hidden
              px-1 py-3 sm:px-3
              lg:px-1 lg:py-4
              xl:px-3
            "
          >
            <GeriatricCareSculpture
              activeIndex={activeIndex}
              onSelect={selectCare}
            />
          </div>

          {/* =================================
              RIGHT CLINICAL INFORMATION PANEL
          ================================== */}

          <div
            onTouchStart={(event) => {
              touchStart.current =
                event.touches[0].clientX;
            }}
            onTouchEnd={(event) => {
              if (touchStart.current === null) {
                return;
              }

              const distance =
                touchStart.current -
                event.changedTouches[0].clientX;

              if (distance > 65) {
                selectCare(activeIndex + 1);
              } else if (distance < -65) {
                selectCare(activeIndex - 1);
              }

              touchStart.current = null;
            }}
            onTouchCancel={() => {
              touchStart.current = null;
            }}
            className="
              relative isolate m-2 min-w-0
              overflow-hidden rounded-[15px]
              bg-[linear-gradient(145deg,#FFFFFF_0%,#F1F9F7_70%,#E8F4EB_100%)]
              p-4
              sm:m-3 sm:p-5
              lg:ml-0 lg:p-5
              xl:p-6
              [touch-action:pan-y]
            "
          >
            {/* Active ambient colour */}

            <div
              aria-hidden="true"
              className="
                pointer-events-none
                absolute -right-20 -top-20 -z-10
                h-[240px] w-[240px]
                rounded-full blur-[75px]
                transition-colors duration-700
                motion-reduce:transition-none
              "
              style={{
                backgroundColor: `${active.color}12`,
              }}
            />

            {/* =================================
                STABLE-HEIGHT CONTENT TRANSITION
            ================================== */}

            <div className="grid min-w-0">
              {geriatricCare.map((item, index) => {
                const Icon = item.icon;

                const isActive =
                  activeIndex === index;

                return (
                  <article
                    key={item.id}
                    aria-hidden={!isActive}
                    inert={!isActive}
                    className={`
                      relative min-w-0
                      col-start-1 row-start-1
                      transition-[opacity,transform,visibility]
                      duration-500
                      ease-[cubic-bezier(0.22,1,0.36,1)]
                      motion-reduce:transition-none
                      ${
                        isActive
                          ? "visible z-10 translate-y-0 opacity-100"
                          : "invisible pointer-events-none translate-y-2 opacity-0"
                      }
                    `}
                  >
                    {/* Large faded number */}

                    <span
                      aria-hidden="true"
                      className="
                        pointer-events-none
                        absolute -right-1 -top-5
                        select-none
                        text-[100px] font-light
                        leading-none
                        tracking-[-0.09em]
                        opacity-[0.045]
                        xl:text-[125px]
                      "
                      style={{
                        color: item.color,
                      }}
                    >
                      {item.number}
                    </span>

                    {/* Clinical identity */}

                    <div
                      className="
                        relative flex items-center gap-3
                      "
                    >
                      <div
                        className="
                          flex h-12 w-12 shrink-0
                          items-center justify-center
                          rounded-[13px]
                          xl:h-14 xl:w-14
                        "
                        style={{
                          color: item.darkColor,
                          backgroundColor:
                            item.softColor,
                        }}
                      >
                        <Icon
                          aria-hidden="true"
                          strokeWidth={1.5}
                          className="
                            h-6 w-6 xl:h-7 xl:w-7
                          "
                        />
                      </div>

                      <div className="min-w-0">
                        <span
                          className="
                            block text-[10px]
                            font-semibold uppercase
                            tracking-[0.14em]
                          "
                          style={{
                            color: item.darkColor,
                          }}
                        >
                          Care dimension{" "}
                          {item.number} / 05
                        </span>

                        <span
                          className="
                            mt-1 block text-[12px]
                            leading-relaxed
                            text-[#52727D]
                          "
                        >
                          {item.subtitle}
                        </span>
                      </div>
                    </div>

                    {/* Main clinical heading */}

                    <h3
                      className="
                        relative mt-4
                        text-[26px] font-medium
                        leading-[1.16]
                        tracking-[-0.045em]
                        text-[#10475D]
                        sm:text-[28px]
                        lg:text-[29px]
                        xl:text-[34px]
                      "
                    >
                      {item.heading}
                    </h3>

                    <p
                      className="
                        relative mt-3
                        text-[14px] leading-[1.75]
                        text-[#456A76]
                        xl:text-[15px]
                      "
                    >
                      {item.description}
                    </p>

                    <div
                      className="
                        my-4 h-px bg-[#D5E3DC]
                      "
                    />

                    {/* Areas of care */}

                    <h4
                      className="
                        text-[10px] font-semibold
                        uppercase tracking-[0.15em]
                        text-[#52727D]
                      "
                    >
                      Areas of care
                    </h4>

                    <ul className="mt-3 space-y-2.5">
                      {item.benefits.map(
                        (benefit, benefitIndex) => (
                          <li
                            key={benefit}
                            className={`
                              flex items-start gap-2.5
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
                              transitionDelay:
                                isActive
                                  ? `${benefitIndex * 55}ms`
                                  : "0ms",
                            }}
                          >
                            <span
                              className="
                                mt-0.5 flex h-5 w-5
                                shrink-0 items-center
                                justify-center
                                rounded-full
                              "
                              style={{
                                color: item.darkColor,
                                backgroundColor:
                                  item.softColor,
                              }}
                            >
                              <Check
                                aria-hidden="true"
                                size={12}
                                strokeWidth={1.8}
                              />
                            </span>

                            <span
                              className="
                                text-[13px]
                                leading-[1.55]
                                text-[#456A76]
                                xl:text-[14px]
                              "
                            >
                              {benefit}
                            </span>
                          </li>
                        )
                      )}
                    </ul>

                    {/* Individual clinical focus */}

                    <div
                      className="
                        mt-4 rounded-r-[10px]
                        border-l-2 px-3 py-3
                      "
                      style={{
                        backgroundColor:
                          item.softColor,
                        borderColor: item.color,
                      }}
                    >
                      <h4
                        className="
                          text-[10px] font-semibold
                          uppercase tracking-[0.12em]
                        "
                        style={{
                          color: item.darkColor,
                        }}
                      >
                        Personalised care focus
                      </h4>

                      <p
                        className="
                          mt-1.5 text-[12px]
                          leading-[1.7]
                          text-[#456A76]
                          xl:text-[13px]
                        "
                      >
                        {item.focus}
                      </p>
                    </div>

                    {/* Related program link */}

                    <Link
                      href={item.href}
                      tabIndex={isActive ? 0 : -1}
                      className="
                        group mt-4 inline-flex
                        min-h-11 items-center gap-2
                        rounded-[5px]
                        text-[13px] font-semibold
                        focus-visible:outline-none
                        focus-visible:ring-2
                        focus-visible:ring-[#089B92]
                      "
                      style={{
                        color: item.darkColor,
                      }}
                    >
                      {item.linkLabel}

                      <ArrowUpRight
                        aria-hidden="true"
                        size={15}
                        strokeWidth={1.6}
                        className="
                          transition-transform duration-300
                          motion-safe:group-hover:translate-x-0.5
                          motion-safe:group-hover:-translate-y-0.5
                          motion-reduce:transition-none
                        "
                      />
                    </Link>
                  </article>
                );
              })}
            </div>

            {/* =================================
                PROGRESS AND NAVIGATION
            ================================== */}

            <div
              className="
                mt-3 flex items-center gap-3
                border-t border-[#D5E3DC]
                pt-4
              "
            >
              <div className="min-w-0 flex-1">
                <div
                  className="
                    flex items-baseline gap-1
                  "
                >
                  <span
                    className="
                      text-[24px] font-medium
                      leading-none
                      tracking-[-0.05em]
                      text-[#10475D]
                      tabular-nums
                    "
                  >
                    {active.number}
                  </span>

                  <span
                    className="
                      text-[11px] text-[#52727D]
                    "
                  >
                    / 05
                  </span>
                </div>

                {/* Interactive progress segments */}

                <div className="mt-1 flex gap-1">
                  {geriatricCare.map(
                    (item, index) => (
                      <button
                        key={item.id}
                        type="button"
                        aria-label={`Select ${item.title}`}
                        aria-pressed={
                          activeIndex === index
                        }
                        onClick={() =>
                          selectCare(index)
                        }
                        className="
                          flex h-6 flex-1
                          items-center
                          rounded-sm
                          focus-visible:outline-none
                          focus-visible:ring-2
                          focus-visible:ring-[#089B92]
                        "
                      >
                        <span
                          className="
                            h-[3px] w-full rounded-full
                            transition-colors duration-500
                            motion-reduce:transition-none
                          "
                          style={{
                            backgroundColor:
                              activeIndex === index
                                ? item.darkColor
                                : "#D5E3DC",
                          }}
                        />
                      </button>
                    )
                  )}
                </div>
              </div>

              {/* Previous and next controls */}

              <div className="flex shrink-0 gap-2">
                <button
                  type="button"
                  aria-label="Previous care dimension"
                  onClick={() =>
                    selectCare(activeIndex - 1)
                  }
                  className="
                    flex h-11 w-11
                    items-center justify-center
                    rounded-full
                    border border-[#C9DDD5]
                    text-[#10475D]
                    transition-colors duration-300
                    hover:bg-white
                    focus-visible:outline-none
                    focus-visible:ring-2
                    focus-visible:ring-[#089B92]
                    motion-reduce:transition-none
                  "
                >
                  <ArrowLeft
                    aria-hidden="true"
                    size={18}
                    strokeWidth={1.6}
                  />
                </button>

                <button
                  type="button"
                  aria-label="Next care dimension"
                  onClick={() =>
                    selectCare(activeIndex + 1)
                  }
                  className="
                    flex h-11 w-11
                    items-center justify-center
                    rounded-full
                    bg-gradient-to-br
                    from-[#0876A5]
                    via-[#089B92]
                    to-[#168344]
                    text-white
                    transition-transform duration-300
                    motion-safe:hover:scale-105
                    focus-visible:outline-none
                    focus-visible:ring-2
                    focus-visible:ring-[#089B92]
                    focus-visible:ring-offset-2
                    motion-reduce:transition-none
                  "
                >
                  <ArrowRight
                    aria-hidden="true"
                    size={18}
                    strokeWidth={1.6}
                  />
                </button>
              </div>
            </div>

            {/* Accessible announcement */}

            <span
              role="status"
              aria-live="polite"
              className="sr-only"
            >
              Care dimension {activeIndex + 1} of{" "}
              {total}. {active.title}.{" "}
              {active.heading}
            </span>
          </div>
        </div>
      </div>

      {/* =====================================
          ECOSYSTEM FOOTER
      ====================================== */}

      <div
        className="
          mt-4 flex flex-col
          items-center justify-between gap-2
          text-center
          sm:mt-5 sm:flex-row sm:text-left
        "
      >
        <div className="flex items-center gap-2">
          <HeartHandshake
            aria-hidden="true"
            size={18}
            strokeWidth={1.5}
            className="shrink-0 text-[#A5E6B5]"
          />

          <p
            className="
              text-[12px] font-medium
              leading-relaxed text-[#C3E1DE]
              sm:text-[13px]
            "
          >
            One individual. Five care dimensions.
            One integrated approach.
          </p>
        </div>

        <span
          className="
            text-[11px] text-[#B9D4D7]
            sm:text-[12px]
          "
        >
          Explore at your own pace.
        </span>
      </div>
    </section>
  );
}