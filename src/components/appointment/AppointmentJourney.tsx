
"use client";

import { useState } from "react";
import {
  CalendarDays,
  Stethoscope,
  ClipboardList,
  TrendingUp,
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  Check,
} from "lucide-react";

const journeySteps = [
  {
    id: "01",
    label: "Consultation",
    subtitle: "Your starting point",
    title: "Your recovery starts here.",
    description:
      "Connect with our team, share your concerns and request a consultation that suits your needs.",
    features: [
      "Easy appointment request",
      "Personal assistance",
      "Understanding your concerns",
    ],
    icon: CalendarDays,
    color: "#149DDB",
    light: "#7DD3FC",
    gradient: "from-[#149ddb] to-[#087f91]",
    elevation: "md:mb-0",
  },
  {
    id: "02",
    label: "Assessment",
    subtitle: "Understanding your movement",
    title: "Understanding your body better.",
    description:
      "A specialist-led clinical assessment helps understand your symptoms, movement and functional needs.",
    features: [
      "Clinical assessment",
      "Movement evaluation",
      "Individualised recommendations",
    ],
    icon: Stethoscope,
    color: "#087F91",
    light: "#67E8F9",
    gradient: "from-[#149ddb] to-[#087f91]",
    elevation: "md:mb-[24px] lg:mb-[30px]",
  },
  {
    id: "03",
    label: "Personalised care",
    subtitle: "Designed around you",
    title: "A plan designed around you.",
    description:
      "Explore a personalised rehabilitation approach aligned with your condition, lifestyle and movement goals.",
    features: [
      "Individualised rehabilitation",
      "Functional movement goals",
      "Personalised guidance",
    ],
    icon: ClipboardList,
    color: "#089B92",
    light: "#5EEAD4",
    gradient: "from-[#087f91] to-[#089b92]",
    elevation: "md:mb-[48px] lg:mb-[60px]",
  },
  {
    id: "04",
    label: "Recovery",
    subtitle: "Moving forward together",
    title: "Move forward with confidence.",
    description:
      "Review your progress and adapt your rehabilitation programme as your strength, mobility and functional needs evolve.",
    features: [
      "Progress evaluation",
      "Adaptive rehabilitation",
      "Long-term movement strategies",
    ],
    icon: TrendingUp,
    color: "#16A34A",
    light: "#86EFAC",
    gradient: "from-[#089b92] to-[#16a34a]",
    elevation: "md:mb-[72px] lg:mb-[90px]",
  },
];

export default function AppointmentJourney() {
  const [activeStep, setActiveStep] = useState(0);

  const current = journeySteps[activeStep]!;
  const ActiveIcon = current.icon;

  function handleBooking() {
    const target =
      document.getElementById("appointment-form") ??
      document.getElementById("appointment");

    target?.scrollIntoView({
      behavior: window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
        ? "auto"
        : "smooth",
      block: "start",
    });
  }

  return (
    <section
      id="appointment-journey"
      aria-labelledby="journey-heading"
      className="relative isolate overflow-hidden bg-[#f4f6f0]"
    >
      {/* SECTION BACKGROUND */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(115deg,#edf5f7_0%,#f4f6f0_50%,#eaf4eb_100%)]"
      />

      <div className="mx-auto w-full max-w-[1600px] px-5 py-8 sm:px-10 sm:py-10 lg:px-16 lg:py-12 xl:px-[6%]">

        {/* SECTION HEADER */}

        <div className="grid grid-cols-1 items-end gap-4 md:grid-cols-[1.2fr_0.8fr] md:gap-8">
          <div>
            <div className="mb-3 flex items-center gap-3">
              <span className="h-px w-8 bg-gradient-to-r from-[#149ddb] to-[#16a34a]" />

              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#087f91]">
                The FitSol care experience
              </span>
            </div>

            <h2
              id="journey-heading"
              className="text-[34px] font-medium leading-[1.04] tracking-[-0.055em] text-[#10475d] sm:text-[40px] md:text-[36px] lg:text-[44px] xl:text-[50px]"
            >
              Every step.

              <span className="mt-1 block bg-gradient-to-r from-[#149ddb] via-[#089b92] to-[#16a34a] bg-clip-text font-serif font-normal italic text-transparent">
                Closer to better movement.
              </span>
            </h2>
          </div>

          <div className="flex items-end justify-between gap-5">
            <p className="max-w-[380px] text-[13px] leading-[1.75] text-[#52726f] lg:text-sm">
              A personalised approach to sports medicine
              and orthopaedic rehabilitation, guided by
              your individual movement goals.
            </p>

            <div className="hidden shrink-0 border-l border-[#bdd8d0] pl-5 sm:block">
              <div className="flex items-baseline gap-1">
                <span className="text-[42px] font-medium leading-none tracking-[-0.06em] text-[#087f91]">
                  {current.id}
                </span>

                <span className="text-xs text-[#78928e]">
                  /04
                </span>
              </div>

              <p className="mt-1 text-[9px] uppercase tracking-widest text-[#78928e]">
                Your journey
              </p>
            </div>
          </div>
        </div>

        {/* MAIN ARCHITECTURAL EXPERIENCE */}

        <div className="relative isolate mt-6 overflow-hidden rounded-[24px] border border-[#10475d]/10 bg-[#082c38] shadow-[0_20px_50px_rgba(16,71,93,0.13)] lg:rounded-[30px]">

          {/* DEEP BRAND GRADIENT */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(115deg,#082735_0%,#0b3b45_48%,#104b35_100%)]"
          />

          {/* DYNAMIC SPOTLIGHT */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 -z-10 h-[250px] w-[300px] -translate-x-1/2 rounded-full opacity-30 blur-[85px] transition-all duration-700 motion-reduce:transition-none"
            style={{
              left: `${12.5 + activeStep * 25}%`,
              backgroundColor: current.color,
            }}
          />

          {/* TOP LABELS */}

          <div className="relative flex items-center justify-between gap-4 px-5 pt-5 sm:px-7 lg:px-9 lg:pt-6">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#86efac] shadow-[0_0_10px_#86efac]" />

              <span className="text-[9px] font-medium uppercase tracking-[0.18em] text-[#a9cecf] sm:text-[10px]">
                Your pathway to better health
              </span>
            </div>

            <span className="hidden items-center gap-2 text-[10px] uppercase tracking-widest text-[#86efac] sm:flex">
              Progress at your pace
              <ArrowUpRight size={14} />
            </span>
          </div>

          {/* 3D ARCHITECTURAL STAGE */}

          <div className="relative isolate overflow-hidden px-5 pb-6 pt-5 sm:px-7 md:pb-9 lg:px-9 lg:pt-6">

            {/* PERSPECTIVE FLOOR */}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 hidden h-[65%] overflow-hidden md:block"
            >
              <div
                className="absolute -inset-x-[40%] -bottom-[80%] h-[220%] opacity-[0.13]"
                style={{
                  backgroundImage:
                    "linear-gradient(rgba(125,211,252,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(125,211,252,0.3) 1px, transparent 1px)",
                  backgroundSize: "55px 55px",
                  transform:
                    "perspective(400px) rotateX(58deg)",
                  transformOrigin: "center bottom",
                  maskImage:
                    "linear-gradient(to top, black, transparent 85%)",
                }}
              />
            </div>

            {/* BACKGROUND ATMOSPHERIC LIGHT */}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-20 left-[10%] -z-10 h-40 w-[35%] rounded-full bg-[#149ddb]/15 blur-[70px]"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 top-0 -z-10 h-52 w-[30%] rounded-full bg-[#16a34a]/20 blur-[80px]"
            />

            {/* CONNECTING PATH — BELOW CARDS */}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-5 bottom-1 hidden h-[150px] md:block lg:inset-x-9"
            >
              <svg
                viewBox="0 0 1000 150"
                preserveAspectRatio="none"
                className="h-full w-full"
              >
                <path
                  d="M125 130 L375 100 L625 70 L875 40"
                  fill="none"
                  stroke="#5EEAD4"
                  strokeWidth="12"
                  strokeOpacity="0.035"
                  strokeLinecap="round"
                />

                <path
                  d="M125 130 L375 100 L625 70 L875 40"
                  fill="none"
                  stroke="#5EEAD4"
                  strokeWidth="1.5"
                  strokeOpacity="0.4"
                  strokeDasharray="5 7"
                />

                {[0, 1, 2, 3].map((index) => (
                  <circle
                    key={index}
                    cx={125 + index * 250}
                    cy={130 - index * 30}
                    r={activeStep === index ? 4 : 2.5}
                    fill={
                      activeStep === index
                        ? "#86EFAC"
                        : "#5EEAD4"
                    }
                    opacity={
                      activeStep === index ? 1 : 0.5
                    }
                  />
                ))}
              </svg>
            </div>

            {/* ASCENDING 3D PLATFORMS */}

            <div
              role="group"
              aria-label="Explore your recovery stages"
              className="relative grid grid-cols-2 items-end gap-x-4 gap-y-5 md:grid-cols-4 md:gap-4 lg:gap-7 xl:gap-10"
            >
              {journeySteps.map((step, index) => {
                const StepIcon = step.icon;
                const selected = activeStep === index;

                return (
                  <div
                    key={step.id}
                    className={`relative min-w-0 ${step.elevation}`}
                  >

                    {/* PLATFORM SHADOW */}

                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 -bottom-2 h-6 rounded-[100%] bg-black/35 blur-md"
                    />

                    {/* INTERACTIVE FLOATING CARD */}

                    <button
                      type="button"
                      aria-pressed={selected}
                      aria-controls="journey-details"
                      onClick={() => setActiveStep(index)}
                      className={
                        "group relative isolate z-20 mx-auto flex min-h-[122px] w-[94%] flex-col overflow-hidden rounded-[16px] border p-3 text-left transition-all duration-500 motion-safe:hover:-translate-y-1 motion-reduce:transition-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#86efac] sm:min-h-[138px] sm:p-4 lg:min-h-[150px] lg:rounded-[20px] lg:p-5 " +
                        (selected
                          ? "-translate-y-2 border-white/35 bg-[#215b58] shadow-[0_15px_35px_rgba(0,0,0,0.28)]"
                          : "border-white/15 bg-[#16434c] shadow-[0_10px_25px_rgba(0,0,0,0.2)] hover:border-white/30")
                      }
                    >

                      {/* GLASS REFLECTION */}

                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-white/[0.12] via-transparent to-black/10"
                      />

                      {/* SELECTED CARD LIGHT */}

                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-12 -top-12 -z-10 h-36 w-36 rounded-full blur-[45px] transition-opacity duration-500"
                        style={{
                          backgroundColor: step.color,
                          opacity: selected ? 0.45 : 0.1,
                        }}
                      />

                      {/* LARGE BACKGROUND NUMBER */}

                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-1 top-1 select-none text-[70px] font-semibold leading-none tracking-[-0.1em] lg:text-[92px] xl:text-[110px]"
                        style={{
                          color: step.light,
                          opacity: selected ? 0.14 : 0.07,
                        }}
                      >
                        {step.id}
                      </span>

                      {/* CARD ICON */}

                      <div className="relative flex items-start justify-between">
                        <span
                          className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${step.gradient} text-white shadow-[0_6px_12px_rgba(0,0,0,0.25),inset_0_1px_0_rgba(255,255,255,0.35)] sm:h-11 sm:w-11 lg:h-12 lg:w-12`}
                        >
                          <StepIcon
                            size={21}
                            strokeWidth={1.6}
                          />
                        </span>

                        <ArrowUpRight
                          size={16}
                          className={
                            selected
                              ? "text-white"
                              : "text-white/40 transition-colors group-hover:text-white"
                          }
                        />
                      </div>

                      {/* CARD CONTENT */}

                      <div className="relative mt-auto pt-4">
                        <span
                          className="text-[9px] font-medium uppercase tracking-[0.17em]"
                          style={{
                            color: step.light,
                          }}
                        >
                          Stage {step.id}
                        </span>

                        <h3 className="mt-1 text-[14px] font-medium leading-tight tracking-[-0.025em] text-white sm:text-base md:text-[14px] lg:text-[18px] xl:text-[20px]">
                          {step.label}
                        </h3>
                      </div>

                      {/* ACTIVE CARD EDGE */}

                      <span
                        aria-hidden="true"
                        className="absolute inset-x-5 bottom-0 h-px transition-opacity duration-300"
                        style={{
                          backgroundColor: step.light,
                          opacity: selected ? 1 : 0,
                        }}
                      />
                    </button>

                    {/* 3D PLATFORM */}

                    <div
                      aria-hidden="true"
                      className="relative z-10 -mt-1 h-[30px] w-full sm:h-[34px] lg:h-[38px]"
                    >
                      <svg
                        viewBox="0 0 240 42"
                        preserveAspectRatio="none"
                        className="h-full w-full overflow-visible"
                      >

                        {/* Front vertical surface */}

                        <path
                          d="M0 19 H210 V37 H0 Z"
                          fill="#092D36"
                        />

                        {/* Right vertical surface */}

                        <path
                          d="M210 19 L240 0 V18 L210 37 Z"
                          fill="#1A5555"
                        />

                        {/* Top platform surface */}

                        <path
                          d="M0 19 L30 0 H240 L210 19 Z"
                          fill={
                            selected
                              ? "#347D76"
                              : "#285761"
                          }
                        />

                        {/* Highlighted top edge */}

                        <path
                          d="M0 19 H210 L240 0"
                          fill="none"
                          stroke={step.light}
                          strokeWidth="1.2"
                          strokeOpacity={
                            selected ? 0.9 : 0.35
                          }
                        />

                        {/* Bottom accent */}

                        <path
                          d="M12 34 H198"
                          stroke={step.color}
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeOpacity={
                            selected ? 1 : 0.3
                          }
                        />
                      </svg>

                      {/* SELECTED PLATFORM GLOW */}

                      {selected && (
                        <div
                          className="pointer-events-none absolute inset-x-4 bottom-0 h-2 rounded-full blur-md"
                          style={{
                            backgroundColor: step.color,
                          }}
                        />
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* INTEGRATED INFORMATION PANEL */}

          <div
            id="journey-details"
            className="relative border-t border-white/10 bg-[#061f29]/70 px-5 py-5 backdrop-blur-xl sm:px-7 lg:px-9 lg:py-6"
          >

            {/* Active stage signature accent */}

            <div
              aria-hidden="true"
              className="absolute left-0 top-5 h-[calc(100%-40px)] w-[3px] rounded-r-full transition-colors duration-500"
              style={{
                backgroundColor: current.color,
                boxShadow: `0 0 18px ${current.color}55`,
              }}
            />

            <div className="grid grid-cols-1 items-center gap-5 md:grid-cols-[1.2fr_0.8fr] lg:gap-10">

              {/* MAIN STAGE DETAILS */}

              <div
                aria-live="polite"
                className="flex min-w-0 items-start gap-4"
              >
                <div
                  className={`hidden h-12 w-12 shrink-0 items-center justify-center rounded-[14px] bg-gradient-to-br ${current.gradient} text-white shadow-lg sm:flex lg:h-14 lg:w-14`}
                >
                  <ActiveIcon
                    size={25}
                    strokeWidth={1.5}
                  />
                </div>

                <div className="min-w-0">
                  <div
                    className="flex items-center gap-2 text-[9px] font-medium uppercase tracking-[0.15em] sm:text-[10px]"
                    style={{
                      color: current.light,
                    }}
                  >
                    <span>Stage {current.id}</span>
                    <span className="opacity-50">/</span>
                    <span>{current.subtitle}</span>
                  </div>

                  <h3 className="mt-2 text-[23px] font-medium leading-tight tracking-[-0.035em] text-[#f1f9f7] lg:text-[28px] xl:text-[30px]">
                    {current.title}
                  </h3>

                  <p className="mt-2 max-w-[570px] text-xs leading-[1.75] text-[#aec7c8] lg:text-[13px]">
                    {current.description}
                  </p>
                </div>
              </div>

              {/* FEATURE LIST */}

              <div className="border-t border-white/10 pt-4 md:border-l md:border-t-0 md:pl-6 md:pt-0 lg:pl-8">
                <ul className="space-y-2.5">
                  {current.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-3"
                    >
                      <span
                        className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md"
                        style={{
                          backgroundColor: `${current.color}25`,
                          color: current.light,
                        }}
                      >
                        <Check
                          size={12}
                          strokeWidth={2}
                        />
                      </span>

                      <span className="text-xs text-[#d0e3e0] lg:text-[13px]">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* INTEGRATED NAVIGATION BAR */}

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 bg-[#061f29]/80 px-5 py-3 sm:px-7 lg:px-9">

            <button
              type="button"
              onClick={handleBooking}
              className="group inline-flex min-h-[42px] items-center gap-4 rounded-full bg-[linear-gradient(135deg,#0875ad,#087f91,#15803d)] px-5 py-2.5 text-xs font-semibold text-white shadow-lg transition-shadow hover:shadow-[0_0_22px_rgba(45,212,191,0.25)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#86efac]"
            >
              Begin your journey

              <ArrowUpRight
                size={16}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </button>

            <p className="hidden text-[11px] text-[#91b5b5] lg:block">
              Every journey is different.
              Your care should be too.
            </p>

            <div className="flex items-center gap-3">

              <button
                type="button"
                aria-label="Previous stage"
                disabled={activeStep === 0}
                onClick={() =>
                  setActiveStep((previous) =>
                    Math.max(0, previous - 1)
                  )
                }
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#86efac]"
              >
                <ArrowLeft size={16} />
              </button>

              {/* PROGRESS INDICATORS */}

              <div className="flex items-center gap-1.5">
                {journeySteps.map((step, index) => (
                  <button
                    key={step.id}
                    type="button"
                    aria-label={`Explore ${step.label}`}
                    aria-pressed={activeStep === index}
                    onClick={() => setActiveStep(index)}
                    className="flex h-8 items-center justify-center rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#86efac]"
                  >
                    <span
                      className={
                        "block h-1.5 rounded-full transition-all duration-300 " +
                        (activeStep === index
                          ? "w-6 bg-gradient-to-r from-[#149ddb] to-[#86efac]"
                          : "w-1.5 bg-white/25")
                      }
                    />
                  </button>
                ))}
              </div>

              <button
                type="button"
                aria-label="Next stage"
                disabled={
                  activeStep === journeySteps.length - 1
                }
                onClick={() =>
                  setActiveStep((previous) =>
                    Math.min(
                      journeySteps.length - 1,
                      previous + 1
                    )
                  )
                }
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#86efac]"
              >
                <ArrowRight size={16} />
              </button>
            </div>
          </div>

          {/* FITSOL SIGNATURE BORDER */}

          <div
            aria-hidden="true"
            className="h-[2px] bg-gradient-to-r from-[#149ddb] via-[#089b92] to-[#16a34a]"
          />
        </div>
      </div>
    </section>
  );
}
