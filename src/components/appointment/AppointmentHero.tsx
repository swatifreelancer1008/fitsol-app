
"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import type { FormEvent } from "react";

/* ==========================================
   ICON COMPONENT

   No external icon dependency required.
========================================== */

type IconName =
  | "calendar"
  | "user"
  | "check"
  | "arrow-right"
  | "arrow-left"
  | "arrow-up-right"
  | "phone"
  | "location"
  | "message"
  | "shield"
  | "clock"
  | "sunrise"
  | "sun"
  | "sunset"
  | "chevron";

function Icon({
  name,
  size = 20,
  className = "",
}: {
  name: IconName;
  size?: number;
  className?: string;
}) {
  const paths: Record<IconName, string> = {
    calendar:
      "M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z",

    user:
      "M20 21v-2a7 7 0 0 0-7-7h-2a7 7 0 0 0-7 7v2M16 6a4 4 0 1 1-8 0 4 4 0 0 1 8 0z",

    check: "m5 12 4 4L19 6",

    "arrow-right": "M5 12h14m-7-7 7 7-7 7",

    "arrow-left": "M19 12H5m7-7-7 7 7 7",

    "arrow-up-right": "M7 17 17 7M7 7h10v10",

    phone:
      "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72l.5 3a2 2 0 0 1-.57 2.11L7.77 10.1a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.57l3 .5A2 2 0 0 1 22 16.92z",

    location:
      "M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0zM15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0z",

    message:
      "M21 11.5a8.5 8.5 0 0 1-8.5 8.5 9 9 0 0 1-4-.9L3 21l1.9-5.5a9 9 0 0 1-.9-4A8.5 8.5 0 0 1 12.5 3 8.5 8.5 0 0 1 21 11.5z",

    shield:
      "M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11zM9 12l2 2 4-4",

    clock:
      "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0zM12 6v6l4 2",

    sunrise:
      "M3 18h18M2 22h20M7 18a5 5 0 0 1 10 0M12 2v7M9 5l3-3 3 3M4 11l2 2M20 11l-2 2",

    sun:
      "M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0zM12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4",

    sunset:
      "M3 18h18M2 22h20M7 18a5 5 0 0 1 10 0M12 2v7M9 6l3 3 3-3M4 11l2 2M20 11l-2 2",

    chevron: "m9 18 6-6-6-6",
  };

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d={paths[name]} />
    </svg>
  );
}

/* ==========================================
   CONFIGURATION
========================================== */

const PHONE = "+919999454200";

const WHATSAPP = "https://wa.me/919999454200";

const MAP_URL =
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent(
    "FitSol, A1-84A Panchsheel Enclave, New Delhi 110017"
  );

const visitTypes: {
  title: string;
  description: string;
  icon: IconName;
}[] = [
  {
    title: "First consultation",
    description: "Visiting FitSol for the first time",
    icon: "user",
  },
  {
    title: "Follow-up visit",
    description: "Continuing your treatment",
    icon: "calendar",
  },
];

const concerns = [
  "Sports injury",
  "Back & neck pain",
  "Joint & muscle pain",
  "Orthopaedic rehabilitation",
  "Post-surgical rehabilitation",
  "General consultation",
  "Other",
];

const timeOptions: {
  title: string;
  icon: IconName;
}[] = [
  {
    title: "Morning",
    icon: "sunrise",
  },
  {
    title: "Afternoon",
    icon: "sun",
  },
  {
    title: "Evening",
    icon: "sunset",
  },
];

const steps = [
  "Consultation",
  "Schedule",
  "Your details",
];

const contactOptions: {
  number: string;
  title: string;
  description: string;
  action: string;
  icon: IconName;
  href: string;
  external: boolean;
  background: string;
}[] = [
  {
    number: "01",
    title: "Give us a call.",
    description: "Speak directly with our clinic team.",
    action: "+91 99994 54200",
    icon: "phone",
    href: "tel:" + PHONE,
    external: false,
    background: "bg-[#e5eee1]",
  },
  {
    number: "02",
    title: "Start a conversation.",
    description: "Connect with us on WhatsApp.",
    action: "Chat with FitSol",
    icon: "message",
    href: WHATSAPP,
    external: true,
    background: "bg-[#e4f0e9]",
  },
  {
    number: "03",
    title: "Come visit us.",
    description: "Panchsheel Enclave, New Delhi.",
    action: "Get directions",
    icon: "location",
    href: MAP_URL,
    external: true,
    background: "bg-[#e4eef1]",
  },
];

const inputClass =
  "w-full min-w-0 rounded-xl border border-[#10475d]/15 bg-[#f7f9f6] px-4 py-3 text-sm text-[#10475d] outline-none transition-colors placeholder:text-[#87948d] focus:border-[#169650] focus:bg-white";

const focusClass =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#169650]";

/* ==========================================
   DATE HELPERS

   No date calculations during rendering.
========================================== */

function getToday(): string {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());

  let year = "";
  let month = "";
  let day = "";

  parts.forEach(function (part) {
    if (part.type === "year") year = part.value;
    if (part.type === "month") month = part.value;
    if (part.type === "day") day = part.value;
  });

  return year + "-" + month + "-" + day;
}

function formatDate(value: string): string {
  if (!value) return "Not selected";

  return value.split("-").reverse().join("/");
}

/* ==========================================
   MAIN COMPONENT
========================================== */

export default function AppointmentHero() {
  const [step, setStep] = useState<number>(0);

  const [visitType, setVisitType] =
    useState<string>("First consultation");

  const [concern, setConcern] =
    useState<string>("");

  const [date, setDate] =
    useState<string>("");

  const [minDate, setMinDate] =
    useState<string>("");

  const [time, setTime] =
    useState<string>("");

  const [name, setName] =
    useState<string>("");

  const [phone, setPhone] =
    useState<string>("");

  const [email, setEmail] =
    useState<string>("");

  const [consent, setConsent] =
    useState<boolean>(false);

  const [error, setError] =
    useState<string>("");

  /* ========================================
     STEP NAVIGATION
  ======================================== */

  function goBack() {
    setError("");

    setStep(function (current) {
      return Math.max(0, current - 1);
    });
  }

  function goToStep(index: number) {
    if (index > step) return;

    setError("");
    setStep(index);
  }

  /* ========================================
     FORM SUBMISSION
  ======================================== */

  function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setError("");

    // STEP 1

    if (step === 0) {
      if (!concern) {
        setError(
          "Please select your primary concern."
        );
        return;
      }

      setMinDate(getToday());
      setStep(1);

      return;
    }

    // STEP 2

    if (step === 1) {
      if (!date || date < getToday()) {
        setError(
          "Please select today or a future date."
        );
        return;
      }

      if (!time) {
        setError(
          "Please select your preferred time."
        );
        return;
      }

      setStep(2);

      return;
    }

    // STEP 3

    const cleanedPhone = phone.replace(
      /[\s()-]/g,
      ""
    );

    if (name.trim().length < 2) {
      setError("Please enter your full name.");
      return;
    }

    if (
      !/^(?:\+91|91|0)?[6-9]\d{9}$/.test(
        cleanedPhone
      )
    ) {
      setError(
        "Please enter a valid Indian mobile number."
      );
      return;
    }

    if (!consent) {
      setError(
        "Please provide your consent to continue."
      );
      return;
    }

    if (!date || date < getToday() || !time) {
      setMinDate(getToday());
      setStep(1);

      setError(
        "Please review your appointment preferences."
      );

      return;
    }

    const messageLines = [
      "Hello FitSol,",
      "",
      "I would like to request an appointment.",
      "",
      "Name: " + name.trim(),
      "Mobile: " + cleanedPhone,
    ];

    if (email.trim()) {
      messageLines.push(
        "Email: " + email.trim()
      );
    }

    messageLines.push(
      "Visit type: " + visitType,
      "Preferred date: " + formatDate(date),
      "Preferred time: " + time,
      "",
      "Please confirm appointment availability.",
      "",
      "Thank you."
    );

    const message = messageLines.join("\n");

    const whatsappUrl =
      WHATSAPP +
      "?text=" +
      encodeURIComponent(message);

    window.open(
      whatsappUrl,
      "_blank",
      "noopener,noreferrer"
    );
  }


    useEffect(function () {
    function handleConcernSelection(event: Event) {
        const customEvent = event as CustomEvent<{
        concern?: string;
        region?: string;
        }>;

        const selectedConcern =
        customEvent.detail?.concern;

        if (
        selectedConcern &&
        concerns.includes(selectedConcern)
        ) {
        setConcern(selectedConcern);
        setStep(0);
        setError("");
        }
    }

    window.addEventListener(
        "fitsol:select-concern",
        handleConcernSelection
    );

    return function () {
        window.removeEventListener(
        "fitsol:select-concern",
        handleConcernSelection
        );
    };
    }, []);


  return (
    <section
      id="appointment"
      aria-labelledby="appointment-heading"
      className="relative isolate overflow-hidden bg-[#f4f6f0]"
    >
      {/* ==================================
          BACKGROUND
      ================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(120deg,#f4f6f0_0%,#f7f8f4_55%,#eaf2f1_100%)]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-48 -z-10 h-[500px] w-[500px] rounded-full bg-[#149ddb]/5 blur-[100px]"
      />

      {/* ==================================
          SHARED WEBSITE CONTAINER
      ================================== */}

      <div className="relative mx-auto w-full max-w-[1600px] px-5 pb-8 pt-5 sm:px-10 sm:pb-10 sm:pt-6 lg:px-16 lg:pb-12 lg:pt-7 xl:px-[6%]">

        {/* ==================================
            BREADCRUMB
        ================================== */}

        <div className="mb-5 flex items-center justify-between gap-3">

          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs text-[#64746b]"
          >
            <Link
              href="/"
              className="transition-colors hover:text-[#169650]"
            >
              Home
            </Link>

            <Icon
              name="chevron"
              size={12}
            />

            <span
              aria-current="page"
              className="font-medium text-[#10475d]"
            >
              Book an appointment
            </span>

          </nav>

          <div className="hidden items-center gap-1.5 sm:flex">

            <Icon
              name="location"
              size={14}
              className="text-[#169650]"
            />

            <span className="text-[10px] uppercase tracking-widest text-[#64746b]">
              New Delhi, India
            </span>

          </div>

        </div>

        {/* ==================================
            COMPACT EDITORIAL HEADING
        ================================== */}

        <div className="mb-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">

          <div>

            <div className="mb-2.5 flex items-center gap-2.5">

              <span className="h-px w-7 bg-[#169650]" />

              <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#426b5c]">
                Your next step towards recovery
              </span>

            </div>

            <h1
              id="appointment-heading"
              className="text-[clamp(2rem,3.8vw,3.6rem)] font-medium leading-[1.08] tracking-[-0.055em] text-[#10475d]"
            >
              Your recovery{" "}

              <span className="text-[#169650]">
                starts here.
              </span>

            </h1>

            <p className="mt-2 max-w-[650px] text-[13px] leading-relaxed text-[#64746b] sm:text-sm">
              Book your consultation for expert sports
              medicine, orthopaedic rehabilitation and
              personalised recovery at FitSol.
            </p>

          </div>

          {/* Desktop contact */}

          <a
            href={"tel:" + PHONE}
            className={
              "group hidden shrink-0 items-center gap-3 border-l border-[#10475d]/10 pl-6 lg:flex " +
              focusClass
            }
          >

            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#169650]/20 bg-white text-[#169650] transition-colors group-hover:bg-[#169650] group-hover:text-white">

              <Icon
                name="phone"
                size={19}
              />

            </span>

            <div>

              <p className="text-[10px] text-[#64746b]">
                Prefer to speak to us?
              </p>

              <p className="mt-1 text-sm font-semibold text-[#10475d]">
                +91 99994 54200
              </p>

            </div>

          </a>

        </div>

        {/* ==================================
            APPOINTMENT LOUNGE
        ================================== */}

        <div className="overflow-hidden rounded-[24px] border border-[#10475d]/10 bg-white shadow-[0_15px_50px_rgba(16,71,93,0.05)]">

          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,30fr)_minmax(0,70fr)]">

            {/* ==================================
                SPECIALIST PROFILE
            ================================== */}

            <aside className="relative order-2 isolate flex min-w-0 flex-col overflow-hidden bg-[#104b43] p-5 text-white sm:p-6 lg:order-1 xl:p-7">

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(150deg,#174e40_0%,#104b43_60%,#10475d_100%)]"
              />

              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-10 -right-3 -z-10 select-none text-[160px] font-semibold leading-none text-white/5"
              >
                F.
              </span>

              {/* Desktop introduction */}

              <div className="hidden lg:block">

                <div className="mb-3 flex items-center gap-2">

                  <span className="h-1.5 w-1.5 rounded-full bg-[#c9e8bd]" />

                  <span className="text-[9px] uppercase tracking-[0.16em] text-[#c9e8bd]">
                    The FitSol experience
                  </span>

                </div>

                <h2 className="text-[clamp(1.6rem,2.3vw,2.5rem)] font-medium leading-[1.08] tracking-[-0.045em]">

                  Care that moves

                  <span className="block font-serif font-normal italic text-[#c9e8bd]">
                    with you.
                  </span>

                </h2>

              </div>

              {/* Responsive portrait */}

              <div className="flex items-center gap-4 lg:mt-5 lg:block">

                <div className="relative isolate h-[130px] w-[110px] shrink-0 overflow-hidden rounded-2xl bg-[#c6ddcc] sm:h-[155px] sm:w-[140px] lg:h-[205px] lg:w-full xl:h-[235px]">

                  <div
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 bg-[linear-gradient(145deg,#e0ebd9_0%,#b1d0be_60%,#8dbab5_100%)]"
                  />

                  <div
                    aria-hidden="true"
                    className="absolute -bottom-10 left-1/2 -z-10 h-full w-[90%] -translate-x-1/2 rounded-full bg-white/20"
                  />

                  <div
                    aria-hidden="true"
                    className="absolute -bottom-5 left-1/2 -z-10 h-[90%] w-[80%] -translate-x-1/2 rounded-full border border-white/50"
                  />

                  <Image
                    src="/Tarun-ContactPage.png"
                    alt="Dr. Tarun Sachdeva, Sports Medicine and Rehabilitation Specialist at FitSol"
                    fill
                    priority
                    sizes="(max-width: 640px) 110px, (max-width: 1023px) 140px, 350px"
                    className="object-contain object-bottom"
                  />

                </div>

                {/* Doctor information */}

                <div className="min-w-0 lg:mt-4">

                  <p className="mb-1.5 text-[9px] uppercase tracking-[0.13em] text-[#c9e8bd]">
                    Your consulting specialist
                  </p>

                  <h3 className="text-lg font-medium leading-tight tracking-[-0.035em] sm:text-xl xl:text-2xl">
                    Dr. Tarun Sachdeva
                  </h3>

                  <p className="mt-1.5 text-[11px] leading-relaxed text-[#d2e4d8] sm:text-xs">
                    Sports Medicine & Rehabilitation
                    Specialist
                  </p>

                  <Link
                    href="/about"
                    className="group mt-3 inline-flex items-center gap-2 text-xs font-medium text-[#c9e8bd] transition-colors hover:text-white"
                  >

                    Meet your specialist

                    <Icon
                      name="arrow-up-right"
                      size={14}
                      className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />

                  </Link>

                </div>

              </div>

              {/* Profile footer */}

              <div className="mt-auto hidden pt-5 lg:block">

                <div className="flex items-center gap-3 border-t border-white/15 pt-4">

                  <Icon
                    name="shield"
                    size={22}
                    className="shrink-0 text-[#c9e8bd]"
                  />

                  <p className="text-[11px] leading-relaxed text-[#d2e4d8]">
                    Individual attention.
                    <br />
                    Personalised care.
                  </p>

                </div>

              </div>

            </aside>

            {/* ==================================
                BOOKING WORKSPACE
            ================================== */}

            <form
              id="appointment-form"
              onSubmit={handleSubmit}
              className="order-1 flex min-w-0 scroll-mt-28 flex-col p-5 sm:p-7 lg:order-2 lg:p-7 xl:p-8"
            >

              {/* Form heading */}

              <div className="flex items-center justify-between gap-3">

                <div className="flex min-w-0 items-center gap-3">

                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#edf4e9] text-[#169650]">

                    <Icon
                      name="calendar"
                      size={23}
                    />

                  </span>

                  <div>

                    <p className="text-[9px] font-medium uppercase tracking-[0.14em] text-[#169650]">
                      Appointment request
                    </p>

                    <h2 className="mt-1 text-xl font-medium leading-tight tracking-[-0.04em] text-[#10475d] sm:text-2xl">
                      Book your consultation.
                    </h2>

                  </div>

                </div>

                <div className="shrink-0">

                  <span className="text-2xl font-medium tracking-tight text-[#10475d]">
                    0{step + 1}
                  </span>

                  <span className="text-xs text-[#87948d]">
                    {" "}/ 03
                  </span>

                </div>

              </div>

              {/* ==================================
                  PROGRESS INDICATOR
              ================================== */}

              <div className="mb-5 mt-6 grid grid-cols-3 gap-2 sm:gap-3">

                {steps.map(function (label, index) {
                  const current = index === step;
                  const completed = index < step;

                  return (
                    <button
                      key={label}
                      type="button"
                      disabled={index > step}
                      onClick={function () {
                        goToStep(index);
                      }}
                      aria-current={
                        current ? "step" : undefined
                      }
                      className={
                        "min-w-0 rounded text-left disabled:cursor-default " +
                        focusClass
                      }
                    >

                      <div
                        className={
                          "h-[3px] rounded-full transition-colors " +
                          (index <= step
                            ? "bg-[#169650]"
                            : "bg-[#e5ece6]")
                        }
                      />

                      <div className="mt-2.5 flex items-center gap-1.5 sm:gap-2">

                        <span
                          className={
                            "flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[10px] font-medium " +
                            (completed
                              ? "bg-[#169650] text-white"
                              : current
                                ? "bg-[#e5f0e2] text-[#169650]"
                                : "bg-[#f1f4ef] text-[#87948d]")
                          }
                        >

                          {completed ? (
                            <Icon
                              name="check"
                              size={12}
                            />
                          ) : (
                            "0" + (index + 1)
                          )}

                        </span>

                        <span
                          className={
                            "text-[10px] font-medium sm:text-xs " +
                            (current
                              ? "text-[#169650]"
                              : "text-[#64746b]")
                          }
                        >
                          {label}
                        </span>

                      </div>

                    </button>
                  );
                })}

              </div>

              {/* ==================================
                  FORM CONTENT
              ================================== */}

              <div className="flex flex-1 flex-col">

                {/* ==================================
                    STEP 01 — CONSULTATION
                ================================== */}

                {step === 0 && (
                  <div>

                    <h3 className="text-xl font-medium tracking-[-0.04em] text-[#10475d] sm:text-2xl">
                      How can we help you?
                    </h3>

                    <p className="mt-1 text-xs leading-relaxed text-[#64746b]">
                      Tell us a little about your visit.
                    </p>

                    {/* Visit type */}

                    <fieldset className="mt-4">

                      <legend className="mb-2.5 text-xs font-semibold text-[#10475d]">
                        Select your visit type
                      </legend>

                      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">

                        {visitTypes.map(function (item) {
                          const selected =
                            visitType === item.title;

                          return (
                            <button
                              key={item.title}
                              type="button"
                              aria-pressed={selected}
                              onClick={function () {
                                setVisitType(item.title);
                                setError("");
                              }}
                              className={
                                "relative flex items-center gap-3 rounded-xl border p-3.5 text-left transition-colors " +
                                (selected
                                  ? "border-[#169650] bg-[#eef5eb]"
                                  : "border-[#10475d]/10 bg-[#fafbf9] hover:border-[#169650]/40") +
                                " " +
                                focusClass
                              }
                            >

                              <span
                                className={
                                  "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg " +
                                  (selected
                                    ? "bg-[#169650] text-white"
                                    : "bg-[#e8f0e5] text-[#169650]")
                                }
                              >

                                <Icon
                                  name={item.icon}
                                  size={21}
                                />

                              </span>

                              <span className="min-w-0 flex-1 pr-3">

                                <span className="block text-xs font-semibold text-[#10475d] sm:text-[13px]">
                                  {item.title}
                                </span>

                                <span className="mt-1 block text-[11px] leading-relaxed text-[#64746b]">
                                  {item.description}
                                </span>

                              </span>

                              <span
                                className={
                                  "absolute right-2.5 top-2.5 flex h-4 w-4 items-center justify-center rounded-full border " +
                                  (selected
                                    ? "border-[#169650] bg-[#169650] text-white"
                                    : "border-[#10475d]/20")
                                }
                              >

                                {selected && (
                                  <Icon
                                    name="check"
                                    size={10}
                                  />
                                )}

                              </span>

                            </button>
                          );
                        })}

                      </div>

                    </fieldset>

                    {/* Primary concern */}

                    <fieldset className="mt-5">

                      <legend className="mb-2.5 text-xs font-semibold text-[#10475d]">
                        What brings you to FitSol?
                      </legend>

                      <div className="flex flex-wrap gap-2">

                        {concerns.map(function (item) {
                          const selected =
                            concern === item;

                          return (
                            <button
                              key={item}
                              type="button"
                              aria-pressed={selected}
                              onClick={function () {
                                setConcern(item);
                                setError("");
                              }}
                              className={
                                "inline-flex min-h-[36px] items-center gap-1.5 rounded-full border px-3.5 py-2 text-left text-xs transition-colors " +
                                (selected
                                  ? "border-[#10475d] bg-[#10475d] text-white"
                                  : "border-[#10475d]/10 bg-[#f6f8f5] text-[#426b5c] hover:border-[#169650]/40 hover:bg-[#edf5eb]") +
                                " " +
                                focusClass
                              }
                            >

                              {selected && (
                                <Icon
                                  name="check"
                                  size={12}
                                />
                              )}

                              {item}

                            </button>
                          );
                        })}

                      </div>

                    </fieldset>

                  </div>
                )}

                {/* ==================================
                    STEP 02 — SCHEDULE
                ================================== */}

                {step === 1 && (
                  <div>

                    <h3 className="text-xl font-medium tracking-[-0.04em] text-[#10475d] sm:text-2xl">
                      Plan your visit.
                    </h3>

                    <p className="mt-1 text-xs text-[#64746b]">
                      Choose a date and time that suit you.
                    </p>

                    {/* Date selection */}

                    <div className="mt-5">

                      <label
                        htmlFor="appointment-date"
                        className="mb-2 block text-xs font-semibold text-[#10475d]"
                      >
                        Preferred appointment date
                      </label>

                      <input
                        id="appointment-date"
                        type="date"
                        min={minDate}
                        value={date}
                        onChange={function (event) {
                          setDate(event.target.value);
                          setError("");
                        }}
                        className={
                          inputClass +
                          " min-h-[48px] [color-scheme:light]"
                        }
                      />

                    </div>

                    {/* Time selection */}

                    <fieldset className="mt-5">

                      <legend className="mb-3 text-xs font-semibold text-[#10475d]">
                        Preferred time of day
                      </legend>

                      <div className="grid grid-cols-3 gap-2 sm:gap-3">

                        {timeOptions.map(function (item) {
                          const selected =
                            time === item.title;

                          return (
                            <button
                              key={item.title}
                              type="button"
                              aria-pressed={selected}
                              onClick={function () {
                                setTime(item.title);
                                setError("");
                              }}
                              className={
                                "relative flex min-h-[84px] flex-col items-center justify-center gap-2 rounded-xl border p-2 transition-colors " +
                                (selected
                                  ? "border-[#169650] bg-[#edf5eb] text-[#169650]"
                                  : "border-[#10475d]/10 bg-[#fafbf9] text-[#64746b] hover:border-[#169650]/40") +
                                " " +
                                focusClass
                              }
                            >

                              {selected && (
                                <Icon
                                  name="check"
                                  size={12}
                                  className="absolute right-2 top-2"
                                />
                              )}

                              <Icon
                                name={item.icon}
                                size={26}
                              />

                              <span className="text-[11px] font-medium sm:text-xs">
                                {item.title}
                              </span>

                            </button>
                          );
                        })}

                      </div>

                    </fieldset>

                    {/* Availability note */}

                    <div className="mt-4 flex items-start gap-2.5 rounded-xl bg-[#edf4f4] p-3">

                      <Icon
                        name="clock"
                        size={17}
                        className="mt-0.5 shrink-0 text-[#087f91]"
                      />

                      <p className="text-[11px] leading-relaxed text-[#426b68]">
                        Your selected date and time are
                        preferences. Our clinic team will
                        confirm availability.
                      </p>

                    </div>

                  </div>
                )}

                {/* ==================================
                    STEP 03 — PATIENT DETAILS
                ================================== */}

                {step === 2 && (
                  <div>

                    <h3 className="text-xl font-medium tracking-[-0.04em] text-[#10475d] sm:text-2xl">
                      A few final details.
                    </h3>

                    <p className="mt-1 text-xs text-[#64746b]">
                      Let us know how we can reach you.
                    </p>

                    <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">

                      {/* Name */}

                      <div className="sm:col-span-2">

                        <label
                          htmlFor="patient-name"
                          className="mb-1.5 block text-xs font-semibold text-[#10475d]"
                        >
                          Full name *
                        </label>

                        <input
                          id="patient-name"
                          type="text"
                          autoComplete="name"
                          value={name}
                          onChange={function (event) {
                            setName(event.target.value);
                            setError("");
                          }}
                          placeholder="Enter your full name"
                          className={inputClass}
                          required
                        />

                      </div>

                      {/* Phone */}

                      <div>

                        <label
                          htmlFor="patient-phone"
                          className="mb-1.5 block text-xs font-semibold text-[#10475d]"
                        >
                          Mobile number *
                        </label>

                        <input
                          id="patient-phone"
                          type="tel"
                          autoComplete="tel"
                          value={phone}
                          onChange={function (event) {
                            setPhone(event.target.value);
                            setError("");
                          }}
                          placeholder="+91"
                          className={inputClass}
                          required
                        />

                      </div>

                      {/* Email */}

                      <div>

                        <label
                          htmlFor="patient-email"
                          className="mb-1.5 block text-xs font-semibold text-[#10475d]"
                        >
                          Email (optional)
                        </label>

                        <input
                          id="patient-email"
                          type="email"
                          autoComplete="email"
                          value={email}
                          onChange={function (event) {
                            setEmail(event.target.value);
                            setError("");
                          }}
                          placeholder="Email address"
                          className={inputClass}
                        />

                      </div>

                    </div>

                    {/* Consent */}

                    <label className="mt-4 flex cursor-pointer items-start gap-2.5">

                      <input
                        type="checkbox"
                        checked={consent}
                        onChange={function (event) {
                          setConsent(event.target.checked);
                          setError("");
                        }}
                        className="mt-0.5 h-4 w-4 shrink-0 accent-[#169650]"
                      />

                      <span className="text-[11px] leading-relaxed text-[#64746b]">
                        I agree to share my contact details
                        and appointment preferences with
                        FitSol via WhatsApp for appointment
                        coordination.
                      </span>

                    </label>

                  </div>
                )}

              </div>

              {/* ==================================
                  APPOINTMENT SUMMARY
              ================================== */}

              {step > 0 && (
                <div className="mt-5 rounded-xl border border-[#169650]/10 bg-[linear-gradient(110deg,#edf5eb,#e8f2f2)] p-3.5">

                  <div className="mb-2 flex items-center justify-between gap-2">

                    <span className="text-[9px] font-semibold uppercase tracking-[0.13em] text-[#169650]">
                      Your appointment summary
                    </span>

                    <button
                      type="button"
                      onClick={function () {
                        goToStep(0);
                      }}
                      className="text-[11px] font-medium text-[#169650] underline underline-offset-2"
                    >
                      Edit
                    </button>

                  </div>

                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2">

                    <span className="text-xs font-semibold text-[#10475d]">
                      {visitType}
                    </span>

                    <span className="hidden h-3 w-px bg-[#10475d]/15 sm:block" />

                    <span className="text-[11px] text-[#64746b]">
                      {concern}
                    </span>

                  </div>

                  {(date || time) && (
                    <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-2">

                      {date && (
                        <span className="flex items-center gap-1.5 text-[11px] text-[#426b5c]">

                          <Icon
                            name="calendar"
                            size={13}
                            className="text-[#169650]"
                          />

                          {formatDate(date)}

                        </span>
                      )}

                      {time && (
                        <span className="flex items-center gap-1.5 text-[11px] text-[#426b5c]">

                          <Icon
                            name="clock"
                            size={13}
                            className="text-[#169650]"
                          />

                          {time}

                        </span>
                      )}

                    </div>
                  )}

                </div>
              )}

              {/* ==================================
                  VALIDATION ERROR
              ================================== */}

              {error && (
                <p
                  role="alert"
                  className="mt-3 rounded-lg border border-red-100 bg-red-50 px-3 py-2 text-xs text-red-700"
                >
                  {error}
                </p>
              )}

              {/* ==================================
                  FORM ACTIONS
              ================================== */}

              <div className="mt-auto pt-5">

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#10475d]/10 pt-4">

                  <div className="hidden items-center gap-2 xl:flex">

                    <Icon
                      name="shield"
                      size={17}
                      className="shrink-0 text-[#169650]"
                    />

                    <p className="max-w-[150px] text-[10px] leading-relaxed text-[#64746b]">
                      Subject to clinic confirmation.
                    </p>

                  </div>

                  <div className="flex w-full items-center gap-2.5 xl:w-auto">

                    {step > 0 && (
                      <button
                        type="button"
                        onClick={goBack}
                        aria-label="Previous booking step"
                        className={
                          "flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#10475d]/15 text-[#10475d] transition-colors hover:bg-[#edf5eb] " +
                          focusClass
                        }
                      >

                        <Icon
                          name="arrow-left"
                          size={18}
                        />

                      </button>
                    )}

                    <button
                      type="submit"
                      className="group flex min-h-[48px] flex-1 items-center justify-between gap-4 rounded-full bg-[#ef0755] px-5 py-3 text-left text-xs font-medium text-white transition-all hover:bg-[#d90049] hover:shadow-[0_8px_24px_rgba(239,7,85,0.15)] sm:text-sm xl:min-w-[230px]"
                    >

                      <span>
                        {step === 0
                          ? "Continue to schedule"
                          : step === 1
                            ? "Continue to details"
                            : "Request via WhatsApp"}
                      </span>

                      <Icon
                        name={
                          step === 2
                            ? "arrow-up-right"
                            : "arrow-right"
                        }
                        size={18}
                        className="shrink-0 transition-transform group-hover:translate-x-0.5"
                      />

                    </button>

                  </div>

                </div>

                <p className="mt-2.5 text-center text-[10px] leading-relaxed text-[#64746b] xl:hidden">
                  Appointments are subject to clinic
                  confirmation.
                </p>

              </div>

            </form>

          </div>

          {/* ==================================
              INTEGRATED CLINIC INFORMATION
          ================================== */}

          <div className="flex flex-col justify-between gap-3 border-t border-[#10475d]/10 bg-[#f8faf6] px-5 py-3.5 sm:flex-row sm:items-center sm:px-7">

            <a
              href={MAP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3"
            >

              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#e6efe3] text-[#169650]">

                <Icon
                  name="location"
                  size={18}
                />

              </span>

              <div>

                <p className="text-xs font-semibold text-[#10475d]">
                  Visit our clinic
                </p>

                <p className="mt-0.5 text-[11px] text-[#64746b]">
                  A1-84A, Panchsheel Enclave,
                  New Delhi
                </p>

              </div>

              <Icon
                name="arrow-up-right"
                size={14}
                className="shrink-0 text-[#169650]"
              />

            </a>

            <div className="hidden items-center gap-2 lg:flex">

              <Icon
                name="shield"
                size={17}
                className="text-[#169650]"
              />

              <span className="text-[11px] text-[#426b5c]">
                Specialist-led care.
                Personalised rehabilitation.
              </span>

            </div>

          </div>

        </div>

        {/* ==================================
            ALTERNATIVE CONTACT OPTIONS
        ================================== */}

        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3 lg:gap-4">

          {contactOptions.map(function (item) {
            return (
              <a
                key={item.number}
                href={item.href}
                target={
                  item.external ? "_blank" : undefined
                }
                rel={
                  item.external
                    ? "noopener noreferrer"
                    : undefined
                }
                className={
                  "group relative isolate flex min-w-0 items-center gap-3 overflow-hidden rounded-2xl border border-[#10475d]/10 bg-white/70 p-4 transition-all hover:border-[#169650]/30 hover:bg-white hover:shadow-[0_8px_25px_rgba(16,71,93,0.05)] lg:p-5 " +
                  focusClass
                }
              >

                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-3 right-2 -z-10 select-none text-[70px] font-medium leading-none text-[#10475d]/5"
                >
                  {item.number}
                </span>

                <span
                  className={
                    "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-[#169650] transition-colors group-hover:bg-[#169650] group-hover:text-white " +
                    item.background
                  }
                >

                  <Icon
                    name={item.icon}
                    size={22}
                  />

                </span>

                <div className="min-w-0 flex-1">

                  <h3 className="text-sm font-semibold leading-tight tracking-tight text-[#10475d] lg:text-base">
                    {item.title}
                  </h3>

                  <p className="mt-1 hidden text-[11px] leading-relaxed text-[#64746b] xl:block">
                    {item.description}
                  </p>

                  <p className="mt-1.5 text-[11px] font-medium text-[#169650]">
                    {item.action}
                  </p>

                </div>

                <Icon
                  name="arrow-up-right"
                  size={17}
                  className="shrink-0 text-[#169650] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />

              </a>
            );
          })}

        </div>

      </div>

    </section>
  );
}
