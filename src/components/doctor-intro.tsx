
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  ArrowRight,
  CalendarDays,
  GraduationCap,
  MapPin,
  Trophy,
  UsersRound,
  ShieldCheck,
  Award,
} from "lucide-react";

const achievements = [
  {
    icon: Trophy,
    title: "AFC / FIFA",
    description: "Certified Team Physician",
  },
  {
    icon: UsersRound,
    title: "National Team",
    description: "Sports Medicine Experience",
  },
  {
    icon: ShieldCheck,
    title: "Delhi Dynamos FC",
    description: "Former Medical Staff",
  },
  {
    icon: Award,
    title: "Hockey India",
    description: "Professional Recognition",
  },
];

export default function DrTarunSection() {
  return (
    <section
      id="about-specialist"
      aria-labelledby="specialist-heading"
      className="
        relative isolate 
        bg-[#f5f7f2]
        pt-12 pb-[160px]
        sm:pt-14
        sm:pb-[144px]
        lg:pt-16
        xl:pt-20
        xl:pb-24
        scroll-mt-24
      "
    >
      {/* ==========================================
          SEAMLESS BACKGROUND
      ========================================== */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute inset-0 -z-10
          bg-[linear-gradient(180deg,#f5f7f2_0%,#f7f9f5_45%,#edf4ef_100%)]
        "
      />

      {/* Soft ambient lighting behind portrait */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute -z-10
          left-[35%] top-[35%]
          h-[300px] w-[300px]
          -translate-x-1/2
          rounded-full bg-[#b5d8bd]/25
          blur-[110px]
        "
      />

      {/* ==========================================
          SHARED WEBSITE WIDTH
      ========================================== */}

      <div
        className="
          mx-auto w-full max-w-[1800px]
          px-5 sm:px-8 lg:px-[6.3%]
        "
      >
        {/* ==========================================
            SECTION LABEL
        ========================================== */}

        <div
          className="
            mb-7 flex items-center gap-3
            sm:mb-9 xl:mb-2
          "
        >
          <span
            aria-hidden="true"
            className="
              h-[2px] w-7 shrink-0
              rounded-full bg-[#0789cf]
            "
          />

          <span
            className="
              text-[10px] font-semibold
              uppercase tracking-[0.18em]
              text-[#285b4b]
              sm:text-[11px]
            "
          >
            Meet your specialist
          </span>
        </div>

        {/* ==========================================
            MAIN EDITORIAL GRID
        ========================================== */}

        <div
          className="
            grid items-center
            gap-y-7
            md:grid-cols-[0.85fr_1.15fr]
            md:gap-x-9
            lg:gap-x-12
            xl:grid-cols-[0.8fr_1.05fr_1.45fr]
            xl:gap-x-8
            2xl:gap-x-10
          "
        >
          {/* ========================================
              LEFT EDITORIAL STATEMENT
          ======================================== */}

          <div
            className="
              relative min-w-0
              md:col-span-2
              xl:col-span-1
              xl:pr-2
            "
          >
            <p
              className="
                text-[clamp(1.85rem,2.65vw,2.8rem)]
                font-medium
                leading-[1.2]
                tracking-[-0.045em]
                text-[#123e35]
              "
            >
              <span className="xl:block">
                From injury.
              </span>{" "}

              <span
                className="
                  font-serif font-normal italic
                  text-[#0789cf]
                  xl:block
                "
              >
                Back to what matters.
              </span>
            </p>

            {/* Editorial accent */}

            <svg
              aria-hidden="true"
              viewBox="0 0 180 28"
              fill="none"
              className="
                mt-4 hidden h-7 w-[125px]
                xl:block
              "
            >
              <path
                d="M2 25C49 3 112 -3 178 10C112 2 50 10 2 25Z"
                fill="#0789cf"
              />
            </svg>

            <p
              className="
                mt-4 max-w-[250px]
                text-[14px] leading-[1.8]
                text-[#65776c]
                hidden xl:block
              "
            >
              Thoughtful, personalised care to
              help you move forward after injury.
            </p>
          </div>

          {/* ========================================
              DOCTOR PORTRAIT
          ======================================== */}

          <div
            className="
              relative mx-auto w-full
              max-w-[360px]
              sm:max-w-[400px]
              md:max-w-none
            "
          >
            <div
              className="
                relative isolate mx-auto
                aspect-[0.88]
                w-full max-w-[430px]
              "
            >
              {/* Soft grounded shadow */}

              <div
                aria-hidden="true"
                className="
                  absolute inset-x-[12%]
                  bottom-[2%] h-[25%]
                  rounded-full
                  bg-[#165c43]/20
                  blur-[35px]
                "
              />

              {/* Rear sage panel */}

              <div
                aria-hidden="true"
                className="
                  absolute inset-x-[8%]
                  top-[10%] bottom-[5%]
                  rotate-[6deg]
                  rounded-[24px]
                  bg-[linear-gradient(145deg,#d9e8ca,#b4d6a7)]
                  sm:rounded-[30px]
                "
              />

              {/* Front forest-green panel */}

              <div
                aria-hidden="true"
                className="
                  absolute inset-x-[7%]
                  top-[5%] bottom-[5%]
                  -rotate-[5deg]
                  overflow-hidden
                  rounded-[24px]
                  bg-[linear-gradient(145deg,#103e34_0%,#0c4d40_55%,#17684f_100%)]
                  shadow-[0_15px_35px_rgba(16,62,52,0.10)]
                  sm:rounded-[30px]
                "
              >
                {/* Controlled lighting */}

                <div
                  className="
                    absolute inset-0
                    bg-[radial-gradient(ellipse_at_85%_90%,rgba(105,193,135,0.20),transparent_65%)]
                  "
                />

                {/* Minimal curved-line artwork */}

                <svg
                  viewBox="0 0 400 460"
                  fill="none"
                  preserveAspectRatio="xMidYMid slice"
                  className="
                    absolute inset-0 h-full w-full
                  "
                >
                  {[135, 170, 205].map((radius) => (
                    <circle
                      key={radius}
                      cx="280"
                      cy="420"
                      r={radius}
                      stroke="#c6e5cf"
                      strokeOpacity="0.12"
                      strokeWidth="1"
                    />
                  ))}
                </svg>

                {/* Subtle brand watermark */}

                <span
                  className="
                    absolute -bottom-2 left-2
                    select-none
                    text-[clamp(5rem,9vw,8rem)]
                    font-bold leading-none
                    tracking-[-0.08em]
                    text-white/[0.045]
                  "
                >
                  FitSol.
                </span>

                {/* Minimal signature */}

                <div
                  className="
                    absolute left-[7%] top-[13%]
                    -rotate-2
                  "
                >
                  <p
                    className="
                      font-serif italic
                      text-[clamp(0.9rem,1.2vw,1.15rem)]
                      leading-[1.2]
                      text-[#e1f0dc]/90 
                    "
                  >
                    Dr. Tarun
                    <br />
                    Sachdeva
                  </p>

                  <svg
                    viewBox="0 0 100 14"
                    fill="none"
                    className="mt-1 w-[75px]"
                  >
                    <path
                      d="M2 12Q50 0 98 4"
                      stroke="#d0e9cb"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              </div>

              {/* Doctor image - remains upright */}

              <div
                className="
                  absolute inset-x-0
                  top-0 bottom-[2%]
                  z-10
                "
              >
                <Image
                  src="/Dr.Tarun.png"
                  alt="Dr. Tarun Sachdeva, sports medicine and rehabilitation specialist at FitSol Clinic in New Delhi"
                  fill
                  sizes="
                    (max-width: 767px) 90vw,
                    (max-width: 1279px) 40vw,
                    28vw
                  "
                  className="
                    object-contain object-bottom
                  "
                />
              </div>
            </div>
          </div>

          {/* ========================================
              PROFESSIONAL PROFILE
          ======================================== */}

          <div className="relative min-w-0">
            {/* Small professional identifier */}

            <p
              className="
                mb-3
                text-[10px] font-semibold
                uppercase tracking-[0.16em]
                text-[#527c68]
                sm:text-[11px]
              "
            >
              Founder
              <span className="mx-2 text-[#90b29c]">
                /
              </span>
              FitSol Clinic
            </p>

            {/* Primary heading */}

            <h2
              id="specialist-heading"
              className="
                text-[clamp(2rem,3.1vw,3.3rem)]
                font-[700]
                leading-[1.12]
                tracking-[-0.05em]
                text-[#103e34]
              "
            >
              Dr. Tarun Sachdeva
              <span className="text-[#16925c]">
                .
              </span>
            </h2>

            {/* Medical speciality */}

            <p
              className="
                mt-3
                text-[clamp(1rem,1.3vw,1rem)]
                font-semibold
                leading-[1.5]
                tracking-[-0.015em]
                text-[#0789cf]/90
              "
            >
              Sports Medicine &amp; Rehabilitation
              Specialist
            </p>

            {/* Qualifications - clean inline layout */}

            <div
              className="
                mt-3 flex items-start gap-2.5
                text-[12px] leading-[1.7]
                text-[#64766b]
                sm:text-[13px]
              "
            >
              <GraduationCap
                aria-hidden="true"
                className="
                  mt-0.5 h-[19px] w-[19px]
                  shrink-0 text-[#168c5e]
                "
                strokeWidth={1.7}
              />

              <p>
                MBBS
                <span className="mx-2 text-[#90ad9c]">
                  •
                </span>
                Postgraduate Diploma in Sports Medicine
              </p>
            </div>

            {/* Editorial divider */}

            <div
              aria-hidden="true"
              className="
                my-5 h-px
                bg-gradient-to-r
                from-[#ccdcd0] to-transparent
              "
            />

            {/* SEO-friendly professional biography */}

            <div
              className="
                space-y-3
                text-[14px] leading-[1.85]
                text-[#53675b]
                sm:text-[15px]
              "
            >
              <p>
                Every recovery has its own starting point.
                Dr. Tarun Sachdeva specialises in{" "}
                <strong
                  className="
                    font-medium text-[#244f40]
                  "
                >
                  sports injury management,
                  orthopaedic rehabilitation and
                  musculoskeletal pain management.
                </strong>{" "}
                His approach focuses on restoring
                movement, rebuilding strength and
                supporting a safe return to activity.
              </p>

              <p>
                At FitSol Clinic in New Delhi, his
                personalised{" "}
                <Link
                  href="/wellness-program"
                  className="
                    font-medium text-[#16815a]
                    underline decoration-[#16815a]/30
                    underline-offset-4
                    transition-colors
                    hover:text-[#103e34]
                  "
                >
                  sports medicine and rehabilitation care
                </Link>{" "}
                supports each step—from athletes returning
                to sport to individuals recovering from
                injury or managing joint and muscle pain.
              </p>
            </div>

            {/* Local SEO and clinic location */}

            <div
              className="
                mt-4 flex items-center gap-2
                text-[12px] font-medium
                text-[#52725f]
                sm:text-[13px]
              "
            >
              <MapPin
                aria-hidden="true"
                className="
                  h-4 w-4 shrink-0
                  text-[#0789cf]
                "
                strokeWidth={1.8}
              />

              <span>
                Panchsheel Enclave, New Delhi
              </span>
            </div>

            {/* ======================================
                PROFILE ACTIONS
            ====================================== */}

            <div
              className="
                mt-6 flex flex-col gap-3
                sm:flex-row sm:flex-wrap
                sm:items-center
              "
            >
              {/* Primary profile button */}

              <Link
                href="/about"
                className="
                  group inline-flex min-h-[46px]
                  items-center justify-center gap-4
                  rounded-[10px]
                  bg-[linear-gradient(110deg,#168c5e_0%,#087fae_100%)]
                  px-5 py-3
                  text-[13px] font-semibold
                  text-white
                  shadow-[0_6px_18px_rgba(8,127,174,0.14)]
                  transition-all duration-300
                  hover:shadow-[0_8px_22px_rgba(8,127,174,0.24)]
                  motion-safe:hover:-translate-y-0.5
                  focus-visible:outline
                  focus-visible:outline-2
                  focus-visible:outline-offset-4
                  focus-visible:outline-[#0789cf]
                "
              >
                View Full Profile

                <ArrowRight
                  aria-hidden="true"
                  className="
                    h-4 w-4 shrink-0
                    transition-transform duration-300
                    motion-safe:group-hover:translate-x-1
                  "
                />
              </Link>

              {/* Secondary text action */}

              <Link
                href="/contact"
                className="
                  group inline-flex min-h-[46px]
                  items-center justify-center
                  gap-2.5 rounded-[10px]
                  border border-[#c8dfe8]
                  px-4 py-3
                  text-[13px] font-semibold
                  text-[#205c48]
                  transition-colors duration-300
                  hover:border-[#0789cf]
                  hover:bg-[#eef8fb]
                  sm:border-transparent
                  sm:px-2
                  focus-visible:outline
                  focus-visible:outline-2
                  focus-visible:outline-offset-4
                  focus-visible:outline-[#0789cf]
                "
              >
                <CalendarDays
                  aria-hidden="true"
                  className="
                    h-4 w-4 shrink-0
                    text-[#0789cf]
                  "
                  strokeWidth={1.8}
                />

                Book a Consultation

                <ArrowUpRight
                  aria-hidden="true"
                  className="
                    h-3.5 w-3.5 shrink-0
                    transition-transform duration-300
                    motion-safe:group-hover:translate-x-0.5
                    motion-safe:group-hover:-translate-y-0.5
                  "
                />
              </Link>
            </div>
          </div>
        </div>

        {/* ==========================================
            PROFESSIONAL RECOGNITION
        ========================================== */}

        <div
          className="
            absolute bottom-0 left-1/2 z-10
            w-full max-w-[1800px]
            -translate-x-1/2 translate-y-1/2
            px-5 sm:px-8 lg:px-[6.3%]
          "
        >

          {/* Compact professional credentials strip */}

          <div
            className="
              relative isolate overflow-hidden
              rounded-[12px]
              bg-[#103e34]
              sm:rounded-[14px]
            "
          >
            {/* Very subtle gradient */}

            <div
              aria-hidden="true"
              className="
                pointer-events-none
                absolute inset-0 -z-10
                bg-[linear-gradient(110deg,#103e34_0%,#164b3d_50%,#103e34_100%)]
              "
            />

            <ul
              aria-label="Professional experience and recognition"
              className="
                grid grid-cols-2
                px-2 py-2
                sm:px-4 sm:py-3
                xl:grid-cols-4
                xl:px-2 xl:py-5
              "
            >
              {achievements.map((item, index) => {
                const Icon = item.icon;

                return (
                  <li
                    key={item.title}
                    className={`
                      flex min-w-0
                      items-start gap-2.5
                      px-3 py-4
                      sm:items-center
                      sm:gap-4 sm:px-5
                      xl:px-4 xl:py-1
                      2xl:px-6

                      ${
                        index % 2 === 1
                          ? "border-l border-white/15"
                          : ""
                      }

                      ${
                        index >= 2
                          ? "border-t border-white/15 xl:border-t-0"
                          : ""
                      }

                      ${
                        index === 2
                          ? "xl:border-l xl:border-white/15"
                          : ""
                      }
                    `}
                  >
                    {/* Unboxed professional icons */}

                    <Icon
                      aria-hidden="true"
                      className="
                        mt-0.5 h-6 w-6
                        shrink-0
                        text-[#cce59b]
                        sm:mt-0 sm:h-8 sm:w-8
                      "
                      strokeWidth={1.5}
                    />

                    {/* Credential information */}

                    <div className="min-w-0">
                      <p
                        className="
                          text-[12px]
                          font-semibold
                          leading-snug
                          text-[#f1f7f1]
                          sm:text-[14px]
                          2xl:text-[15px]
                        "
                      >
                        {item.title}
                      </p>

                      <p
                        className="
                          mt-1 text-[10px]
                          leading-[1.6]
                          text-[#b7d5c7]
                          sm:text-[12px]
                        "
                      >
                        {item.description}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
