import NextImage from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, Plus } from "lucide-react";

const highlights = [
  {
    label: "Personalised nutrition",
    color: "#168344",
    background: "#E0F3E5",
  },
  {
    label: "Structured physical activity",
    color: "#0876A5",
    background: "#E0F0F8",
  },
];

export default function NutritionIntegratedWellness() {
  return (
    <section
      aria-labelledby="integrated-wellness-heading"
      className="
        relative isolate mt-5 overflow-hidden

        rounded-[20px]
        border border-[#CDE2D8]
        bg-[#F1F9F7]

        shadow-[0_8px_30px_rgba(16,71,93,0.05)]

        sm:mt-6 sm:rounded-[24px]
        lg:mt-7 lg:rounded-[26px]
      "
    >
      {/* =====================================
          MAIN RESPONSIVE GRID
      ====================================== */}

      <div
        className="
          grid items-stretch

          md:grid-cols-[minmax(0,0.45fr)_minmax(0,0.55fr)]
        "
      >
        {/* =====================================
            LEFT — DARK PHOTOGRAPHIC PANEL
        ====================================== */}

        <div
          className="
            relative isolate flex min-w-0
            flex-col justify-center overflow-hidden

            bg-[linear-gradient(135deg,#092C36_0%,#10475D_48%,#10483C_100%)]

            p-4
            sm:p-5
            lg:p-5
            xl:p-6
          "
        >
          {/* Ambient background */}

          <div
            aria-hidden="true"
            className="
              pointer-events-none absolute
              inset-0 -z-10 overflow-hidden
            "
          >
            <div
              className="
                absolute -left-24 -top-32
                h-[280px] w-[280px]
                rounded-full bg-[#149DDB]/15
                blur-[80px]
              "
            />

            <div
              className="
                absolute -bottom-32 -right-24
                h-[300px] w-[300px]
                rounded-full bg-[#16A34A]/15
                blur-[85px]
              "
            />

            <svg
              viewBox="0 0 400 400"
              fill="none"
              className="
                absolute -bottom-52 -left-48
                h-[400px] w-[400px]
                text-[#86DEB6]/10
              "
            >
              {Array.from({ length: 10 }).map(
                (_, index) => (
                  <circle
                    key={index}
                    cx="200"
                    cy="200"
                    r={35 + index * 17}
                    stroke="currentColor"
                    strokeWidth="0.8"
                  />
                )
              )}
            </svg>
          </div>

          {/* ===================================
              TOP EDITORIAL LABEL
          ==================================== */}

          <div
            className="
              mb-3 flex items-center gap-3
            "
          >
            <span
              className="
                whitespace-nowrap
                text-[9px] font-semibold
                uppercase tracking-[0.18em]
                text-[#A5E5D0]

                lg:text-[10px]
              "
            >
              Connected care
            </span>

            <span
              aria-hidden="true"
              className="
                h-px flex-1

                bg-[linear-gradient(90deg,rgba(134,222,182,0.4),transparent)]
              "
            />
          </div>

          {/* ===================================
              UNIFIED PHOTOGRAPHIC COMPOSITION
          ==================================== */}

          <div
            className="
              relative isolate grid w-full
              grid-cols-2 overflow-hidden

              rounded-[14px]
              border border-white/15

              bg-[#10475D]

              sm:rounded-[16px]
              lg:rounded-[18px]
            "
          >
            {/* =================================
                01 — MEDICAL NUTRITION
            ================================== */}

            <div
              className="
                group relative isolate
                min-w-0 overflow-hidden

                h-[175px]
                sm:h-[210px]
                md:h-[200px]
                lg:h-[210px]
                xl:h-[225px]
              "
            >
              <NextImage
                src="/programs/medical-nutrition.png"
                alt="Personalised medical nutrition consultation at FitSol"
                fill
                sizes="(max-width: 767px) 45vw, (max-width: 1279px) 22vw, 320px"
                className="
                  object-cover object-top

                  transition-transform
                  duration-[1000ms]
                  ease-[cubic-bezier(0.22,1,0.36,1)]

                  motion-safe:group-hover:scale-105
                  motion-reduce:transition-none
                "
              />

              {/* Image gradient overlay */}

              <div
                aria-hidden="true"
                className="
                  pointer-events-none absolute inset-0

                  bg-[linear-gradient(180deg,rgba(9,44,54,0.08)_0%,transparent_30%,rgba(9,44,54,0.25)_55%,rgba(9,44,54,0.96)_100%)]
                "
              />

              {/* Program index */}

              <span
                aria-hidden="true"
                className="
                  absolute left-3 top-3

                  rounded-full border
                  border-white/30
                  bg-black/20

                  px-2.5 py-1
                  text-[9px] font-medium
                  text-white backdrop-blur-md
                "
              >
                01
              </span>

              {/* Caption */}

              <div
                className="
                  absolute inset-x-0 bottom-0
                  p-3 sm:p-4
                "
              >
                <p
                  className="
                    text-[9px] font-medium
                    uppercase tracking-[0.1em]
                    text-[#A5E5D0]

                    lg:text-[10px]
                  "
                >
                  Medical Nutrition
                </p>

                <p
                  className="
                    mt-1 font-serif italic
                    leading-none text-white

                    text-[25px]
                    sm:text-[32px]
                    md:text-[27px]
                    lg:text-[34px]
                    xl:text-[38px]
                  "
                >
                  Nourish.
                </p>

                <span
                  aria-hidden="true"
                  className="
                    mt-2 block h-px w-7
                    origin-left bg-[#9BE6BB]

                    transition-transform duration-500

                    motion-safe:group-hover:scale-x-150
                    motion-reduce:transition-none
                  "
                />
              </div>
            </div>

            {/* =================================
                02 — MEDICAL EXERCISE
            ================================== */}

            <Link
              href="/wellness-program/medical-exercise"
              aria-label="Explore FitSol Medical Exercise Program"
              className="
                group relative isolate
                block min-w-0 overflow-hidden

                border-l border-white/25

                h-[175px]
                sm:h-[210px]
                md:h-[200px]
                lg:h-[210px]
                xl:h-[225px]

                focus-visible:outline-none
                focus-visible:ring-2
                focus-visible:ring-inset
                focus-visible:ring-[#86DEB6]
              "
            >
              <NextImage
                src="/programs/medical-exercise.png"
                alt="Guided medical exercise and physiotherapy at FitSol"
                fill
                sizes="(max-width: 767px) 45vw, (max-width: 1279px) 22vw, 320px"
                className="
                  object-cover object-top

                  transition-transform
                  duration-[1000ms]
                  ease-[cubic-bezier(0.22,1,0.36,1)]

                  motion-safe:group-hover:scale-105
                  motion-reduce:transition-none
                "
              />

              {/* Image gradient overlay */}

              <div
                aria-hidden="true"
                className="
                  pointer-events-none absolute inset-0

                  bg-[linear-gradient(180deg,rgba(9,44,54,0.08)_0%,transparent_30%,rgba(9,44,54,0.25)_55%,rgba(9,44,54,0.96)_100%)]
                "
              />

              {/* Navigation arrow */}

              <span
                className="
                  absolute right-3 top-3

                  flex h-8 w-8 shrink-0
                  items-center justify-center
                  rounded-full

                  border border-white/30
                  bg-white/15 text-white

                  backdrop-blur-md

                  transition-colors duration-300

                  group-hover:bg-white
                  group-hover:text-[#10475D]
                "
              >
                <ArrowUpRight
                  size={16}
                  strokeWidth={1.6}
                  aria-hidden="true"
                  className="
                    transition-transform duration-300

                    motion-safe:group-hover:-translate-y-0.5
                    motion-safe:group-hover:translate-x-0.5
                    motion-reduce:transition-none
                  "
                />
              </span>

              {/* Caption */}

              <div
                className="
                  absolute inset-x-0 bottom-0
                  p-3 sm:p-4
                "
              >
                <p
                  className="
                    text-[9px] font-medium
                    uppercase tracking-[0.1em]
                    text-[#91D9F5]

                    lg:text-[10px]
                  "
                >
                  Medical Exercise
                </p>

                <p
                  className="
                    mt-1 font-serif italic
                    leading-none text-white

                    text-[25px]
                    sm:text-[32px]
                    md:text-[27px]
                    lg:text-[34px]
                    xl:text-[38px]
                  "
                >
                  Move.
                </p>

                <span
                  aria-hidden="true"
                  className="
                    mt-2 block h-px w-7
                    origin-left bg-[#91D9F5]

                    transition-transform duration-500

                    motion-safe:group-hover:scale-x-150
                    motion-reduce:transition-none
                  "
                />
              </div>
            </Link>

            {/* =================================
                CENTRAL CONNECTION EMBLEM
            ================================== */}

            <div
              aria-hidden="true"
              className="
                pointer-events-none absolute
                left-1/2 top-1/2 z-20

                flex h-9 w-9
                -translate-x-1/2
                -translate-y-1/2

                items-center justify-center
                rounded-full

                border-2 border-white/60

                bg-[linear-gradient(135deg,#149DDB,#089B92,#16A34A)]

                text-white

                shadow-[0_4px_18px_rgba(9,44,54,0.35)]

                sm:h-10 sm:w-10
                lg:h-11 lg:w-11
              "
            >
              <Plus
                size={20}
                strokeWidth={1.5}
              />
            </div>
          </div>

          {/* ===================================
              BOTTOM CAPTION
          ==================================== */}

          <div
            className="
              mt-3 flex items-center
              justify-center gap-2.5
            "
          >
            <span
              aria-hidden="true"
              className="h-px flex-1 bg-white/15"
            />

            <p
              className="
                text-center text-[9px]
                font-medium leading-relaxed
                text-[#B9D5D1]

                lg:text-[10px]
              "
            >
              Two programmes. One integrated approach.
            </p>

            <span
              aria-hidden="true"
              className="h-px flex-1 bg-white/15"
            />
          </div>
        </div>

        {/* =====================================
            RIGHT — LIGHT EDITORIAL PANEL
        ====================================== */}

        <div
          className="
            relative isolate flex min-w-0
            flex-col justify-center
            overflow-hidden

            border-t border-[#CDE2D8]
            md:border-l md:border-t-0

            bg-[linear-gradient(120deg,#FFFFFF_0%,#F1F9F7_60%,#E8F7ED_100%)]

            p-5 text-center

            sm:p-6
            md:p-5 md:text-left
            lg:p-6
            xl:px-8 xl:py-6
          "
        >
          {/* Subtle light background */}

          <div
            aria-hidden="true"
            className="
              pointer-events-none absolute
              inset-0 -z-10 overflow-hidden
            "
          >
            <div
              className="
                absolute -right-24 -top-32
                h-[280px] w-[280px]
                rounded-full
                bg-[#149DDB]/[0.06]
                blur-[80px]
              "
            />

            <div
              className="
                absolute -bottom-32 -right-20
                h-[300px] w-[300px]
                rounded-full
                bg-[#16A34A]/[0.07]
                blur-[85px]
              "
            />

            <svg
              viewBox="0 0 400 400"
              fill="none"
              className="
                absolute -right-52 -top-52
                h-[400px] w-[400px]
                text-[#087F91]/[0.06]
              "
            >
              {Array.from({ length: 8 }).map(
                (_, index) => (
                  <circle
                    key={index}
                    cx="200"
                    cy="200"
                    r={40 + index * 20}
                    stroke="currentColor"
                    strokeWidth="0.8"
                  />
                )
              )}
            </svg>
          </div>

          {/* ===================================
              SECTION EYEBROW
          ==================================== */}

          <div
            className="
              flex items-center
              justify-center gap-2.5

              md:justify-start
            "
          >
            <span
              aria-hidden="true"
              className="
                h-[2px] w-6 shrink-0
                rounded-full

                bg-[linear-gradient(90deg,#149DDB,#089B92,#16A34A)]
              "
            />

            <p
              className="
                text-[9px] font-semibold
                uppercase tracking-[0.15em]
                text-[#087F91]

                lg:text-[10px]
              "
            >
              The integrated FitSol approach
            </p>
          </div>

          {/* ===================================
              MAIN HEADING
          ==================================== */}

          <h3
            id="integrated-wellness-heading"
            className="
              mt-2.5

              text-[28px] font-medium
              leading-[1.12]
              tracking-[-0.045em]
              text-[#10475D]

              sm:text-[34px]
              md:text-[27px]
              lg:text-[32px]
              xl:text-[38px]
            "
          >
            Nourish well. Move better.

            <span
              className="
                mt-0.5 block

                font-serif font-normal italic
                tracking-[-0.035em]

                bg-[linear-gradient(110deg,#0876A5_0%,#089B92_50%,#168344_100%)]

                bg-clip-text text-transparent
              "
            >
              Thrive together.
            </span>
          </h3>

          {/* ===================================
              SEO-ENRICHED DESCRIPTION
          ==================================== */}

          <p
            className="
              mx-auto mt-3 max-w-[620px]

              text-[13px] leading-[1.75]
              text-[#456A76]

              md:mx-0
              lg:text-[14px]
            "
          >
            The FitSol Medical Nutrition Program can
            be undertaken independently or combined
            with our Medical Exercise Program in
            South Delhi for an integrated approach
            to personalised nutrition, physical
            activity and long-term health.
          </p>

          {/* ===================================
              COMPACT WELLNESS HIGHLIGHTS
          ==================================== */}

          <div
            className="
              mt-3 flex flex-wrap
              items-center justify-center

              gap-x-4 gap-y-2

              border-t border-[#087F91]/15
              pt-3

              md:justify-start
              lg:gap-x-5
            "
          >
            {highlights.map((item) => (
              <div
                key={item.label}
                className="flex items-center gap-1.5"
              >
                <span
                  className="
                    flex h-5 w-5 shrink-0
                    items-center justify-center
                    rounded-full
                  "
                  style={{
                    backgroundColor: item.background,
                    color: item.color,
                  }}
                >
                  <Check
                    size={12}
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                </span>

                <span
                  className="
                    text-[11px] font-medium
                    text-[#10475D]

                    lg:text-[12px]
                  "
                >
                  {item.label}
                </span>
              </div>
            ))}
          </div>

          {/* ===================================
              PRIMARY CTA
          ==================================== */}

          <div
            className="
              mt-4 flex w-full
              justify-center

              md:justify-start
            "
          >
            <Link
              href="/wellness-program/medical-exercise"
              className="
                group relative isolate
                inline-flex max-w-full
                items-center justify-center
                gap-2.5 overflow-hidden

                rounded-full

                bg-[linear-gradient(110deg,#087FA8_0%,#078A77_55%,#11894C_100%)]

                px-4 py-3
                text-[11px] font-medium
                text-white

                sm:px-5 sm:text-[12px]
                lg:px-6

                shadow-[0_6px_20px_rgba(16,71,93,0.12)]

                transition-[transform,box-shadow]
                duration-500

                hover:shadow-[0_10px_25px_rgba(8,127,145,0.22)]

                motion-safe:hover:-translate-y-0.5
                motion-reduce:transition-none

                focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-[#087F91]
              "
            >
              <span
                aria-hidden="true"
                className="
                  absolute inset-0 -z-10

                  bg-[linear-gradient(110deg,#11894C_0%,#078A77_55%,#087FA8_100%)]

                  opacity-0
                  transition-opacity duration-500

                  group-hover:opacity-100
                  motion-reduce:transition-none
                "
              />

              <span>
                Explore Medical Exercise Program
              </span>

              <ArrowUpRight
                size={16}
                strokeWidth={1.7}
                aria-hidden="true"
                className="
                  shrink-0

                  transition-transform duration-300

                  motion-safe:group-hover:-translate-y-0.5
                  motion-safe:group-hover:translate-x-0.5
                  motion-reduce:transition-none
                "
              />
            </Link>
          </div>
        </div>
      </div>

      {/* =====================================
          SIGNATURE FITSOL BOTTOM EDGE
      ====================================== */}

      <span
        aria-hidden="true"
        className="
          pointer-events-none absolute
          inset-x-0 bottom-0 z-20

          h-[2px]

          bg-[linear-gradient(90deg,#149DDB_0%,#089B92_50%,#16A34A_100%)]

          opacity-80
        "
      />
    </section>
  );
}