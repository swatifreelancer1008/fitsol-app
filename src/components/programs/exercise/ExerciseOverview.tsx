import {
  Stethoscope,
  Fingerprint,
  TrendingUp,
  Activity,
} from "lucide-react";

import ExerciseHealthExplorer from "./ExerciseHealthExplorer";
import ExercisePrescription from "./ExercisePrescription";
import ExerciseResearch from "./ExerciseResearch";

const clinicalHighlights = [
  {
    title: "Medically informed.",
    description: "Your health comes first.",
    icon: Stethoscope,
    color: "#087FA8",
    background: "#E5F4FC",
  },
  {
    title: "Individually designed.",
    description: "Built around your needs.",
    icon: Fingerprint,
    color: "#087F79",
    background: "#E1F5F2",
  },
  {
    title: "Progressively structured.",
    description: "Sustainable physical activity.",
    icon: TrendingUp,
    color: "#168344",
    background: "#E8F7ED",
  },
];

export default function ExerciseOverview() {
  return (
    <section
      id="exercise-overview"
      aria-labelledby="exercise-overview-heading"
      className="
        relative isolate scroll-mt-28
        overflow-hidden bg-[#f5f3eb]
      "
    >
      {/* =========================================
          SECTION BACKGROUND
      ========================================== */}

      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#f5f3eb_0%,#f1f6f2_40%,#f4f6f0_100%)]" />

        <div className="absolute -left-40 top-[15%] h-[550px] w-[550px] rounded-full bg-[#149DDB]/[0.07] blur-[130px]" />

        <div className="absolute -right-40 top-[45%] h-[600px] w-[600px] rounded-full bg-[#16A34A]/[0.06] blur-[140px]" />

        {/* Match previous hero section */}

        <div className="absolute inset-x-0 top-0 h-[120px] bg-gradient-to-b from-[#f5f3eb] to-transparent" />

        {/* Match next section */}

        <div className="absolute inset-x-0 bottom-0 h-[140px] bg-gradient-to-t from-[#f4f6f0] to-transparent" />
      </div>

      {/* =========================================
          SHARED FITSOL CONTAINER
      ========================================== */}

      <div
        className="
          relative mx-auto w-full
          max-w-[1600px]
          px-5 sm:px-10 lg:px-16 xl:px-[6%]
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
          {/* Left editorial heading */}

          <div>
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-8 bg-gradient-to-r from-[#149DDB] to-[#16A34A]" />

              <span
                className="
                  text-[10px] font-semibold
                  uppercase tracking-[0.18em]
                  text-[#087F91]
                  sm:text-[11px]
                "
              >
                FitSol Medical Exercise Program
              </span>
            </div>

            <h2
              id="exercise-overview-heading"
              className="
                mt-4 text-[36px] font-medium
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
              Movement is medicine.

              <span
                className="
                  mt-1 block
                  bg-gradient-to-r
                  from-[#087FA8]
                  via-[#089B92]
                  to-[#168344]
                  bg-clip-text
                  font-serif italic
                  text-transparent
                "
              >
                Make it personal.
              </span>
            </h2>

            {/* Signature accent */}

            <div className="mt-5 flex items-center gap-2">
              <span className="h-[2px] w-12 bg-gradient-to-r from-[#149DDB] to-[#16A34A]" />

              <span className="h-1 w-1 rounded-full bg-[#16A34A]" />

              <span className="h-px w-10 bg-[#C9DDD5]" />
            </div>

            <p
              className="
                mt-4 max-w-[490px]
                text-[14px] leading-[1.8]
                text-[#52727D]
                sm:text-[15px]
                xl:text-[16px]
              "
            >
              More than exercise. A medically informed
              approach to better movement, functional
              fitness and long-term health.
            </p>
          </div>

          {/* Right editorial content */}

          <div>
            <p className="text-[13px] leading-[1.85] text-[#52727D] sm:text-[14px] xl:text-[15px]">
              Every individual moves differently. Your
              medical history, age, lifestyle, physical
              capabilities and personal goals influence
              the type of exercise that is appropriate
              for you.
            </p>

            <p className="mt-3 text-[13px] leading-[1.85] text-[#52727D] sm:text-[14px] xl:text-[15px]">
              The{" "}
              <strong className="font-semibold text-[#10475D]">
                FitSol Medical Exercise Program in
                South Delhi
              </strong>{" "}
              takes a personalised approach to
              physical activity, bringing together
              exercise science, medical considerations
              and individual movement needs.
            </p>

            <p className="mt-3 text-[13px] leading-[1.85] text-[#52727D] sm:text-[14px] xl:text-[15px]">
              Unlike a conventional fitness routine,
              medical exercise considers your health
              requirements and physical limitations
              when planning appropriate, purposeful
              movement.
            </p>

            <div className="mt-4 flex items-center gap-3 border-l-2 border-[#089B92] pl-4">
              <Activity
                size={21}
                strokeWidth={1.6}
                className="shrink-0 text-[#089B92]"
              />

              <p className="text-[12px] font-medium leading-relaxed text-[#10475D] sm:text-[13px]">
                Your health shapes your exercise.
                Not the other way around.
              </p>
            </div>
          </div>
        </div>

        {/* =========================================
            02 — COMPACT CLINICAL HIGHLIGHTS
        ========================================== */}

        <div
          className="
            relative mt-6 grid
            grid-cols-1 overflow-hidden
            rounded-[18px]
            border border-[#D5E3DC]
            bg-white/60
            sm:mt-7 sm:grid-cols-3
            lg:mt-8 lg:rounded-[20px]
          "
        >
          {clinicalHighlights.map(
            (item, index) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.title}
                  className={`
                    group flex min-w-0
                    items-center gap-3
                    p-4
                    sm:flex-col sm:items-start
                    sm:gap-3 sm:p-4
                    lg:flex-row lg:items-center
                    lg:gap-3 lg:p-5
                    xl:gap-4
                    ${
                      index !==
                      clinicalHighlights.length - 1
                        ? "border-b border-[#D5E3DC] sm:border-b-0 sm:border-r"
                        : ""
                    }
                  `}
                >
                  <div
                    className="
                      flex h-12 w-12 shrink-0
                      items-center justify-center
                      rounded-[13px]
                      transition-transform duration-500
                      motion-safe:group-hover:scale-105
                      motion-reduce:transition-none
                    "
                    style={{
                      backgroundColor:
                        item.background,
                      color: item.color,
                    }}
                  >
                    <Icon
                      size={23}
                      strokeWidth={1.6}
                    />
                  </div>

                  <div className="min-w-0">
                    <h3 className="text-[14px] font-semibold leading-tight tracking-[-0.02em] text-[#10475D] xl:text-[15px]">
                      {item.title}
                    </h3>

                    <p className="mt-1.5 text-[11px] leading-relaxed text-[#67858D] xl:text-[12px]">
                      {item.description}
                    </p>
                  </div>
                </article>
              );
            }
          )}

          <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-[#149DDB]/60 via-[#089B92]/60 to-[#16A34A]/60" />
        </div>

        {/* =========================================
            03 — INTERACTIVE HUMAN HEALTH EXPLORER
        ========================================== */}

        <ExerciseHealthExplorer />

        {/* =========================================
            04 — INTERACTIVE FITT-VP PRESCRIPTION
        ========================================== */}

        <ExercisePrescription />

        {/* =========================================
            05 — RESEARCH & EXERCISE SCIENCE
        ========================================== */}

        <ExerciseResearch />
      </div>
    </section>
  );
}