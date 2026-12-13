
import {
  ShieldCheck,
  HeartHandshake,
} from "lucide-react";

const principles = [
  {
    title: "Medical excellence.",
    description:
      "Clinical expertise, evidence-informed treatment and complete transparency.",
    icon: ShieldCheck,
    iconColor: "text-[#83D7ED]",
    iconBg: "bg-[#83D7ED]/10",
  },
  {
    title: "Compassionate care.",
    description:
      "Personalised attention, genuine understanding and respect for your recovery journey.",
    icon: HeartHandshake,
    iconColor: "text-[#B8E2A4]",
    iconBg: "bg-[#B8E2A4]/10",
  },
];

export default function AboutWelcome() {
  return (
    <section
      id="our-story"
      aria-labelledby="about-welcome-heading"
      className="relative scroll-mt-28 bg-transparent"
    >
      <div className="mx-auto w-full max-w-[1600px] px-6 sm:px-10 lg:px-16 xl:px-[6%]">

        {/* Compact spacing.
            No top border or section background. */}

        <div className="pb-9 pt-2 sm:pb-10 sm:pt-3 lg:pb-12 lg:pt-4">

          {/* =====================================
              PHILOSOPHY EYEBROW
          ===================================== */}

          <div className="mb-4 flex items-center gap-3 sm:mb-5">

            <span
              aria-hidden="true"
              className="h-[2px] w-7 rounded-full bg-gradient-to-r from-[#078DC2] to-[#169650]"
            />

            <h2 className="text-[11px] font-semibold uppercase tracking-[0.17em] text-[#426B5C]">
              The FitSol philosophy
            </h2>

          </div>

          {/* =====================================
              COMPACT PHILOSOPHY PANEL
          ===================================== */}

          <div
            className="relative isolate overflow-hidden rounded-[16px] bg-[#103E35] sm:rounded-[20px]"
            style={{
              background:
                "linear-gradient(110deg, #103E35 0%, #12483F 52%, #104B5D 100%)",
            }}
          >

            {/* Minimal background decoration */}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-32 -z-10 h-[300px] w-[300px] rounded-full border border-white/[0.06]"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-24 -z-10 h-[240px] w-[240px] rounded-full border border-white/[0.06]"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-4 -top-16 -z-10 h-[180px] w-[180px] rounded-full border border-white/[0.06]"
            />

            {/* Two compact principles */}

            <div className="grid md:grid-cols-2">

              {principles.map((principle, index) => {
                const Icon = principle.icon;

                return (
                  <article
                    key={principle.title}
                    className={[
                      "relative flex min-w-0 items-start",
                      "gap-4 px-5 py-6",
                      "sm:gap-5 sm:px-7 sm:py-7",
                      "lg:gap-6 lg:px-8 lg:py-8",
                      index === 1
                        ? "border-t border-white/15 md:border-l md:border-t-0"
                        : "",
                    ].join(" ")}
                  >

                    {/* Icon — aligned with content */}

                    <div
                      className={[
                        "flex h-11 w-11 shrink-0",
                        "items-center justify-center",
                        "rounded-[12px]",
                        "sm:h-13 sm:w-13",
                        principle.iconBg,
                      ].join(" ")}
                    >
                      <Icon
                        aria-hidden="true"
                        strokeWidth={1.5}
                        className={`h-6 w-6 sm:h-7 sm:w-7 ${principle.iconColor}`}
                      />
                    </div>

                    {/* Content — primary visual focus */}

                    <div className="min-w-0">

                      <h3 className="text-[clamp(1.35rem,2.1vw,1.95rem)] font-medium leading-[1.2] tracking-[-0.035em] text-white">
                        {principle.title}
                      </h3>

                      <p className="mt-2.5 max-w-[440px] text-[14px] leading-[1.7] text-[#D4E7E5] sm:text-[15px]">
                        {principle.description}
                      </p>

                    </div>

                  </article>
                );
              })}

            </div>

          </div>

                    
            {/* =====================================
                WELCOME TO FITSOL
                Consistent editorial grid
            ===================================== */}

            <div className="mt-7 grid items-center gap-5 sm:mt-8 lg:mt-9 lg:grid-cols-2 lg:gap-0">

            {/* LEFT — BRAND STATEMENT */}

            <div className="min-w-0 lg:pr-8">

                <div className="mb-3 flex items-center gap-2.5">

                <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-[#169650]"
                />

                <span className="text-[11px] font-semibold uppercase tracking-[0.17em] text-[#426B5C]">
                    Welcome to FitSol
                </span>

                </div>

                <h2
                id="about-welcome-heading"
                className="text-[clamp(1.9rem,2.9vw,2.75rem)] font-medium leading-[1.12] tracking-[-0.045em] text-[#123F34]"
                >
                Better care.

                <span className="mt-1 block font-serif italic tracking-[-0.035em] text-[#0786B7]">
                    Meaningful recovery.
                </span>

                </h2>

            </div>

            {/* RIGHT — CLINIC INTRODUCTION */}

            <div className="min-w-0 lg:pl-8">

                <p className="text-[clamp(1.05rem,1.4vw,1.25rem)] font-medium leading-[1.45] tracking-[-0.025em] text-[#123F34]">
                Healthcare with a purpose.
                </p>

                <p className="mt-2.5 text-[15px] leading-[1.8] text-[#64746B] sm:text-base">
                At FitSol Clinic, New Delhi, we combine
                expertise in{" "}

                <strong className="font-semibold text-[#25624E]">
                    sports medicine and orthopaedic
                    rehabilitation
                </strong>

                {" "}with personalised care to restore
                movement, support recovery and improve
                quality of life.
                </p>

            </div>

            </div>


        </div>

      </div>
    </section>
  );
}
