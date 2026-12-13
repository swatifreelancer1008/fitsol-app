
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  MapPin,
} from "lucide-react";

const photographs = [
  {
    src: "/gallery/G19.jpeg",
    alt: "A sporting moment from the FitSol journey",
    className: "object-top",
  },
  {
    src: "/gallery/G1.jpg",
    alt: "Professional connections at FitSol Clinic",
    className: "object-[50%_30%]",
  },
  {
    src: "/gallery/G14.jpeg",
    alt: "A moment of sporting achievement",
    className: "object-[50%_25%]",
  },
  {
    src: "/gallery/G7.jpeg",
    alt: "FitSol experience in competitive sports",
    className: "object-[50%_25%]",
  },
];

const principles = [
  {
    label: "Personalised care",
    color: "bg-[#149ddb]",
  },
  {
    label: "Evidence-led",
    color: "bg-[#16964f]",
  },
  {
    label: "Movement-focused",
    color: "bg-[#149ddb]",
  },
];

export default function AboutHero() {
  return (
    <section
      aria-labelledby="about-hero-heading"
      className="relative isolate overflow-hidden bg-[#f5f7f2]"
    >
      {/* ========================================
          BACKGROUND

          Soft brand colours without visible
          shapes or hard section boundaries.
      ======================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_95%_5%,rgba(20,157,219,0.09),transparent_52%),radial-gradient(ellipse_at_65%_70%,rgba(22,163,74,0.045),transparent_55%)]"
      />

      {/* Seamless bottom transition */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-24 bg-[linear-gradient(to_bottom,transparent,#f5f7f2)]"
      />

      {/* ========================================
          MAIN CONTAINER
      ======================================== */}

      <div className="relative mx-auto max-w-[1600px] px-6 py-12 sm:px-10 sm:py-14 lg:px-16 lg:py-14 xl:px-[90px] xl:py-16 2xl:px-[96px]">

        <div className="grid items-center gap-10 md:grid-cols-[0.92fr_1.08fr] md:gap-8 lg:gap-12 xl:gap-16">

          {/* ====================================
              LEFT — EDITORIAL CONTENT
          ==================================== */}

          <div className="relative mx-auto w-full min-w-0 max-w-[530px] text-center md:mx-0 md:max-w-none md:text-left">

            {/* Eyebrow */}

            <div className="mb-5 flex items-center justify-center gap-3 sm:mb-6 md:justify-start">
              <span
                aria-hidden="true"
                className="h-[2px] w-8 rounded-full bg-[linear-gradient(90deg,#149ddb,#16964f)]"
              />

              <span className="text-[11px] font-semibold uppercase tracking-[0.19em] text-[#315f4d]">
                About FitSol
              </span>
            </div>

            {/* ==================================
                HEADLINE
            ================================== */}

            <h1
              id="about-hero-heading"
              className="text-[clamp(2.5rem,4.1vw,4.25rem)] font-medium leading-[1.08] tracking-[-0.055em] text-[#123f34]"
            >
              <span className="block">
                Care begins with
              </span>

              <span className="mt-1 block font-serif text-[1.04em] font-normal italic leading-[1.12] tracking-[-0.05em] text-[#0788ba]">
                understanding.
              </span>
            </h1>

            {/* ==================================
                INTRODUCTION
            ================================== */}

            <div className="mx-auto mt-6 max-w-[530px] sm:mt-7 md:mx-0">

              <p className="text-[15px] font-medium leading-[1.65] tracking-[-0.02em] text-[#31594a] sm:text-[16px] lg:text-[16px]">
                We believe meaningful recovery begins
                with understanding the person, not just
                the injury.
              </p>

              <p className="mt-3 text-[12px] leading-[1.8] text-[#63736a] sm:text-[12px] lg:text-[14px]">
                At FitSol Clinic, New Delhi, we bring
                together attentive listening,
                evidence-informed treatment and
                personalised{" "}
                <strong className="font-[600] text-[#245c48]">
                  sports medicine and orthopaedic
                  rehabilitation
                </strong>{" "}
                to help you move with greater
                confidence.
              </p>

            </div>

            {/* ==================================
                CARE PRINCIPLES

                Typography instead of repeated
                homepage icon cards.
            ================================== */}

            <div className="mx-auto mt-2 max-w-[530px]  pt-4 md:mx-0">

              <ul className="flex flex-wrap items-center justify-center gap-x-2 gap-y-2 md:justify-start xl:gap-x-4">

                {principles.map((principle) => (
                  <li
                    key={principle.label}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#dce8e1] bg-[#edf4ef] px-3 py-1.5"
                  >
                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-1.5 shrink-0 rounded-full ${principle.color}`}
                    />

                    <span className="text-[11px] font-medium tracking-[-0.01em] text-[#365b4d] sm:text-[12px]">
                      {principle.label}
                    </span>
                  </li>
                ))}

              </ul>

            </div>

            {/* ==================================
                SUBTLE NAVIGATION

                Not another large promotional CTA.
            ================================== */}

            <div className="mt-7 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 sm:mt-8 md:justify-start">

              <Link
                href="#our-story"
                className="group inline-flex min-h-11 items-center gap-3 rounded-full text-sm font-medium text-[#123f34] transition-colors hover:text-[#0788ba] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0788ba]"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#123f34] text-white transition-colors duration-300 group-hover:bg-[#0788ba]">

                  <ArrowDown
                    aria-hidden="true"
                    size={18}
                    strokeWidth={1.7}
                    className="transition-transform duration-300 motion-safe:group-hover:translate-y-0.5"
                  />

                </span>

                <span>
                  Discover our story
                </span>

              </Link>

              <Link
                href="#our-gallery"
                className="group inline-flex min-h-11 items-center gap-1.5 text-[13px] font-medium text-[#527063] transition-colors hover:text-[#0788ba] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0788ba]"
              >
                Our journey

                <ArrowUpRight
                  aria-hidden="true"
                  size={14}
                  strokeWidth={1.7}
                  className="transition-transform duration-300 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
                />
              </Link>

            </div>

          </div>

          {/* ====================================
              RIGHT — EDITORIAL PHOTO MOSAIC

              Compact, structured and authentic.
              No floating cards or rotations.
          ==================================== */}

          <figure className="relative mx-auto w-full max-w-[700px] min-w-0 lg:max-w-none">

            <div className="grid h-[310px] grid-cols-[1.12fr_0.88fr] grid-rows-[1fr_0.85fr] gap-2.5 sm:h-[400px] sm:gap-3 lg:h-[390px] xl:h-[430px]">

              {/* =================================
                  LEFT — FEATURE PHOTOGRAPH
              ================================= */}

              <div className="grid min-h-0 grid-rows-[1fr_auto] gap-2.5 sm:gap-3">

                <div className="group relative min-h-0 overflow-hidden rounded-tl-[20px] rounded-tr-[6px] rounded-bl-[6px] rounded-br-[6px] bg-[#e2ebe4] sm:rounded-tl-[28px]">

                  <div className="grid h-full grid-cols-2 gap-1.5">

                    <div className="relative min-h-0 min-w-0 overflow-hidden">

                      <Image
                        src={photographs[0].src}
                        alt="Sports medicine professional at a sporting event"
                        fill
                        preload
                        sizes="(max-width: 640px) 23vw, (max-width: 1023px) 190px, 12vw"
                        className="object-cover object-left-top motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-[1.02]"
                      />

                    </div>

                    <div className="relative min-h-0 min-w-0 overflow-hidden">

                      <Image
                        src="/gallery/G26.jpg"
                        alt="Athletes together at a rehabilitation clinic"
                        fill
                        sizes="(max-width: 640px) 23vw, (max-width: 1023px) 190px, 12vw"
                        className="object-cover object-center motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-[1.02]"
                      />

                    </div>

                  </div>

                </div>

                {/* Integrated editorial signature */}

                <div className="relative overflow-hidden rounded-[6px] bg-[linear-gradient(110deg,#11894C_0%,#078A77_55%,#087FA8_100%)] px-3.5 py-3 sm:px-5 sm:py-4">

                  <div
                    aria-hidden="true"
                    className="absolute inset-y-0 right-0 w-1/2 bg-[linear-gradient(110deg,transparent,rgba(20,157,219,0.13))]"
                  />

                  <div className="relative flex items-center gap-2">

                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#8ddba5]"
                    />

                    <span className="text-[8px] font-medium uppercase tracking-[0.13em] text-[#a8d8c2] sm:text-[10px]">
                      The FitSol journey
                    </span>

                  </div>

                  <p className="relative mt-1.5 text-[11px] font-medium leading-snug text-white sm:text-[14px]">
                    Experience beyond the clinic.
                  </p>

                </div>

              </div>

              {/* =================================
                  TOP RIGHT — CLINIC PHOTOGRAPH
              ================================= */}

              <div className="group relative min-h-0 overflow-hidden rounded-tl-[6px] rounded-tr-[20px] rounded-bl-[6px] rounded-br-[6px] bg-[#e2ebe4] sm:rounded-tr-[28px]">

                <Image
                  src={photographs[1].src}
                  alt={photographs[1].alt}
                  fill
                  sizes="(max-width: 640px) 42vw, (max-width: 1023px) 300px, 23vw"
                  className={`object-cover ${photographs[1].className} motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-[1.035]`}
                />

              </div>

              {/* =================================
                  BOTTOM LEFT — SPORTING MOMENT
              ================================= */}

              <div className="group relative min-h-0 overflow-hidden rounded-tl-[6px] rounded-tr-[6px] rounded-bl-[20px] rounded-br-[6px] bg-[#e2ebe4] sm:rounded-bl-[28px]">

                <Image
                  src={photographs[3].src}
                  alt={photographs[3].alt}
                  fill
                  sizes="(max-width: 640px) 52vw, (max-width: 1023px) 360px, 28vw"
                  className={`object-cover ${photographs[3].className} motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-[1.035]`}
                />

              </div>

              {/* =================================
                  BOTTOM RIGHT — ACHIEVEMENT
              ================================= */}

              <div className="group relative min-h-0 overflow-hidden rounded-tl-[6px] rounded-tr-[6px] rounded-bl-[6px] rounded-br-[20px] bg-[#e2ebe4] sm:rounded-br-[28px]">

                <Image
                  src={photographs[2].src}
                  alt={photographs[2].alt}
                  fill
                  sizes="(max-width: 640px) 42vw, (max-width: 1023px) 300px, 23vw"
                  className={`object-cover ${photographs[2].className} motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-[1.035]`}
                />

              </div>

            </div>

            {/* ==================================
                EDITORIAL CAPTION
            ================================== */}

            <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-[#cbdad0]/70 pt-3">

              <div className="flex items-center gap-2">

                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[#16964f]"
                />

                <span className="text-[9px] font-medium uppercase tracking-[0.13em] text-[#53796a] sm:text-[10px]">
                  Real moments. Real connections.
                </span>

              </div>

              <span className="inline-flex items-center gap-1.5 text-[11px] text-[#63796e]">

                <MapPin
                  aria-hidden="true"
                  size={13}
                  strokeWidth={1.7}
                  className="text-[#0788ba]"
                />

                New Delhi, India

              </span>

            </figcaption>

          </figure>

        </div>

      </div>

    </section>
  );
}
