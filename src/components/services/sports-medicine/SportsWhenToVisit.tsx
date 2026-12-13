
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

import {
  ArrowUpRight,
  ArrowRight,
  Activity,
  Clock3,
  Bone,
  HeartPulse,
  ShieldCheck,
  TrendingUp,
  Plus,
  Minus,
  Info,
  Check,
} from "lucide-react";

/* =============================================
   SECTION DATA
============================================= */

const situations = [
  {
    id: "acute-injury",
    number: "01",
    icon: Activity,
    category: "Sudden injuries",
    title: "When injury happens.",
    heading: "You have an acute injury.",
    description:
      "Acute sports injuries occur suddenly during sport, exercise or everyday physical activity. These may include sprains, strains, muscle injuries, ligament injuries, fractures and joint dislocations.",
    short:
      "Sudden pain, swelling or injury during physical activity.",
    signs: [
      "Sprains and strains",
      "Muscle and ligament injuries",
      "Sudden swelling",
      "Restricted movement",
    ],
    image: "/services/acute-injury.png",
    alt: "Athlete experiencing an acute ankle injury during sports activity",
    position: "50% 45%",
    color: "#149DDB",
    darkColor: "#087FA8",
    softColor: "#E5F4FC",
    lightColor: "#A6E3FA",
  },
  {
    id: "chronic-injury",
    number: "02",
    icon: Clock3,
    category: "Persistent pain",
    title: "When pain keeps returning.",
    heading: "You have a chronic injury.",
    description:
      "Chronic injuries develop gradually over time, often due to repetitive movement or physical loading. Pain during exercise, swelling after activity or discomfort that continues at rest may warrant specialist assessment.",
    short:
      "Recurring discomfort, overuse and persistent movement concerns.",
    signs: [
      "Recurring joint pain",
      "Overuse injuries",
      "Pain during exercise",
      "Discomfort at rest",
    ],
    image: "/services/chronic-injury.png",
    alt: "Recreational athlete experiencing persistent knee discomfort",
    position: "50% 40%",
    color: "#089B92",
    darkColor: "#087F79",
    softColor: "#E1F2EF",
    lightColor: "#A5E7D7",
  },
  {
    id: "orthopaedic-surgery",
    number: "03",
    icon: Bone,
    category: "Surgical support",
    title: "Before and after surgery.",
    heading: "You need orthopaedic surgery.",
    description:
      "A sports medicine specialist can support your surgical journey through prehabilitation before surgery and structured rehabilitation afterwards. Care is coordinated with your surgical team and adapted to your individual needs.",
    short:
      "Prehabilitation and post-operative rehabilitation.",
    signs: [
      "Pre-operative preparation",
      "Post-operative rehabilitation",
      "Joint mobility",
      "Functional recovery",
    ],
    image:
      "/services/orthopaedic-surgery.png",
    alt: "Orthopaedic specialist discussing joint surgery and rehabilitation with a patient",
    position: "50% 35%",
    color: "#16A34A",
    darkColor: "#167344",
    softColor: "#E5F3E8",
    lightColor: "#B7E9C4",
  },
  {
    id: "injury-recovery",
    number: "04",
    icon: HeartPulse,
    category: "Rehabilitation",
    title: "Rebuilding after injury.",
    heading: "You are recovering from an injury.",
    description:
      "Following a sports injury or surgery, personalised rehabilitation can help you gradually rebuild mobility, strength, physical function and confidence as you work towards returning to everyday activities or sport.",
    short:
      "Rebuild strength, mobility and confidence.",
    signs: [
      "Injury rehabilitation",
      "Strength restoration",
      "Mobility improvement",
      "Return to activity",
    ],
    image:
      "/services/injury-recovery.png",
    alt: "Sports rehabilitation specialist assisting a patient with therapeutic exercise",
    position: "50% 35%",
    color: "#149DDB",
    darkColor: "#087FA8",
    softColor: "#E5F4FC",
    lightColor: "#A6E3FA",
  },
  {
    id: "injury-prevention",
    number: "05",
    icon: ShieldCheck,
    category: "Preventive care",
    title: "Stay ahead of injury.",
    heading: "You want to prevent sports injuries.",
    description:
      "Sports medicine is not limited to injury treatment. Movement assessment, appropriate conditioning and individualised training guidance can help identify modifiable injury risk factors and support safer physical activity.",
    short:
      "Understand movement and reduce injury risk.",
    signs: [
      "Movement screening",
      "Biomechanical assessment",
      "Training guidance",
      "Injury risk reduction",
    ],
    image:
      "/services/injury-prevention.png",
    alt: "Sports medicine specialist conducting a functional movement assessment",
    position: "50% 40%",
    color: "#089B92",
    darkColor: "#087F79",
    softColor: "#E1F2EF",
    lightColor: "#A5E7D7",
  },
  {
    id: "sports-performance",
    number: "06",
    icon: TrendingUp,
    category: "Human performance",
    title: "Go beyond recovery.",
    heading: "You want to enhance your performance.",
    description:
      "Whether you are a competitive athlete or a fitness enthusiast, sports medicine can support progressive improvements in strength, endurance, movement efficiency and physical capacity through an individualised approach.",
    short:
      "Develop physical capacity and sporting performance.",
    signs: [
      "Strength and conditioning",
      "Movement efficiency",
      "Physical capacity",
      "Sport-specific conditioning",
    ],
    image:
      "/services/sports-performance.png",
    alt: "Competitive athlete performing sprint training on a running track",
    position: "50% 40%",
    color: "#16A34A",
    darkColor: "#167344",
    softColor: "#E5F3E8",
    lightColor: "#B7E9C4",
  },
];

type Situation = (typeof situations)[number];

/* =============================================
   MAIN SECTION
============================================= */

export default function SportsWhenToVisit() {
  const [activeIndex, setActiveIndex] = useState<
    number | null
  >(null);

  function toggleSituation(index: number) {
    setActiveIndex((previous) =>
      previous === index ? null : index
    );
  }

  return (
    <section
      id="when-to-see-sports-doctor"
      aria-labelledby="when-to-see-heading"
      className="
        relative isolate w-full
        scroll-mt-28 overflow-hidden
        bg-[#f4f6f0]
      "
    >
      {/* =====================================
          01. SEAMLESS BACKGROUND
      ====================================== */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-0
          overflow-hidden
        "
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, #f4f6f0 0%, #f0f6f2 45%, #f4f6f0 100%)",
          }}
        />

        <div
          className="
            absolute -right-[15%] top-[10%]
            h-[550px] w-[550px]
            rounded-full bg-[#149DDB]/[0.045]
            blur-[130px]
          "
        />

        <div
          className="
            absolute -left-[15%] bottom-[10%]
            h-[500px] w-[500px]
            rounded-full bg-[#16A34A]/[0.045]
            blur-[130px]
          "
        />

        {/* Exact top and bottom background fades */}

        <div
          className="
            absolute inset-x-0 top-0 h-24
            bg-gradient-to-b
            from-[#f4f6f0] to-transparent
          "
        />

        <div
          className="
            absolute inset-x-0 bottom-0 h-24
            bg-gradient-to-t
            from-[#f4f6f0] to-transparent
          "
        />
      </div>

      {/* =====================================
          02. SHARED WEBSITE CONTAINER
      ====================================== */}

      <div
        className="
          relative mx-auto w-full max-w-[1600px]
          px-5 sm:px-10 lg:px-16 xl:px-[6%]
          py-8 sm:py-10 lg:py-12
        "
      >
        {/* ===================================
            03. EDITORIAL HEADER
        ==================================== */}

        <div
          className="
            grid items-end gap-5
            md:grid-cols-[1.15fr_0.85fr]
            md:gap-10 lg:gap-16
          "
        >
          <div>
            {/* Section eyebrow */}

            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="
                  h-[2px] w-8 shrink-0
                  bg-gradient-to-r
                  from-[#149DDB] via-[#089B92]
                  to-[#16A34A]
                  sm:w-10
                "
              />

              <span
                className="
                  text-[10px] font-semibold uppercase
                  tracking-[0.18em] text-[#087F91]
                  sm:text-[11px]
                "
              >
                Know when to seek care
              </span>
            </div>

            {/* Main SEO heading */}

            <h2
              id="when-to-see-heading"
              className="
                mt-4 max-w-[800px]
                text-[35px] font-medium
                leading-[1.06] tracking-[-0.05em]
                text-[#10475D]
                sm:text-[44px]
                lg:text-[52px]
                xl:text-[60px]
              "
            >
              When should you see

              <span
                className="
                  block w-fit
                  bg-gradient-to-r
                  from-[#087FA8]
                  via-[#089B92]
                  to-[#168344]
                  bg-clip-text pb-1
                  font-serif italic text-transparent
                "
              >
                a sports medicine doctor?
              </span>
            </h2>
          </div>

          {/* Supporting introduction */}

          <div className="max-w-[490px] md:pb-2">
            <p
              className="
                text-[17px] font-medium
                leading-snug tracking-[-0.025em]
                text-[#10475D]
                sm:text-[19px]
                lg:text-[21px]
              "
            >
              Listen to your body. Know when to act.
            </p>

            <p
              className="
                mt-3 text-[13px] leading-[1.85]
                text-[#587475]
                sm:text-[14px] lg:text-[15px]
              "
            >
              From sudden sports injuries and persistent
              joint pain to injury prevention and athletic
              performance, FitSol&apos;s sports medicine
              and rehabilitation services in South Delhi
              support a wide range of movement and
              recovery needs.
            </p>
          </div>
        </div>

        {/* Editorial divider */}

        <div
          aria-hidden="true"
          className="
            mt-6 h-px w-full
            bg-[#10475D]/10 lg:mt-8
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

        {/* ===================================
            04. COLLECTION INTRODUCTION
        ==================================== */}

        <div
          className="
            mt-5 flex items-center
            justify-between gap-3
            lg:mt-6
          "
        >
          <div className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className="
                h-[6px] w-[6px] shrink-0
                rounded-full bg-[#16A34A]
              "
            />

            <span
              className="
                text-[10px] font-semibold uppercase
                tracking-[0.12em] text-[#10475D]
                sm:text-[11px]
              "
            >
              Six reasons to seek specialist care
            </span>
          </div>

          <span
            className="
              hidden text-[11px]
              text-[#718C87] sm:block
            "
          >
            Select a situation to explore
          </span>
        </div>

        {/* ===================================
            05. ASYMMETRIC EDITORIAL GRID
        ==================================== */}

        <div
          className="
            mt-4 grid grid-cols-1
            items-start gap-3

            sm:grid-cols-2 sm:gap-4

            lg:grid-cols-3 lg:gap-5
          "
        >
          {situations.map((situation, index) => {
            const isActive = activeIndex === index;

            return (
              <SituationCard
                key={situation.id}
                situation={situation}
                index={index}
                isActive={isActive}
                onToggle={() => toggleSituation(index)}
              />
            );
          })}
        </div>

        {/* ===================================
            06. CLINICAL SAFETY NOTE
        ==================================== */}

        <div
          className="
            mt-5 flex items-start gap-3
            rounded-[12px]
            border border-[#10475D]/10
            bg-white/40
            px-4 py-3
            sm:mt-6 sm:px-5
          "
        >
          <Info
            size={17}
            strokeWidth={1.7}
            aria-hidden="true"
            className="
              mt-0.5 shrink-0 text-[#087F91]
            "
          />

          <p
            className="
              text-[11px] leading-[1.75]
              text-[#587475]
              sm:text-[12px]
            "
          >
            <strong className="font-semibold text-[#10475D]">
              Important:
            </strong>{" "}
            Suspected fractures, dislocations, severe
            injuries, visible deformity or sudden loss
            of sensation require urgent medical
            assessment rather than waiting for a routine
            consultation.
          </p>
        </div>

        {/* ===================================
            07. COMPACT CLOSING STRIP
        ==================================== */}

        <div
          className="
            mt-6 flex flex-col gap-4
            border-t border-[#10475D]/10
            pt-5

            sm:flex-row sm:items-center
            sm:justify-between

            lg:mt-8 lg:pt-6
          "
        >
          <div>
            <p
              className="
                text-[17px] font-medium
                tracking-[-0.025em] text-[#10475D]
                sm:text-[19px]
              "
            >
              Not sure where to begin?
            </p>

            <p
              className="
                mt-1 text-[12px] leading-relaxed
                text-[#607B7C]
                sm:text-[13px]
              "
            >
              A specialist assessment can help you
              understand your next steps.
            </p>
          </div>

          <Link
            href="/contact"
            className="
              group inline-flex min-h-[46px]
              shrink-0 items-center justify-center
              gap-5 self-start rounded-full
              bg-[#10475D] px-6
              text-[12px] font-semibold text-white

              transition-all duration-300
              hover:bg-[#087F91]
              hover:shadow-[0_8px_25px_rgba(16,71,93,0.12)]

              focus-visible:outline-none
              focus-visible:ring-2
              focus-visible:ring-[#149DDB]
              focus-visible:ring-offset-2

              sm:self-auto
            "
          >
            Speak to a specialist

            <ArrowUpRight
              size={16}
              strokeWidth={1.7}
              aria-hidden="true"
              className="
                transition-transform duration-300
                motion-safe:group-hover:-translate-y-0.5
                motion-safe:group-hover:translate-x-0.5
              "
            />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* =============================================
   INTERACTIVE SITUATION CARD
============================================= */

function SituationCard({
  situation,
  index,
  isActive,
  onToggle,
}: {
  situation: Situation;
  index: number;
  isActive: boolean;
  onToggle: () => void;
}) {
  const Icon = situation.icon;

  const isFeatured = index === 0;
  const isPerformance = index === 5;

  return (
    <article
      className={`
        group relative isolate min-w-0
        overflow-hidden
        rounded-[16px]
        border border-[#10475D]/10
        bg-white/80

        transition-[box-shadow,border-color]
        duration-500

        sm:rounded-[20px]
        lg:rounded-[22px]

        ${
          isFeatured
            ? "sm:col-span-2 lg:col-span-2"
            : ""
        }

        ${
          isPerformance
            ? "sm:col-span-2 lg:col-span-3"
            : ""
        }

        ${
          isActive
            ? "shadow-[0_12px_35px_rgba(16,71,93,0.09)]"
            : "hover:shadow-[0_10px_30px_rgba(16,71,93,0.07)]"
        }
      `}
      style={{
        borderColor: isActive
          ? situation.color
          : undefined,
      }}
    >
      {/* =====================================
          CARD VISUAL & TRIGGER
      ====================================== */}

      <h3>
        <button
          type="button"
          id={`sports-situation-trigger-${index}`}
          aria-expanded={isActive}
          aria-controls={`sports-situation-content-${index}`}
          onClick={onToggle}
          className="
            relative block w-full
            overflow-hidden text-left

            focus-visible:outline-none
            focus-visible:ring-2
            focus-visible:ring-inset
            focus-visible:ring-[#149DDB]
          "
        >
          {/* ===================================
              PERFORMANCE - HORIZONTAL FEATURE
          ==================================== */}

          {isPerformance ? (
            <div
              className="
                relative grid
                bg-[#10475D]

                sm:grid-cols-[0.95fr_1.05fr]
                lg:grid-cols-[0.9fr_1.1fr]
              "
            >
              {/* Performance image */}

              <div
                className="
                  relative isolate
                  h-[230px] overflow-hidden
                  sm:h-full sm:min-h-[260px]
                  lg:min-h-[275px]
                "
              >
                <Image
                  src={situation.image}
                  alt={situation.alt}
                  fill
                  sizes="
                    (max-width: 639px) 100vw,
                    (max-width: 1023px) 48vw,
                    45vw
                  "
                  className="
                    object-cover
                    transition-transform
                    duration-700
                    ease-[cubic-bezier(0.22,1,0.36,1)]
                    motion-safe:group-hover:scale-[1.045]
                    motion-reduce:transition-none
                  "
                  style={{
                    objectPosition: situation.position,
                  }}
                />

                <div
                  aria-hidden="true"
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(90deg, transparent 45%, rgba(16,71,93,0.12) 100%)",
                  }}
                />

                <div
                  className="
                    absolute left-4 top-4
                    flex items-center gap-2
                    rounded-full
                    border border-white/25
                    bg-[#10475D]/45
                    px-3 py-2 backdrop-blur-md
                  "
                >
                  <Icon
                    size={15}
                    strokeWidth={1.7}
                    aria-hidden="true"
                    className="text-white"
                  />

                  <span
                    className="
                      text-[10px] font-semibold
                      tracking-[0.12em] text-white
                    "
                  >
                    {situation.number}
                  </span>
                </div>
              </div>

              {/* Performance content */}

              <div
                className="
                  relative isolate flex flex-col
                  justify-center overflow-hidden
                  px-5 py-7

                  sm:px-7 sm:py-8
                  lg:px-10 lg:py-9
                "
                style={{
                  background:
                    "linear-gradient(125deg, #10475D 0%, #0C605B 58%, #12613D 100%)",
                }}
              >
                {/* Decorative performance lines */}

                <PerformanceLines />

                <div className="relative z-10">
                  <span
                    className="
                      flex items-center gap-2
                      text-[10px] font-semibold
                      uppercase tracking-[0.18em]
                      text-[#B7E9C4]
                    "
                  >
                    <span
                      aria-hidden="true"
                      className="
                        h-[5px] w-[5px]
                        rounded-full bg-[#B7E9C4]
                      "
                    />

                    {situation.category}
                  </span>

                  <span
                    className="
                      mt-4 block
                      text-[31px] font-medium
                      leading-[1.04]
                      tracking-[-0.045em]
                      text-white

                      sm:text-[36px]
                      lg:text-[44px]
                      xl:text-[50px]
                    "
                  >
                    Go beyond recovery.
                  </span>

                  <span
                    className="
                      mt-1 block
                      font-serif italic
                      text-[27px] leading-[1.12]
                      tracking-[-0.035em]
                      text-[#B7E9C4]

                      sm:text-[30px]
                      lg:text-[37px]
                    "
                  >
                    Build better performance.
                  </span>

                  <span
                    className="
                      mt-3 block max-w-[350px]
                      text-[12px] font-normal
                      leading-[1.8] text-white/75
                      sm:text-[13px]
                    "
                  >
                    {situation.short}
                  </span>

                  <span
                    className="
                      mt-5 flex items-center
                      gap-3 text-[11px]
                      font-semibold text-white
                    "
                  >
                    {isActive
                      ? "Close details"
                      : "Explore performance care"}

                    <ExpandIcon
                      isActive={isActive}
                      dark
                    />
                  </span>
                </div>
              </div>
            </div>
          ) : (
            /* =================================
               STANDARD PHOTOGRAPHIC CARDS
            ================================== */

            <div
              className={`
                relative isolate overflow-hidden
                bg-[#10475D]

                ${
                  isFeatured
                    ? `
                      h-[320px]
                      sm:h-[350px]
                      lg:h-[340px]
                      xl:h-[380px]
                    `
                    : index === 1
                      ? `
                        h-[280px]
                        sm:h-[290px]
                        lg:h-[340px]
                        xl:h-[380px]
                      `
                      : `
                        h-[260px]
                        sm:h-[270px]
                        lg:h-[270px]
                        xl:h-[300px]
                      `
                }
              `}
            >
              {/* Full-bleed photograph */}

              <Image
                src={situation.image}
                alt={situation.alt}
                fill
                sizes={
                  isFeatured
                    ? "(max-width: 1023px) 100vw, 65vw"
                    : "(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                }
                className="
                  object-cover
                  transition-transform
                  duration-700
                  ease-[cubic-bezier(0.22,1,0.36,1)]
                  motion-safe:group-hover:scale-[1.045]
                  motion-reduce:transition-none
                "
                style={{
                  objectPosition: situation.position,
                }}
              />

              {/* Editorial image grading */}

              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(7,35,45,0.25) 0%, transparent 30%, rgba(7,35,45,0.15) 43%, rgba(7,35,45,0.80) 80%, rgba(7,35,45,0.96) 100%)",
                }}
              />

              {/* Subtle brand colour overlay */}

              <div
                aria-hidden="true"
                className="
                  absolute inset-0
                  opacity-0
                  transition-opacity duration-500
                  group-hover:opacity-100
                  motion-reduce:transition-none
                "
                style={{
                  background:
                    `linear-gradient(135deg, ${situation.color}18, transparent 60%)`,
                }}
              />

              {/* Top icon and card number */}

              <div
                className="
                  absolute inset-x-0 top-0
                  flex items-start justify-between
                  gap-3 p-4 sm:p-5
                "
              >
                <span
                  className="
                    flex h-10 w-10
                    items-center justify-center
                    rounded-[12px]
                    border border-white/30
                    bg-white/15
                    text-white backdrop-blur-md
                    sm:h-11 sm:w-11
                  "
                >
                  <Icon
                    size={20}
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                </span>

                <span
                  className="
                    rounded-full
                    border border-white/20
                    bg-[#10475D]/25
                    px-3 py-1.5
                    text-[10px] font-medium
                    tracking-[0.15em] text-white
                    backdrop-blur-md
                  "
                >
                  {situation.number} / 06
                </span>
              </div>

              {/* Bottom editorial content */}

              <div
                className="
                  absolute inset-x-0 bottom-0
                  p-5 sm:p-6
                  lg:p-6
                "
              >
                {/* Category */}

                <span
                  className="
                    flex items-center gap-2
                    text-[9px] font-semibold
                    uppercase tracking-[0.17em]
                    sm:text-[10px]
                  "
                  style={{
                    color: situation.lightColor,
                  }}
                >
                  <span
                    aria-hidden="true"
                    className="h-px w-5"
                    style={{
                      backgroundColor:
                        situation.lightColor,
                    }}
                  />

                  {situation.category}
                </span>

                <span
                  className="
                    mt-3 flex items-end
                    justify-between gap-3
                  "
                >
                  <span className="min-w-0 flex-1">
                    <span
                      className={`
                        block font-medium
                        leading-[1.08]
                        tracking-[-0.04em]
                        text-white

                        ${
                          isFeatured
                            ? `
                              text-[32px]
                              sm:text-[40px]
                              lg:text-[44px]
                              xl:text-[50px]
                            `
                            : `
                              text-[25px]
                              sm:text-[28px]
                              xl:text-[32px]
                            `
                        }
                      `}
                    >
                      {situation.title}
                    </span>

                    <span
                      className="
                        mt-2 block max-w-[420px]
                        text-[11px] font-normal
                        leading-[1.65] text-white/80
                        sm:text-[12px]
                      "
                    >
                      {situation.short}
                    </span>
                  </span>

                  <ExpandIcon
                    isActive={isActive}
                    dark
                  />
                </span>
              </div>

              {/* Active colour signature */}

              <div
                aria-hidden="true"
                className="
                  absolute inset-x-0 bottom-0
                  h-[3px]
                  transition-opacity duration-500
                "
                style={{
                  opacity: isActive ? 1 : 0.7,
                  background:
                    `linear-gradient(90deg, ${situation.color}, ${situation.lightColor})`,
                }}
              />
            </div>
          )}
        </button>
      </h3>

      {/* =====================================
          EXPANDABLE CLINICAL INFORMATION
      ====================================== */}

      <div
        id={`sports-situation-content-${index}`}
        role="region"
        aria-labelledby={`sports-situation-trigger-${index}`}
        aria-hidden={!isActive}
        inert={!isActive}
        className={`
          grid
          transition-[grid-template-rows,opacity]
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
            className={`
              p-5 sm:p-6
              ${
                isPerformance
                  ? "lg:px-8 lg:py-7"
                  : ""
              }
            `}
            style={{
              background:
                `linear-gradient(135deg, ${situation.softColor} 0%, #FFFFFF 100%)`,
            }}
          >
            <div
              className={`
                grid gap-5

                ${
                  isFeatured || isPerformance
                    ? "md:grid-cols-[1.2fr_0.8fr] md:gap-8"
                    : ""
                }
              `}
            >
              {/* Description */}

              <div>
                <div className="flex items-center gap-2">
                  <span
                    className="
                      flex h-7 w-7
                      items-center justify-center
                      rounded-full
                    "
                    style={{
                      color: situation.darkColor,
                      backgroundColor:
                        situation.softColor,
                    }}
                  >
                    <Icon
                      size={15}
                      strokeWidth={1.7}
                      aria-hidden="true"
                    />
                  </span>

                  <span
                    className="
                      text-[9px] font-semibold
                      uppercase tracking-[0.14em]
                    "
                    style={{
                      color: situation.darkColor,
                    }}
                  >
                    When to seek care
                  </span>
                </div>

                <h4
                  className="
                    mt-3 text-[21px] font-medium
                    leading-[1.15]
                    tracking-[-0.035em]
                    text-[#10475D]
                    sm:text-[23px]
                  "
                >
                  {situation.heading}
                </h4>

                <p
                  className="
                    mt-3 text-[12px]
                    leading-[1.85] text-[#526F70]
                    sm:text-[13px]
                  "
                >
                  {situation.description}
                </p>
              </div>

              {/* Clinical focus areas */}

              <div
                className={`
                  ${
                    isFeatured || isPerformance
                      ? "md:border-l md:border-[#10475D]/10 md:pl-7"
                      : "border-t border-[#10475D]/10 pt-4"
                  }
                `}
              >
                <p
                  className="
                    text-[10px] font-semibold
                    uppercase tracking-[0.13em]
                    text-[#10475D]
                  "
                >
                  Common concerns &amp; care goals
                </p>

                <ul className="mt-3 space-y-2.5">
                  {situation.signs.map((sign) => (
                    <li
                      key={sign}
                      className="
                        flex items-center gap-2.5
                        text-[12px] leading-relaxed
                        text-[#526F70]
                      "
                    >
                      <span
                        className="
                          flex h-[19px] w-[19px]
                          shrink-0 items-center
                          justify-center rounded-full
                        "
                        style={{
                          backgroundColor:
                            situation.softColor,
                          color: situation.darkColor,
                        }}
                      >
                        <Check
                          size={11}
                          strokeWidth={2}
                          aria-hidden="true"
                        />
                      </span>

                      {sign}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Integrated consultation link */}

            <div
              className="
                mt-5 flex items-center
                justify-between gap-3
                border-t border-[#10475D]/10
                pt-4
              "
            >
              <Link
                href="/contact"
                tabIndex={isActive ? 0 : -1}
                className="
                  group/link inline-flex
                  items-center gap-2
                  text-[12px] font-semibold
                  text-[#10475D]

                  transition-colors duration-300
                  hover:text-[#087F91]

                  focus-visible:outline-none
                  focus-visible:ring-2
                  focus-visible:ring-[#149DDB]
                "
              >
                Discuss your concerns

                <ArrowUpRight
                  size={15}
                  strokeWidth={1.7}
                  aria-hidden="true"
                  className="
                    transition-transform duration-300
                    motion-safe:group-hover/link:-translate-y-0.5
                    motion-safe:group-hover/link:translate-x-0.5
                  "
                />
              </Link>

              <button
                type="button"
                onClick={onToggle}
                tabIndex={isActive ? 0 : -1}
                className="
                  inline-flex min-h-9
                  items-center gap-1.5
                  text-[11px] font-medium
                  text-[#607B7C]
                  hover:text-[#10475D]
                  focus-visible:outline-none
                  focus-visible:ring-2
                  focus-visible:ring-[#149DDB]
                "
              >
                Close

                <Minus
                  size={14}
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

/* =============================================
   ANIMATED EXPAND ICON
============================================= */

function ExpandIcon({
  isActive,
  dark = false,
}: {
  isActive: boolean;
  dark?: boolean;
}) {
  return (
    <span
      aria-hidden="true"
      className={`
        relative flex h-10 w-10
        shrink-0 items-center justify-center
        rounded-full border
        backdrop-blur-md

        transition-colors duration-300

        sm:h-11 sm:w-11

        ${
          dark
            ? `
              border-white/30 bg-white/15
              text-white
              group-hover:bg-white
              group-hover:text-[#10475D]
            `
            : `
              border-[#10475D]/15
              bg-white text-[#10475D]
            `
        }
      `}
    >
      <Plus
        size={20}
        strokeWidth={1.6}
        className={`
          absolute transition-[transform,opacity]
          duration-300
          motion-reduce:transition-none

          ${
            isActive
              ? "rotate-90 opacity-0"
              : "rotate-0 opacity-100"
          }
        `}
      />

      <Minus
        size={20}
        strokeWidth={1.6}
        className={`
          absolute transition-[transform,opacity]
          duration-300
          motion-reduce:transition-none

          ${
            isActive
              ? "rotate-0 opacity-100"
              : "-rotate-90 opacity-0"
          }
        `}
      />
    </span>
  );
}

/* =============================================
   DECORATIVE PERFORMANCE GRAPHICS
   Fixed SVG coordinates for stable rendering.
============================================= */

function PerformanceLines() {
  return (
    <div
      aria-hidden="true"
      className="
        pointer-events-none absolute
        inset-y-0 -right-[15%]
        w-[85%] overflow-hidden
      "
    >
      <svg
        viewBox="0 0 500 320"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
      >
        <defs>
          <linearGradient
            id="sports-performance-line"
            x1="0"
            y1="320"
            x2="500"
            y2="0"
            gradientUnits="userSpaceOnUse"
          >
            <stop
              offset="0%"
              stopColor="#149DDB"
              stopOpacity="0"
            />

            <stop
              offset="55%"
              stopColor="#A6E3FA"
              stopOpacity="0.12"
            />

            <stop
              offset="100%"
              stopColor="#B7E9C4"
              stopOpacity="0.22"
            />
          </linearGradient>
        </defs>

        <path
          d="M20 340C80 150 280 20 520 20"
          stroke="url(#sports-performance-line)"
          strokeWidth="42"
        />

        <path
          d="M95 340C150 190 330 70 540 75"
          stroke="url(#sports-performance-line)"
          strokeWidth="30"
        />

        <path
          d="M170 340C220 225 380 135 560 135"
          stroke="url(#sports-performance-line)"
          strokeWidth="20"
        />

        <path
          d="M0 340C65 120 290 -10 520 -5"
          stroke="#FFFFFF"
          strokeOpacity="0.12"
          strokeWidth="1"
        />

        <path
          d="M145 340C210 190 365 100 540 100"
          stroke="#FFFFFF"
          strokeOpacity="0.10"
          strokeWidth="1"
        />
      </svg>
    </div>
  );
}
