
import Image from "next/image";
import Link from "next/link";
import {
  Activity,
  Bone,
  HeartPulse,
  ShieldCheck,
} from "lucide-react";
import Eyebrow from "@/components/eyebrow";

const careHighlights = [
  { icon: Activity, label: "Sports Injury Treatment" },
  { icon: Bone, label: "Knee, Shoulder & Back Pain" },
  { icon: ShieldCheck, label: "Non-Surgical Care" },
  { icon: HeartPulse, label: "Return-to-Sport Rehab" },
];

export default function HomeHero() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-[#eff9f6]">

        {/* =========================================
            DESKTOP IMAGE - 1024px AND ABOVE
        ========================================== */}
        <div className="
          absolute inset-y-0 right-0 z-0
          hidden w-[56%] md:block
        ">

          <Image
            src="/heroImage.png"
            alt="Athlete receiving sports injury care on a running track"
            fill
            priority
            sizes="56vw"
            className="object-cover object-[58%_center]"
          />

          {/* LEFT IMAGE BLEND */}
          <div className="
            absolute inset-y-0 left-0 w-[55%]
            bg-gradient-to-r
            from-[#eff9f6]
            via-[#eff9f6]/85
            to-transparent
          " />

          {/* BOTTOM IMAGE BLEND */}
          <div className="
            absolute inset-x-0 bottom-0 h-24
            bg-gradient-to-t
            from-[#f7f8f3]/55
            to-transparent
          " />

          {/* IMAGE TAGLINE */}
          <p className="
            absolute left-[38%] right-auto top-[15%] z-10
            lg:left-auto lg:right-[7%]
            rotate-[-7deg] text-right
            font-display text-[clamp(0.8rem,1vw,1rem)]
            font-semibold italic leading-[1.15]
            text-[#155361]
          ">
            Stronger,
            <br />
            healthier,
            <br />
            and faster.

            <span className="
              ml-auto mt-2 block h-[2px] w-12
              rounded-full bg-[#159c80]
            " />
          </p>
        </div>


        {/* =========================================
            MAIN CONTENT
        ========================================== */}
        <div className="
          relative z-10 mx-auto flex w-full
          max-w-[1600px] flex-col

          px-5 pt-9 pb-0

          sm:px-8 sm:pt-12

          md:grid md:min-h-[550px]
          md:grid-cols-[1.08fr_0.92fr]
          md:items-center
          md:px-[max(28px,calc((100vw-1320px)/2))]
          md:py-14
        ">

          {/* TEXT CONTENT */}
          <div className="
            relative z-10 w-full
            max-w-[680px]
            text-left

            max-[767px]:mx-auto
            max-[767px]:text-center
            md:max-w-[610px]
          ">

            {/* EYEBROW */}
            <div className="flex justify-start max-[767px]:justify-center">
              <Eyebrow className="
                max-[767px]:mx-auto
                max-[767px]:w-fit
                max-[767px]:justify-center
                max-[767px]:text-center
                max-[680px]:flex-col
                max-[680px]:items-center
              ">
                Sports Medicine & Orthopaedic Rehabilitation
              </Eyebrow>
            </div>


            {/* MAIN HEADING */}
            <h1 className="
              mt-5 w-full max-w-[650px]

              font-display font-[800]
              text-[clamp(1.8rem,3.6vw,2.8rem)]
              leading-[1.12]
              tracking-[-0.045em]
              text-[#10556a]

              max-[767px]:mx-auto
              max-[767px]:text-center
              sm:text-[clamp(1.8rem,3.6vw,2.8rem)]

              lg:text-[clamp(1.9rem,2.6vw,2.7rem)]
              max-[640px]:text-[clamp(1.5rem,4.3vw,2rem)]
              lg:leading-[1.12]
            ">
              Sports Medicine & Injury
              <span className="
                mt-1 block
                text-[#229f5b]
              ">
                Care in South Delhi
              </span>
            </h1>


            {/* DESCRIPTION */}
            <p className="
              mt-5 max-w-[570px]
              text-[0.94rem]
              leading-[1.75]
              text-[#5b7377]

              max-[767px]:mx-auto
              max-[767px]:text-center
              sm:text-[1rem]
              sm:leading-[1.8]
            ">
              Don't let a sports injury, knee pain, or stiff joint keep you off the field or slow down your day. We diagnose the real cause, focus on non-surgical recovery first, and help you get back stronger.
            </p>


            {/* =====================================
                SPECIALTY HIGHLIGHTS
            ====================================== */}
            <ul className="
              mt-7 grid w-full max-w-[620px]
              grid-cols-2
              gap-x-4 gap-y-4

              max-[767px]:mx-auto
              sm:gap-x-6 sm:gap-y-5

              lg:grid-cols-4
              lg:gap-x-3 lg:gap-y-4
            ">
              {careHighlights.map(({ icon: Icon, label }) => (
                <li
                  key={label}
                  className="
                    flex min-w-0 items-center
                    justify-start gap-2

                    text-left text-[0.72rem]
                    font-medium leading-[1.4]
                    text-[#42616a]

                    max-[767px]:justify-center
                    max-[767px]:text-center
                    sm:gap-2.5
                    sm:text-[0.78rem]
                  "
                >
                  <span className="
                    grid size-9 shrink-0
                    place-items-center
                    rounded-full
                    bg-[#dcf2eb]
                    text-[#168e83]

                    sm:size-10
                  ">
                    <Icon
                      size={18}
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                  </span>

                  <span>{label}</span>
                </li>
              ))}
            </ul>


            {/* =====================================
                CALL TO ACTION
            ====================================== */}
            <div className="
              mt-8 flex flex-wrap
              items-center gap-3

              max-[767px]:justify-center
              max-[430px]:flex-col
              max-[430px]:items-stretch

              lg:mt-8
            ">

              <Link
                href="/contact"
                className="
                  inline-flex min-h-[48px]
                  items-center justify-center
                  gap-3 rounded-xl

                  bg-[linear-gradient(110deg,#11894C_0%,#078A77_55%,#087FA8_100%)]

                  px-6 text-[0.85rem]
                  font-semibold text-white

                  shadow-[0_7px_18px_rgba(21,156,86,0.17)]

                  transition-all duration-300
                  hover:-translate-y-1
                  hover:shadow-lg

                  max-[430px]:w-full
                "
              >
                Book an Appointment
                <span aria-hidden="true">→</span>
              </Link>


              <Link
                href="/wellness-program"
                className="
                  inline-flex min-h-[48px]
                  items-center justify-center
                  gap-2 rounded-xl

                  border border-[#afd0c7]
                  bg-white/90 px-6

                  text-[0.85rem]
                  font-semibold text-[#15586a]

                  transition-all duration-300
                  hover:border-[#159c80]
                  hover:bg-white

                  max-[430px]:w-full
                "
              >
                Explore Our Services
                <span aria-hidden="true">→</span>
              </Link>

            </div>

          </div>


          {/* =====================================
              DESKTOP GRID SPACER
          ====================================== */}
          <div className="
            hidden min-h-[390px]
            md:block
          " />


          {/* =====================================
              TABLET + MOBILE IMAGE
          ====================================== */}
          <div className="
            relative

            -mx-5 mt-9
            h-[clamp(260px,75vw,340px)]
            w-[calc(100%+2.5rem)]

            overflow-hidden
            bg-[#e4f5ed]

            sm:-mx-8
            sm:mt-10
            sm:h-[clamp(340px,48vw,430px)]
            sm:w-[calc(100%+4rem)]

            md:hidden
          ">

            <Image
              src="/heroImage.png"
              alt="Athlete stretching and managing knee pain on a running track"
              fill
              sizes="(max-width: 767px) 100vw, 1px"
              className="
                object-cover
                object-[65%_center]

                min-[430px]:object-[62%_center]

                sm:object-[58%_center]
              "
            />


            {/* TOP BLEND - CONNECT TO CONTENT */}
            <div className="
              absolute inset-x-0 top-0
              h-24

              bg-gradient-to-b
              from-[#eff9f6]
              via-[#eff9f6]/65
              to-transparent

              sm:h-32
            " />


            {/* BOTTOM BLEND - CONNECT TO NEXT SECTION */}
            <div className="
              absolute inset-x-0 bottom-0
              h-24

              bg-gradient-to-t
              from-[#f7f8f3]/90
              via-[#f7f8f3]/35
              to-transparent

              sm:h-28
            " />


            {/* IMAGE TAGLINE */}
            <p className="
              absolute left-5 right-auto top-5 z-10
              rotate-[-7deg]

              text-right
              font-display
              text-xs font-semibold
              italic leading-tight
              text-[#155361]

              sm:left-auto
              sm:right-8
              sm:top-7
              sm:text-base
            ">
              Stronger,
              <br />
              healthier,
              <br />
              and faster.

              <span className="
                ml-auto mt-2 block
                h-[2px] w-10
                rounded-full bg-[#159c80]
              " />
            </p>

          </div>

        </div>


        {/* =========================================
            SECTION TRANSITION
        ========================================== */}
        <div
          aria-hidden="true"
          className="
            pointer-events-none
            absolute inset-x-0 bottom-0
            z-20 h-12

            bg-gradient-to-b
            from-transparent
            to-[#f7f8f3]
          "
        />

      </section>
    </>
  );
  
}
