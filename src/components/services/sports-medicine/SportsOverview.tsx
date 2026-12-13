
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  ArrowRight,
  Activity,
  Bone,
  Dumbbell,
  HeartPulse,
  Plus,
  Minus,
} from "lucide-react";
import Image from "next/image";

const careAreas = [
  {
    number: "01",
    icon: Activity,
    title: "Sports injuries",
    short: "Specialist sports injury care",
    heading: "Recover with purpose.",
    description:
      "Specialist assessment and personalised rehabilitation for muscle, tendon, ligament and overuse injuries, shaped around your sport, physical demands and recovery goals.",
    tags: [
      "Ligament injuries",
      "Muscle & tendon injuries",
      "Overuse injuries",
    ],
    color: "#149DDB",
    darkColor: "#087FA8",
    softColor: "#E5F4FC",
    lightColor: "#8EDBF5",
    points: [
      [175, 117],
      [226, 169],
      [150, 251],
      [240, 298],
    ],
  },
  {
    number: "02",
    icon: Bone,
    title: "Orthopaedic rehabilitation",
    short: "Joint health & functional recovery",
    heading: "Rebuild your movement.",
    description:
      "Individualised orthopaedic rehabilitation for joint and musculoskeletal conditions, including structured support following orthopaedic surgery.",
    tags: [
      "Joint rehabilitation",
      "Post-operative recovery",
      "Musculoskeletal care",
    ],
    color: "#16A34A",
    darkColor: "#167344",
    softColor: "#E5F3E8",
    lightColor: "#A9E7B6",
    points: [
      [175, 117],
      [191, 202],
      [150, 251],
      [240, 298],
    ],
  },
  {
    number: "03",
    icon: HeartPulse,
    title: "Pain & movement concerns",
    short: "Understanding everyday movement",
    heading: "Move with confidence.",
    description:
      "Assessment and rehabilitation for back, neck, shoulder, hip, knee and ankle concerns that affect comfortable movement, independence and everyday activities.",
    tags: [
      "Back & neck pain",
      "Joint discomfort",
      "Movement limitations",
    ],
    color: "#089B92",
    darkColor: "#087F79",
    softColor: "#E1F2EF",
    lightColor: "#9CE5D7",
    points: [
      [175, 117],
      [185, 155],
      [191, 202],
      [150, 251],
    ],
  },
  {
    number: "04",
    icon: Dumbbell,
    title: "Return to activity",
    short: "Strength, function & performance",
    heading: "Build towards your goals.",
    description:
      "A progressive rehabilitation approach to developing strength, mobility, physical capacity and confidence for a return to sport or the activities you value.",
    tags: [
      "Strength & conditioning",
      "Functional movement",
      "Return to sport",
    ],
    color: "#149DDB",
    darkColor: "#087FA8",
    softColor: "#E5F4FC",
    lightColor: "#8EDBF5",
    points: [
      [111, 161],
      [226, 169],
      [150, 251],
      [240, 298],
    ],
  },
];

export default function SportsOverview() {
  const [activeIndex, setActiveIndex] = useState(0);

  const active = careAreas[activeIndex];
  const ActiveIcon = active.icon;

  return (
    <section
      id="sports-overview"
      aria-labelledby="sports-overview-heading"
      className="relative isolate scroll-mt-24 overflow-hidden bg-[#f5f3eb]"
    >
      {/* =========================================
          01. SEAMLESS SECTION BACKGROUND
      ========================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, #f5f3eb 0%, #f4f6f0 65%, #f4f6f0 100%)",
          }}
        />

        <div
          className="
            absolute -right-[15%] top-[20%]
            h-[450px] w-[450px]
            rounded-full bg-[#149DDB]/[0.035]
            blur-[120px]
          "
        />

        <div
          className="
            absolute -left-[15%] bottom-0
            h-[400px] w-[400px]
            rounded-full bg-[#16A34A]/[0.035]
            blur-[120px]
          "
        />
      </div>

      <div
        className="
          relative mx-auto w-full max-w-[1600px]
          px-5 sm:px-10 lg:px-16 xl:px-[6%]
          pb-8 pt-8
          sm:pb-10 sm:pt-10
          lg:pb-12 lg:pt-12
        "
      >
        {/* =======================================
            02. EDITORIAL SECTION HEADER
        ======================================== */}

        <div
          className="
            grid items-end gap-5
            md:grid-cols-[1.15fr_0.85fr]
            md:gap-10
            lg:gap-16
          "
        >
          <div>
            {/* Section identifier */}

            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="
                  h-[2px] w-8 shrink-0 sm:w-10
                  bg-gradient-to-r
                  from-[#149DDB] via-[#089B92]
                  to-[#16A34A]
                "
              />

              <span
                className="
                  text-[10px] font-semibold uppercase
                  tracking-[0.18em] text-[#087F91]
                  sm:text-[11px]
                "
              >
                01 / The FitSol approach
              </span>
            </div>

            <h2
              id="sports-overview-heading"
              className="
                mt-4 font-medium
                text-[40px] leading-[1.04]
                tracking-[-0.055em] text-[#10475D]
                sm:text-[48px]
                lg:text-[58px]
                xl:text-[66px]
              "
            >
              Beyond the injury.

              <span
                className="
                  block w-fit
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

          {/* SEO-enriched introduction */}

          <div className="max-w-[540px] md:pb-1">
            <p
              className="
                text-[15px] font-medium leading-[1.65]
                text-[#10475D]
                lg:text-[17px]
              "
            >
              Sports medicine is not just about treating
              injuries. It is about understanding movement.
            </p>

            <p
              className="
                mt-3 text-[13px] leading-[1.85]
                text-[#587475]
                sm:text-[14px]
                lg:text-[15px]
              "
            >
              At FitSol, our specialist-led sports medicine
              and orthopaedic rehabilitation services in
              South Delhi bring together clinical assessment,
              movement analysis and personalised care to
              support recovery, everyday function and
              sporting performance.
            </p>
          </div>
        </div>

        {/* Editorial divider */}

        <div
          aria-hidden="true"
          className="
            mt-6 h-px w-full
            bg-[#10475D]/10
            lg:mt-8
          "
        >
          <div
            className="
              h-px w-[90px]
              bg-gradient-to-r
              from-[#149DDB] to-[#16A34A]
            "
          />
        </div>

        {/* =======================================
            03. INTERACTIVE CLINICAL COMPOSITION
        ======================================== */}

        <div
          className="
            mt-5 grid items-stretch gap-4
            md:grid-cols-[0.9fr_1.1fr]
            md:gap-5
            lg:mt-7
            lg:grid-cols-[0.88fr_1.12fr]
            lg:gap-8
          "
        >
          {/* =====================================
              LEFT - CLINICAL FEATURE PANEL
          ====================================== */}

          <div
            className="
              relative isolate flex min-w-0
              flex-col justify-between overflow-hidden
              rounded-[20px]
              bg-[#10475D]
              p-5
              sm:rounded-[24px] sm:p-7
              lg:rounded-[28px] lg:p-8
            "
          >
            {/* Dark brand gradient */}

            <div
              aria-hidden="true"
              className="absolute inset-0 -z-20"
              style={{
                background:
                  "linear-gradient(140deg, #0B3444 0%, #10475D 40%, #105747 78%, #104B36 100%)",
              }}
            />

            {/* Technical grid */}

            <div
              aria-hidden="true"
              className="
                absolute inset-0 -z-10
                opacity-[0.07]
              "
              style={{
                backgroundImage:
                  "linear-gradient(rgba(255,255,255,0.65) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.65) 1px, transparent 1px)",
                backgroundSize: "32px 32px",
                maskImage:
                  "linear-gradient(135deg, transparent, black 55%)",
              }}
            />

            {/* Dynamic atmospheric light */}

            <div
              aria-hidden="true"
              className="
                absolute -right-[20%] top-[5%]
                -z-10 h-[85%] w-[90%]
                rounded-full opacity-20
                blur-[75px]
                transition-colors duration-700
                motion-reduce:transition-none
              "
              style={{
                backgroundColor: active.color,
              }}
            />

            {/* Top label */}

            <div
              className="
                relative z-10 flex items-center
                justify-between gap-3
              "
            >
              <div className="flex items-center gap-2">
                <span
                  className="
                    h-[6px] w-[6px] rounded-full
                    transition-colors duration-500
                  "
                  style={{
                    backgroundColor: active.lightColor,
                    boxShadow: `0 0 12px ${active.lightColor}`,
                  }}
                />

                <span
                  className="
                    text-[9px] font-medium uppercase
                    tracking-[0.17em] text-white/75
                    sm:text-[10px]
                  "
                >
                  Care that connects
                </span>
              </div>

              <span
                className="
                  text-[10px] font-medium
                  tracking-[0.15em] text-white/45
                "
              >
                {active.number} / 04
              </span>
            </div>

            {/* Main visual composition */}

            <div
              className="
                relative mt-5
                min-h-[245px]
                sm:min-h-[270px]
                lg:min-h-[295px]
              "
            >
              {/* Biomechanical illustration */}

              <div
                aria-hidden="true"
                className="
                  pointer-events-none absolute
                  -bottom-5 -right-8 -top-6
                  w-[85%]
                  sm:-right-10 sm:w-[82%]
                  lg:w-[86%]
                "
              >
                <Image
                  src="/services/sportMedicineOverview.png"
                  alt="Athlete in motion with an anatomical illustration of the knee joint and lower limb muscles"
                  fill
                  priority
                  sizes="(max-width: 767px) 95vw, (max-width: 1023px) 58vw, 62vw"
                  className="
                    select-none mt-3 mb-3
                    object-contain object-center
                    md:object-right-bottom

                    drop-shadow-[0_14px_20px_rgba(16,71,93,0.07)]
                  "
                />
              </div>

              {/* Soft gradient for text readability */}

              <div
                aria-hidden="true"
                className="
                  pointer-events-none absolute
                  -inset-y-4 -left-3 w-[80%]
                "
                
              />

              {/* Editorial heading */}

              <div className="relative z-10 pt-2">
                <h3
                  className="
                    text-[32px] font-medium
                    leading-[1.06] tracking-[-0.045em]
                    text-white
                    sm:text-[38px]
                    lg:text-[42px]
                    xl:text-[48px]
                  "
                >
                  Every body.

                  <span
                    className="
                      block font-serif italic
                      transition-colors duration-500
                    "
                    style={{
                      color: active.lightColor,
                    }}
                  >
                    Every goal.
                  </span>
                </h3>

                <p
                  className="
                    mt-3 max-w-[180px]
                    text-[12px] leading-[1.75]
                    text-white/70
                    sm:max-w-[205px]
                    sm:text-[13px]
                  "
                >
                  From everyday movement to sporting
                  performance.
                </p>
              </div>

              {/* Animated selected care heading */}

              <div
                className="
                  relative z-10 mt-7 grid
                  max-w-[230px]
                "
                aria-live="polite"
                aria-atomic="true"
              >
                {careAreas.map((area, index) => (
                  <div
                    key={area.number}
                    aria-hidden={index !== activeIndex}
                    className={`
                      col-start-1 row-start-1
                      transition-[opacity,transform]
                      duration-500 ease-out
                      motion-reduce:transition-none
                      ${
                        index === activeIndex
                          ? "translate-y-0 opacity-100"
                          : "pointer-events-none translate-y-2 opacity-0"
                      }
                    `}
                  >
                    <div
                      className="
                        mb-2 flex items-center gap-2
                      "
                    >
                      <span
                        className="h-px w-5"
                        style={{
                          backgroundColor:
                            area.lightColor,
                        }}
                      />

                      <span
                        className="
                          text-[8px] font-semibold
                          uppercase tracking-[0.15em]
                        "
                        style={{
                          color: area.lightColor,
                        }}
                      >
                        {area.number} / Focus area
                      </span>
                    </div>

                    <p
                      className="
                        text-[16px] font-medium
                        leading-tight text-white
                        sm:text-[18px]
                      "
                    >
                      {area.heading}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom panel CTA */}

            <div
              className="
                relative z-10 mt-5 flex
                items-center justify-between gap-3
                border-t border-white/15 pt-5
              "
            >
              <Link
                href="/contact"
                className="
                  group inline-flex min-h-[44px]
                  items-center justify-center gap-3
                  rounded-full bg-white px-5
                  text-[11px] font-semibold
                  text-[#10475D]
                  transition-colors duration-300
                  hover:bg-[#DDF4E8]
                  focus-visible:outline-none
                  focus-visible:ring-2
                  focus-visible:ring-[#8EDBF5]
                  sm:text-[12px]
                "
              >
                Book a consultation

                <ArrowUpRight
                  size={16}
                  strokeWidth={1.8}
                  aria-hidden="true"
                  className="
                    transition-transform duration-300
                    motion-safe:group-hover:-translate-y-0.5
                    motion-safe:group-hover:translate-x-0.5
                  "
                />
              </Link>

              <span
                className="
                  hidden text-right text-[9px]
                  uppercase leading-[1.6]
                  tracking-[0.12em] text-white/45
                  lg:block
                "
              >
                Human movement
                <br />
                Clinical science
              </span>
            </div>
          </div>

          {/* =====================================
              RIGHT - INTERACTIVE CLINICAL INDEX
          ====================================== */}

          <div className="flex min-w-0 flex-col">
            {/* Index heading */}

            <div
              className="
                flex items-center justify-between
                gap-3 pb-3
              "
            >
              <span
                className="
                  text-[10px] font-semibold uppercase
                  tracking-[0.17em] text-[#087F91]
                "
              >
                Areas of care
              </span>

              <span
                className="
                  text-[10px] text-[#718C87]
                "
              >
                Select to explore
              </span>
            </div>

            {/* Interactive accordion */}

            <div
              className="
                flex flex-1 flex-col
                border-t border-[#10475D]/10
              "
            >
              {careAreas.map((area, index) => {
                const Icon = area.icon;
                const isActive =
                  index === activeIndex;

                return (
                  <article
                    key={area.number}
                    className={`
                      relative flex flex-col
                      border-b border-[#10475D]/10
                      transition-colors duration-500
                      motion-reduce:transition-none
                      ${
                        isActive
                          ? "rounded-[14px] border-transparent"
                          : "hover:bg-white/40"
                      }
                    `}
                    style={{
                      backgroundColor: isActive
                        ? area.softColor
                        : undefined,
                    }}
                  >
                    {/* Active accent */}

                    <span
                      aria-hidden="true"
                      className={`
                        absolute bottom-3 left-0 top-3
                        w-[3px] rounded-full
                        transition-opacity duration-500
                        ${
                          isActive
                            ? "opacity-100"
                            : "opacity-0"
                        }
                      `}
                      style={{
                        backgroundColor: area.color,
                      }}
                    />

                    <h3>
                      <button
                        type="button"
                        id={`sports-care-trigger-${index}`}
                        aria-expanded={isActive}
                        aria-controls={`sports-care-panel-${index}`}
                        onClick={() =>
                          setActiveIndex(index)
                        }
                        className="
                          group flex w-full
                          items-center gap-3
                          px-3 py-4 text-left
                          focus-visible:outline-none
                          focus-visible:ring-2
                          focus-visible:ring-inset
                          focus-visible:ring-[#149DDB]
                          sm:gap-4 sm:px-4
                          lg:py-5
                        "
                      >
                        {/* Index number */}

                        <span
                          className="
                            hidden shrink-0
                            text-[10px] font-semibold
                            tracking-[0.1em]
                            sm:block
                          "
                          style={{
                            color: isActive
                              ? area.darkColor
                              : "#8AA49D",
                          }}
                        >
                          {area.number}
                        </span>

                        {/* Icon */}

                        <span
                          className="
                            flex h-10 w-10 shrink-0
                            items-center justify-center
                            rounded-[12px]
                            transition-all duration-500
                            sm:h-12 sm:w-12
                          "
                          style={{
                            color: isActive
                              ? "#FFFFFF"
                              : area.darkColor,
                            backgroundColor: isActive
                              ? area.darkColor
                              : area.softColor,
                          }}
                        >
                          <Icon
                            size={21}
                            strokeWidth={1.65}
                            aria-hidden="true"
                          />
                        </span>

                        {/* Heading and subtitle */}

                        <span className="min-w-0 flex-1">
                          <span
                            className="
                              block text-[16px]
                              font-semibold leading-tight
                              tracking-[-0.025em]
                              text-[#10475D]
                              sm:text-[18px]
                              lg:text-[20px]
                            "
                          >
                            {area.title}
                          </span>

                          <span
                            className="
                              mt-1 block text-[11px]
                              leading-relaxed
                              text-[#64807D]
                              sm:text-[12px]
                            "
                          >
                            {area.short}
                          </span>
                        </span>

                        {/* Expand control */}

                        <span
                          className="
                            relative flex h-8 w-8
                            shrink-0 items-center
                            justify-center rounded-full
                            border border-[#10475D]/10
                            transition-colors duration-300
                            group-hover:bg-white/70
                            sm:h-9 sm:w-9
                          "
                          style={{
                            color: area.darkColor,
                          }}
                        >
                          <Plus
                            size={16}
                            strokeWidth={1.6}
                            aria-hidden="true"
                            className={`
                              absolute transition-all
                              duration-300
                              ${
                                isActive
                                  ? "rotate-90 opacity-0"
                                  : "rotate-0 opacity-100"
                              }
                            `}
                          />

                          <Minus
                            size={16}
                            strokeWidth={1.6}
                            aria-hidden="true"
                            className={`
                              absolute transition-all
                              duration-300
                              ${
                                isActive
                                  ? "rotate-0 opacity-100"
                                  : "-rotate-90 opacity-0"
                              }
                            `}
                          />
                        </span>
                      </button>
                    </h3>

                    {/* Smooth expanding description */}

                    <div
                      id={`sports-care-panel-${index}`}
                      role="region"
                      aria-labelledby={`sports-care-trigger-${index}`}
                      aria-hidden={!isActive}
                      className={`
                        grid transition-[grid-template-rows,opacity]
                        duration-500
                        ease-[cubic-bezier(0.22,1,0.36,1)]
                        motion-reduce:transition-none
                        ${
                          isActive
                            ? "grid-rows-[1fr] opacity-100"
                            : "grid-rows-[0fr] opacity-0"
                        }
                      `}
                    >
                      <div className="min-h-0 overflow-hidden">
                        <div
                          className="
                            px-4 pb-5
                            sm:pl-[94px] sm:pr-5
                            lg:pb-6
                          "
                        >
                          <p
                            className="
                              max-w-[530px]
                              text-[12px] leading-[1.8]
                              text-[#486B6C]
                              sm:text-[13px]
                            "
                          >
                            {area.description}
                          </p>

                          {/* Treatment tags */}

                          <div
                            className="
                              mt-3 flex flex-wrap
                              gap-1.5
                            "
                          >
                            {area.tags.map((tag) => (
                              <span
                                key={tag}
                                className="
                                  rounded-full
                                  border border-white/80
                                  bg-white/60
                                  px-2.5 py-1.5
                                  text-[10px]
                                  font-medium
                                "
                                style={{
                                  color: area.darkColor,
                                }}
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Interactive progress indicator */}

            <div
              className="
                flex items-center justify-between
                gap-4 pt-4
              "
            >
              <div className="flex flex-1 gap-1.5">
                {careAreas.map((area, index) => (
                  <button
                    key={area.number}
                    type="button"
                    aria-label={`Explore ${area.title}`}
                    aria-pressed={index === activeIndex}
                    onClick={() =>
                      setActiveIndex(index)
                    }
                    className="
                      group flex min-h-8 flex-1
                      items-center
                      focus-visible:outline-none
                      focus-visible:ring-2
                      focus-visible:ring-[#149DDB]
                    "
                  >
                    <span
                      className="
                        h-[3px] w-full rounded-full
                        transition-colors duration-500
                        group-hover:opacity-75
                      "
                      style={{
                        backgroundColor:
                          index === activeIndex
                            ? active.color
                            : "#D6E3DD",
                      }}
                    />
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() =>
                  setActiveIndex(
                    (activeIndex + 1) %
                      careAreas.length
                  )
                }
                aria-label="Explore next care area"
                className="
                  group flex min-h-10 shrink-0
                  items-center gap-2
                  text-[10px] font-semibold
                  uppercase tracking-[0.1em]
                  text-[#087F91]
                  focus-visible:outline-none
                  focus-visible:ring-2
                  focus-visible:ring-[#149DDB]
                "
              >
                Next area

                <ArrowRight
                  size={15}
                  strokeWidth={1.7}
                  aria-hidden="true"
                  className="
                    transition-transform duration-300
                    motion-safe:group-hover:translate-x-1
                  "
                />
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

