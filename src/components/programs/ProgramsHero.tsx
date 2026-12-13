
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  ArrowDown,
  Apple,
  Activity,
  HeartPulse,
  Sprout,
} from "lucide-react";

/* =========================================
   PROGRAM DATA
========================================= */

const programs = [
  {
    id: "01",
    title: "Medical Nutrition",
    word: "Nourish",
    image: "/programs/nutrition.png",
    href: "/programs/medical-nutrition",
    color: "#16A34A",
    position: "50% 45%",
    icon: Apple,
  },
  {
    id: "02",
    title: "Medical Exercise",
    word: "Move",
    image: "/programs/exercise.png",
    href: "/programs/medical-exercise",
    color: "#149DDB",
    position: "50% 45%",
    icon: Activity,
  },
  {
    id: "03",
    title: "Lifestyle Counselling",
    word: "Balance",
    image: "/programs/lifestyle.png",
    href: "/programs/lifestyle-counselling",
    color: "#089B92",
    position: "50% 45%",
    icon: HeartPulse,
  },
  {
    id: "04",
    title: "Geriatric Wellness",
    word: "Thrive",
    image: "/programs/geriatric.png",
    href: "/programs/geriatric-wellness",
    color: "#16A34A",
    position: "50% 40%",
    icon: Sprout,
  },
];

type Program = (typeof programs)[number];

/* =========================================
   PHOTOGRAPHIC PROGRAM TILE
========================================= */

function ProgramTile({
  program,
}: {
  program: Program;
}) {
  const Icon = program.icon;

  return (
    <Link
      href={program.href}
      aria-label={`Explore ${program.title}`}
      className="
        group relative isolate block
        min-w-0 overflow-hidden
        rounded-[16px] bg-[#10475d]
        shadow-[0_8px_24px_rgba(16,71,93,0.10)]
        transition-all duration-500
        hover:shadow-[0_12px_30px_rgba(16,71,93,0.20)]
        focus-visible:outline
        focus-visible:outline-2
        focus-visible:outline-offset-4
        focus-visible:outline-[#087f91]
        sm:rounded-[20px]
      "
    >
      {/* Main photograph */}

      <Image
        src={program.image}
        alt={program.title}
        fill
        sizes="
          (max-width: 767px) 45vw,
          (max-width: 1023px) 25vw,
          28vw
        "
        className="
          object-cover
          transition-transform duration-700
          motion-safe:group-hover:scale-[1.07]
          motion-reduce:transition-none
        "
        style={{
          objectPosition: program.position,
        }}
      />

      {/* Cinematic gradient */}

      <div
        aria-hidden="true"
        className="
          absolute inset-0
          bg-gradient-to-t
          from-[#041e25]/95
          via-[#041e25]/20
          to-[#041e25]/5
        "
      />

      {/* Brand colour overlay */}

      <div
        aria-hidden="true"
        className="
          absolute inset-0 opacity-[0.08]
          transition-opacity duration-500
          group-hover:opacity-25
        "
        style={{
          backgroundColor: program.color,
        }}
      />

      {/* Top controls */}

      <div className="
        absolute inset-x-3 top-3
        flex items-center justify-between
        sm:inset-x-4 sm:top-4
      ">
        <span className="
          rounded-full border border-white/25
          bg-black/15 px-2.5 py-1
          text-[10px] font-medium
          tracking-wider text-white
          backdrop-blur-md
        ">
          {program.id}
        </span>

        <span className="
          flex h-8 w-8 items-center
          justify-center rounded-full
          border border-white/30
          bg-white/10 text-white
          backdrop-blur-md
          transition-all duration-300
          group-hover:rotate-6
          group-hover:bg-white
          group-hover:text-[#10475d]
          lg:h-9 lg:w-9
        ">
          <ArrowUpRight
            size={16}
            strokeWidth={1.7}
          />
        </span>
      </div>

      {/* Bottom content */}

      <div className="
        absolute inset-x-3 bottom-3
        sm:inset-x-4 sm:bottom-4
        lg:inset-x-5
      ">
        <div className="mb-1 flex items-center gap-2">
          <Icon
            size={13}
            strokeWidth={1.8}
            className="shrink-0 text-[#b8f4d2]"
          />

          <span className="
            text-[9px] font-medium
            uppercase leading-tight
            tracking-[0.12em] text-white/90
            lg:text-[10px]
          ">
            {program.title}
          </span>
        </div>

        <h2 className="
          text-[25px] font-medium
          leading-none tracking-[-0.045em]
          text-white
          sm:text-[28px]
          lg:text-[34px]
          xl:text-[38px]
        ">
          {program.word}
          <span className="text-[#86efac]">.</span>
        </h2>
      </div>

      {/* Bottom signature accent */}

      <div
        aria-hidden="true"
        className="
          absolute inset-x-4 bottom-0
          h-[2px] opacity-80
          transition-all duration-500
          group-hover:inset-x-0
        "
        style={{
          backgroundColor: program.color,
        }}
      />
    </Link>
  );
}

/* =========================================
   MAIN WELLNESS HERO
========================================= */

export default function ProgramsHero() {
  return (
    <section
      id="wellness-hero"
      aria-labelledby="wellness-heading"
      className="
        relative isolate overflow-hidden
        bg-[#f4f6f0]
      "
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        {/* =====================================
            BACKGROUND ARTWORK
        ====================================== */}
  
        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute
            inset-0
            bg-[linear-gradient(115deg,#e9f4f8_0%,#f4f6f0_45%,#e4f1e6_100%)]
          "
        />
  
        {/* Blue ambient lighting */}
  
        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute
            -left-32 -top-40
            h-[420px] w-[420px]
            rounded-full bg-[#149ddb]/10
            blur-[100px]
          "
        />
  
        {/* Green ambient lighting */}
  
        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute
            -right-32 -top-24
            h-[480px] w-[480px]
            rounded-full bg-[#16a34a]/10
            blur-[100px]
          "
        />
  
        {/* Subtle organic contour lines */}
  
        <svg
          aria-hidden="true"
          viewBox="0 0 600 600"
          fill="none"
          className="
            pointer-events-none absolute
            -right-[160px] -top-[200px]
            h-[650px] w-[650px]
            opacity-[0.12]
          "
        >
          {Array.from({ length: 7 }, (_, index) => (
            <ellipse
              key={index}
              cx="300"
              cy="300"
              rx={110 + index * 30}
              ry={150 + index * 28}
              transform="rotate(-35 300 300)"
              stroke="#089B92"
              strokeWidth="0.8"
            />
          ))}
        </svg>

        {/* Smooth transition into wellness philosophy */}
        
        <div
        aria-hidden="true"
        className="
        pointer-events-none absolute
        inset-x-0 bottom-0
        h-[100px]
        sm:h-[130px]
        lg:h-[160px]
        bg-[linear-gradient(to_bottom,rgba(245,243,235,0)_0%,#f5f3eb_100%)]
        "
        />
      </div>

      {/* =====================================
          SHARED FITSOL CONTAINER
      ====================================== */}

      <div className="
        relative z-10
        mx-auto w-full max-w-[1600px]
        px-5 sm:px-10 lg:px-16 xl:px-[6%]
        pb-4 pt-4 sm:pb-5 sm:pt-5
      ">

        {/* BREADCRUMB */}

        <nav
          aria-label="Breadcrumb"
          className="
            flex flex-wrap items-center
            gap-2 text-[11px]
            text-[#647f79]
          "
        >
          <Link
            href="/"
            className="
              transition-colors
              hover:text-[#087f91]
            "
          >
            Home
          </Link>

          <span aria-hidden="true">/</span>

          <span
            aria-current="page"
            className="font-medium text-[#10475d]"
          >
            Wellness Programs
          </span>
        </nav>

        {/* ===================================
            MAIN TWO-COLUMN LAYOUT
        ==================================== */}

        <div className="
          grid grid-cols-1 items-center
          gap-6 py-6
          md:grid-cols-[0.85fr_1.15fr]
          md:gap-7 md:py-5
          lg:grid-cols-[0.9fr_1.1fr]
          lg:gap-12 lg:py-6
          xl:gap-16
        ">

          {/* =================================
              LEFT — EDITORIAL CONTENT
          ================================== */}

          <div className="relative min-w-0">

            {/* Eyebrow */}

            <div className="
              mb-4 flex items-center gap-3
            ">
              <span className="
                h-[2px] w-8 shrink-0
                bg-gradient-to-r
                from-[#149ddb] to-[#16a34a]
              " />

              <span className="
                text-[10px] font-semibold
                uppercase tracking-[0.18em]
                text-[#087f91]
              ">
                Health beyond recovery
              </span>
            </div>

            {/* Main heading */}

            <h1
              id="wellness-heading"
              className="
                text-[46px] font-medium
                leading-[1.02]
                tracking-[-0.055em]
                text-[#10475d]
                sm:text-[56px]
                md:text-[46px]
                lg:text-[60px]
                xl:text-[70px]
                2xl:text-[76px]
              "
            >
              Live well.

              <span className="
                mt-1 block
                bg-gradient-to-r
                from-[#149ddb]
                via-[#089b92]
                to-[#16a34a]
                bg-clip-text pb-2
                font-serif font-normal
                italic text-transparent
              ">
                Every day.
              </span>
            </h1>

            {/* Supporting content */}

            <p className="
              mt-3 max-w-[490px]
              text-[14px] leading-[1.8]
              text-[#52726f]
              lg:mt-4 lg:text-[15px]
            ">
              Discover FitSol&apos;s Health &amp;
              Wellness Programs in Delhi.
              A personalised approach to nutrition,
              exercise, lifestyle and healthy ageing.
            </p>

            {/* CTA buttons */}

            <div className="
              mt-5 flex flex-wrap items-center
              gap-x-5 gap-y-3 lg:mt-6
            ">
              <Link
                href="#wellness-programs"
                className="
                  group inline-flex min-h-[45px]
                  items-center justify-center gap-4
                  rounded-full
                  bg-[linear-gradient(135deg,#10475d,#087f91)]
                  px-5 py-3
                  text-[12px] font-medium
                  text-white
                  shadow-[0_6px_20px_rgba(16,71,93,0.15)]
                  transition-shadow
                  hover:shadow-[0_8px_24px_rgba(16,71,93,0.28)]
                  focus-visible:outline
                  focus-visible:outline-2
                  focus-visible:outline-offset-4
                  focus-visible:outline-[#087f91]
                  lg:px-6 lg:text-[13px]
                "
              >
                Explore programs

                <ArrowDown
                  size={15}
                  className="
                    transition-transform
                    group-hover:translate-y-0.5
                  "
                />
              </Link>

              <Link
                href="/contact"
                className="
                  group inline-flex items-center
                  gap-1.5 text-[12px]
                  font-medium text-[#087f91]
                  transition-colors
                  hover:text-[#10475d]
                  lg:text-[13px]
                "
              >
                Talk to our team

                <ArrowUpRight
                  size={14}
                  className="
                    transition-transform
                    group-hover:-translate-y-0.5
                    group-hover:translate-x-0.5
                  "
                />
              </Link>
            </div>

            {/* Compact programme count */}

            <div className="
              mt-5 flex items-center gap-4
              border-t border-[#10475d]/10
              pt-4 lg:mt-6
            ">
              <span className="
                bg-gradient-to-br
                from-[#149ddb] to-[#16a34a]
                bg-clip-text
                text-[42px] font-medium
                leading-none tracking-[-0.07em]
                text-transparent
                lg:text-[48px]
              ">
                04
              </span>

              <div className="
                h-8 w-px bg-[#10475d]/15
              " />

              <div>
                <p className="
                  text-[12px] font-medium
                  text-[#10475d]
                  lg:text-[13px]
                ">
                  Specialised wellness programs
                </p>

                <p className="
                  mt-1 text-[11px]
                  text-[#647f79]
                ">
                  One holistic approach. One focus.
                </p>
              </div>
            </div>
          </div>

          {/* =================================
              RIGHT — COMPACT PHOTO MOSAIC
          ================================== */}

          <div className="relative min-w-0">

            {/* Ambient depth behind photographs */}

            <div
              aria-hidden="true"
              className="
                pointer-events-none absolute
                inset-8 rounded-full
                bg-[#089b92]/15 blur-[65px]
              "
            />

            {/* 
              Compact responsive grid.
              Images scale with screen width.
            */}

            <div className="
              relative grid grid-cols-2
              grid-rows-2 gap-2.5
              h-[300px]
              sm:h-[340px] sm:gap-3
              md:h-[320px]
              lg:h-[350px]
              xl:h-[380px]
              2xl:h-[400px]
            ">
              {programs.map((program) => (
                <ProgramTile
                  key={program.id}
                  program={program}
                />
              ))}
            </div>

            {/* Small photographic annotation */}

            <div className="
              mt-2.5 flex items-center
              justify-end gap-2
            ">
              <span className="
                h-px w-5 bg-[#087f91]/40
              " />

              <span className="
                text-[9px] font-medium
                uppercase tracking-[0.14em]
                text-[#647f79]
              ">
                Wellness at every stage of life
              </span>
            </div>
          </div>
        </div>

        {/* ===================================
            MINIMAL BOTTOM BRAND STRIP
        ==================================== */}

        <div className="
          flex flex-wrap items-center
          justify-between gap-x-5 gap-y-3
          border-t border-[#10475d]/10
          py-3
        ">

          {/* Brand philosophy */}

          <div className="
            flex items-center gap-2.5
          ">
            <span className="
              relative flex h-2 w-2
              shrink-0
            ">
              <span className="
                absolute inline-flex
                h-full w-full rounded-full
                bg-[#16a34a]/25
                motion-safe:animate-ping
              " />

              <span className="
                relative inline-flex
                h-2 w-2 rounded-full
                bg-[#16a34a]
              " />
            </span>

            <p className="
              text-[11px] font-medium
              text-[#52726f]
            ">
              Medical expertise.
              Compassionate care.
            </p>
          </div>

          {/* Compact wellness navigation */}

          <div className="
            flex flex-wrap items-center
            gap-x-4 gap-y-2 lg:gap-x-6
          ">
            {programs.map((program) => {
              const Icon = program.icon;

              return (
                <Link
                  key={program.id}
                  href={program.href}
                  aria-label={`Explore ${program.title}`}
                  className="
                    group inline-flex
                    items-center gap-1.5
                    text-[11px] font-medium
                    text-[#52726f]
                    transition-colors
                    hover:text-[#10475d]
                  "
                >
                  <Icon
                    size={14}
                    strokeWidth={1.7}
                    style={{
                      color: program.color,
                    }}
                    className="
                      transition-transform
                      group-hover:scale-110
                    "
                  />

                  {program.word}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
      
    </section>
  );
}
