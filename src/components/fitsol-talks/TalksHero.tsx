
"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

import {
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  AudioLines,
  Clock3,
  Cross,
  Layers3,
  Pause,
  Play,
} from "lucide-react";

import type {
  TalkVideo,
  SocialLink,
} from "@/lib/fitsol-talks/types";

/* ======================================================
   TYPES
====================================================== */

type TalksHeroProps = {
  featuredVideo: TalkVideo | null;
  socialLinks?: SocialLink[];
  onPlay: (video: TalkVideo) => void;
};

/* ======================================================
   PHOTOGRAPHY COLLECTIONS
====================================================== */

const panels = [
  {
    label: "Perform",
    number: "01",
    icon: Activity,
    color: "#BDF477",
    images: [
      "/fitsol-talks/hero/sport1.png",
      "/fitsol-talks/hero/sport2.png",
      "/fitsol-talks/hero/sport3.png",
    ],
  },
  {
    label: "Recover",
    number: "02",
    icon: Cross,
    color: "#65D5F5",
    images: [
      "/fitsol-talks/hero/recovery1.png",
      "/fitsol-talks/hero/recovery2.png",
      "/fitsol-talks/hero/recovery3.png",
    ],
  },
  {
    label: "Move",
    number: "03",
    icon: Layers3,
    color: "#BDF477",
    images: [
      "/fitsol-talks/hero/movement1.png",
      "/fitsol-talks/hero/movement2.png",
      "/fitsol-talks/hero/movement3.png",
    ],
  },
];

const waveHeights = [
  4, 8, 14, 9, 18, 12, 24, 16,
  9, 22, 30, 15, 25, 34, 20, 12,
  27, 16, 23, 11, 17, 8, 12, 6, 4,
];

/* ======================================================
   REFINED BACKGROUND
====================================================== */

function HeroBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      {/* Premium deep ocean gradient */}
      <div className="absolute inset-0 bg-[linear-gradient(115deg,#062B39_0%,#083B46_40%,#075461_75%,#086B78_100%)]" />

      {/* Soft ambient lighting */}
      <div className="absolute -top-[65%] left-[20%] h-[110%] w-[55%] rounded-full bg-[#16A34A]/15 blur-[100px]" />

      <div className="absolute -right-[15%] top-0 h-full w-[50%] rounded-full bg-[#149DDB]/15 blur-[100px]" />

      {/* Restrained architectural lines */}
      <div className="absolute -right-[180px] -top-[380px] size-[850px] rounded-full border border-white/[0.045]" />

      <div className="absolute -right-[120px] -top-[320px] size-[730px] rounded-full border border-white/[0.045]" />

      {/* Compact signature ribbons */}
      <svg
        viewBox="0 0 1440 160"
        preserveAspectRatio="none"
        className="absolute bottom-0 right-0 h-[65px] w-full sm:h-[85px] lg:h-[110px]"
      >
        <defs>
          <linearGradient
            id="compact-blue-ribbon"
            x1="0%"
            y1="100%"
            x2="100%"
            y2="0%"
          >
            <stop
              offset="0%"
              stopColor="#149DDB"
              stopOpacity="0"
            />

            <stop
              offset="100%"
              stopColor="#149DDB"
              stopOpacity=".35"
            />
          </linearGradient>

          <linearGradient
            id="compact-green-ribbon"
            x1="0%"
            y1="100%"
            x2="100%"
            y2="0%"
          >
            <stop
              offset="0%"
              stopColor="#16A34A"
              stopOpacity="0"
            />

            <stop
              offset="65%"
              stopColor="#16A34A"
              stopOpacity=".3"
            />

            <stop
              offset="100%"
              stopColor="#BDF477"
              stopOpacity=".55"
            />
          </linearGradient>
        </defs>

        <path
          d="M350 160 C750 160 1060 20 1440 55 L1440 160 Z"
          fill="url(#compact-blue-ribbon)"
        />

        <path
          d="M650 160 C1000 160 1250 90 1440 10 L1440 160 Z"
          fill="url(#compact-green-ribbon)"
        />

        <path
          d="M350 160 C750 160 1060 20 1440 55"
          fill="none"
          stroke="#53D2FF"
          strokeOpacity=".15"
        />
      </svg>

      {/* Fine background texture */}
      <div className="absolute inset-0 opacity-[0.025] [background-image:radial-gradient(white_0.6px,transparent_0.6px)] [background-size:9px_9px]" />
    </div>
  );
}

/* ======================================================
   COMPACT SLANTED IMAGE PANEL
====================================================== */

function MotionPanel({
  panel,
  activeIndex,
  paused,
}: {
  panel: (typeof panels)[number];
  activeIndex: number;
  paused: boolean;
}) {
  const Icon = panel.icon;

  const [failedImages, setFailedImages] = useState<
    string[]
  >([]);

  const availableImages = panel.images.filter(
    (src) => !failedImages.includes(src)
  );

  const activeSrc =
    availableImages[
      activeIndex % Math.max(availableImages.length, 1)
    ];

  return (
    <div
      className="group relative h-full min-w-0 flex-1 -skew-x-[9deg] overflow-hidden rounded-[12px] border bg-[#10475D] shadow-[0_8px_25px_rgba(0,0,0,0.12)] sm:rounded-[15px] lg:rounded-[17px]"
      style={{
        borderColor: `${panel.color}65`,
      }}
    >
      {/* Image fallback */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#149DDB]/25 via-[#10475D] to-[#16A34A]/25" />

      {/* Counter-skew for natural photography */}
      <div className="absolute inset-y-0 -inset-x-[18%] skew-x-[9deg]">

        {availableImages.map((src) => {
          const isActive = src === activeSrc;

          return (
            <div
              key={src}
              className={`absolute inset-0 transition-opacity duration-[1000ms] ease-in-out motion-reduce:transition-none ${
                isActive
                  ? "z-10 opacity-100"
                  : "z-0 opacity-0"
              }`}
            >
              <Image
                src={src}
                alt=""
                fill
                sizes="(max-width: 767px) 40vw, 22vw"
                className={`object-cover object-[center_38%] object-top transition-transform duration-[6500ms] ease-out motion-reduce:transition-none ${
                  isActive && !paused
                    ? "scale-[1.035]"
                    : "scale-100"
                }`}
                onError={() => {
                  setFailedImages((previous) =>
                    previous.includes(src)
                      ? previous
                      : [...previous, src]
                  );
                }}
              />
            </div>
          );
        })}
      </div>

      {/* Controlled photographic shading */}
      <div className="absolute inset-0 z-20 bg-gradient-to-t from-[#041F29]/95 via-transparent to-black/15" />

      {/* Minimal numbering */}
      <div className="absolute left-3 top-3 z-30 skew-x-[9deg] sm:left-4">
        <span className="text-[10px] font-medium tracking-[0.12em] text-white/90 sm:text-xs">
          {panel.number}
        </span>
      </div>

      {/* Clean integrated category label */}
      <div className="absolute inset-x-0 bottom-3 z-30 flex skew-x-[9deg] items-center justify-center gap-1.5 sm:bottom-4 sm:gap-2">

        <Icon
          strokeWidth={1.8}
          className="size-3.5 shrink-0 sm:size-4"
          style={{
            color: panel.color,
          }}
        />

        <span className="text-[9px] font-semibold uppercase tracking-[0.1em] text-white sm:text-[11px]">
          {panel.label}
        </span>
      </div>

      {/* Subtle lower accent */}
      <div
        className="absolute bottom-0 left-[25%] z-30 h-[2px] w-[50%] opacity-80"
        style={{
          backgroundColor: panel.color,
        }}
      />
    </div>
  );
}

/* ======================================================
   COMPACT AUDIO WAVE
====================================================== */

function AudioWave({
  paused,
}: {
  paused: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className="flex h-8 items-center justify-center gap-[3px]"
    >
      {waveHeights.map((height, index) => (
        <span
          key={index}
          className={`w-[2px] rounded-full bg-gradient-to-t from-[#149DDB] to-[#BDF477] ${
            paused
              ? ""
              : "motion-safe:animate-pulse"
          }`}
          style={{
            height: `${height * 0.65}px`,
            animationDelay: `${index * 80}ms`,
            animationDuration: `${
              1300 + (index % 5) * 150
            }ms`,
          }}
        />
      ))}
    </div>
  );
}

/* ======================================================
   YOUTUBE ICON
====================================================== */

function YouTubeIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-[18px] shrink-0"
      aria-hidden="true"
    >
      <rect
        x="1"
        y="4"
        width="22"
        height="16"
        rx="5"
        fill="#FF0000"
      />

      <path
        d="M10 8.5L16 12L10 15.5Z"
        fill="white"
      />
    </svg>
  );
}

/* ======================================================
   FEATURED VIDEO
====================================================== */

function FeaturedTalk({
  video,
  onPlay,
  paused,
}: {
  video: TalkVideo | null;
  onPlay: (video: TalkVideo) => void;
  paused: boolean;
}) {
  if (!video) {
    return (
      <div className="flex min-h-[280px] flex-col items-center justify-center rounded-2xl border border-white/15 bg-white/5 p-6 text-center">

        <AudioLines
          size={32}
          className="mb-4 text-[#BDF477]"
        />

        <h2 className="text-xl font-semibold">
          Conversations worth watching.
        </h2>

        <p className="mt-2 max-w-xs text-sm leading-relaxed text-white/70">
          New featured conversations will appear here
          when available.
        </p>
      </div>
    );
  }

  const thumbnail =
    video.thumbnail ||
    `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`;

  const youtubeUrl =
    video.url ||
    `https://www.youtube.com/watch?v=${video.id}`;

  return (
    <div className="relative mx-auto w-full min-w-0 max-w-[610px]">

      {/* Featured video identity */}
      <div className="mb-3 flex items-center justify-between gap-3">

        <div className="flex items-center gap-2">

          <span className="size-2 rounded-full bg-[#BDF477] shadow-[0_0_12px_rgba(189,244,119,0.3)]" />

          <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#BDF477] sm:text-[11px]">
            Featured Talk
          </span>
        </div>

        <span className="text-[9px] font-medium uppercase tracking-[0.16em] text-white/60">
          FitSol Originals
        </span>
      </div>

      {/* Premium compact video frame */}
      <div className="flex items-stretch gap-2">

        <button
          type="button"
          onClick={() => onPlay(video)}
          aria-label={`Play ${video.title}`}
          className="group relative block min-w-0 flex-1 cursor-pointer overflow-hidden rounded-[15px] bg-gradient-to-br from-white/70 via-[#53D2FF]/50 to-[#16A34A]/60 p-px text-left shadow-[0_12px_35px_rgba(0,0,0,0.2)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#BDF477] sm:rounded-[18px]"
        >
          <div className="relative aspect-video overflow-hidden rounded-[14px] bg-[#041E28] sm:rounded-[17px]">

            {/* Actual YouTube thumbnail */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={thumbnail}
              alt={video.title}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.025] motion-reduce:transition-none"
            />

            <div className="absolute inset-0 bg-black/5" />

            {/* Compact central play control */}
            <div className="absolute inset-0 flex items-center justify-center">

              <span className="relative flex size-[52px] items-center justify-center rounded-full border border-white/70 bg-white text-[#10475D] shadow-[0_0_0_7px_rgba(255,255,255,0.12)] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#BDF477] motion-reduce:transition-none sm:size-[60px]">

                <Play
                  fill="currentColor"
                  strokeWidth={1.5}
                  className="ml-0.5 size-5 sm:size-6"
                />
              </span>
            </div>

            {/* Duration */}
            {video.duration && (
              <span className="absolute bottom-2.5 right-2.5 flex items-center gap-1.5 rounded-md bg-black/75 px-2 py-1 text-[10px] font-medium text-white backdrop-blur-sm sm:text-xs">

                <Clock3 size={11} />

                {video.duration}
              </span>
            )}
          </div>
        </button>

        {/* Slim editorial play strip */}
        <button
          type="button"
          onClick={() => onPlay(video)}
          aria-label="Play featured talk"
          className="group flex w-[32px] shrink-0 cursor-pointer flex-col items-center justify-between rounded-[11px] bg-[#BDF477] py-3 text-[#082F3E] transition-colors hover:bg-[#D8FFA4] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:w-[36px] sm:rounded-[13px] lg:w-[40px]"
        >
          <ArrowUpRight
            strokeWidth={1.8}
            className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />

          <span className="rotate-180 text-[9px] font-bold tracking-[0.18em] [writing-mode:vertical-rl] sm:text-[10px]">
            PRESS PLAY
          </span>

          <span className="flex size-6 items-center justify-center rounded-full bg-[#082F3E] text-[#BDF477]">

            <Play
              fill="currentColor"
              className="ml-0.5 size-3"
            />
          </span>
        </button>
      </div>

      {/* Compact episode information */}
      <div className="mt-4">

        <div className="mb-2 flex items-center gap-2">

          <span className="h-px w-6 bg-[#BDF477]" />

          <span className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#81DDD1]">
            {video.categoryName || "FitSol Talks"}
          </span>
        </div>

        <h2 className="text-[clamp(1.2rem,1.8vw,1.65rem)] font-semibold leading-[1.3] tracking-[-0.035em] text-white">
          {video.title}
        </h2>

        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">

          <span className="text-xs text-white/70 sm:text-[13px]">
            {video.channelTitle || "FitSol Talks"}
          </span>

          <a
            href={youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 text-xs font-medium text-white/90 transition-colors hover:text-[#BDF477] sm:text-[13px]"
          >
            <YouTubeIcon />

            Watch on YouTube

            <ArrowUpRight
              size={13}
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        </div>
      </div>

      {/* Restrained studio signature */}
      <div className="mt-3 flex items-center gap-3 border-t border-white/10 pt-2">

        <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[#65D5F5]/25" />

        <AudioWave paused={paused} />

        <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[#BDF477]/25" />
      </div>
    </div>
  );
}

/* ======================================================
   MAIN HERO
====================================================== */

export default function TalksHero({
  featuredVideo,
  onPlay,
}: TalksHeroProps) {
  const [activeImages, setActiveImages] = useState([
    0, 0, 0,
  ]);

  const [paused, setPaused] = useState(false);

  const [hovered, setHovered] = useState(false);

  const [reducedMotion, setReducedMotion] =
    useState(false);

  const [pageHidden, setPageHidden] =
    useState(false);

  const currentPanelRef = useRef(0);

  const animationPaused =
    paused ||
    hovered ||
    reducedMotion ||
    pageHidden;

  /* Respect motion preferences */
  useEffect(() => {
    const media = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const updatePreference = () => {
      setReducedMotion(media.matches);
    };

    updatePreference();

    media.addEventListener(
      "change",
      updatePreference
    );

    return () => {
      media.removeEventListener(
        "change",
        updatePreference
      );
    };
  }, []);

  /* Pause animation in inactive browser tabs */
  useEffect(() => {
    const handleVisibility = () => {
      setPageHidden(document.hidden);
    };

    handleVisibility();

    document.addEventListener(
      "visibilitychange",
      handleVisibility
    );

    return () => {
      document.removeEventListener(
        "visibilitychange",
        handleVisibility
      );
    };
  }, []);

  /* Staggered photography transitions */
  useEffect(() => {
    if (animationPaused) return;

    const interval = window.setInterval(() => {
      const panelIndex = currentPanelRef.current;

      setActiveImages((previous) =>
        previous.map((value, index) =>
          index === panelIndex
            ? (value + 1) %
              panels[index].images.length
            : value
        )
      );

      currentPanelRef.current =
        (panelIndex + 1) % panels.length;
    }, 2600);

    return () => {
      window.clearInterval(interval);
    };
  }, [animationPaused]);

  const handleVideoPlay = (video: TalkVideo) => {
    setPaused(true);
    onPlay(video);
  };

  return (
    <section
      aria-labelledby="fitsol-talks-heading"
      className="relative isolate w-full overflow-hidden bg-[#062B39] text-white"
    >
      <HeroBackground />

      {/* Shared website alignment */}
      <div className="relative mx-auto w-full max-w-[1600px] px-5 sm:px-10 lg:px-16 xl:px-[6%]">

        {/* ==========================================
            COMPACT STUDIO IDENTITY
        ========================================== */}

        <div className="flex items-center justify-between gap-3 border-b border-white/[0.08] py-3 sm:py-3.5">

          <div className="flex items-center gap-2.5">

            <span className="flex size-7 shrink-0 items-center justify-center rounded-full border border-[#BDF477]/25 bg-[#BDF477]/10 sm:size-8">

              <AudioLines
                strokeWidth={1.7}
                className="size-4 text-[#BDF477]"
              />
            </span>

            <span className="text-[9px] font-semibold uppercase tracking-[0.19em] text-white/85 sm:text-[10px]">
              The FitSol Media Studio
            </span>
          </div>

          <div className="hidden items-center gap-2 sm:flex">

            <span className="size-1.5 rounded-full bg-[#BDF477]" />

            <span className="text-[9px] font-medium uppercase tracking-[0.15em] text-[#BDF477] lg:text-[10px]">
              Know More / Move Better
            </span>
          </div>
        </div>

        {/* ==========================================
            COMPACT TWO-COLUMN COMPOSITION
        ========================================== */}

        <div className="grid items-center gap-7 pb-7 pt-5 sm:pb-8 sm:pt-6 md:grid-cols-[1.04fr_1fr] md:gap-7 lg:gap-10 lg:pb-8 lg:pt-6 xl:gap-14">

          {/* ======================================
              LEFT EDITORIAL COLUMN
          ====================================== */}

          <div className="relative min-w-0">

            {/* Heading */}
            <div className="relative">

              <div className="mb-2 flex items-center gap-2.5">

                <span className="h-px w-7 bg-[#BDF477]" />

                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#BDF477]">
                  Beyond the Clinic
                </span>
              </div>

              <h1
                id="fitsol-talks-heading"
                className="text-[clamp(2.2rem,8.5vw,4rem)] font-extrabold leading-[1.02] tracking-[-0.06em] md:text-[clamp(2.3rem,4.3vw,4rem)]"
              >
                <span className="text-white">
                  FitSol
                </span>

                <span className="ml-[0.035em] bg-gradient-to-r from-[#D3FF89] via-[#BDF477] to-[#83E69C] bg-clip-text text-transparent">
                  Talks.
                </span>
              </h1>

              <p className="mt-1.5 text-[clamp(1.1rem,2vw,1.6rem)] font-medium italic leading-tight tracking-[-0.035em] text-white/90">
                Knowledge in motion.
              </p>
            </div>

            {/* ==================================
                SHORTER ANIMATED PHOTOGRAPHY
            ================================== */}

            <div
              className="relative mt-4 sm:mt-5"
              onMouseEnter={() => setHovered(true)}
              onMouseLeave={() => setHovered(false)}
            >
              <div className="flex h-[185px] items-stretch gap-2 px-[16px] sm:h-[235px] sm:gap-3 sm:px-[20px] md:h-[205px] md:gap-2 md:px-[17px] lg:h-[235px] lg:gap-3 lg:px-[20px] xl:h-[250px] xl:gap-3.5 2xl:h-[260px]">

                {panels.map((panel, index) => (
                  <MotionPanel
                    key={panel.label}
                    panel={panel}
                    activeIndex={activeImages[index]}
                    paused={animationPaused}
                  />
                ))}
              </div>

              {/* Discreet animation control */}
              {!reducedMotion && (
                <button
                  type="button"
                  onClick={() =>
                    setPaused((previous) => !previous)
                  }
                  aria-label={
                    paused
                      ? "Resume image animation"
                      : "Pause image animation"
                  }
                  className="absolute -bottom-1 left-0 z-40 flex size-7 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-[#062B39]/95 text-white transition-colors hover:border-[#BDF477] hover:text-[#BDF477] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#BDF477]"
                >
                  {paused ? (
                    <Play
                      size={10}
                      fill="currentColor"
                    />
                  ) : (
                    <Pause
                      size={10}
                      fill="currentColor"
                    />
                  )}
                </button>
              )}
            </div>

            {/* Compact supporting copy */}
            <div className="mt-4 border-l-2 border-[#BDF477]/80 pl-3">

              <p className="max-w-[560px] text-[12px] leading-[1.65] text-white/80 sm:text-[13px] lg:text-sm">
                Expert insights on sports medicine,
                orthopaedic rehabilitation, exercise
                and healthier living.
              </p>
            </div>

            {/* ==================================
                REFINED EXPLORE CTA
            ================================== */}

            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">

              <a
                href="#talks-library"
                onClick={(event) => {
                  const library =
                    document.getElementById(
                      "talks-library"
                    );

                  if (!library) return;

                  event.preventDefault();

                  library.scrollIntoView({
                    behavior: reducedMotion
                      ? "instant"
                      : "smooth",
                    block: "start",
                  });
                }}
                className="group inline-flex min-h-[44px] items-center justify-between gap-5 rounded-full bg-[#BDF477] py-1 pl-4 pr-1 text-[#082F3E] shadow-[0_5px_20px_rgba(189,244,119,0.1)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#D6FFA0] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#BDF477] motion-reduce:transition-none sm:min-h-[46px] sm:pl-5"
              >
                <span className="text-xs font-bold tracking-tight sm:text-[13px]">
                  Explore FitSol Talks
                </span>

                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#082F3E] text-[#BDF477] transition-transform duration-300 group-hover:rotate-45 motion-reduce:transition-none">

                  <ArrowDownRight
                    strokeWidth={1.8}
                    className="size-[18px]"
                  />
                </span>
              </a>

              <span className="hidden items-center gap-2 text-[11px] text-white/65 lg:inline-flex">

                <Play
                  size={12}
                  strokeWidth={1.5}
                />

                Learn at your own pace
              </span>
            </div>
          </div>

          {/* ======================================
              RIGHT FEATURED VIDEO COLUMN
          ====================================== */}

          <div className="relative min-w-0 border-t border-white/10 pt-5 md:border-t-0 md:pt-0">

            <FeaturedTalk
              video={featuredVideo}
              onPlay={handleVideoPlay}
              paused={animationPaused}
            />
          </div>
        </div>
      </div>

      {/* Fine section finishing line */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-[#149DDB]/30 via-[#089B92]/40 to-[#BDF477]/30"
      />
    </section>
  );
}
