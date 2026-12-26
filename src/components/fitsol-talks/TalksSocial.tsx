
"use client";

import {
  ArrowUpRight,
  ArrowRight,
  AudioLines,
  Activity,
  Play,
  Camera,
  Users,
  Globe,
} from "lucide-react";

import type { SocialLink } from "@/lib/fitsol-talks/types";

/* ======================================================
   TYPES
====================================================== */

type TalksSocialProps = {
  socialLinks: SocialLink[];
};

type Platform = "youtube" | "instagram" | "facebook";

/* ======================================================
   IMAGE CONFIGURATION

   Reuse your existing FitSol Talks hero images.
   Update these paths if your image folder is different.
====================================================== */

const SOCIAL_IMAGES = {
  youtube: "/fitsol-talks/sport1.png",

  instagram: [
    {
      src: "/fitsol-talks/socialMedia.jpg",
      alt: "Sports performance and athletic training",
      label: "Perform",
    },
    {
      src: "/fitsol-talks/socialMedia2.png",
      alt: "Orthopaedic rehabilitation and recovery",
      label: "Recover",
    },
    {
      src: "/fitsol-talks/socialMedia3.png",
      alt: "Functional exercise and healthy movement",
      label: "Move",
    },
  ],
};

/* ======================================================
   PLATFORM ICONS

   Inline SVG — no additional icon packages required.
====================================================== */

function PlatformIcon({
  platform,
  className = "",
}: {
  platform: Platform;
  className?: string;
}) {
  if (platform === "youtube") {
    return (
      <svg
        viewBox="0 0 32 32"
        aria-hidden="true"
        className={className}
      >
        <rect
          x="1"
          y="5"
          width="30"
          height="22"
          rx="7"
          fill="#FF0033"
        />

        <path
          d="M13 10.5L23 16L13 21.5V10.5Z"
          fill="white"
        />
      </svg>
    );
  }

  if (platform === "instagram") {
    return (
      <span
        className={`inline-flex items-center justify-center rounded-[27%] bg-[radial-gradient(circle_at_25%_100%,#FFD776_0%,#F56040_32%,#E1306C_55%,#833AB4_80%,#405DE6_100%)] ${className}`}
      >
        <svg
          viewBox="0 0 32 32"
          aria-hidden="true"
          className="h-full w-full"
          fill="none"
        >
          <rect
            x="7"
            y="7"
            width="18"
            height="18"
            rx="5.5"
            stroke="white"
            strokeWidth="2"
          />

          <circle
            cx="16"
            cy="16"
            r="4.3"
            stroke="white"
            strokeWidth="2"
          />

          <circle
            cx="22"
            cy="10.5"
            r="1.3"
            fill="white"
          />
        </svg>
      </span>
    );
  }

  return (
    <svg
      viewBox="0 0 32 32"
      aria-hidden="true"
      className={className}
    >
      <circle
        cx="16"
        cy="16"
        r="16"
        fill="#1877F2"
      />

      <path
        d="M18.5 32V19.5H22.5L23.2 14.7H18.5V11.6C18.5 10.2 19 9.2 21 9.2H23.5V5C22.3 4.8 21 4.7 19.7 4.7C15.8 4.7 13.2 7.1 13.2 11.4V14.7H9V19.5H13.2V32H18.5Z"
        fill="white"
      />
    </svg>
  );
}

/* ======================================================
   SOCIAL LINK HELPERS
====================================================== */

function getPlatform(link: SocialLink) {
  const value = `${link.platform} ${link.url}`.toLowerCase();

  if (
    value.includes("youtube") ||
    value.includes("youtu.be")
  ) {
    return "youtube";
  }

  if (value.includes("instagram")) {
    return "instagram";
  }

  if (
    value.includes("facebook") ||
    value.includes("fb.com")
  ) {
    return "facebook";
  }

  return "other";
}

function hasValidUrl(link: SocialLink) {
  try {
    const url = new URL(link.url);

    return (
      url.protocol === "https:" ||
      url.protocol === "http:"
    );
  } catch {
    return false;
  }
}

/* ======================================================
   SECTION BACKGROUND
====================================================== */

function SocialBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[linear-gradient(180deg,#F4F6F0_0%,#F5F9F6_45%,#EDF6F1_100%)]" />

      {/* Blue ambient lighting */}
      <div className="absolute -left-[230px] top-[10%] size-[520px] rounded-full bg-[#149DDB]/[0.055] blur-[100px]" />

      {/* Green ambient lighting */}
      <div className="absolute -right-[200px] -top-[200px] size-[500px] rounded-full bg-[#16A34A]/[0.065] blur-[100px]" />

      {/* Architectural brand curves */}
      <svg
        viewBox="0 0 600 350"
        fill="none"
        className="absolute -right-16 -top-24 hidden w-[500px] md:block"
      >
        <circle
          cx="530"
          cy="20"
          r="160"
          stroke="#149DDB"
          strokeOpacity=".08"
        />

        <circle
          cx="530"
          cy="20"
          r="190"
          stroke="#089B92"
          strokeOpacity=".07"
        />

        <circle
          cx="530"
          cy="20"
          r="225"
          stroke="#16A34A"
          strokeOpacity=".06"
        />

        <path
          d="M0 350C160 130 430 210 600 0"
          stroke="#149DDB"
          strokeOpacity=".06"
          strokeWidth="12"
        />
      </svg>
    </div>
  );
}

/* ======================================================
   SECTION HEADER
====================================================== */

function SocialHeader() {
  return (
    <div className="mx-auto max-w-[850px] text-center">

      {/* Eyebrow */}
      <div className="mb-3 flex items-center justify-center gap-3">

        <span className="h-px w-7 bg-gradient-to-r from-transparent to-[#149DDB] sm:w-10" />

        <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#087F91] sm:text-[11px]">
          Beyond the Screen
        </span>

        <span className="h-px w-7 bg-gradient-to-l from-transparent to-[#16A34A] sm:w-10" />
      </div>

      {/* Main heading */}
      <h2
        id="talks-social-heading"
        className="text-[clamp(1.9rem,3.4vw,3rem)] font-bold leading-[1.12] tracking-[-0.045em] text-[#10475D]"
      >
        Stay connected.{" "}

        <span className="bg-[linear-gradient(110deg,#149DDB_0%,#089B92_48%,#16A34A_100%)] bg-clip-text text-transparent">
          Keep moving.
        </span>
      </h2>

      <p className="mx-auto mt-3 max-w-[650px] text-[13px] leading-[1.75] text-[#617982] sm:text-sm lg:text-[15px]">
        Your daily connection to better movement,
        recovery and healthier living. Explore FitSol
        beyond the clinic.
      </p>
    </div>
  );
}

/* ======================================================
   PLATFORM LABEL
====================================================== */

function PlatformLabel({
  platform,
  dark = false,
}: {
  platform: Platform;
  dark?: boolean;
}) {
  const names = {
    youtube: "YouTube",
    instagram: "Instagram",
    facebook: "Facebook",
  };

  return (
    <span
      className={`inline-flex w-fit items-center gap-2 rounded-full border px-2.5 py-1.5 ${
        dark
          ? "border-white/15 bg-white/10 text-white backdrop-blur-md"
          : "border-white/80 bg-white/80 text-[#10475D]"
      }`}
    >
      <PlatformIcon
        platform={platform}
        className="size-[20px] shrink-0"
      />

      <span className="text-[11px] font-semibold">
        {names[platform]}
      </span>
    </span>
  );
}

/* ======================================================
   REUSABLE ARROW CONTROL
====================================================== */

function ActionArrow({
  dark = false,
  className = "",
}: {
  dark?: boolean;
  className?: string;
}) {
  return (
    <span
      className={`flex size-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 group-hover:rotate-[8deg] group-hover:scale-105 motion-reduce:transform-none sm:size-10 ${
        dark
          ? "bg-[#BDF477] text-[#10475D]"
          : "border border-[#10475D]/10 bg-white text-[#087F91] group-hover:border-[#10475D] group-hover:bg-[#10475D] group-hover:text-white"
      } ${className}`}
    >
      <ArrowUpRight
        size={19}
        strokeWidth={1.8}
      />
    </span>
  );
}

/* ======================================================
   YOUTUBE — MAIN CINEMATIC PANEL
====================================================== */

function YouTubePanel({
  link,
}: {
  link: SocialLink;
}) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Explore FitSol on YouTube"
      className="group relative isolate flex min-h-[350px] flex-col justify-between overflow-hidden rounded-[20px] bg-[#10475D] p-5 text-white outline-none transition-shadow duration-500 hover:shadow-[0_15px_40px_rgba(16,71,93,0.2)] focus-visible:ring-2 focus-visible:ring-[#149DDB] focus-visible:ring-offset-4 sm:min-h-[370px] sm:p-6 lg:h-full lg:min-h-[390px] lg:p-7 xl:p-8"
    >
      {/* Full-bleed photograph */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={SOCIAL_IMAGES.youtube}
        alt="FitSol sports medicine and movement education"
        loading="lazy"
        className="absolute inset-0 -z-30 h-full w-full object-cover object-[center_40%] transition-transform duration-[1000ms] ease-out group-hover:scale-[1.055] motion-reduce:transform-none"
      />

      {/* Cinematic contrast */}
      <div className="absolute inset-0 -z-20 bg-[linear-gradient(90deg,rgba(5,38,48,0.96)_0%,rgba(8,52,65,0.82)_38%,rgba(8,52,65,0.18)_100%)]" />

      <div className="absolute inset-0 -z-20 bg-[linear-gradient(0deg,rgba(5,35,45,0.98)_0%,rgba(5,35,45,0.45)_40%,transparent_75%)]" />

      {/* Brand accent lighting */}
      <div className="absolute -bottom-32 -right-20 -z-10 size-[350px] rounded-full bg-[#089B92]/25 blur-[90px]" />

      {/* Architectural line work */}
      <div
        aria-hidden="true"
        className="absolute -right-20 -top-20 -z-10 size-[300px] rounded-full border border-white/10"
      />

      <div
        aria-hidden="true"
        className="absolute -right-12 -top-12 -z-10 size-[240px] rounded-full border border-white/10"
      />

      {/* Top platform information */}
      <div className="flex items-center justify-between gap-3">

        <PlatformLabel
          platform="youtube"
          dark
        />

        <span className="hidden items-center gap-2 text-[9px] font-medium uppercase tracking-[0.17em] text-white/70 sm:flex">

          <span className="size-1.5 rounded-full bg-[#BDF477]" />

          FitSol Media
        </span>
      </div>

      {/* Cinematic play control */}
      <div
        aria-hidden="true"
        className="absolute right-[13%] top-[38%] hidden sm:block"
      >
        <span className="relative flex size-[64px] items-center justify-center rounded-full border border-white/60 bg-white/15 text-white backdrop-blur-md transition-all duration-500 group-hover:scale-110 group-hover:border-[#BDF477] group-hover:bg-[#BDF477] group-hover:text-[#10475D] motion-reduce:transform-none xl:size-[76px]">

          <span className="absolute -inset-2 rounded-full border border-white/20 transition-all duration-500 group-hover:-inset-3 group-hover:border-[#BDF477]/40" />

          <Play
            size={26}
            fill="currentColor"
            strokeWidth={1.5}
            className="ml-1"
          />
        </span>
      </div>

      {/* Main editorial content */}
      <div className="relative mt-16 max-w-[420px]">

        <div className="mb-3 flex items-center gap-2.5">

          <span className="h-px w-6 bg-[#BDF477]" />

          <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#BDF477]">
            01 / Watch & Learn
          </span>
        </div>

        <h3 className="text-[clamp(1.9rem,3.3vw,3rem)] font-semibold leading-[1.06] tracking-[-0.045em]">

          Go beyond
          <br />

          <span className="text-[#BDF477]">
            the injury.
          </span>
        </h3>

        <p className="mt-3 max-w-[350px] text-[13px] leading-[1.75] text-white/75 sm:text-sm">
          Expert talks, clinical insights and meaningful
          conversations about your health, recovery
          and performance.
        </p>
      </div>

      {/* Footer CTA */}
      <div className="relative mt-5 flex items-center justify-between gap-4 border-t border-white/15 pt-4">

        <div className="flex items-center gap-2.5">

          <span className="flex size-8 items-center justify-center rounded-full border border-white/20 text-[#BDF477]">

            <Play
              size={13}
              fill="currentColor"
            />
          </span>

          <span className="text-[13px] font-semibold sm:text-sm">
            {link.cta || "Explore our channel"}
          </span>
        </div>

        <ActionArrow dark />
      </div>

      {/* Signature FitSol bottom line */}
      <span className="absolute inset-x-0 bottom-0 h-[3px] bg-gradient-to-r from-[#149DDB] via-[#089B92] to-[#16A34A]" />
    </a>
  );
}

/* ======================================================
   INSTAGRAM — INTERACTIVE PHOTO COLLAGE
====================================================== */

function InstagramCollage() {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-[105px] w-full items-center justify-center gap-1.5 overflow-hidden px-2 sm:h-[118px] lg:h-[108px] xl:h-[118px]"
    >
      {SOCIAL_IMAGES.instagram.map((image, index) => (
        <div
          key={image.src}
          className={`relative h-[90%] min-w-0 flex-1 overflow-hidden rounded-[9px] border-2 border-white/90 shadow-[0_4px_12px_rgba(16,71,93,0.1)] transition-all duration-500 ease-out motion-reduce:transform-none ${
            index === 0
              ? "-rotate-[5deg] translate-y-1 group-hover:-translate-y-1 group-hover:rotate-0"
              : index === 1
                ? "z-10 h-full group-hover:scale-[1.04]"
                : "rotate-[5deg] translate-y-1 group-hover:-translate-y-1 group-hover:rotate-0"
          }`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={image.src}
            alt={image.alt}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105 motion-reduce:transform-none"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#062F3C]/80 via-transparent to-transparent" />

          <span className="absolute inset-x-0 bottom-2 text-center text-[9px] font-semibold uppercase tracking-[0.12em] text-white">
            {image.label}
          </span>
        </div>
      ))}
    </div>
  );
}

/* ======================================================
   INSTAGRAM PANEL
====================================================== */

function InstagramPanel({
  link,
}: {
  link: SocialLink;
}) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Follow FitSol on Instagram"
      className="group relative isolate flex min-w-0 flex-col overflow-hidden rounded-[18px] border border-[#16A34A]/10 bg-[linear-gradient(125deg,#EAF6EB_0%,#D9EFDF_100%)] p-4 outline-none transition-all duration-300 hover:border-[#16A34A]/25 hover:shadow-[0_10px_30px_rgba(22,163,74,0.08)] focus-visible:ring-2 focus-visible:ring-[#16A34A] focus-visible:ring-offset-4 sm:p-5"
    >
      {/* Decorative geometry */}
      <div
        aria-hidden="true"
        className="absolute -right-12 -top-20 -z-10 size-[220px] rounded-full border border-[#16A34A]/10"
      />

      <div
        aria-hidden="true"
        className="absolute -right-6 -top-14 -z-10 size-[170px] rounded-full border border-[#16A34A]/10"
      />

      {/* Platform header */}
      <div className="flex items-center justify-between gap-2">

        <PlatformLabel platform="instagram" />

        <Camera
          size={22}
          strokeWidth={1.25}
          className="text-[#16843F]/40"
        />
      </div>

      {/* Editorial heading */}
      <div className="mt-3">

        <p className="text-[9px] font-bold uppercase tracking-[0.15em] text-[#16843F]">
          02 / Everyday Inspiration
        </p>

        <h3 className="mt-1.5 text-[clamp(1.15rem,1.8vw,1.55rem)] font-bold leading-tight tracking-[-0.035em] text-[#10475D]">
          Movement in moments.
        </h3>
      </div>

      {/* Curated image collage */}
      <div className="my-3">

        <InstagramCollage />
      </div>

      {/* CTA */}
      <div className="mt-auto flex items-center justify-between gap-3 border-t border-[#16A34A]/10 pt-3">

        <span className="text-[12px] font-semibold text-[#10475D] sm:text-[13px]">
          {link.cta || "Follow on Instagram"}
        </span>

        <ActionArrow className="!size-8 sm:!size-9" />
      </div>
    </a>
  );
}

/* ======================================================
   FACEBOOK — COMMUNITY PANEL
====================================================== */

function FacebookPanel({
  link,
}: {
  link: SocialLink;
}) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Connect with FitSol on Facebook"
      className="group relative isolate flex min-w-0 flex-col justify-between overflow-hidden rounded-[18px] border border-[#149DDB]/10 bg-[linear-gradient(120deg,#E8F4FC_0%,#DCEEF7_100%)] p-4 outline-none transition-all duration-300 hover:border-[#149DDB]/25 hover:shadow-[0_10px_30px_rgba(20,157,219,0.08)] focus-visible:ring-2 focus-visible:ring-[#149DDB] focus-visible:ring-offset-4 sm:p-5"
    >
      {/* Large abstract community graphic */}
      <div
        aria-hidden="true"
        className="absolute -right-5 bottom-0 -z-10 opacity-[0.07]"
      >
        <Users
          size={150}
          strokeWidth={0.8}
          className="text-[#087DB5]"
        />
      </div>

      <div
        aria-hidden="true"
        className="absolute -right-14 -top-14 -z-10 size-[200px] rounded-full border border-[#149DDB]/10"
      />

      {/* Platform header */}
      <div className="flex items-center justify-between gap-3">

        <PlatformLabel platform="facebook" />

        <Users
          size={22}
          strokeWidth={1.25}
          className="text-[#087DB5]/40"
        />
      </div>

      {/* Content */}
      <div className="mt-3">

        <p className="text-[9px] font-bold uppercase tracking-[0.15em] text-[#087DB5]">
          03 / Stay Informed
        </p>

        <h3 className="mt-1.5 text-[clamp(1.15rem,1.8vw,1.55rem)] font-bold leading-tight tracking-[-0.035em] text-[#10475D]">
          Better, together.
        </h3>

        <p className="mt-1.5 max-w-[360px] text-[12px] leading-[1.65] text-[#617982]">
          Clinic updates, health awareness and
          inspiring community stories.
        </p>
      </div>

      {/* CTA */}
      <div className="mt-3 flex items-center justify-between gap-3 border-t border-[#149DDB]/10 pt-3">

        <span className="text-[12px] font-semibold text-[#10475D] sm:text-[13px]">
          {link.cta || "Connect on Facebook"}
        </span>

        <ActionArrow className="!size-8 sm:!size-9" />
      </div>
    </a>
  );
}

/* ======================================================
   ADDITIONAL SOCIAL PLATFORMS

   Supports future platforms added through Google Sheets.
====================================================== */

function AdditionalSocialPanel({
  link,
}: {
  link: SocialLink;
}) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-center gap-4 rounded-[14px] border border-[#10475D]/10 bg-white p-4 transition-all duration-300 hover:border-[#087F91]/30 hover:shadow-[0_6px_20px_rgba(16,71,93,0.06)] focus-visible:outline-2 focus-visible:outline-[#149DDB]"
    >
      <span className="flex size-11 shrink-0 items-center justify-center rounded-[12px] bg-[#E5F4F3] text-[#087F91]">

        <Globe
          size={22}
          strokeWidth={1.6}
        />
      </span>

      <div className="min-w-0 flex-1">

        <h3 className="text-sm font-semibold text-[#10475D]">
          {link.platform}
        </h3>

        <p className="mt-1 text-xs text-[#617982]">
          {link.cta || `Connect on ${link.platform}`}
        </p>
      </div>

      <ActionArrow />
    </a>
  );
}

/* ======================================================
   SIGNATURE CLOSING STRIP
====================================================== */

function SocialClosingStrip() {
  const waveform = [
    5, 10, 16, 8, 20, 12, 27,
    17, 32, 19, 25, 13, 20, 10,
    15, 8, 5,
  ];

  return (
    <div className="mt-6 flex flex-col items-center justify-between gap-4 border-t border-[#10475D]/10 pt-5 sm:flex-row sm:gap-6">

      {/* Left identity */}
      <div className="flex items-center gap-2.5">

        <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-[#087F91]/10 bg-white/80 text-[#087F91]">

          <Activity
            size={18}
            strokeWidth={1.6}
          />
        </span>

        <div>

          <p className="text-[12px] font-semibold text-[#10475D]">
            One community. Better movement.
          </p>

          <p className="mt-0.5 text-[10px] text-[#617982]">
            Knowledge that goes beyond the clinic.
          </p>
        </div>
      </div>

      {/* Media waveform */}
      <div
        aria-hidden="true"
        className="hidden flex-1 items-center justify-center gap-[3px] lg:flex"
      >
        <span className="mr-3 h-px w-12 bg-gradient-to-r from-transparent to-[#149DDB]/30 xl:w-20" />

        {waveform.map((height, index) => (
          <span
            key={index}
            className="w-[2px] rounded-full bg-gradient-to-t from-[#149DDB] to-[#16A34A] opacity-60"
            style={{
              height: `${height}px`,
            }}
          />
        ))}

        <span className="ml-3 h-px w-12 bg-gradient-to-l from-transparent to-[#16A34A]/30 xl:w-20" />
      </div>

      {/* Return to library */}
      <a
        href="#talks-library"
        className="group inline-flex shrink-0 items-center gap-2 text-[12px] font-semibold text-[#087F91] transition-colors hover:text-[#10475D]"
      >
        <AudioLines
          size={16}
          strokeWidth={1.6}
        />

        Explore more talks

        <ArrowRight
          size={15}
          className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transform-none"
        />
      </a>
    </div>
  );
}

/* ======================================================
   MAIN SOCIAL SECTION
====================================================== */

export default function TalksSocial({
  socialLinks,
}: TalksSocialProps) {

  /* Only use valid links from Google Sheets */
  const validLinks = socialLinks.filter(hasValidUrl);

  const youtube = validLinks.find(
    (link) => getPlatform(link) === "youtube"
  );

  const instagram = validLinks.find(
    (link) => getPlatform(link) === "instagram"
  );

  const facebook = validLinks.find(
    (link) => getPlatform(link) === "facebook"
  );

  const additionalLinks = validLinks.filter(
    (link) => getPlatform(link) === "other"
  );

  const hasSidePanels = Boolean(
    instagram || facebook
  );

  /* Hide the section if no social links are available */
  if (validLinks.length === 0) {
    return null;
  }

  return (
    <section
      id="talks-social"
      aria-labelledby="talks-social-heading"
      className="relative isolate w-full overflow-hidden bg-[#F4F6F0] pb-8 pt-9 sm:pb-10 sm:pt-11 lg:pb-10 lg:pt-12"
    >
      <SocialBackground />

      {/* Shared FitSol container */}
      <div className="relative mx-auto w-full max-w-[1600px] px-5 sm:px-10 lg:px-16 xl:px-[6%]">

        {/* ==========================================
            SECTION HEADER
        ========================================== */}

        <SocialHeader />

        {/* ==========================================
            ADAPTIVE SOCIAL BENTO
        ========================================== */}

        {(youtube || hasSidePanels) && (
          <div
            className={`mt-6 grid items-stretch gap-3.5 sm:mt-7 sm:gap-4 lg:mt-8 ${
              youtube && hasSidePanels
                ? "lg:grid-cols-[1.4fr_1fr]"
                : "grid-cols-1"
            }`}
          >
            {/* Main YouTube panel */}
            {youtube && (
              <YouTubePanel link={youtube} />
            )}

            {/* Instagram and Facebook panels */}
            {hasSidePanels && (
              <div
                className={`grid min-w-0 gap-3.5 sm:gap-4 ${
                  instagram && facebook
                    ? youtube
                      ? "md:grid-cols-2 lg:grid-cols-1 lg:grid-rows-[1.15fr_0.85fr]"
                      : "md:grid-cols-2"
                    : "grid-cols-1"
                }`}
              >
                {instagram && (
                  <InstagramPanel link={instagram} />
                )}

                {facebook && (
                  <FacebookPanel link={facebook} />
                )}
              </div>
            )}
          </div>
        )}

        {/* ==========================================
            FUTURE SOCIAL PLATFORMS
        ========================================== */}

        {additionalLinks.length > 0 && (
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">

            {additionalLinks.map((link, index) => (
              <AdditionalSocialPanel
                key={`${link.platform}-${index}`}
                link={link}
              />
            ))}
          </div>
        )}

        {/* ==========================================
            CLOSING IDENTITY
        ========================================== */}

        <SocialClosingStrip />
      </div>
    </section>
  );
}
