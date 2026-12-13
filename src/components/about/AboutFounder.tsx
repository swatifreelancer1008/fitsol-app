
import Image from "next/image";
import Link from "next/link";

import {
  Activity,
  HeartPulse,
  GraduationCap,
  Trophy,
  UsersRound,
  ShieldCheck,
  Award,
  ArrowUpRight,
  ArrowRight,
  CalendarDays,
  Quote,
} from "lucide-react";

/* ==========================================
   PROFESSIONAL EXPERIENCE
========================================== */

const professionalExperience = [
  {
    title: "AFC / FIFA",
    description: "Certified Team Physician",
    icon: Trophy,
  },
  {
    title: "National Team",
    description: "Sports Medicine Experience",
    icon: UsersRound,
  },
  {
    title: "Delhi Dynamos FC",
    description: "Former Medical Staff",
    icon: ShieldCheck,
  },
  {
    title: "Hockey India",
    description: "Professional Recognition",
    icon: Award,
  },
];

/* ==========================================
   CLINICAL EXPERTISE
========================================== */

const clinicalExpertise = [
  {
    title: "Sports medicine.",
    description:
      "Sports injury prevention, accurate diagnosis, personalised treatment and a safe return to sporting activity.",
    icon: Activity,
    number: "01",
    background:
      "bg-[linear-gradient(115deg,#deedf4_0%,#edf5f5_100%)]",
    iconColor: "text-[#0786b7]",
    borderColor: "border-[#078dc2]/10",
    accentColor: "bg-[#149ddb]",
  },
  {
    title: "Orthopaedic rehabilitation.",
    description:
      "Restoring mobility, rebuilding strength and supporting functional recovery after injury.",
    icon: HeartPulse,
    number: "02",
    background:
      "bg-[linear-gradient(115deg,#e0eedc_0%,#eff5eb_100%)]",
    iconColor: "text-[#16834f]",
    borderColor: "border-[#169650]/10",
    accentColor: "bg-[#169650]",
  },
];

interface AboutFounderProps {
  consultationHref?: string;
  galleryHref?: string;
  imageSrc?: string;
}

export default function AboutFounder({
  consultationHref = "/contact",
  galleryHref = "#our-gallery",
  imageSrc = "/Dr.Tarun.png",
}: AboutFounderProps) {
  return (
    <section
      id="our-founder"
      aria-labelledby="about-founder-heading"
      className="relative isolate scroll-mt-24 bg-transparent sm:scroll-mt-28"
    >
      <div className="mx-auto w-full max-w-[1600px] px-5 sm:px-10 lg:px-16 xl:px-[6%]">

        <div className="py-7 sm:py-9 lg:py-12">

          {/* =====================================
              SECTION EYEBROW
          ===================================== */}

          <div className="mb-4 flex items-center justify-between gap-3 sm:mb-6">

            <div className="flex items-center gap-3">

              <span
                aria-hidden="true"
                className="h-[2px] w-6 shrink-0 rounded-full bg-gradient-to-r from-[#078dc2] to-[#169650] sm:w-7"
              />

              <span className="text-[10px] font-semibold uppercase tracking-[0.17em] text-[#426b5c] sm:text-[11px]">
                Meet the founder
              </span>

            </div>

            <p className="hidden text-[13px] text-[#64746b] lg:block">
              The expertise behind FitSol.
            </p>

          </div>

          {/* =====================================
              SHARED RESPONSIVE GRID

              Mobile: 1 column
              Tablet: 2 equal columns
              Desktop: 2 equal columns
          ===================================== */}

          <div className="grid grid-cols-1 items-stretch gap-4 md:grid-cols-2 md:gap-4 lg:gap-5">

            {/* =====================================
                DOCTOR PORTRAIT
            ===================================== */}

            <div className="relative isolate flex min-w-0 flex-col overflow-hidden rounded-[18px] bg-[linear-gradient(145deg,#10352e_0%,#12483e_48%,#10566a_100%)] sm:rounded-[20px] lg:rounded-[22px]">

              {/* Ambient lighting */}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-20 h-[280px] w-[280px] rounded-full bg-[#149ddb]/20 blur-[80px]"
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-20 -left-20 h-[280px] w-[280px] rounded-full bg-[#169650]/20 blur-[80px]"
              />

              {/* Decorative rings */}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-[45%] aspect-square w-[85%] max-w-[440px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10"
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-[45%] aspect-square w-[70%] max-w-[370px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#85d8dc]/15"
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-[45%] aspect-square w-[55%] max-w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/[0.04]"
              />

              {/* Background brand typography */}

              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-[36%] -translate-x-1/2 select-none whitespace-nowrap text-[clamp(5rem,11vw,10rem)] font-semibold leading-none tracking-[-0.09em] text-white/[0.045]"
              >
                FitSol
              </span>

              {/* Portrait header */}

              <div className="relative z-10 flex items-center justify-between gap-2 px-4 pt-4 sm:px-6 sm:pt-5 lg:px-7 lg:pt-6">

                <div className="flex items-center gap-2">

                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#b5e3ad]"
                  />

                  <span className="text-[9px] font-medium uppercase tracking-[0.14em] text-[#b5e3ad] lg:text-[10px]">
                    Founder / FitSol
                  </span>

                </div>

                <span className="text-right text-[9px] text-white/65 lg:text-[10px]">
                  New Delhi, India
                </span>

              </div>

              {/* =====================================
                  RESPONSIVE IMAGE HEIGHT
              ===================================== */}

              <div className="relative z-[1] mx-auto h-[270px] w-full min-w-0 sm:h-[340px] md:h-auto md:min-h-[300px] md:flex-1 lg:min-h-[360px] xl:min-h-[400px]">

                <Image
                  src={imageSrc}
                  alt="Dr. Tarun Sachdeva, founder of FitSol Clinic and Sports Medicine and Rehabilitation Specialist in New Delhi"
                  fill
                  sizes="(max-width: 767px) 90vw, (max-width: 1023px) 45vw, 44vw"
                  className="object-contain object-bottom"
                />

              </div>

              {/* Portrait caption */}

              <div className="relative z-10 border-t border-white/10 bg-[#0d302c]/90 px-4 py-3.5 sm:px-6 sm:py-4 lg:px-7 lg:py-5">

                <div className="flex items-center gap-3 lg:gap-4">

                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border border-white/10 bg-white/[0.06] lg:h-11 lg:w-11">

                    <Activity
                      size={22}
                      strokeWidth={1.5}
                      className="text-[#b5e3ad]"
                      aria-hidden="true"
                    />

                  </div>

                  <div className="min-w-0">

                    <p className="text-[9px] font-medium uppercase tracking-[0.12em] text-[#a6cec0] lg:text-[10px]">
                      Medicine. Movement. Recovery.
                    </p>

                    <p className="mt-1 text-[15px] font-medium leading-snug tracking-[-0.025em] text-white lg:text-[19px]">
                      Dedicated to better movement.
                    </p>

                  </div>

                </div>

              </div>

            </div>

            {/* =====================================
                FOUNDER BIOGRAPHY
            ===================================== */}

            <div className="flex min-w-0 flex-col justify-center py-3 md:px-2 md:py-1 lg:px-5 lg:py-3 xl:px-8">

              {/* Designation */}

              <div className="mb-3 flex items-center gap-2">

                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#169650]"
                />

                <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#16834f] lg:text-[11px]">
                  Founder & Medical Specialist
                </span>

              </div>

              {/* Name */}

              <h2
                id="about-founder-heading"
                className="text-[clamp(1.9rem,5vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.05em] text-[#123f34] md:text-[clamp(1.75rem,3.5vw,2.3rem)] lg:text-[clamp(2.2rem,3.4vw,3.3rem)]"
              >
                Dr. Tarun Sachdeva
                <span className="text-[#169650]">.</span>
              </h2>

              {/* Specialisation */}

              <p className="mt-2.5 text-[15px] font-medium leading-[1.5] tracking-[-0.02em] text-[#0786b7] sm:text-[17px] md:text-[15px] lg:text-[19px]">
                Sports Medicine & Rehabilitation Specialist
              </p>

              {/* Qualifications */}

              <div className="mt-3.5 flex w-fit max-w-full items-start gap-2 rounded-[8px] bg-[#e7efe8] px-3 py-2.5 lg:mt-4">

                <GraduationCap
                  size={18}
                  strokeWidth={1.6}
                  className="mt-0.5 shrink-0 text-[#16834f]"
                  aria-hidden="true"
                />

                <p className="text-[12px] font-medium leading-[1.6] text-[#426b5c] lg:text-[13px]">
                  MBBS
                  <span className="mx-1.5 text-[#169650]">
                    ·
                  </span>
                  Postgraduate Diploma in Sports Medicine
                </p>

              </div>

              {/* Divider */}

              <div
                aria-hidden="true"
                className="my-4 h-px w-full bg-gradient-to-r from-[#123f34]/15 to-transparent lg:my-5"
              />

              {/* Editorial heading */}

              <h3 className="text-[clamp(1.45rem,4vw,1.8rem)] font-medium leading-[1.2] tracking-[-0.04em] text-[#123f34] md:text-[clamp(1.3rem,2.6vw,1.7rem)] lg:text-[clamp(1.6rem,2.3vw,2rem)]">

                A passion for medicine.

                <span className="mt-1 block font-serif italic tracking-[-0.035em] text-[#0786b7]">
                  A purpose beyond recovery.
                </span>

              </h3>

              {/* Biography */}

              <div className="mt-3.5 space-y-3 lg:mt-4">

                <p className="text-[14px] leading-[1.8] text-[#586b62] sm:text-[15px] md:text-[14px] lg:text-base">

                  As the founder of FitSol Clinic, New Delhi,
                  Dr. Tarun Sachdeva combines clinical expertise
                  and professional sporting experience to deliver
                  personalised{" "}

                  <strong className="font-semibold text-[#25624e]">
                    sports medicine and orthopaedic rehabilitation.
                  </strong>

                </p>

                <p className="text-[14px] leading-[1.8] text-[#586b62] sm:text-[15px] md:text-[14px] lg:text-base">

                  His approach focuses on understanding the
                  underlying cause of injury, restoring movement
                  and helping individuals return confidently to
                  sport and everyday life.

                </p>

              </div>

              {/* =====================================
                  RESPONSIVE CTA
              ===================================== */}

              <div className="mt-5 flex flex-col items-stretch gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-4 md:flex-col md:items-start xl:flex-row xl:items-center">

                <Link
                  href={consultationHref}
                  className="group inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-[9px] bg-[linear-gradient(110deg,#11875e_0%,#087fa0_100%)] px-4 py-3 text-[13px] font-medium text-white shadow-[0_6px_18px_rgba(18,108,86,0.12)] transition-shadow duration-300 hover:shadow-[0_8px_24px_rgba(18,108,86,0.24)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#078dc2] sm:w-auto"
                >

                  <CalendarDays
                    size={17}
                    strokeWidth={1.7}
                    className="shrink-0"
                    aria-hidden="true"
                  />

                  Consult with Dr. Tarun

                  <ArrowUpRight
                    size={16}
                    strokeWidth={1.7}
                    className="shrink-0 transition-transform duration-300 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />

                </Link>

                <Link
                  href={galleryHref}
                  className="group inline-flex min-h-11 items-center justify-center gap-2 text-[13px] font-medium text-[#315c4b] transition-colors hover:text-[#078dc2] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#078dc2] sm:justify-start"
                >

                  Explore his journey

                  <ArrowRight
                    size={16}
                    strokeWidth={1.7}
                    className="transition-transform duration-300 motion-safe:group-hover:translate-x-1"
                    aria-hidden="true"
                  />

                </Link>

              </div>

            </div>

            {/* =====================================
                CLINICAL EXPERTISE
                Same parent grid for alignment
            ===================================== */}

            {clinicalExpertise.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.title}
                  className={[
                    "group relative isolate min-w-0 overflow-hidden",
                    "rounded-[14px] border p-4 sm:p-5 lg:rounded-[16px] lg:p-6",
                    item.background,
                    item.borderColor,
                  ].join(" ")}
                >

                  {/* Decorative ring */}

                  <div
                    aria-hidden="true"
                    className={[
                      "pointer-events-none absolute -right-12 -top-24",
                      "h-[210px] w-[210px] rounded-full border",
                      item.borderColor,
                    ].join(" ")}
                  />

                  <div className="relative flex items-start gap-3 lg:gap-4">

                    {/* Icon */}

                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border border-white/70 bg-white/60 lg:h-14 lg:w-14">

                      <Icon
                        size={23}
                        strokeWidth={1.5}
                        className={item.iconColor}
                        aria-hidden="true"
                      />

                    </div>

                    {/* Content */}

                    <div className="min-w-0 flex-1">

                      <div className="mb-1.5 flex items-center justify-between gap-2">

                        <span
                          className={[
                            "text-[9px] font-semibold uppercase tracking-[0.12em] lg:text-[10px]",
                            item.iconColor,
                          ].join(" ")}
                        >
                          Clinical expertise
                        </span>

                        <span
                          aria-hidden="true"
                          className={[
                            "text-[21px] font-light leading-none tracking-[-0.05em] opacity-40 lg:text-[26px]",
                            item.iconColor,
                          ].join(" ")}
                        >
                          {item.number}
                        </span>

                      </div>

                      <h3 className="text-[20px] font-medium leading-[1.2] tracking-[-0.04em] text-[#123f34] md:text-[19px] lg:text-[clamp(1.3rem,2vw,1.8rem)]">
                        {item.title}
                      </h3>

                      <p className="mt-2 max-w-[490px] text-[13px] leading-[1.75] text-[#526e66] lg:text-[15px]">
                        {item.description}
                      </p>

                      <span
                        aria-hidden="true"
                        className={[
                          "mt-3 block h-[2px] w-7 rounded-full",
                          "transition-[width] duration-300",
                          "motion-safe:group-hover:w-12",
                          item.accentColor,
                        ].join(" ")}
                      />

                    </div>

                  </div>

                </article>
              );
            })}

            {/* =====================================
                PROFESSIONAL JOURNEY
            ===================================== */}

            <div className="relative isolate overflow-hidden rounded-[18px] bg-[linear-gradient(110deg,#103b32_0%,#12483f_55%,#104b5b_100%)] md:col-span-2 lg:rounded-[20px]">

              {/* Ambient lighting */}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-32 h-[300px] w-[300px] rounded-full bg-[#149ddb]/10 blur-[80px]"
              />

              {/* Decorative rings */}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-40 h-[340px] w-[340px] rounded-full border border-white/[0.07]"
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-8 -top-32 h-[270px] w-[270px] rounded-full border border-white/[0.07]"
              />

              {/* Journey heading */}

              <div className="relative flex flex-wrap items-end justify-between gap-3 px-4 pb-4 pt-5 sm:px-6 lg:px-8 lg:pb-5 lg:pt-6">

                <div className="min-w-0">

                  <div className="mb-2 flex items-center gap-2">

                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-[#b5e3ad]"
                    />

                    <span className="text-[9px] font-medium uppercase tracking-[0.16em] text-[#a9d7c5] lg:text-[10px]">
                      Professional journey
                    </span>

                  </div>

                  <h3 className="text-[clamp(1.5rem,4vw,2rem)] font-medium leading-[1.2] tracking-[-0.04em] text-white lg:text-[clamp(1.8rem,2.6vw,2.3rem)]">

                    Experience beyond{" "}

                    <span className="font-serif italic text-[#b5e3ad]">
                      the clinic.
                    </span>

                  </h3>

                </div>

                <p className="hidden max-w-[280px] text-right text-[13px] leading-relaxed text-[#b0d0c8] lg:block">
                  Professional experience across competitive
                  sporting environments.
                </p>

              </div>

              {/* =====================================
                  RESPONSIVE CREDENTIAL GRID

                  Mobile: 2 x 2
                  Tablet: 2 x 2
                  Desktop: 4 x 1
              ===================================== */}

              <div className="relative grid grid-cols-2 border-t border-white/10 lg:grid-cols-4">

                {professionalExperience.map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <article
                      key={item.title}
                      className={[
                        "min-w-0 px-3.5 py-4 sm:px-6 sm:py-5 lg:px-5",

                        index % 2 === 0
                          ? "border-r border-white/10"
                          : "",

                        index < 2
                          ? "border-b border-white/10 lg:border-b-0"
                          : "",

                        index === 1
                          ? "lg:border-r lg:border-white/10"
                          : "",
                      ].join(" ")}
                    >

                      <div className="flex flex-col gap-2.5 sm:flex-row sm:items-start lg:flex-col xl:flex-row">

                        {/* Credential icon */}

                        <div
                          className={[
                            "flex h-9 w-9 shrink-0 items-center justify-center",
                            "rounded-[9px] border border-white/10 bg-white/[0.06]",
                            "lg:h-11 lg:w-11",
                            index % 2 === 0
                              ? "text-[#8ad9eb]"
                              : "text-[#b5e3ad]",
                          ].join(" ")}
                        >

                          <Icon
                            size={21}
                            strokeWidth={1.5}
                            aria-hidden="true"
                          />

                        </div>

                        {/* Credential details */}

                        <div className="min-w-0">

                          <h4 className="text-[14px] font-medium leading-snug tracking-[-0.02em] text-white lg:text-[16px]">
                            {item.title}
                          </h4>

                          <p className="mt-1 text-[12px] leading-[1.6] text-[#b0d0c8] lg:text-[13px]">
                            {item.description}
                          </p>

                        </div>

                      </div>

                    </article>
                  );
                })}

              </div>

              {/* Signature brand accent */}

              <div
                aria-hidden="true"
                className="h-[3px] w-full bg-gradient-to-r from-[#169650] via-[#4cb8ad] to-[#149ddb] opacity-70"
              />

            </div>

            {/* =====================================
                CLOSING STATEMENT
            ===================================== */}

            <div className="flex min-w-0 items-start gap-3 py-2 sm:items-center md:col-span-2 lg:gap-4">

              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#e3efeb] lg:h-10 lg:w-10">

                <Quote
                  size={19}
                  strokeWidth={1.5}
                  className="text-[#0786b7]"
                  aria-hidden="true"
                />

              </div>

              <p className="font-serif text-[17px] italic leading-[1.55] tracking-[-0.02em] text-[#315c4b] sm:text-[19px] lg:text-[clamp(1.15rem,1.6vw,1.4rem)]">

                Recovery is not just about treating an injury.
                It is about helping people return to the life
                they love.

              </p>

              <span
                aria-hidden="true"
                className="hidden h-px flex-1 bg-gradient-to-r from-[#169650]/20 to-transparent xl:block"
              />

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
