import Image from "next/image";
import Link from "next/link";

import {
  ArrowUpRight,
  Apple,
  Activity,
  Plus,
  HeartHandshake,
} from "lucide-react";

const relatedPrograms = [
  {
    title: "Medical Nutrition Program",
    subtitle: "Nourish.",
    image: "/programs/medical-nutrition.png",
    alt: "Personalised medical nutrition guidance",
    href: "/wellness-program/medical-nutrition",
    icon: Apple,
    color: "#A5E6B5",
  },
  {
    title: "Medical Exercise Program",
    subtitle: "Move.",
    image: "/programs/medical-exercise.png",
    alt: "Guided medical exercise and physical activity",
    href: "/wellness-program/medical-exercise",
    icon: Activity,
    color: "#83D6FA",
  },
];

export default function LifestyleIntegratedWellness() {
  return (
    <section
      aria-labelledby="lifestyle-integrated-heading"
      className="
        relative isolate
        mt-7 overflow-hidden
        rounded-[22px]
        border border-[#D3E4DC]
        bg-[#F1F9F7]
        shadow-[0_12px_35px_rgba(16,71,93,0.06)]
        sm:mt-9 sm:rounded-[26px]
        lg:mt-10
        lg:grid
        lg:grid-cols-[0.44fr_0.56fr]
        lg:rounded-[28px]
      "
    >
      {/* =========================================
          LEFT — PHOTOGRAPHIC COMPOSITION
      ========================================== */}

      <div
        className="
          relative isolate
          flex min-w-0
          items-center justify-center
          overflow-hidden
          bg-[linear-gradient(145deg,#092C36_0%,#10475D_50%,#10483C_100%)]
          px-4 py-6
          sm:px-7 sm:py-7
          lg:px-5
          xl:px-8
        "
      >
        {/* Background contour lines */}

        <svg
          aria-hidden="true"
          viewBox="0 0 400 400"
          fill="none"
          className="
            pointer-events-none
            absolute -left-32 -top-32
            -z-10 h-[430px] w-[430px]
            opacity-10
          "
        >
          {Array.from({ length: 12 }).map(
            (_, index) => (
              <circle
                key={index}
                cx="200"
                cy="200"
                r={25 + index * 15}
                stroke="#9DE6BB"
                strokeWidth=".8"
              />
            )
          )}
        </svg>

        {/* Ambient light */}

        <div
          aria-hidden="true"
          className="
            absolute -bottom-24 right-0
            -z-10 h-[250px] w-[250px]
            rounded-full
            bg-[#16A34A]/20
            blur-[70px]
          "
        />

        {/* Two photographic panels */}

        <div
          className="
            relative grid w-full
            max-w-[540px]
            grid-cols-2
            gap-3
            sm:gap-4
          "
        >
          {relatedPrograms.map((program) => {
            const Icon = program.icon;

            return (
              <Link
                key={program.href}
                href={program.href}
                aria-label={`Explore ${program.title}`}
                className="
                  group relative isolate
                  block min-w-0
                  aspect-[0.9/1]
                  overflow-hidden
                  rounded-[15px]
                  border border-white/15
                  bg-[#10475D]
                  shadow-[0_10px_30px_rgba(0,0,0,0.15)]
                  focus-visible:outline-none
                  focus-visible:ring-2
                  focus-visible:ring-[#83D6FA]
                  sm:aspect-[1.15/1]
                  lg:aspect-[0.83/1]
                  xl:aspect-[1/1]
                "
              >
                <Image
                  src={program.image}
                  alt={program.alt}
                  fill
                  sizes="
                    (max-width: 767px) 42vw,
                    (max-width: 1023px) 35vw,
                    22vw
                  "
                  className="
                    object-cover object-top
                    transition-transform
                    duration-[900ms]
                    motion-safe:group-hover:scale-[1.06]
                    motion-reduce:transition-none
                  "
                />

                {/* Image overlay */}

                <div
                  aria-hidden="true"
                  className="
                    absolute inset-0
                    bg-[linear-gradient(to_top,rgba(5,35,42,0.95)_0%,rgba(5,35,42,0.3)_48%,transparent_85%)]
                  "
                />

                {/* Floating icon */}

                <div
                  className="
                    absolute left-3 top-3
                    flex h-8 w-8
                    items-center justify-center
                    rounded-full
                    border border-white/30
                    bg-[#092C36]/50
                    backdrop-blur-md
                    sm:h-10 sm:w-10
                  "
                  style={{
                    color: program.color,
                  }}
                >
                  <Icon
                    size={19}
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </div>

                {/* Caption */}

                <div
                  className="
                    absolute inset-x-0 bottom-0
                    p-3 sm:p-4
                  "
                >
                  <p
                    className="
                      font-serif italic
                      text-[25px]
                      leading-tight
                      sm:text-[30px]
                      lg:text-[27px]
                      xl:text-[32px]
                    "
                    style={{
                      color: program.color,
                    }}
                  >
                    {program.subtitle}
                  </p>

                  <div className="mt-1 flex items-center gap-2">
                    <span
                      className="
                        text-[9px]
                        leading-relaxed
                        text-white
                        sm:text-[11px]
                      "
                    >
                      {program.title}
                    </span>

                    <ArrowUpRight
                      size={14}
                      strokeWidth={1.6}
                      className="
                        ml-auto shrink-0
                        text-white
                        transition-transform
                        motion-safe:group-hover:-translate-y-0.5
                        motion-safe:group-hover:translate-x-0.5
                      "
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </Link>
            );
          })}

          {/* Central connection emblem */}

          <div
            aria-hidden="true"
            className="
              pointer-events-none
              absolute left-1/2 top-1/2
              z-20 flex h-10 w-10
              -translate-x-1/2
              -translate-y-1/2
              items-center justify-center
              rounded-full
              border border-white/30
              bg-[linear-gradient(135deg,#10475D,#087F79)]
              text-[#A5E6B5]
              shadow-[0_5px_20px_rgba(0,0,0,0.25)]
              sm:h-12 sm:w-12
            "
          >
            <span
              className="
                absolute -inset-1
                rounded-full
                border border-[#A5E6B5]/25
              "
            />

            <Plus
              size={23}
              strokeWidth={1.5}
            />
          </div>
        </div>
      </div>

      {/* =========================================
          RIGHT — EDITORIAL INFORMATION
      ========================================== */}

      <div
        className="
          relative isolate
          flex min-w-0 flex-col
          justify-center
          overflow-hidden
          bg-[linear-gradient(135deg,#FFFFFF_0%,#F1F9F7_55%,#E8F4EB_100%)]
          p-5
          sm:p-7
          lg:p-7
          xl:px-10 xl:py-8
        "
      >
        {/* Decorative background icon */}

        <HeartHandshake
          aria-hidden="true"
          strokeWidth={0.6}
          className="
            pointer-events-none
            absolute -bottom-12 -right-10
            -z-10 h-[220px] w-[220px]
            rotate-[-15deg]
            text-[#089B92]/[0.055]
          "
        />

        <div className="flex items-center gap-2">
          <span
            className="
              h-[2px] w-7
              bg-gradient-to-r
              from-[#149DDB]
              to-[#16A34A]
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
            Integrated health & wellness
          </span>
        </div>

        <h3
          id="lifestyle-integrated-heading"
          className="
            mt-3
            text-[30px]
            font-medium
            leading-[1.1]
            tracking-[-0.045em]
            text-[#10475D]
            sm:text-[36px]
            lg:text-[34px]
            xl:text-[42px]
          "
        >
          Healthy habits.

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
            Connected care.
          </span>
        </h3>

        <p
          className="
            mt-4 max-w-[610px]
            text-[13px]
            leading-[1.85]
            text-[#52727D]
            xl:text-[14px]
          "
        >
          Lifestyle counselling can complement
          personalised medical nutrition and
          structured physical activity. Together,
          these approaches can support healthier
          routines, preventive healthcare and
          long-term well-being.
        </p>

        {/* Related program links */}

        <div
          className="
            mt-5 grid gap-2
            sm:grid-cols-2
            lg:grid-cols-1
            xl:grid-cols-2
          "
        >
          {relatedPrograms.map((program) => {
            const Icon = program.icon;

            return (
              <Link
                key={program.href}
                href={program.href}
                className="
                  group flex min-w-0
                  items-center gap-2.5
                  rounded-[10px]
                  border border-[#D5E3DC]
                  bg-white/60
                  px-3 py-3
                  transition-colors
                  duration-300
                  hover:border-[#089B92]/50
                  hover:bg-white
                  focus-visible:outline-none
                  focus-visible:ring-2
                  focus-visible:ring-[#087F91]
                "
              >
                <Icon
                  size={18}
                  strokeWidth={1.6}
                  className="
                    shrink-0
                    text-[#087F91]
                  "
                  aria-hidden="true"
                />

                <span
                  className="
                    min-w-0
                    text-[11px]
                    font-medium
                    leading-tight
                    text-[#10475D]
                    xl:text-[12px]
                  "
                >
                  {program.title}
                </span>

                <ArrowUpRight
                  size={15}
                  strokeWidth={1.7}
                  className="
                    ml-auto shrink-0
                    text-[#087F91]
                    transition-transform
                    motion-safe:group-hover:translate-x-0.5
                    motion-safe:group-hover:-translate-y-0.5
                  "
                  aria-hidden="true"
                />
              </Link>
            );
          })}
        </div>
      </div>

      {/* Signature bottom accent */}

      <div
        aria-hidden="true"
        className="
          absolute inset-x-0 bottom-0
          h-[2px]
          bg-gradient-to-r
          from-[#149DDB]
          via-[#089B92]
          to-[#16A34A]
          opacity-60
        "
      />
    </section>
  );
}