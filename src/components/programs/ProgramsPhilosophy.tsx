
import Link from "next/link";
import {
  ArrowUpRight,
  Fingerprint,
  HeartPulse,
  Sprout,
  MapPin,
} from "lucide-react";

/* =========================================
   WELLNESS PRINCIPLES
========================================= */


const principles = [
  {
    number: "01",
    title: "Personalised wellness care",
    description:
      "An individual approach to health and wellness that considers your medical needs, lifestyle goals and physical abilities.",
    icon: Fingerprint,
    color: "#8cdbb3",
  },
  {
    number: "02",
    title: "Integrated preventive healthcare",
    description:
      "Connecting medical nutrition, therapeutic exercise and lifestyle management to support overall health and well-being.",
    icon: HeartPulse,
    color: "#83d7e8",
  },
  {
    number: "03",
    title: "Long-term health & healthy ageing",
    description:
      "Supporting mobility, functional independence and sustainable healthy habits through every stage of life.",
    icon: Sprout,
    color: "#b6dfa0",
  },
];


/* =========================================
   LUMINOUS BOTANICAL SCULPTURE
========================================= */

function WellnessSculpture() {
  const petals = [
    {
      id: "dark-wellness-green",
      rotation: 0,
      colors: ["#c3f4ba", "#41bb80", "#135d48"],
    },
    {
      id: "dark-wellness-teal",
      rotation: 90,
      colors: ["#b0f4e7", "#35bcb0", "#135968"],
    },
    {
      id: "dark-wellness-sage",
      rotation: 180,
      colors: ["#d7efad", "#80b75b", "#3a7445"],
    },
    {
      id: "dark-wellness-blue",
      rotation: 270,
      colors: ["#b5e8ff", "#3aa6d4", "#14577c"],
    },
  ];

  return (
    <div
      className="
        group relative isolate mx-auto
        w-full max-w-[290px]
        sm:max-w-[330px]
        md:max-w-[350px]
        lg:max-w-[360px]
        xl:max-w-[410px]
      "
    >
      <svg
        viewBox="0 0 400 390"
        role="img"
        aria-label="Four interconnected botanical forms representing whole-person wellness"
        className="h-auto w-full overflow-visible"
      >
        <defs>
          {/* Dimensional petal gradients */}

          {petals.map((petal) => (
            <linearGradient
              key={petal.id}
              id={petal.id}
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop
                offset="0%"
                stopColor={petal.colors[0]}
              />

              <stop
                offset="42%"
                stopColor={petal.colors[1]}
              />

              <stop
                offset="100%"
                stopColor={petal.colors[2]}
              />
            </linearGradient>
          ))}

          {/* Luminous ambient halo */}

          <radialGradient id="dark-wellness-halo">
            <stop
              offset="0%"
              stopColor="#53d5a2"
              stopOpacity="0.28"
            />

            <stop
              offset="60%"
              stopColor="#34b9a3"
              stopOpacity="0.1"
            />

            <stop
              offset="100%"
              stopColor="#34b9a3"
              stopOpacity="0"
            />
          </radialGradient>

          {/* Central glass medallion */}

          <radialGradient id="dark-wellness-centre">
            <stop
              offset="0%"
              stopColor="#326e60"
            />

            <stop
              offset="100%"
              stopColor="#092c36"
            />
          </radialGradient>

          {/* Surface reflection */}

          <linearGradient
            id="dark-wellness-reflection"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop
              offset="0%"
              stopColor="#ffffff"
              stopOpacity="0.65"
            />

            <stop
              offset="100%"
              stopColor="#ffffff"
              stopOpacity="0"
            />
          </linearGradient>

          {/* Dimensional shadow */}

          <filter
            id="dark-wellness-shadow"
            x="-50%"
            y="-50%"
            width="200%"
            height="200%"
          >
            <feDropShadow
              dx="0"
              dy="9"
              stdDeviation="9"
              floodColor="#001a22"
              floodOpacity="0.45"
            />
          </filter>

          {/* Soft light around the sculpture */}

          <filter
            id="dark-wellness-glow"
            x="-50%"
            y="-50%"
            width="200%"
            height="200%"
          >
            <feGaussianBlur stdDeviation="12" />
          </filter>
        </defs>

        {/* =================================
            AMBIENT ILLUMINATION
        ================================== */}

        <circle
          cx="200"
          cy="190"
          r="190"
          fill="url(#dark-wellness-halo)"
        />

        <circle
          cx="200"
          cy="190"
          r="92"
          fill="#38c5a0"
          opacity="0.09"
          filter="url(#dark-wellness-glow)"
        />

        {/* =================================
            ORBITAL ARCHITECTURE
        ================================== */}

        {[143, 157, 174].map((radius, index) => (
          <circle
            key={radius}
            cx="200"
            cy="190"
            r={radius}
            fill="none"
            stroke="#a2dfc4"
            strokeWidth="0.7"
            strokeOpacity={index === 2 ? 0.3 : 0.16}
            strokeDasharray={
              index === 2 ? "2 6" : undefined
            }
          />
        ))}

        <ellipse
          cx="200"
          cy="190"
          rx="177"
          ry="90"
          transform="rotate(-35 200 190)"
          fill="none"
          stroke="#8cdbb3"
          strokeOpacity="0.25"
          strokeWidth="0.8"
        />

        <ellipse
          cx="200"
          cy="190"
          rx="177"
          ry="90"
          transform="rotate(35 200 190)"
          fill="none"
          stroke="#83d7e8"
          strokeOpacity="0.13"
          strokeWidth="0.8"
        />

        {/* Orbital registration points */}

        {[
          [200, 16],
          [374, 190],
          [200, 364],
          [26, 190],
        ].map(([x, y], index) => (
          <g key={index}>
            <circle
              cx={x}
              cy={y}
              r="6"
              fill="#8cdbb3"
              opacity="0.12"
            />

            <circle
              cx={x}
              cy={y}
              r="2.4"
              fill="#8cdbb3"
            />
          </g>
        ))}

        {/* =================================
            BOTANICAL SCULPTURE
        ================================== */}

        <g transform="translate(200 190)">
          <g
            className="
              transition-transform
              duration-1000 ease-out
              motion-safe:group-hover:rotate-[8deg]
              motion-reduce:transition-none
            "
          >
            {petals.map((petal) => (
              <g
                key={petal.id}
                transform={`rotate(${petal.rotation})`}
              >
                {/* Main sculptural surface */}

                <path
                  d="
                    M 0 0
                    C -60 12, -125 -35, -112 -83
                    C -102 -122, -65 -139, -31 -117
                    C 9 -92, 25 -43, 0 0
                    Z
                  "
                  fill={`url(#${petal.id})`}
                  stroke="#d5f9e5"
                  strokeOpacity="0.45"
                  strokeWidth="1"
                  filter="url(#dark-wellness-shadow)"
                />

                {/* Folded translucent surface */}

                <path
                  d="
                    M 0 0
                    C -49 -15, -89 -58, -77 -110
                    C -42 -99, -9 -48, 0 0
                    Z
                  "
                  fill="url(#dark-wellness-reflection)"
                  opacity="0.5"
                />

                {/* Organic central vein */}

                <path
                  d="M -3 -4 Q -39 -52 -77 -110"
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth="1.2"
                  strokeOpacity="0.5"
                  strokeLinecap="round"
                />

                {/* Luminous edge highlight */}

                <path
                  d="M -104 -77 Q -95 -117 -64 -124"
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth="2"
                  strokeOpacity="0.55"
                  strokeLinecap="round"
                />

                {/* Fine surface detailing */}

                {[0, 1, 2, 3].map((i) => (
                  <path
                    key={i}
                    d={`
                      M ${-18 - i * 12} ${-26 - i * 17}
                      Q ${-48 - i * 10} ${-24 - i * 17}
                        ${-65 - i * 9} ${-39 - i * 17}
                    `}
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth="0.7"
                    strokeOpacity="0.17"
                  />
                ))}
              </g>
            ))}
          </g>

          {/* =================================
              HUMAN-FOCUSED CENTRE
          ================================== */}

          <circle
            r="49"
            fill="#8cdbb3"
            fillOpacity="0.08"
            stroke="#8cdbb3"
            strokeOpacity="0.25"
          />

          <circle
            r="42"
            fill="#ffffff"
            fillOpacity="0.1"
            stroke="#b0e5cc"
            strokeOpacity="0.5"
          />

          <circle
            r="35"
            fill="url(#dark-wellness-centre)"
            stroke="#b0e5cc"
            strokeWidth="1.2"
            filter="url(#dark-wellness-shadow)"
          />

          <text
            y="-5"
            textAnchor="middle"
            fontSize="6"
            letterSpacing="1.7"
            fill="#b0e5cc"
          >
            CENTRED ON
          </text>

          <text
            y="16"
            textAnchor="middle"
            fontSize="20"
            fontWeight="500"
            letterSpacing="-1"
            fill="#ffffff"
          >
            YOU
          </text>
        </g>

        {/* Artwork annotation */}

        <text
          x="200"
          y="388"
          textAnchor="middle"
          fontSize="9"
          letterSpacing="2.5"
          fill="#a2dfc4"
        >
          CONNECTED BY CARE
        </text>
      </svg>
    </div>
  );
}

/* =========================================
   MAIN WELLNESS PHILOSOPHY SECTION
========================================= */

export default function ProgramsPhilosophy() {
  return (
    <section
      id="wellness-philosophy"
      aria-labelledby="philosophy-heading"
      className="
        relative
        bg-[#f5f3eb]
      "
    >
      {/* Shared FitSol container */}

      <div
        className="
          mx-auto w-full max-w-[1600px]
          px-5 sm:px-10 lg:px-16 xl:px-[6%]
          pb-6 pt-2
          sm:pb-8 sm:pt-3
          lg:pb-9 lg:pt-4
        "
      >
        {/* ===================================
            IMMERSIVE DARK WELLNESS PANEL
        ==================================== */}

        <div
          className="
            relative isolate overflow-hidden
            rounded-[22px]
            bg-[#092c36]
            text-white
            shadow-[0_18px_55px_rgba(16,71,60,0.09)]
            sm:rounded-[26px]
            lg:rounded-[30px]
          "
        >
          {/* Unified background architecture */}

          <div
            aria-hidden="true"
            className="
              pointer-events-none absolute
              inset-0 z-0 overflow-hidden
            "
          >
            {/* Deep ocean to botanical forest */}

            <div
              className="
                absolute inset-0
                bg-[linear-gradient(115deg,#092c36_0%,#0d3c40_40%,#10483c_75%,#103d2e_100%)]
              "
            />

            {/* Central emerald illumination */}

            <div
              className="
                absolute left-1/2 top-1/2
                h-[420px] w-[420px]
                -translate-x-1/2
                -translate-y-1/2
                rounded-full
                bg-[#38c5a0]/10
                blur-[100px]
              "
            />

            {/* Ocean-blue illumination */}

            <div
              className="
                absolute -left-32 -top-40
                h-[420px] w-[420px]
                rounded-full
                bg-[#149ddb]/10
                blur-[100px]
              "
            />

            {/* Botanical illumination */}

            <div
              className="
                absolute -bottom-40 -right-32
                h-[440px] w-[440px]
                rounded-full
                bg-[#16a34a]/10
                blur-[100px]
              "
            />

            {/* Subtle technical texture */}

            <div
              className="
                absolute inset-0
                opacity-[0.06]
                [background-image:radial-gradient(#ffffff_0.6px,transparent_0.6px)]
                [background-size:9px_9px]
              "
            />

            {/* Architectural contour lines */}

            <svg
              viewBox="0 0 500 500"
              fill="none"
              className="
                absolute -right-40 -top-44
                h-[500px] w-[500px]
                opacity-[0.08]
              "
            >
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <ellipse
                  key={i}
                  cx="250"
                  cy="250"
                  rx={110 + i * 25}
                  ry={85 + i * 25}
                  transform="rotate(-35 250 250)"
                  stroke="#b5e5ce"
                  strokeWidth="1"
                />
              ))}
            </svg>

            {/* Signature brand accent */}

            <div
              className="
                absolute inset-x-0 top-0
                h-[2px]
                bg-[linear-gradient(90deg,transparent_0%,#149ddb_25%,#089b92_50%,#16a34a_75%,transparent_100%)]
                opacity-80
              "
            />
          </div>

          {/* =================================
              PANEL CONTENT
          ================================== */}

          <div
            className="
              relative z-10
              px-5 py-5
              sm:px-7 sm:py-6
              lg:px-9 lg:py-7
              xl:px-11 xl:py-8
            "
          >
            {/* Editorial section header */}

            <div
              className="
                flex items-center gap-3
                sm:gap-4
              "
            >
              <span
                aria-hidden="true"
                className="
                  h-[2px] w-7 shrink-0
                  bg-gradient-to-r
                  from-[#83d7e8]
                  to-[#8cdbb3]
                "
              />

              <span
                className="
                  shrink-0 text-[9px]
                  font-medium uppercase
                  tracking-[0.18em]
                  text-[#a2dfc4]
                  sm:text-[10px]
                "
              >
                The FitSol philosophy
              </span>

              <span
                aria-hidden="true"
                className="h-px flex-1 bg-white/15"
              />

              <span
                className="
                  hidden shrink-0
                  text-[9px] font-medium
                  uppercase tracking-[0.16em]
                  text-[#a2dfc4]/80
                  sm:block
                "
              >
                Body · Mind · Life
              </span>
            </div>

            {/* =================================
                RESPONSIVE MAIN COMPOSITION
            ================================== */}

            <div
              className="
                grid grid-cols-1
                items-center gap-6
                py-6

                md:grid-cols-2
                md:gap-x-8 md:gap-y-5

                lg:grid-cols-[1fr_0.95fr_1fr]
                lg:gap-6 lg:py-5

                xl:grid-cols-[1fr_1.05fr_1fr]
                xl:gap-9
              "
            >
              {/* ===============================
                  LEFT — EDITORIAL STATEMENT
              ================================ */}

              <div className="min-w-0">
                <div
                  className="
                    mb-4 flex items-center gap-2
                  "
                >
                  <span
                    aria-hidden="true"
                    className="
                      h-1.5 w-1.5 rounded-full
                      bg-[#8cdbb3]
                      shadow-[0_0_10px_#8cdbb3]
                    "
                  />

                  <span
                    className="
                      text-[10px] font-medium
                      uppercase tracking-[0.16em]
                      text-[#a2dfc4]/80
                    "
                  >
                    More than medicine
                  </span>
                </div>

                <h2
                  id="philosophy-heading"
                  className="
                    text-[38px] font-medium
                    leading-[1.06]
                    tracking-[-0.055em]
                    text-white
                    sm:text-[46px]
                    md:text-[43px]
                    lg:text-[40px]
                    xl:text-[49px]
                    2xl:text-[54px]
                  "
                >
                  The art of

                  <span
                    className="
                      mt-1 block
                      font-serif font-normal
                      italic tracking-[-0.04em]
                      text-[#8cdbb3]
                    "
                  >
                    living well.
                  </span>
                </h2>

                <p
                  className="
                    mt-4 max-w-[380px]
                    text-[13px]
                    leading-[1.85]
                    text-[#c0d8d1]
                    sm:text-[14px]
                    xl:text-[15px]
                  "
                >
                  True wellness begins when we
                  understand the connection between
                  your health, your habits and the
                  way you live.
                </p>

                <p
                  className="
                    mt-3 text-[14px]
                    font-medium text-white
                    xl:text-[15px]
                  "
                >
                  We see the whole you.
                </p>

                <Link
                  href="/contact"
                  className="
                    group mt-5 inline-flex
                    items-center gap-3
                    rounded-full
                    focus-visible:outline
                    focus-visible:outline-2
                    focus-visible:outline-offset-4
                    focus-visible:outline-[#8cdbb3]
                  "
                >
                  <span
                    className="
                      flex h-10 w-10 shrink-0
                      items-center justify-center
                      rounded-full
                      border border-white/20
                      bg-white/[0.07]
                      text-[#a2dfc4]
                      transition-all duration-300
                      group-hover:border-[#8cdbb3]
                      group-hover:bg-[#8cdbb3]
                      group-hover:text-[#092c36]
                    "
                  >
                    <ArrowUpRight
                      size={18}
                      strokeWidth={1.7}
                      className="
                        transition-transform
                        group-hover:-translate-y-0.5
                        group-hover:translate-x-0.5
                      "
                    />
                  </span>

                  <span
                    className="
                      text-[12px] font-medium
                      text-[#a2dfc4]
                      transition-colors
                      group-hover:text-white
                    "
                  >
                    Discover personalised care
                  </span>
                </Link>
              </div>

              {/* ===============================
                  CENTRE — LUMINOUS SCULPTURE
              ================================ */}

              <div
                className="
                  relative flex min-w-0
                  items-center justify-center
                "
              >
                <WellnessSculpture />
              </div>

              {/* ===============================
                  RIGHT — GUIDING PRINCIPLES
              ================================ */}

              <div
                className="
                  min-w-0
                  border-t border-white/10
                  pt-1

                  md:col-span-2
                  md:grid md:grid-cols-3
                  md:gap-5

                  lg:col-span-1
                  lg:block
                  lg:border-t-0 lg:pt-0
                "
              >
                {principles.map((principle, index) => {
                  const Icon = principle.icon;

                  return (
                    <article
                      key={principle.number}
                      className={`
                        group flex min-w-0
                        items-start gap-3
                        py-4 xl:gap-4 xl:py-5

                        ${
                          index !== principles.length - 1
                            ? "border-b border-white/10 md:border-b-0 lg:border-b"
                            : ""
                        }

                        ${
                          index !== 0
                            ? "md:border-l md:border-white/10 md:pl-4 lg:border-l-0 lg:pl-0"
                            : ""
                        }
                      `}
                    >
                      {/* Translucent icon housing */}

                      <div
                        className="
                          relative flex
                          h-11 w-11 shrink-0
                          items-center justify-center
                          overflow-hidden
                          rounded-[13px]
                          border border-white/15
                          bg-white/[0.06]
                          shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]
                          transition-all duration-300
                          group-hover:bg-white/10
                          motion-safe:group-hover:-translate-y-0.5
                          lg:h-12 lg:w-12
                        "
                        style={{
                          color: principle.color,
                        }}
                      >
                        <div
                          aria-hidden="true"
                          className="
                            absolute inset-0
                            bg-gradient-to-br
                            from-white/[0.08]
                            to-transparent
                          "
                        />

                        <Icon
                          size={23}
                          strokeWidth={1.5}
                          className="relative"
                        />
                      </div>

                      {/* Principle content */}

                      <div className="min-w-0 flex-1">
                        

                        <h3
                          className="
                            mt-1
                            text-[19px]
                            font-medium
                            leading-tight
                            tracking-[-0.035em]
                            text-white
                            md:text-[17px]
                            lg:text-[18px]
                            xl:text-[21px]
                          "
                        >
                          {principle.title}
                        </h3>

                        <p
                          className="
                            mt-1.5
                            text-[12px]
                            leading-[1.75]
                            text-[#b9d1ca]
                            xl:text-[13px]
                          "
                        >
                          {principle.description}
                        </p>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>

            {/* =================================
                INTEGRATED BOTTOM SIGNATURE
            ================================== */}

            <div
              className="
                flex flex-wrap
                items-center justify-between
                gap-x-5 gap-y-3
                border-t border-white/10
                pt-4
              "
            >
              <div className="flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="
                    h-1.5 w-1.5 shrink-0
                    rounded-full
                    bg-[#8cdbb3]
                    shadow-[0_0_8px_#8cdbb3]
                  "
                />

                <p
                  className="
                    text-[11px]
                    text-[#b9d1ca]
                  "
                >
                  Beyond treatment. Towards
                  healthier living.
                </p>
              </div>

              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="
                    h-px w-7
                    bg-[#8cdbb3]/50
                  "
                />

                <span
                  className="
                    text-[9px] font-medium
                    uppercase tracking-[0.16em]
                    text-[#a2dfc4]
                    sm:text-[10px]
                  "
                >
                  The whole-person approach
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
