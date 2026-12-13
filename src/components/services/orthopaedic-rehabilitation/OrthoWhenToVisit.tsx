
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

import {
  Activity,
  Accessibility,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bone,
  Check,
  Footprints,
  HeartPulse,
  Move,
} from "lucide-react";

/* ============================================
   REHABILITATION CONCERNS
============================================ */

const IMAGE_PATH =
  "/services/orthopaedic-rehabilitation/when-to-visit";

const concerns = [
  {
    id: "joint-pain",
    number: "01",
    title: "Joint pain",
    heading: "Move with greater comfort.",
    description:
      "Personalised orthopaedic rehabilitation for persistent joint discomfort, stiffness and limitations affecting everyday movement.",
    signs: [
      "Recurring joint pain and stiffness",
      "Difficulty walking or climbing stairs",
      "Discomfort during everyday activities",
    ],
    image: `/services/joint-pain.png`,
    position: "50% 40%",
    icon: Bone,
    color: "#0876A5",
    soft: "#DDEEF9",
    ink: "#10475D",
    gradient:
      "linear-gradient(120deg,#E7F4FC,#D5EAF7)",
  },
  {
    id: "post-surgical",
    number: "02",
    title: "Post-surgical",
    heading: "Rebuild with confidence.",
    description:
      "Structured rehabilitation following orthopaedic surgery, adapted to your procedure, physical abilities and treating doctor's recommendations.",
    signs: [
      "Recovery following joint replacement",
      "Post-operative weakness or stiffness",
      "Difficulty returning to daily activities",
    ],
    image: `/services/post-surgical.png`,
    position: "50% 30%",
    icon: HeartPulse,
    color: "#087F91",
    soft: "#DCECEB",
    ink: "#10475D",
    gradient:
      "linear-gradient(120deg,#E5F4F5,#CDE8E8)",
  },
  {
    id: "restricted-mobility",
    number: "03",
    title: "Restricted mobility",
    heading: "Rediscover freedom of movement.",
    description:
      "Individualised movement assessment and therapeutic exercises designed to support joint mobility, flexibility and everyday function.",
    signs: [
      "Restricted joint range of motion",
      "Difficulty bending or reaching",
      "Muscular tightness and stiffness",
    ],
    image: `/services/restricted-mobility.png`,
    position: "50% 30%",
    icon: Accessibility,
    color: "#167344",
    soft: "#DDF1E5",
    ink: "#175C43",
    gradient:
      "linear-gradient(120deg,#EAF7ED,#D2ECDD)",
  },
  {
    id: "injury-recovery",
    number: "04",
    title: "Injury recovery",
    heading: "Move forward. Grow stronger.",
    description:
      "Progressive rehabilitation following musculoskeletal injuries to support muscular strength, coordination, stability and functional recovery.",
    signs: [
      "Recovery after muscle or ligament injury",
      "Residual weakness following injury",
      "Difficulty returning to physical activity",
    ],
    image: `/services/injury-recovery.png`,
    position: "50% 35%",
    icon: Activity,
    color: "#087F79",
    soft: "#D5EFEB",
    ink: "#104F50",
    gradient:
      "linear-gradient(120deg,#E0F4F0,#C8E8E3)",
  },
  {
    id: "healthy-ageing",
    number: "05",
    title: "Healthy ageing",
    heading: "Stay active at every age.",
    description:
      "Personalised rehabilitation supporting balance, functional strength, mobility and everyday independence as you age.",
    signs: [
      "Age-related joint stiffness",
      "Reduced balance or walking confidence",
      "Difficulty performing everyday tasks",
    ],
    image: `/services/healthy-ageing.png`,
    position: "50% 25%",
    icon: Footprints,
    color: "#467747",
    soft: "#E9EED6",
    ink: "#385E39",
    gradient:
      "linear-gradient(120deg,#F0F3E2,#DCE8CE)",
  },
  {
    id: "spinal-health",
    number: "06",
    title: "Spinal health",
    heading: "Build a stronger foundation.",
    description:
      "Personalised spinal rehabilitation focused on movement retraining, muscular strength and functional mobility according to your clinical condition.",
    signs: [
      "Recurring back or neck discomfort",
      "Spinal stiffness and restricted movement",
      "Difficulty sitting, standing or bending",
    ],
    image: `/services/spinal-health.png`,
    position: "50% 25%",
    icon: Move,
    color: "#087F91",
    soft: "#DCECEB",
    ink: "#10475D",
    gradient:
      "linear-gradient(120deg,#E6F3F1,#D2E8E5)",
  },
];

/* ============================================
   MAIN COMPONENT
============================================ */

export default function OrthoWhenToVisit() {
  const [activeIndex, setActiveIndex] = useState(0);

  const total = concerns.length;
  const active = concerns[activeIndex];

  const previous = () => {
    setActiveIndex(
      (current) => (current - 1 + total) % total
    );
  };

  const next = () => {
    setActiveIndex(
      (current) => (current + 1) % total
    );
  };

  return (
    <section
      id="ortho-when-to-visit"
      aria-labelledby="ortho-when-to-visit-heading"
      className="
        relative isolate
        scroll-mt-28 overflow-hidden
        bg-[#f4f6f0]
      "
    >
      <SectionBackground />

      <div
        className="
          relative z-10
          mx-auto w-full max-w-[1600px]

          px-5 sm:px-10 lg:px-16 xl:px-[6%]

          py-7 sm:py-8 lg:py-10
        "
      >
        {/* =====================================
            COMPACT SECTION HEADER
        ===================================== */}

        <div
          className="
            grid items-end gap-4

            md:grid-cols-[1.15fr_0.85fr]
            md:gap-8 lg:gap-14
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
                  text-[9px] font-semibold
                  uppercase tracking-[0.16em]
                  text-[#087F91]

                  sm:text-[10px]
                "
              >
                When to seek rehabilitation
              </span>
            </div>

            <h2
              id="ortho-when-to-visit-heading"
              className="
                mt-3

                text-[32px]
                font-medium
                leading-[1.06]
                tracking-[-0.055em]
                text-[#10475D]

                sm:text-[40px]
                lg:text-[46px]
                xl:text-[52px]
              "
            >
              Listen to your body.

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
                Move towards better.
              </span>
            </h2>
          </div>

          <p
            className="
              max-w-[500px]

              text-[13px]
              leading-[1.85]
              text-[#526F75]

              sm:text-[14px]
              lg:pb-1
            "
          >
            Recognising changes in your mobility, strength
            and comfort is an important first step towards
            recovery. Explore personalised orthopaedic
            rehabilitation at FitSol in South Delhi.
          </p>
        </div>

        {/* =====================================
            INTERACTIVE GALLERY
        ===================================== */}

        <div
          className="
            mt-5 sm:mt-6

            overflow-hidden
            rounded-[20px]
            border border-[#10475D]/10

            bg-white/65

            p-2.5 sm:p-3 lg:p-3.5

            shadow-[0_8px_35px_rgba(16,71,93,0.045)]

            sm:rounded-[24px]
          "
        >
          {/* =====================================
              COMPACT PHOTOGRAPHIC SELECTORS
          ===================================== */}

          <div
            role="group"
            aria-label="Explore rehabilitation concerns"
            className="
              grid grid-cols-2
              gap-2

              sm:grid-cols-3
              sm:gap-2.5

              md:grid-cols-6
              lg:gap-3
            "
          >
            {concerns.map((concern, index) => {
              const Icon = concern.icon;
              const isActive = index === activeIndex;

              return (
                <button
                  key={concern.id}
                  type="button"
                  aria-pressed={isActive}
                  aria-controls="ortho-concern-details"
                  onClick={() => setActiveIndex(index)}
                  className={`
                    group relative isolate
                    min-w-0 overflow-hidden

                    h-[88px]
                    sm:h-[100px]
                    md:h-[120px]
                    lg:h-[135px]

                    cursor-pointer
                    rounded-[12px]
                    text-left

                    transition-[transform,box-shadow]
                    duration-500
                    ease-[cubic-bezier(0.22,1,0.36,1)]

                    motion-reduce:transform-none
                    motion-reduce:transition-none

                    focus-visible:outline-none
                    focus-visible:ring-2
                    focus-visible:ring-[#149DDB]
                    focus-visible:ring-offset-2

                    ${
                      isActive
                        ? "shadow-[0_5px_15px_rgba(16,71,93,0.18)]"
                        : "hover:-translate-y-0.5"
                    }
                  `}
                  style={{
                    backgroundColor: concern.ink,
                  }}
                >
                  {/* THUMBNAIL */}

                  <Image
                    src={concern.image}
                    alt=""
                    fill
                    sizes="
                      (max-width: 639px) 45vw,
                      (max-width: 767px) 30vw,
                      16vw
                    "
                    className={`
                      object-cover
                      transition-[transform,opacity]
                      duration-700

                      motion-reduce:transform-none
                      motion-reduce:transition-none

                      ${
                        isActive
                          ? "scale-[1.06] opacity-100"
                          : "scale-100 opacity-85 group-hover:scale-105 group-hover:opacity-100"
                      }
                    `}
                    style={{
                      objectPosition: concern.position,
                    }}
                  />

                  {/* COLOUR-MATCHED IMAGE OVERLAY */}

                  <span
                    aria-hidden="true"
                    className="
                      pointer-events-none
                      absolute inset-0
                    "
                    style={{
                      background: `
                        linear-gradient(
                          to bottom,
                          ${concern.ink}10 0%,
                          ${concern.ink}25 30%,
                          ${concern.ink}E8 100%
                        )
                      `,
                    }}
                  />

                  {/* SELECTED OUTLINE */}

                  <span
                    aria-hidden="true"
                    className={`
                      pointer-events-none
                      absolute inset-0 z-20
                      rounded-[inherit]
                      border-2

                      transition-opacity duration-300

                      ${
                        isActive
                          ? "opacity-100"
                          : "opacity-0"
                      }
                    `}
                    style={{
                      borderColor: "#149DDB",
                    }}
                  />

                  {/* TOP ICON AND NUMBER */}

                  <span
                    className="
                      absolute inset-x-2.5 top-2.5
                      flex items-center justify-between
                    "
                  >
                    <span
                      className="
                        flex h-7 w-7
                        items-center justify-center

                        rounded-[8px]
                        border border-white/25
                        bg-white/20
                        backdrop-blur-md

                        text-white
                      "
                    >
                      <Icon
                        size={15}
                        strokeWidth={1.7}
                        aria-hidden="true"
                      />
                    </span>

                    <span
                      className="
                        text-[9px]
                        font-medium
                        tabular-nums
                        text-white/90
                      "
                    >
                      {concern.number}
                    </span>
                  </span>

                  {/* BOTTOM TITLE */}

                  <span
                    className="
                      absolute inset-x-2.5 bottom-3
                      flex items-end
                      justify-between gap-1
                    "
                  >
                    <span
                      className="
                        text-[11px]
                        font-semibold
                        leading-[1.3]
                        tracking-[-0.02em]
                        text-white

                        lg:text-[12px]
                        xl:text-[14px]
                      "
                    >
                      {concern.title}
                    </span>

                    <span
                      className={`
                        flex h-5 w-5 shrink-0
                        items-center justify-center

                        rounded-full

                        transition-all duration-300

                        ${
                          isActive
                            ? "bg-white text-[#087F91]"
                            : "border border-white/60 text-white"
                        }
                      `}
                    >
                      {isActive ? (
                        <Check
                          size={11}
                          strokeWidth={2}
                          aria-hidden="true"
                        />
                      ) : (
                        <ArrowUpRight
                          size={11}
                          strokeWidth={1.7}
                          aria-hidden="true"
                        />
                      )}
                    </span>
                  </span>

                  {/* ACTIVE BOTTOM LINE */}

                  <span
                    aria-hidden="true"
                    className={`
                      absolute inset-x-0 bottom-0
                      h-[3px]

                      bg-gradient-to-r
                      from-[#149DDB]
                      via-[#089B92]
                      to-[#16A34A]

                      transition-opacity duration-300

                      ${
                        isActive
                          ? "opacity-100"
                          : "opacity-0"
                      }
                    `}
                  />
                </button>
              );
            })}
          </div>

          {/* =====================================
              INTEGRATED ACTIVE DETAIL PANEL
          ===================================== */}

          <div
            id="ortho-concern-details"
            className="
              relative isolate
              mt-2.5 overflow-hidden

              rounded-[15px]

              sm:mt-3
              sm:rounded-[18px]

              lg:mt-3.5
            "
          >
            {/* SMOOTH COLOUR CROSSFADE */}

            <div
              aria-hidden="true"
              className="
                pointer-events-none
                absolute inset-0 -z-10
              "
            >
              {concerns.map((concern, index) => (
                <div
                  key={concern.id}
                  className={`
                    absolute inset-0

                    transition-opacity duration-700
                    motion-reduce:transition-none

                    ${
                      index === activeIndex
                        ? "opacity-100"
                        : "opacity-0"
                    }
                  `}
                  style={{
                    background: concern.gradient,
                  }}
                />
              ))}
            </div>

            <div
              className="
                relative grid items-stretch

                md:grid-cols-[0.9fr_1.1fr]
                lg:grid-cols-[0.95fr_1.05fr]
              "
            >
              {/* =================================
                  LEFT: ANIMATED PHOTOGRAPH
              ================================= */}

              <div
                className="
                  relative isolate
                  min-h-[210px]
                  overflow-hidden

                  sm:min-h-[260px]
                  md:min-h-full
                "
              >
                {concerns.map((concern, index) => {
                  const isActive =
                    index === activeIndex;

                  return (
                    <div
                      key={concern.id}
                      aria-hidden={!isActive}
                      className={`
                        absolute inset-0

                        transition-opacity
                        duration-700 ease-out

                        motion-reduce:transition-none

                        ${
                          isActive
                            ? "z-10 opacity-100"
                            : "z-0 opacity-0"
                        }
                      `}
                    >
                      <Image
                        src={concern.image}
                        alt={`Illustrative rehabilitation scene: ${concern.title}`}
                        fill
                        sizes="
                          (max-width: 767px) 90vw,
                          45vw
                        "
                        className={`
                          object-cover

                          transition-transform
                          duration-[1200ms]
                          ease-[cubic-bezier(0.22,1,0.36,1)]

                          motion-reduce:transform-none
                          motion-reduce:transition-none

                          ${
                            isActive
                              ? "scale-100"
                              : "scale-[1.05]"
                          }
                        `}
                        style={{
                          objectPosition: concern.position,
                        }}
                      />

                      {/* SOFT IMAGE EDGE */}

                      <div
                        aria-hidden="true"
                        className="
                          pointer-events-none
                          absolute inset-y-0 right-0
                          hidden w-12

                          md:block
                          lg:w-20
                        "
                        style={{
                          background: `
                            linear-gradient(
                              to left,
                              ${concern.soft},
                              transparent
                            )
                          `,
                        }}
                      />
                    </div>
                  );
                })}

                {/* PHOTOGRAPH LABEL */}

                <div
                  className="
                    absolute bottom-3 left-3 z-20

                    flex items-center gap-2

                    rounded-full
                    border border-white/25
                    bg-[#10475D]/55

                    px-3 py-2
                    backdrop-blur-md

                    sm:bottom-4 sm:left-4
                  "
                >
                  <span
                    className="
                      h-1.5 w-1.5
                      rounded-full bg-[#7CE3AE]
                    "
                  />

                  <span
                    className="
                      text-[8px] font-medium
                      uppercase tracking-[0.13em]
                      text-white

                      sm:text-[9px]
                    "
                  >
                    Personalised rehabilitation
                  </span>
                </div>
              </div>

              {/* =================================
                  RIGHT: CLINICAL INFORMATION
              ================================= */}

              <div
                className="
                  relative isolate
                  flex min-w-0 flex-col
                  overflow-hidden

                  px-4 pb-4 pt-5

                  sm:px-6 sm:py-6
                  lg:px-7 lg:py-6
                  xl:px-8
                "
              >
                <DecorativeRings />

                {/* STABLE CONTENT CROSSFADE */}

                <div className="relative grid flex-1">
                  {concerns.map((concern, index) => {
                    const Icon = concern.icon;
                    const isActive =
                      activeIndex === index;

                    return (
                      <article
                        key={concern.id}
                        aria-hidden={!isActive}
                        inert={!isActive}
                        className={`
                          col-start-1 row-start-1
                          flex min-w-0 flex-col

                          transition-[opacity,transform,visibility]
                          duration-500
                          ease-[cubic-bezier(0.22,1,0.36,1)]

                          motion-reduce:transform-none
                          motion-reduce:transition-none

                          ${
                            isActive
                              ? "visible translate-y-0 opacity-100"
                              : "invisible translate-y-2 opacity-0"
                          }
                        `}
                      >
                        {/* CATEGORY LABEL */}

                        <div className="flex items-center gap-3">
                          <div
                            className="
                              flex h-10 w-10 shrink-0
                              items-center justify-center

                              rounded-[11px]
                              border border-white/70
                              bg-white/65

                              shadow-[0_3px_12px_rgba(16,71,93,0.04)]
                            "
                            style={{
                              color: concern.color,
                            }}
                          >
                            <Icon
                              size={20}
                              strokeWidth={1.6}
                              aria-hidden="true"
                            />
                          </div>

                          <div>
                            <p
                              className="
                                text-[9px]
                                font-semibold
                                uppercase tracking-[0.15em]
                              "
                              style={{
                                color: concern.color,
                              }}
                            >
                              {concern.title}
                            </p>

                            <p
                              className="
                                mt-1
                                text-[10px]
                                tabular-nums
                                text-[#607B7C]
                              "
                            >
                              {concern.number} / 06
                            </p>
                          </div>
                        </div>

                        {/* ACTIVE HEADING */}

                        <h3
                          className="
                            mt-3.5

                            text-[25px]
                            font-medium
                            leading-[1.13]
                            tracking-[-0.045em]

                            sm:text-[29px]
                            lg:text-[31px]
                            xl:text-[35px]
                          "
                          style={{
                            color: concern.ink,
                          }}
                        >
                          {concern.heading}
                        </h3>

                        {/* DESCRIPTION */}

                        <p
                          className="
                            mt-2.5
                            max-w-[620px]

                            text-[12px]
                            leading-[1.8]
                            text-[#45666D]

                            sm:text-[13px]
                          "
                        >
                          {concern.description}
                        </p>

                        {/* COMPACT CLINICAL SIGNS */}

                        <div className="mt-4">
                          <p
                            className="
                              text-[9px]
                              font-semibold
                              uppercase
                              tracking-[0.13em]
                            "
                            style={{
                              color: concern.color,
                            }}
                          >
                            Common reasons to seek care
                          </p>

                          <ul className="mt-2.5 space-y-2">
                            {concern.signs.map(
                              (sign, signIndex) => (
                                <li
                                  key={sign}
                                  className={`
                                    flex items-center gap-2.5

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
                                      ? `${signIndex * 65}ms`
                                      : "0ms",
                                  }}
                                >
                                  <span
                                    className="
                                      flex h-5 w-5 shrink-0
                                      items-center justify-center

                                      rounded-full
                                      bg-white/70
                                    "
                                    style={{
                                      color: concern.color,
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
                                      text-[11px]
                                      leading-relaxed
                                      text-[#45666D]

                                      sm:text-[12px]
                                    "
                                  >
                                    {sign}
                                  </span>
                                </li>
                              )
                            )}
                          </ul>
                        </div>
                      </article>
                    );
                  })}
                </div>

                {/* =================================
                    INTEGRATED NAVIGATION
                ================================= */}

                <div
                  className="
                    relative mt-5

                    flex items-center
                    justify-between gap-3

                    border-t border-[#10475D]/10
                    pt-3.5
                  "
                >
                  <Link
                    href="/contact"
                    className="
                      group inline-flex min-h-11
                      items-center gap-2

                      text-[11px]
                      font-semibold

                      transition-colors duration-300

                      focus-visible:outline-none
                      focus-visible:ring-2
                      focus-visible:ring-[#149DDB]

                      sm:text-[12px]
                    "
                    style={{
                      color: active.ink,
                    }}
                  >
                    Discuss your concerns

                    <ArrowUpRight
                      size={15}
                      strokeWidth={1.7}
                      aria-hidden="true"
                      className="
                        transition-transform duration-300

                        group-hover:-translate-y-0.5
                        group-hover:translate-x-0.5

                        motion-reduce:transform-none
                      "
                    />
                  </Link>

                  <div className="flex shrink-0 gap-2">
                    <button
                      type="button"
                      aria-label="Previous concern"
                      onClick={previous}
                      className="
                        flex h-11 w-11
                        items-center justify-center

                        cursor-pointer
                        rounded-full
                        border border-[#10475D]/15

                        bg-white/50
                        text-[#10475D]

                        transition-colors duration-300
                        hover:bg-white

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

                    <button
                      type="button"
                      aria-label="Next concern"
                      onClick={next}
                      className="
                        flex h-11 w-11
                        items-center justify-center

                        cursor-pointer
                        rounded-full
                        text-white

                        transition-colors duration-500

                        shadow-[0_4px_12px_rgba(16,71,93,0.12)]

                        hover:brightness-110

                        focus-visible:outline-none
                        focus-visible:ring-2
                        focus-visible:ring-[#149DDB]
                        focus-visible:ring-offset-2
                      "
                      style={{
                        backgroundColor: active.color,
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

                {/* PROGRESS LINE */}

                <div
                  aria-hidden="true"
                  className="
                    mt-3 h-[3px]
                    overflow-hidden
                    rounded-full
                    bg-[#10475D]/10
                  "
                >
                  <div
                    className="
                      h-full rounded-full

                      bg-gradient-to-r
                      from-[#149DDB]
                      via-[#089B92]
                      to-[#16A34A]

                      transition-[width]
                      duration-500 ease-out

                      motion-reduce:transition-none
                    "
                    style={{
                      width: `${
                        ((activeIndex + 1) / total) * 100
                      }%`,
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* =====================================
            ACCESSIBLE SELECTION ANNOUNCEMENT
        ===================================== */}

        <p
          aria-live="polite"
          aria-atomic="true"
          className="sr-only"
        >
          Selected concern: {active.title}.
          {active.heading}
        </p>

        {/* =====================================
            COMPACT CLINICAL NOTE
        ===================================== */}

        <div
          className="
            mt-3 flex items-start gap-2
            px-1
          "
        >
          <HeartPulse
            size={14}
            strokeWidth={1.6}
            aria-hidden="true"
            className="
              mt-0.5 shrink-0
              text-[#087F91]
            "
          />

          <p
            className="
              text-[10px]
              leading-[1.7]
              text-[#607B7C]

              sm:text-[11px]
            "
          >
            Rehabilitation needs vary by individual.
            Seek urgent medical assessment for suspected
            fractures, sudden severe pain or new neurological
            symptoms. Photographs are illustrative.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ============================================
   FADED DECORATIVE RINGS
============================================ */

function DecorativeRings() {
  return (
    <div
      aria-hidden="true"
      className="
        pointer-events-none
        absolute inset-0 -z-10
        overflow-hidden
      "
    >
      <svg
        viewBox="0 0 400 400"
        fill="none"
        className="
          absolute -right-40 -top-40

          h-[400px] w-[400px]
          opacity-[0.07]
        "
      >
        {[70, 100, 130, 160, 190].map(
          (radius) => (
            <circle
              key={radius}
              cx="200"
              cy="200"
              r={radius}
              stroke="#10475D"
              strokeWidth="1"
            />
          )
        )}
      </svg>

      <div
        className="
          absolute -bottom-28 -right-20

          h-64 w-64
          rounded-full
          bg-white/30
          blur-[65px]
        "
      />
    </div>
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
        absolute inset-0 -z-10
        overflow-hidden
      "
    >
      <div
        className="
          absolute inset-0

          bg-[linear-gradient(180deg,#f4f6f0_0%,#edf5f2_50%,#f4f6f0_100%)]
        "
      />

      <div
        className="
          absolute -left-40 top-[15%]

          h-[350px] w-[350px]
          rounded-full

          bg-[#149DDB]/[0.045]
          blur-[110px]
        "
      />

      <div
        className="
          absolute -right-40 bottom-[15%]

          h-[350px] w-[350px]
          rounded-full

          bg-[#16A34A]/[0.045]
          blur-[110px]
        "
      />

      {/* MATCH PREVIOUS SECTION */}

      <div
        className="
          absolute inset-x-0 top-0
          h-20

          bg-gradient-to-b
          from-[#f4f6f0]
          to-transparent
        "
      />

      {/* MATCH FOLLOWING GALLERY SECTION */}

      <div
        className="
          absolute inset-x-0 bottom-0
          h-24

          bg-gradient-to-t
          from-[#f4f6f0]
          to-transparent
        "
      />
    </div>
  );
}
