import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Quote,
  Play,
} from "lucide-react";

/* ==========================================
   PATIENT PHOTOGRAPHS
========================================== */

const patients = [
  {
    name: "Akhil Bhasin",
    image: "/testimonial/akhil-gallery.png",
    position: "50% 35%",
  },
  {
    name: "Vaishali Gandhi",
    image: "/testimonial/vaishali-gallery.png",
    position: "50% 40%",
  },
  {
    name: "Sehran Sandhu",
    image: "/testimonial/sandhu-gallery.png",
    position: "50% 35%",
  },
  {
    name: "Ritu Durga",
    image: "/testimonial/ritu-gallery.png",
    position: "50% 40%",
  },
  {
    name: "Ashish Kumar",
    image: "/testimonial/ashish-gallery.png",
    position: "50% 40%",
  },
  {
    name: "Megha Arora",
    image: "/testimonial/megha-gallery.png",
    position: "50% 40%",
  },
  {
    name: "Priyanka Chaudhary",
    image: "/testimonial/priyanka-gallery.png",
    position: "50% 40%",
  },
];

const portraitStyles = [
  "-rotate-[8deg] -translate-y-2",
  "-rotate-[5deg] translate-y-3",
  "-rotate-[2deg] -translate-y-2",
  "rotate-[1deg] translate-y-3",
  "rotate-[3deg] -translate-y-2",
  "rotate-[5deg] translate-y-3",
  "rotate-[8deg] -translate-y-2",
];

/* ==========================================
   HOME TESTIMONIALS
========================================== */

export default function HomeTestimonials() {
  return (
    <section
      aria-labelledby="home-testimonials-heading"
      className="relative isolate overflow-hidden"
    >
      {/* ==================================
          SHARED WEBSITE CONTAINER
      ================================== */}

      <div className="relative mx-auto w-full max-w-[1600px] px-5 py-7 sm:px-10 sm:py-9 lg:px-16 lg:py-10 xl:px-[6%]">

        {/* ==================================
            MAIN TESTIMONIAL BANNER
        ================================== */}

        <div className="relative isolate overflow-hidden rounded-[22px] bg-[linear-gradient(115deg,#102f29_0%,#174a3e_55%,#10475d_100%)] text-white sm:rounded-[26px] lg:rounded-[30px]">

          {/* ==================================
              DECORATIVE BACKGROUND
          ================================== */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-28 -top-40 -z-10 h-[450px] w-[450px] rounded-full bg-[#149ddb]/10 blur-[100px]"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-40 left-[30%] -z-10 h-[350px] w-[350px] rounded-full bg-[#16a34a]/15 blur-[90px]"
          />

          {/* Orbital movement graphics */}

          <svg
            viewBox="0 0 500 500"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 top-1/2 -z-10 h-[500px] w-[500px] -translate-y-1/2 opacity-70 sm:-right-10 lg:right-0"
          >
            {Array.from(
              { length: 18 },
              (_, index) => (
                <ellipse
                  key={index}
                  cx="250"
                  cy="250"
                  rx={100 + index * 9}
                  ry={35 + index * 6}
                  transform="rotate(-35 250 250)"
                  stroke="#bce5a9"
                  strokeOpacity="0.075"
                  strokeWidth="0.8"
                />
              )
            )}
          </svg>

          {/* ==================================
              MAIN RESPONSIVE LAYOUT
          ================================== */}

          <div className="grid items-center gap-8 px-5 py-7 sm:px-8 sm:py-9 md:grid-cols-[1fr_1fr] md:gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:gap-10 lg:px-10 lg:py-8 xl:px-12 xl:py-10">

            {/* ==================================
                LEFT — EDITORIAL CONTENT
            ================================== */}

            <div className="relative min-w-0">

              {/* Eyebrow */}

              <div className="mb-3 flex items-center gap-2.5">

                <span className="h-px w-6 bg-[#bce5a9]/70 sm:w-8" />

                <span className="text-[9px] font-medium uppercase tracking-[0.17em] text-[#bce5a9] sm:text-[10px]">

                  The human side of healing

                </span>

              </div>

              {/* Heading */}

              <h2
                id="home-testimonials-heading"
                className="text-[clamp(1.9rem,3.3vw,3.5rem)] font-medium leading-[1.1] tracking-[-0.045em] text-[#f4f6f0]"
              >

                Real people.

                <span className="mt-0.5 block font-serif font-normal italic tracking-[-0.04em] text-[#bce5a9]">

                  Remarkable journeys.

                </span>

              </h2>

              {/* Description */}

              <p className="mt-3 max-w-[440px] text-[12px] leading-[1.8] text-[#c4d8cd] sm:text-[13px] lg:mt-4 lg:text-sm">

                Discover personal stories of recovery,
                resilience and rediscovering movement
                through sports medicine and
                rehabilitation at FitSol.

              </p>

              {/* CTA */}

              <Link
                href="/testimonials#patient-testimonials"
                className="group mt-5 inline-flex min-h-11 items-center justify-center gap-5 rounded-full bg-[#e3efd8] px-5 py-3 text-[12px] font-medium text-[#123f34] transition-colors duration-300 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#bce5a9] lg:mt-6 lg:px-6 lg:text-[13px]"
              >

                Explore patient stories

                <ArrowUpRight
                  size={16}
                  strokeWidth={1.7}
                  aria-hidden="true"
                  className="transition-transform duration-300 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
                />

              </Link>

            </div>

            {/* ==================================
                RIGHT — PATIENT COMMUNITY
            ================================== */}

            <div className="relative min-w-0">

              {/* Decorative quotation mark */}

              <Quote
                aria-hidden="true"
                strokeWidth={0.7}
                className="pointer-events-none absolute -right-2 -top-6 h-16 w-16 rotate-12 text-[#bce5a9]/15 lg:h-24 lg:w-24"
              />

              {/* ==================================
                  OVERLAPPING PATIENT PORTRAITS
              ================================== */}

              <Link
                href="/testimonials#patient-testimonials"
                aria-label="Explore FitSol patient testimonials"
                className="group/gallery relative mx-auto flex w-full items-center justify-center px-1 py-5 focus-visible:rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#bce5a9] sm:py-6"
              >

                {patients.map((patient, index) => (

                  <div
                    key={patient.name}
                    title={patient.name}
                    className={`
                      group relative
                      aspect-[3/4]
                      w-[15.5%]
                      max-w-[90px]
                      shrink-0
                      overflow-hidden
                      rounded-full
                      border-2
                      border-[#a7c8b3]
                      bg-[#285d49]
                      shadow-[0_5px_15px_rgba(0,0,0,0.2)]
                      transition-all
                      duration-500
                      ease-out
                      motion-safe:hover:z-20
                      motion-safe:hover:scale-110
                      motion-safe:hover:rotate-0
                      motion-reduce:transition-none
                      sm:border-[3px]
                      lg:max-w-[100px]
                      xl:max-w-[112px]
                      ${index !== 0 ? "-ml-[3%]" : ""}
                      ${portraitStyles[index]}
                    `}
                  >

                    <Image
                      src={patient.image}
                      alt={patient.name}
                      fill
                      sizes="(max-width: 639px) 65px, (max-width: 1023px) 80px, 112px"
                      className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
                      style={{
                        objectPosition: patient.position,
                      }}
                    />

                    {/* Subtle photographic overlay */}

                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#102f29]/20 via-transparent to-transparent" />

                  </div>

                ))}

                {/* More patient stories indicator */}

                <div className="relative z-10 -ml-[3%] flex aspect-square w-[13%] max-w-[65px] shrink-0 items-center justify-center rounded-full border-[3px] border-[#174a3e] bg-[#dcebd3] text-[#123f34] shadow-lg transition-transform duration-300 motion-safe:group-hover/gallery:scale-105">

                  <ArrowUpRight
                    strokeWidth={1.5}
                    className="h-5 w-5 sm:h-6 sm:w-6"
                    aria-hidden="true"
                  />

                </div>

              </Link>

              {/* ==================================
                  TESTIMONIAL COUNTS
              ================================== */}

              <div className="mx-auto mt-3 flex max-w-[480px] items-stretch justify-center divide-x divide-white/15 sm:mt-4">

                {/* Written testimonials */}

                <Link
                  href="/testimonials#patient-testimonials"
                  className="group flex min-w-0 flex-1 items-center justify-center gap-2.5 pr-3 transition-opacity hover:opacity-80 sm:gap-3 sm:pr-5"
                >

                  <span className="text-[clamp(1.9rem,3vw,3rem)] font-light leading-none tracking-[-0.07em] text-[#f4f6f0]">

                    25

                  </span>

                  <div className="min-w-0">

                    <div className="flex items-center gap-1.5">

                      <Quote
                        size={11}
                        strokeWidth={1.6}
                        className="hidden shrink-0 text-[#bce5a9] xl:block"
                        aria-hidden="true"
                      />

                      <span className="text-[8px] font-medium uppercase leading-relaxed tracking-[0.08em] text-[#bce5a9] sm:text-[9px]">

                        Written testimonials

                      </span>

                    </div>

                    <p className="mt-1 text-[9px] leading-relaxed text-[#c4d8cd] sm:text-[10px]">

                      Personal experiences

                    </p>

                  </div>

                </Link>

                {/* Video testimonials */}

                <Link
                  href="/testimonials#video-testimonials"
                  className="group flex min-w-0 flex-1 items-center justify-center gap-2.5 pl-3 transition-opacity hover:opacity-80 sm:gap-3 sm:pl-5"
                >

                  <span className="text-[clamp(1.9rem,3vw,3rem)] font-light leading-none tracking-[-0.07em] text-[#f4f6f0]">

                    08

                  </span>

                  <div className="min-w-0">

                    <div className="flex items-center gap-1.5">

                      <Play
                        size={11}
                        strokeWidth={1.6}
                        className="hidden shrink-0 text-[#bce5a9] xl:block"
                        aria-hidden="true"
                      />

                      <span className="text-[8px] font-medium uppercase leading-relaxed tracking-[0.08em] text-[#bce5a9] sm:text-[9px]">

                        Video stories

                      </span>

                    </div>

                    <p className="mt-1 text-[9px] leading-relaxed text-[#c4d8cd] sm:text-[10px]">

                      In their own words

                    </p>

                  </div>

                </Link>

              </div>

            </div>

          </div>

          {/* ==================================
              SUBTLE BOTTOM ACCENT
          ================================== */}

          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-[2px] bg-[linear-gradient(90deg,transparent,#16a34a,#149ddb,transparent)] opacity-60"
          />

        </div>

      </div>

    </section>
  );
}