import {
  Fingerprint,
  HeartHandshake,
  Sprout,
  MapPin,
} from "lucide-react";

import GeriatricCareExplorer from "./GeriatricCareExplorer";

const principles = [
  {
    number: "01",
    title: "Individual by design.",
    description:
      "Respecting your age, medical conditions, abilities and individual requirements.",
    icon: Fingerprint,
    color: "#149DDB",
    darkColor: "#0876A5",
    softColor: "#E5F4FC",
  },
  {
    number: "02",
    title: "Connected by care.",
    description:
      "Bringing together multiple healthcare disciplines under one roof.",
    icon: HeartHandshake,
    color: "#089B92",
    darkColor: "#087F79",
    softColor: "#E1F5F2",
  },
  {
    number: "03",
    title: "Focused on quality of life.",
    description:
      "Supporting dignity, independence and everyday well-being as you age.",
    icon: Sprout,
    color: "#16A34A",
    darkColor: "#167344",
    softColor: "#E8F7ED",
  },
];

export default function GeriatricOverview() {
  return (
    <section
      id="geriatric-overview"
      aria-labelledby="geriatric-overview-heading"
      className="
        relative isolate overflow-hidden
        scroll-mt-28 bg-[#f5f3eb]
      "
    >
      {/* Seamless ambient background */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute inset-0 -z-10 overflow-hidden
        "
      >
        <div
          className="
            absolute inset-0
            bg-[linear-gradient(180deg,#f5f3eb_0%,#f1f6f2_48%,#f4f6f0_100%)]
          "
        />

        <div
          className="
            absolute -left-40 top-[15%]
            h-[420px] w-[420px]
            rounded-full bg-[#149DDB]/[0.055]
            blur-[130px]
          "
        />

        <div
          className="
            absolute -right-32 top-[30%]
            h-[480px] w-[480px]
            rounded-full bg-[#16A34A]/[0.07]
            blur-[140px]
          "
        />

        <div
          className="
            absolute inset-x-0 top-0 h-[120px]
            bg-gradient-to-b from-[#f5f3eb]
            to-transparent
          "
        />

        <div
          className="
            absolute inset-x-0 bottom-0 h-[140px]
            bg-gradient-to-t from-[#f4f6f0]
            to-transparent
          "
        />
      </div>

      {/* Shared FitSol container */}

      <div
        className="
          relative z-10 mx-auto w-full
          max-w-[1600px]
          px-5 sm:px-10 lg:px-16 xl:px-[6%]
          pb-8 pt-7
          sm:pb-10 sm:pt-9
          lg:pb-12 lg:pt-10
        "
      >
        {/* Editorial introduction */}

        <div
          className="
            grid items-center gap-6
            md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]
            md:gap-8 lg:gap-14 xl:gap-20
          "
        >
          {/* Left heading */}

          <div className="min-w-0">
            <div className="flex items-center gap-3">
              <span
                className="
                  h-px w-8 shrink-0
                  bg-gradient-to-r
                  from-[#149DDB] to-[#16A34A]
                "
              />

              <span
                className="
                  text-[10px] font-semibold
                  uppercase tracking-[0.16em]
                  text-[#087F91]
                  sm:text-[11px]
                "
              >
                The FitSol healthy ageing philosophy
              </span>
            </div>

            <h2
              id="geriatric-overview-heading"
              className="
                mt-4
                text-[36px] font-medium
                leading-[1.06]
                tracking-[-0.055em]
                text-[#10475D]
                sm:text-[46px]
                lg:text-[54px]
                xl:text-[62px]
              "
            >
              Ageing is natural.

              <span
                className="
                  mt-1 block
                  bg-gradient-to-r
                  from-[#0876A5]
                  via-[#089B92]
                  to-[#168344]
                  bg-clip-text
                  font-serif font-normal italic
                  tracking-[-0.04em]
                  text-transparent
                "
              >
                Ageing well is an art.
              </span>
            </h2>

            <p
              className="
                mt-5 max-w-[490px]
                text-[15px] leading-[1.8]
                text-[#456A76]
                sm:text-[17px]
              "
            >
              Growing older is a natural part of life.
              Living with dignity, confidence and
              independence deserves a personalised
              approach.
            </p>

            <div
              className="
                mt-5 inline-flex items-center gap-2
                text-[12px] font-medium
                text-[#087F91]
                sm:text-[13px]
              "
            >
              <MapPin
                size={15}
                strokeWidth={1.6}
                aria-hidden="true"
              />

              Geriatric wellness in South Delhi
            </div>
          </div>

          {/* Right editorial content */}

          <div
            className="
              min-w-0 space-y-4
              text-[14px] leading-[1.85]
              text-[#456A76]
              sm:text-[15px]
              lg:text-[16px]
            "
          >
            <p>
              At FitSol, we believe healthy ageing
              goes beyond managing illnesses. Our{" "}
              <strong className="font-semibold text-[#10475D]">
                Geriatric Wellness Program (FGWP)
              </strong>{" "}
              brings together medical care, joint
              health, nutrition counselling,
              medical exercise and lifestyle guidance
              under one roof.
            </p>

            <p>
              Every wellness program is individually
              designed, taking into consideration
              your age group, co-existing medical
              conditions, personal resources,
              physical abilities and other
              limitations.
            </p>

            <p>
              By integrating the expertise of
              different healthcare disciplines,
              FitSol aims to support healthier
              ageing, everyday independence and
              improved quality of life.
            </p>

            <div
              className="
                flex items-center gap-3
                border-l-2 border-[#16A34A]
                py-1 pl-4
              "
            >
              <p
                className="
                  font-serif text-[20px] italic
                  leading-relaxed text-[#10475D]
                  sm:text-[23px]
                "
              >
                Adding quality to life,
                not just years.
              </p>
            </div>
          </div>
        </div>

        {/* Three connected principles */}

        <div
          className="
            mt-7 grid overflow-hidden
            rounded-[20px]
            border border-[#D5E3DC]
            bg-white/70
            sm:mt-9 sm:grid-cols-3
            lg:mt-10 lg:rounded-[24px]
          "
        >
          {principles.map((principle, index) => {
            const Icon = principle.icon;

            return (
              <article
                key={principle.number}
                className={`
                  group relative isolate overflow-hidden
                  p-5 sm:p-5 lg:p-6
                  transition-colors duration-500
                  hover:bg-white/90
                  motion-reduce:transition-none
                  ${
                    index !== 0
                      ? "border-t border-[#D5E3DC] sm:border-l sm:border-t-0"
                      : ""
                  }
                `}
              >
                {/* Faded number */}

                <span
                  aria-hidden="true"
                  className="
                    absolute -right-1 -top-5 -z-10
                    select-none
                    text-[105px] font-light
                    leading-none tracking-[-0.09em]
                    opacity-[0.055]
                  "
                  style={{ color: principle.color }}
                >
                  {principle.number}
                </span>

                <div className="flex items-start gap-4">
                  <div
                    className="
                      flex h-12 w-12 shrink-0
                      items-center justify-center
                      rounded-[14px]
                      sm:h-11 sm:w-11
                      lg:h-14 lg:w-14
                    "
                    style={{
                      color: principle.darkColor,
                      backgroundColor:
                        principle.softColor,
                    }}
                  >
                    <Icon
                      aria-hidden="true"
                      strokeWidth={1.5}
                      className="h-6 w-6 lg:h-7 lg:w-7"
                    />
                  </div>

                  <div className="min-w-0">
                    <h3
                      className="
                        text-[17px] font-semibold
                        leading-[1.3]
                        tracking-[-0.025em]
                        text-[#10475D]
                        lg:text-[19px]
                      "
                    >
                      {principle.title}
                    </h3>

                    <p
                      className="
                        mt-2 text-[13px]
                        leading-[1.7]
                        text-[#52727D]
                        lg:text-[14px]
                      "
                    >
                      {principle.description}
                    </p>

                    <div
                      aria-hidden="true"
                      className="
                        mt-4 h-[2px] w-7 rounded-full
                        transition-[width] duration-500
                        motion-safe:group-hover:w-12
                        motion-reduce:transition-none
                      "
                      style={{
                        backgroundColor:
                          principle.color,
                      }}
                    />
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Interactive healthcare ecosystem */}

        <GeriatricCareExplorer />
      </div>
    </section>
  );
}