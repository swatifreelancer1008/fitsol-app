
import Image from "next/image";
import Link from "next/link";

import {
  ArrowDown,
  Quote,
  HeartHandshake,
  MessagesSquare,
  Sparkles,
} from "lucide-react";

/* =========================================
   TYPES & PATIENT IMAGES
========================================= */

interface PatientImage {
  src: string;
  alt: string;
}

interface PatientStoriesHeroProps {
  images?: [PatientImage, PatientImage, PatientImage];
}

const defaultImages: [
  PatientImage,
  PatientImage,
  PatientImage
] = [
  {
    src: "/testimonial/rashmi-gallery.png",
    alt: "FitSol patient portrait",
  },
  {
    src: "/testimonial/siddhant-gallery.png",
    alt: "Patient at FitSol sports medicine clinic",
  },
  {
    src: "/testimonial/venuja-gallery.png",
    alt: "FitSol rehabilitation patient portrait",
  },
];

/* =========================================
   MAIN COMPONENT
========================================= */

export default function PatientStoriesHero({
  images = defaultImages,
}: PatientStoriesHeroProps) {
  return (
    <section
      aria-labelledby="patient-stories-heading"
      className="relative isolate overflow-hidden bg-[linear-gradient(125deg,#edf6f7_0%,#eef5ef_48%,#f4f6f0_100%)]"
    >
      {/* =====================================
          AMBIENT BACKGROUND
      ===================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-48 -top-64 -z-10 h-[650px] w-[650px] rounded-full bg-[#149ddb]/[0.07] blur-[100px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-72 -left-40 -z-10 h-[600px] w-[600px] rounded-full bg-[#169650]/[0.07] blur-[100px]"
      />

      {/* =====================================
          SHARED WEBSITE CONTAINER
      ===================================== */}

      <div className="relative mx-auto w-full max-w-[1600px] px-5 pb-5 pt-5 sm:px-10 sm:pb-6 sm:pt-6 lg:px-16 xl:px-[6%]">

        {/* ===================================
            BREADCRUMB
        =================================== */}

        <div className="mb-3 flex items-center justify-between gap-4 lg:mb-2">

          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2.5 text-xs text-[#64746b]"
          >
            <Link
              href="/"
              className="transition-colors hover:text-[#149ddb]"
            >
              Home
            </Link>

            <span
              aria-hidden="true"
              className="text-[#a0b3a7]"
            >
              /
            </span>

            <span
              aria-current="page"
              className="font-medium text-[#0786b7]"
            >
              Patient Stories
            </span>
          </nav>

          <div className="hidden items-center gap-2 md:flex">

            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[#169650]"
            />

            <span className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#426b5c]">
              The FitSol community
            </span>

          </div>

        </div>

        {/* ===================================
            MAIN RESPONSIVE HERO GRID
        =================================== */}

        <div className="grid grid-cols-1 items-center gap-3 md:grid-cols-[0.95fr_1.05fr] md:gap-4 lg:grid-cols-[0.88fr_1.12fr] lg:gap-6 xl:gap-10">

          {/* =================================
              LEFT — EDITORIAL CONTENT
          ================================= */}

          <div className="min-w-0 pb-1 pt-5 sm:pt-7 md:py-7 lg:py-9">

            {/* Eyebrow */}

            <div className="mb-5 flex items-center gap-2.5 lg:mb-6 lg:gap-3">

              <span
                aria-hidden="true"
                className="h-[2px] w-6 shrink-0 rounded-full bg-gradient-to-r from-[#149ddb] to-[#169650] lg:w-8"
              />

              <span className="text-[10px] font-semibold uppercase tracking-[0.13em] text-[#426b5c] md:text-[9px] lg:text-[11px] lg:tracking-[0.16em]">
                Patient stories & testimonials
              </span>

            </div>

            {/* Main heading */}

            <h1
              id="patient-stories-heading"
              className="text-[clamp(2.35rem,9vw,3.8rem)] font-semibold leading-[1.06] tracking-[-0.055em] md:text-[clamp(2.35rem,4.8vw,3.2rem)] lg:text-[clamp(3rem,4.5vw,4.7rem)]"
            >

              <span className="block text-[#10475d]">
                Real people.
              </span>

              <span className="block text-[#169650]">
                Real stories.
              </span>

              <span className="mt-1 block font-serif font-normal italic tracking-[-0.045em] text-[#10475d]">
                Real journeys.
              </span>

            </h1>

            {/* Signature brand accent */}

            <div
              aria-hidden="true"
              className="mt-5 h-[3px] w-12 rounded-full bg-gradient-to-r from-[#149ddb] via-[#089b92] to-[#169650] lg:mt-6 lg:w-14"
            />

            {/* Short introduction */}

            <p className="mt-4 max-w-[450px] text-[14px] leading-[1.8] text-[#5c7168] md:text-[13px] lg:mt-5 lg:text-[15px] xl:text-base">

              Recovery, resilience and rediscovering
              movement - in the words of our patients.

              Explore personal journeys through sports
              medicine and orthopaedic rehabilitation
              at FitSol.

            </p>

            {/* Primary CTA */}

            <a
              href="#patient-testimonials"
              className="group mt-5 inline-flex min-h-11 w-fit items-center gap-3 rounded-full text-[13px] font-semibold text-[#10475d] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#149ddb] lg:mt-7 lg:text-sm"
            >

              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#10475d] text-white transition-colors duration-300 group-hover:bg-[#169650] lg:h-12 lg:w-12">

                <ArrowDown
                  size={20}
                  strokeWidth={1.7}
                  aria-hidden="true"
                  className="transition-transform duration-300 motion-safe:group-hover:translate-y-1"
                />

              </span>

              <span>Hear their stories</span>

            </a>

            {/* =================================
                SMALL PATIENT AVATAR STACK
            ================================= */}

            <div className="mt-6 hidden items-center gap-3 md:flex lg:mt-7">

              <div className="flex items-center -space-x-2.5">

                {images.map((image, index) => (
                  <div
                    key={`${image.src}-${index}`}
                    className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full border-2 border-[#f4f6f0] bg-[#d5e7dc] lg:h-10 lg:w-10"
                  >
                    <Image
                      src={image.src}
                      alt=""
                      fill
                      sizes="40px"
                      className="object-cover object-[center_25%]"
                    />
                  </div>
                ))}

              </div>

              <div className="flex flex-col gap-0.5">

                <span className="text-xs font-semibold text-[#123f34]">
                  Every voice matters.
                </span>

                <span className="text-[10px] text-[#64746b]">
                  Experiences that connect us.
                </span>

              </div>

            </div>

          </div>

          {/* =================================
              RIGHT — CREATIVE VISUAL
          ================================= */}

          <div className="relative isolate mx-auto mt-2 h-[clamp(285px,80vw,420px)] w-full min-w-0 max-w-[540px] md:mt-0 md:h-[365px] md:max-w-none lg:h-[440px] xl:h-[490px] 2xl:h-[510px]">

            {/* Organic background halo */}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-[8%] inset-y-[9%] -z-20 -rotate-[10deg] rounded-[48%_52%_57%_43%/45%_48%_52%_55%] bg-[linear-gradient(145deg,rgba(20,157,219,0.07),rgba(22,150,80,0.12))]"
            />

            {/* =================================
                ORBITAL MOVEMENT GRAPHICS
            ================================= */}

            <svg
              viewBox="0 0 680 480"
              fill="none"
              preserveAspectRatio="xMidYMid meet"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 h-full w-full"
            >

              <defs>
                <linearGradient
                  id="patientStoriesOrbit"
                  x1="0"
                  y1="0"
                  x2="680"
                  y2="480"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stopColor="#149DDB" />

                  <stop
                    offset="0.5"
                    stopColor="#089B92"
                  />

                  <stop
                    offset="1"
                    stopColor="#169650"
                  />
                </linearGradient>
              </defs>

              <ellipse
                cx="340"
                cy="240"
                rx="290"
                ry="176"
                transform="rotate(-18 340 240)"
                stroke="#169650"
                strokeOpacity="0.18"
                strokeDasharray="5 9"
              />

              <ellipse
                cx="340"
                cy="240"
                rx="254"
                ry="151"
                transform="rotate(19 340 240)"
                stroke="#149DDB"
                strokeOpacity="0.14"
              />

              <path
                d="M18 335C120 438 195 24 353 69C510 114 532 375 662 151"
                stroke="url(#patientStoriesOrbit)"
                strokeWidth="1.6"
                strokeOpacity="0.45"
                strokeLinecap="round"
              />

              <circle
                cx="71"
                cy="115"
                r="5"
                fill="#149DDB"
                fillOpacity="0.65"
              />

              <circle
                cx="604"
                cy="340"
                r="5"
                fill="#169650"
                fillOpacity="0.65"
              />

              <circle
                cx="147"
                cy="407"
                r="3"
                fill="#169650"
                fillOpacity="0.5"
              />

            </svg>

            {/* Decorative sparkles */}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-[3%] top-[10%] z-10 text-[#149ddb] motion-safe:animate-[fitsol-float_5s_ease-in-out_2]"
            >
              <Sparkles
                strokeWidth={1.3}
                className="h-5 w-5 lg:h-7 lg:w-7"
              />
            </div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-[7%] left-[14%] z-10 text-[#169650] motion-safe:animate-[fitsol-float_6s_ease-in-out_2] [animation-delay:-2s]"
            >
              <Sparkles
                strokeWidth={1.3}
                className="h-4 w-4 lg:h-5 lg:w-5"
              />
            </div>

            {/* =================================
                LEFT PATIENT PORTRAIT
            ================================= */}

            <div className="group absolute left-[5%] top-[25%] z-20 h-[59%] w-[35%] -rotate-[11deg] rounded-[17px] border border-white/80 bg-white/90 p-1 shadow-[0_18px_35px_rgba(18,63,52,0.12)] transition-all duration-500 motion-safe:[@media(hover:hover)]:hover:z-40 motion-safe:[@media(hover:hover)]:hover:-translate-y-2 motion-safe:[@media(hover:hover)]:hover:rotate-0 motion-safe:[@media(hover:hover)]:hover:scale-[1.035] motion-reduce:transition-none lg:left-[6%] lg:top-[24%] lg:h-[61%] lg:w-[34%] lg:-rotate-[12deg] lg:rounded-[22px] lg:p-[5px]">

              <div className="relative h-full w-full overflow-hidden rounded-[12px] bg-[#c5ddd0] lg:rounded-[16px]">

                <Image
                  src={images[0].src}
                  alt={images[0].alt}
                  fill
                  sizes="(max-width: 767px) 35vw, (max-width: 1023px) 20vw, 22vw"
                  className="object-cover object-[center_30%] transition-transform duration-700 motion-safe:[@media(hover:hover)]:group-hover:scale-105 motion-reduce:transition-none"
                />

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#123f34]/15 via-transparent to-transparent"
                />

              </div>

            </div>

            {/* =================================
                RIGHT PATIENT PORTRAIT
            ================================= */}

            <div className="group absolute right-[5%] top-[22%] z-20 h-[59%] w-[35%] rotate-[10deg] rounded-[17px] border border-white/80 bg-white/90 p-1 shadow-[0_18px_35px_rgba(18,63,52,0.12)] transition-all duration-500 motion-safe:[@media(hover:hover)]:hover:z-40 motion-safe:[@media(hover:hover)]:hover:-translate-y-2 motion-safe:[@media(hover:hover)]:hover:rotate-0 motion-safe:[@media(hover:hover)]:hover:scale-[1.035] motion-reduce:transition-none lg:top-[20%] lg:h-[61%] lg:w-[34%] lg:rotate-[11deg] lg:rounded-[22px] lg:p-[5px]">

              <div className="relative h-full w-full overflow-hidden rounded-[12px] bg-[#c5ddd0] lg:rounded-[16px]">

                <Image
                  src={images[2].src}
                  alt={images[2].alt}
                  fill
                  sizes="(max-width: 767px) 35vw, (max-width: 1023px) 20vw, 22vw"
                  className="object-cover object-[center_30%] transition-transform duration-700 motion-safe:[@media(hover:hover)]:group-hover:scale-105 motion-reduce:transition-none"
                />

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#123f34]/15 via-transparent to-transparent"
                />

              </div>

            </div>

            {/* =================================
                CENTRAL FEATURED PORTRAIT
            ================================= */}

            <div className="group absolute left-[27%] top-[7%] z-30 h-[79%] w-[46%] -rotate-[2deg] rounded-[17px] border border-white/90 bg-white/95 p-1 shadow-[0_25px_55px_rgba(18,63,52,0.16)] transition-all duration-500 motion-safe:[@media(hover:hover)]:hover:z-40 motion-safe:[@media(hover:hover)]:hover:-translate-y-2 motion-safe:[@media(hover:hover)]:hover:rotate-0 motion-safe:[@media(hover:hover)]:hover:scale-[1.025] motion-reduce:transition-none lg:left-[28%] lg:top-[6%] lg:h-[80%] lg:w-[44%] lg:rounded-[22px] lg:p-[5px]">

              <div className="relative h-full w-full overflow-hidden rounded-[12px] bg-[#c5ddd0] lg:rounded-[16px]">

                <Image
                  src={images[1].src}
                  alt={images[1].alt}
                  fill
                  priority
                  sizes="(max-width: 767px) 48vw, (max-width: 1023px) 25vw, 30vw"
                  className="object-cover object-[center_22%] transition-transform duration-700 motion-safe:[@media(hover:hover)]:group-hover:scale-105 motion-reduce:transition-none"
                />

                {/* Dark image gradient */}

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgba(9,47,37,0.12)_65%,rgba(9,47,37,0.85)_100%)]"
                />

                {/* Small image caption */}

                <div className="absolute inset-x-3 bottom-3 flex flex-col gap-1.5 lg:inset-x-5 lg:bottom-5 lg:gap-2.5">

                  <span
                    aria-hidden="true"
                    className="h-[2px] w-6 rounded-full bg-[#bce8a8] lg:w-8"
                  />

                  <span className="text-[8px] font-medium uppercase leading-relaxed tracking-[0.08em] text-white lg:text-[10px] lg:tracking-[0.12em]">
                    People. Purpose. Progress.
                  </span>

                </div>

              </div>

            </div>

            {/* =================================
                FLOATING QUOTATION SYMBOL
            ================================= */}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-[17%] top-[2%] z-50 lg:right-[19%] lg:top-[1%]"
            >

              <div className="flex h-12 w-12 items-center justify-center rounded-full border-4 border-[#edf5ef] bg-[linear-gradient(145deg,#169650,#087f79)] text-white shadow-[0_10px_25px_rgba(22,150,80,0.18)] motion-safe:animate-[fitsol-quote-float_5s_ease-in-out_2] sm:h-14 sm:w-14 lg:h-[72px] lg:w-[72px] lg:border-[5px] xl:h-[78px] xl:w-[78px]">

                <Quote
                  strokeWidth={1.5}
                  fill="currentColor"
                  className="h-6 w-6 lg:h-9 lg:w-9"
                />

              </div>

            </div>

            {/* =================================
                FLOATING WHITE LABEL
            ================================= */}

            <div className="pointer-events-none absolute bottom-[13%] left-0 z-50 -rotate-[5deg]">

              <div className="flex items-center gap-2 rounded-[10px] border border-[#123f34]/[0.07] bg-white/95 p-2 pr-3 shadow-[0_10px_30px_rgba(18,63,52,0.12)] backdrop-blur-md motion-safe:animate-[fitsol-float_6s_ease-in-out_2] [animation-delay:-1s] lg:gap-3 lg:rounded-[13px] lg:p-3 lg:pr-5">

                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#e4f1e5] text-[#169650] lg:h-11 lg:w-11 lg:rounded-[11px]">

                  <HeartHandshake
                    strokeWidth={1.6}
                    aria-hidden="true"
                    className="h-[18px] w-[18px] lg:h-6 lg:w-6"
                  />

                </div>

                <div className="flex flex-col gap-0.5 lg:gap-1">

                  <span className="text-[10px] font-semibold leading-tight text-[#10475d] sm:text-xs md:text-[11px] lg:text-sm">
                    Real experiences.
                  </span>

                  <span className="hidden text-[9px] leading-relaxed text-[#64746b] min-[380px]:block lg:text-[10px]">
                    Shared by our patients
                  </span>

                </div>

              </div>

            </div>

            {/* =================================
                FLOATING DARK LABEL
            ================================= */}

            <div className="pointer-events-none absolute bottom-[4%] right-0 z-50 rotate-[4deg]">

              <div className="flex items-center gap-2 rounded-[10px] border border-white/10 bg-[linear-gradient(125deg,#10475d,#12645f)] p-2.5 pr-3 text-white shadow-[0_15px_30px_rgba(16,71,93,0.18)] motion-safe:animate-[fitsol-float_7s_ease-in-out_2] [animation-delay:-3s] lg:gap-3 lg:rounded-[13px] lg:p-3.5 lg:pr-5">

                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#9dd9e7] lg:h-11 lg:w-11 lg:rounded-[10px]">

                  <MessagesSquare
                    strokeWidth={1.5}
                    aria-hidden="true"
                    className="h-[18px] w-[18px] lg:h-6 lg:w-6"
                  />

                </div>

                <div className="flex flex-col gap-1">

                  <span className="text-[8px] font-medium uppercase tracking-[0.12em] text-[#b7dce3] lg:text-[9px]">
                    Voices of FitSol
                  </span>

                  <span className="text-[10px] font-medium leading-tight text-white sm:text-xs md:text-[11px] lg:text-sm">
                    Every story matters.
                  </span>

                </div>

              </div>

            </div>

          </div>

        </div>

        {/* ===================================
            BOTTOM EDITORIAL STRIP
        =================================== */}

        <div className="mt-4 flex flex-col items-start justify-between gap-2 border-t border-[#123f34]/10 pt-4 sm:flex-row sm:items-center lg:mt-5 lg:pt-5">

          <div className="flex items-center gap-2">

            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#169650]"
            />

            <span className="text-[9px] font-medium uppercase tracking-[0.14em] text-[#426b5c] lg:text-[10px]">
              Experiences that matter
            </span>

          </div>

          <span className="text-[10px] leading-relaxed text-[#64746b] lg:text-xs">
            Sports Medicine & Orthopaedic Rehabilitation
          </span>

        </div>

      </div>

      {/* =====================================
          SEAMLESS SECTION TRANSITION
      ===================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-12 bg-gradient-to-b from-transparent to-[#f4f6f0]"
      />

    </section>
  );
}
