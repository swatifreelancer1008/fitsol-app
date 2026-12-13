import {
  ScanLine,
  Compass,
  Sprout,
  HeartHandshake,
} from "lucide-react";

import LifestyleBalanceExplorer from "./LifestyleBalanceExplorer";

import LifestyleIntegratedWellness from "./LifestyleIntegratedWellness";

/* =========================================
   LIFESTYLE PRINCIPLES
========================================= */

const lifestylePrinciples = [
  {
    number: "01",
    title: "Understand.",
    description:
      "Recognise your individual lifestyle patterns.",
    icon: ScanLine,
    color: "#087FA8",
    background: "#E5F4FC",
  },
  {
    number: "02",
    title: "Realign.",
    description:
      "Discover practical, healthier alternatives.",
    icon: Compass,
    color: "#087F79",
    background: "#E1F5F2",
  },
  {
    number: "03",
    title: "Transform.",
    description:
      "Build sustainable habits for everyday living.",
    icon: Sprout,
    color: "#168344",
    background: "#E8F7ED",
  },
];

export default function LifestyleOverview() {
  return (
    <section
      id="lifestyle-overview"
      aria-labelledby="lifestyle-overview-heading"
      className="
        relative isolate
        scroll-mt-28
        overflow-hidden
        bg-[#f5f3eb]
      "
    >
      {/* =========================================
          SECTION BACKGROUND
      ========================================== */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute inset-0 z-0
          overflow-hidden
        "
      >
        {/* Main background */}

        <div
          className="
            absolute inset-0
            bg-[linear-gradient(180deg,#f5f3eb_0%,#f1f6f2_45%,#f4f6f0_100%)]
          "
        />

        {/* Blue ambient light */}

        <div
          className="
            absolute -left-40 top-[10%]
            h-[550px] w-[550px]
            rounded-full
            bg-[#149DDB]/[0.055]
            blur-[130px]
          "
        />

        {/* Teal ambient light */}

        <div
          className="
            absolute left-[35%] top-[35%]
            h-[450px] w-[450px]
            rounded-full
            bg-[#089B92]/[0.045]
            blur-[130px]
          "
        />

        {/* Green ambient light */}

        <div
          className="
            absolute -right-40 top-[45%]
            h-[600px] w-[600px]
            rounded-full
            bg-[#16A34A]/[0.055]
            blur-[140px]
          "
        />

        {/* Exact hero transition */}

        <div
          className="
            absolute inset-x-0 top-0
            h-[120px]
            bg-[linear-gradient(to_bottom,#f5f3eb_0%,rgba(245,243,235,0)_100%)]
          "
        />

        {/* Exact next section transition */}

        <div
          className="
            absolute inset-x-0 bottom-0
            h-[140px]
            bg-[linear-gradient(to_top,#f4f6f0_0%,rgba(244,246,240,0)_100%)]
          "
        />
      </div>

      {/* =========================================
          SHARED FITSOL CONTAINER
      ========================================== */}

      <div
        className="
          relative z-10
          mx-auto w-full
          max-w-[1600px]
          px-5 sm:px-10
          lg:px-16 xl:px-[6%]
          pb-8 pt-7
          sm:pb-10 sm:pt-9
          lg:pb-12 lg:pt-10
        "
      >
        {/* =========================================
            01 — EDITORIAL INTRODUCTION
        ========================================== */}

        <div
          className="
            grid items-center gap-5
            md:grid-cols-[1.02fr_0.98fr]
            md:gap-7
            lg:gap-12
            xl:gap-16
          "
        >
          {/* LEFT — Editorial headline */}

          <div className="min-w-0">
            <div className="flex items-center gap-3">
              <span
                className="
                  h-[2px] w-8
                  shrink-0
                  bg-gradient-to-r
                  from-[#149DDB]
                  via-[#089B92]
                  to-[#16A34A]
                "
              />

              <span
                className="
                  text-[10px]
                  font-semibold
                  uppercase tracking-[0.17em]
                  text-[#087F91]
                  sm:text-[11px]
                "
              >
                The FitSol lifestyle approach
              </span>
            </div>

            <h2
              id="lifestyle-overview-heading"
              className="
                mt-4
                text-[36px]
                font-medium
                leading-[1.08]
                tracking-[-0.055em]
                text-[#10475D]
                sm:text-[46px]
                md:text-[39px]
                lg:text-[48px]
                xl:text-[56px]
                2xl:text-[62px]
              "
            >
              A healthier life begins

              <span
                className="
                  mt-1 block
                  bg-gradient-to-r
                  from-[#087FA8]
                  via-[#089B92]
                  to-[#168344]
                  bg-clip-text
                  font-serif italic
                  font-normal
                  text-transparent
                "
              >
                with everyday choices.
              </span>
            </h2>

            {/* Signature accent */}

            <div
              aria-hidden="true"
              className="mt-5 flex items-center gap-2"
            >
              <span
                className="
                  h-[2px] w-12
                  bg-gradient-to-r
                  from-[#149DDB]
                  to-[#16A34A]
                "
              />

              <span
                className="
                  h-1 w-1
                  rounded-full
                  bg-[#089B92]
                "
              />

              <span
                className="
                  h-px w-10
                  bg-[#C9DDD5]
                "
              />
            </div>

            <p
              className="
                mt-4 max-w-[490px]
                text-[14px]
                leading-[1.8]
                text-[#52727D]
                sm:text-[15px]
                xl:text-[16px]
              "
            >
              Beyond temporary changes.
              Towards a healthier, more balanced
              and sustainable way of living.
            </p>
          </div>

          {/* RIGHT — SEO-enriched information */}

          <div className="min-w-0">
            <p
              className="
                text-[13px]
                leading-[1.85]
                text-[#52727D]
                sm:text-[14px]
                xl:text-[15px]
              "
            >
              Modern lifestyles often involve
              demanding work schedules, reduced
              physical activity, irregular eating
              habits, inadequate sleep and
              everyday stress. Over time, these
              patterns can influence physical
              health, emotional well-being and
              overall quality of life.
            </p>

            <p
              className="
                mt-3
                text-[13px]
                leading-[1.85]
                text-[#52727D]
                sm:text-[14px]
                xl:text-[15px]
              "
            >
              The{" "}
              <strong
                className="
                  font-semibold
                  text-[#10475D]
                "
              >
                FitSol Lifestyle Counselling
                Program in South Delhi
              </strong>{" "}
              focuses on understanding individual
              lifestyle patterns, identifying
              barriers to healthy living and
              developing practical strategies
              for meaningful behavioural change.
            </p>

            <p
              className="
                mt-3
                text-[13px]
                leading-[1.85]
                text-[#52727D]
                sm:text-[14px]
                xl:text-[15px]
              "
            >
              Rather than following a
              one-size-fits-all approach,
              personalised lifestyle guidance
              considers your health requirements,
              daily responsibilities, personal
              circumstances and long-term
              wellness goals.
            </p>

            {/* Editorial statement */}

            <div
              className="
                mt-4 flex items-center
                gap-3
                border-l-2
                border-[#089B92]
                pl-4
              "
            >
              <HeartHandshake
                size={23}
                strokeWidth={1.5}
                className="
                  shrink-0
                  text-[#089B92]
                "
                aria-hidden="true"
              />

              <p
                className="
                  text-[12px]
                  font-medium
                  leading-relaxed
                  text-[#10475D]
                  sm:text-[13px]
                "
              >
                Better habits. Not just
                better intentions.
              </p>
            </div>
          </div>
        </div>

        {/* =========================================
            02 — THREE LIFESTYLE PRINCIPLES
        ========================================== */}

        <div
          className="
            relative mt-6
            grid grid-cols-1
            overflow-hidden
            rounded-[18px]
            border border-[#D5E3DC]
            bg-white/65
            sm:mt-7 sm:grid-cols-3
            lg:mt-8 lg:rounded-[20px]
          "
        >
          {lifestylePrinciples.map(
            (principle, index) => {
              const Icon = principle.icon;

              return (
                <article
                  key={principle.number}
                  className={`
                    group relative isolate
                    flex min-w-0
                    items-center gap-3
                    overflow-hidden
                    p-4
                    sm:flex-col
                    sm:items-start
                    sm:gap-3 sm:p-4
                    lg:flex-row
                    lg:items-center
                    lg:p-5
                    xl:gap-4
                    ${
                      index !==
                      lifestylePrinciples.length - 1
                        ? "border-b border-[#D5E3DC] sm:border-b-0 sm:border-r"
                        : ""
                    }
                  `}
                >
                  {/* Subtle editorial number */}

                  <span
                    aria-hidden="true"
                    className="
                      pointer-events-none
                      absolute -right-1 -top-2
                      -z-10
                      text-[64px]
                      font-medium
                      leading-none
                      tracking-[-0.09em]
                      opacity-[0.045]
                      xl:text-[80px]
                    "
                    style={{
                      color: principle.color,
                    }}
                  >
                    {principle.number}
                  </span>

                  {/* Principle icon */}

                  <div
                    className="
                      relative flex
                      h-12 w-12
                      shrink-0
                      items-center justify-center
                      rounded-[13px]
                      transition-transform
                      duration-500
                      motion-safe:group-hover:scale-105
                      motion-reduce:transition-none
                      xl:h-14 xl:w-14
                    "
                    style={{
                      color: principle.color,

                      backgroundColor:
                        principle.background,
                    }}
                  >
                    <Icon
                      size={25}
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </div>

                  {/* Principle text */}

                  <div className="min-w-0">
                    <h3
                      className="
                        text-[15px]
                        font-semibold
                        leading-tight
                        tracking-[-0.025em]
                        text-[#10475D]
                        xl:text-[17px]
                      "
                    >
                      {principle.title}
                    </h3>

                    <p
                      className="
                        mt-1.5
                        text-[11px]
                        leading-relaxed
                        text-[#67858D]
                        xl:text-[12px]
                      "
                    >
                      {principle.description}
                    </p>
                  </div>
                </article>
              );
            }
          )}

          {/* Signature gradient border */}

          <div
            aria-hidden="true"
            className="
              absolute inset-x-0 bottom-0
              h-px
              bg-gradient-to-r
              from-[#149DDB]/60
              via-[#089B92]/60
              to-[#16A34A]/60
            "
          />
        </div>

        {/* =========================================
            03 — INTERACTIVE WELLNESS EXPLORER
        ========================================== */}

        <LifestyleBalanceExplorer />

        {/* =========================================
            04 — INTEGRATED WELLNESS
        ========================================== */}

        <LifestyleIntegratedWellness />
      </div>
    </section>
  );
}