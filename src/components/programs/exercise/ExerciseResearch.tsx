import {
  HeartPulse,
  Dumbbell,
  PersonStanding,
  ArrowUpRight,
  BookOpen,
  ShieldCheck,
} from "lucide-react";

const recommendations = [
  {
    number: "01",
    value: "150–300",
    unit: "Minutes / week",
    title: "Aerobic activity",
    description:
      "Moderate-intensity aerobic physical activity recommended for adults.",
    icon: HeartPulse,
    accent: "#65C8F5",
    glow: "rgba(20,157,219,0.25)",
    background:
      "linear-gradient(135deg,#092C36 0%,#10475D 60%,#087FA8 100%)",
  },
  {
    number: "02",
    value: "2+",
    unit: "Days / week",
    title: "Muscle strengthening",
    description:
      "Muscle-strengthening activities involving all major muscle groups for adults.",
    icon: Dumbbell,
    accent: "#62DED1",
    glow: "rgba(8,155,146,0.25)",
    background:
      "linear-gradient(135deg,#092F35 0%,#0D403F 60%,#087F79 100%)",
  },
  {
    number: "03",
    value: "3+",
    unit: "Days / week",
    title: "Balance & strength",
    description:
      "Multicomponent activity emphasising balance and strength for older adults.",
    icon: PersonStanding,
    accent: "#9BE6BB",
    glow: "rgba(22,163,74,0.25)",
    background:
      "linear-gradient(135deg,#10352D 0%,#14543C 60%,#168344 100%)",
  },
];

export default function ExerciseResearch() {
  return (
    <section
      aria-labelledby="exercise-research-heading"
      className="relative mt-8 sm:mt-10 lg:mt-12"
    >
      <div className="grid items-end gap-3 md:grid-cols-[1.1fr_0.9fr] lg:gap-10">
        <div>
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-gradient-to-r from-[#149DDB] to-[#16A34A]" />

            <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#087F91]">
              Movement backed by science
            </span>
          </div>

          <h2
            id="exercise-research-heading"
            className="
              mt-3 text-[32px] font-medium
              leading-[1.12] tracking-[-0.05em]
              text-[#10475D]
              sm:text-[39px]
              xl:text-[45px]
            "
          >
            Small movements.
            <br />

            <span className="bg-gradient-to-r from-[#087FA8] via-[#089B92] to-[#168344] bg-clip-text font-serif italic text-transparent">
              Meaningful impact.
            </span>
          </h2>
        </div>

        <p className="max-w-[560px] text-[13px] leading-[1.8] text-[#52727D] sm:text-[14px]">
          The World Health Organization recommends
          regular physical activity as an important
          component of health and well-being. The
          appropriate amount and type of exercise
          depend on individual circumstances.
        </p>
      </div>

      {/* Research cards */}

      <div className="mt-5 grid grid-cols-1 items-stretch gap-3 sm:mt-6 sm:grid-cols-3 lg:gap-4 xl:gap-5">
        {recommendations.map((item) => {
          const Icon = item.icon;

          return (
            <article
              key={item.number}
              className="
                group relative isolate
                flex h-full min-w-0 flex-col
                overflow-hidden rounded-[19px]
                p-5
                shadow-[0_8px_24px_rgba(9,44,54,0.08)]
                transition-[transform,box-shadow]
                duration-500
                motion-safe:hover:-translate-y-1
                hover:shadow-[0_16px_35px_rgba(9,44,54,0.16)]
                sm:rounded-[22px]
                sm:p-4 lg:p-5 xl:p-6
                motion-reduce:transition-none
              "
              style={{
                background: item.background,
              }}
            >
              {/* Ambient glow */}

              <div
                className="
                  pointer-events-none absolute
                  -right-16 -top-16 -z-10
                  h-[200px] w-[200px]
                  rounded-full blur-[45px]
                "
                style={{
                  backgroundColor: item.glow,
                }}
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

              {/* Background number */}

              <span
                aria-hidden="true"
                className="
                  pointer-events-none absolute
                  -bottom-7 right-0 -z-10
                  select-none text-[130px]
                  font-light leading-none
                  tracking-[-0.1em]
                  text-white/[0.045]
                "
              >
                {item.number}
              </span>

              <div className="flex items-center justify-between">
                <div
                  className="
                    flex h-11 w-11 items-center
                    justify-center rounded-[12px]
                    border bg-white/[0.07]
                    transition-transform duration-500
                    motion-safe:group-hover:scale-110
                    motion-reduce:transition-none
                  "
                  style={{
                    borderColor: `${item.accent}30`,
                    color: item.accent,
                  }}
                >
                  <Icon
                    size={23}
                    strokeWidth={1.6}
                  />
                </div>

                <span
                  className="text-[10px] font-medium tracking-[0.16em]"
                  style={{ color: item.accent }}
                >
                  WHO / {item.number}
                </span>
              </div>

              <div className="mt-4 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                <span
                  className="
                    text-[40px] font-medium
                    leading-none tracking-[-0.07em]
                    text-white
                    sm:text-[34px]
                    lg:text-[42px]
                    xl:text-[48px]
                  "
                >
                  {item.value}
                </span>

                <span
                  className="text-[10px] font-medium xl:text-[11px]"
                  style={{ color: item.accent }}
                >
                  {item.unit}
                </span>
              </div>

              <div className="mt-4 flex-1 border-t border-white/15 pt-3">
                <h3 className="text-[18px] font-medium tracking-[-0.025em] text-white xl:text-[21px]">
                  {item.title}
                </h3>

                <p className="mt-2 text-[12px] leading-[1.7] text-[#C9E2E0] xl:text-[13px]">
                  {item.description}
                </p>
              </div>

              <span
                className="
                  mt-4 h-px w-9
                  transition-[width] duration-500
                  motion-safe:group-hover:w-16
                  motion-reduce:transition-none
                "
                style={{
                  backgroundColor: item.accent,
                }}
              />
            </article>
          );
        })}
      </div>

      {/* Research reference */}

      <div
        className="
          mt-4 flex flex-col gap-3
          rounded-[15px]
          border border-[#D6E5DD]
          bg-white/60 p-4
          sm:flex-row sm:items-center
          sm:justify-between
        "
      >
        <div className="flex items-start gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-[#E5F4FC] text-[#087FA8]">
            <BookOpen
              size={18}
              strokeWidth={1.7}
            />
          </div>

          <div>
            <p className="text-[12px] font-semibold text-[#10475D]">
              Evidence-based physical activity guidance
            </p>

            <p className="mt-1 text-[11px] leading-relaxed text-[#67858D]">
              WHO Guidelines on Physical Activity and
              Sedentary Behaviour, 2020.
            </p>
          </div>
        </div>

        <a
          href="https://www.who.int/publications/i/item/9789240015128"
          target="_blank"
          rel="noopener noreferrer"
          className="
            flex shrink-0 items-center
            justify-center gap-2
            text-[11px] font-semibold
            text-[#087F91]
            transition-colors
            hover:text-[#168344]
            focus-visible:outline-none
            focus-visible:ring-2
            focus-visible:ring-[#149DDB]
          "
        >
          View research guidelines
          <ArrowUpRight size={14} />
        </a>
      </div>

      <div className="mt-3 flex items-start gap-2 px-1">
        <ShieldCheck
          size={15}
          className="mt-0.5 shrink-0 text-[#089B92]"
        />

        <p className="text-[11px] leading-relaxed text-[#67858D]">
          These are general population recommendations,
          not individual medical exercise prescriptions.
          Exercise plans should consider medical history,
          physical capabilities and professional advice.
        </p>
      </div>
    </section>
  );
}