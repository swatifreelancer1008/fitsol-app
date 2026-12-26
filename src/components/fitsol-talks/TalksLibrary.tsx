
"use client";

import { useMemo, useState } from "react";

import {
  Activity,
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Bone,
  Check,
  ChevronDown,
  Clock3,
  Dumbbell,
  Film,
  HeartPulse,
  Layers3,
  Mic,
  Play,
  Search,
  SearchX,
  SlidersHorizontal,
  X,
} from "lucide-react";

import type {
  TalkVideo,
  TalkCategoryWithVideos,
} from "@/lib/fitsol-talks/types";

/* =========================================================
   TYPES
========================================================= */

type TalksLibraryProps = {
  categories: TalkCategoryWithVideos[];
  videos: TalkVideo[];
  onPlay: (video: TalkVideo) => void;
};

type SortOption =
  | "recommended"
  | "newest"
  | "shortest"
  | "longest";

type DurationOption =
  | "all"
  | "under5"
  | "5to20"
  | "over20";

/* =========================================================
   CONFIGURATION
========================================================= */

const INITIAL_COUNT = 12;
const LOAD_MORE_COUNT = 8;

const CATEGORY_THEMES = {
  all: {
    icon: Layers3,
    color: "#087F91",
    background: "#E5F4F3",
    label: "Video insight",
    gradient: "linear-gradient(90deg,#149DDB,#16A34A)",
  },

  "sports-medicine": {
    icon: Activity,
    color: "#087DB5",
    background: "#E5F4FC",
    label: "Expert talk",
    gradient: "linear-gradient(90deg,#149DDB,#087F91)",
  },

  "orthopaedic-rehabilitation": {
    icon: Bone,
    color: "#16843F",
    background: "#E6F5E9",
    label: "Recovery insight",
    gradient: "linear-gradient(90deg,#089B92,#16A34A)",
  },

  exercises: {
    icon: Dumbbell,
    color: "#16843F",
    background: "#E6F5E9",
    label: "Exercise demonstration",
    gradient: "linear-gradient(90deg,#089B92,#16A34A)",
  },

  wellness: {
    icon: HeartPulse,
    color: "#087F91",
    background: "#E5F4F3",
    label: "Wellness insight",
    gradient: "linear-gradient(90deg,#149DDB,#16A34A)",
  },

  podcasts: {
    icon: Mic,
    color: "#10475D",
    background: "#E7F0F5",
    label: "Expert conversation",
    gradient: "linear-gradient(90deg,#10475D,#149DDB)",
  },
};

function getTheme(slug: string) {
  return (
    CATEGORY_THEMES[
      slug as keyof typeof CATEGORY_THEMES
    ] || CATEGORY_THEMES.all
  );
}

function getPublishedTime(value?: string | null) {
  if (!value) return 0;

  const time = Date.parse(value);

  return Number.isFinite(time) ? time : 0;
}

function getDuration(video: TalkVideo) {
  const seconds = Number(video.durationSeconds);

  return Number.isFinite(seconds) && seconds > 0
    ? seconds
    : 0;
}

function getContentLabel(
  video: TalkVideo,
  slug: string
) {
  const duration = getDuration(video);

  if (slug === "exercises") {
    return duration > 0 && duration <= 60
      ? "Quick exercise"
      : "Exercise guide";
  }

  return getTheme(slug).label;
}

function cleanDescription(value?: string | null) {
  return (value || "")
    .replace(/https?:\/\/\S+/g, "")
    .replace(/[*_#]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

/* =========================================================
   BACKGROUND
========================================================= */

function LibraryBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[linear-gradient(180deg,#F4F8F6_0%,#F7FAF7_35%,#F1F7F3_80%,#F4F6F0_100%)]" />

      {/* Ambient FitSol colours */}
      <div className="absolute -left-[250px] top-[10%] size-[600px] rounded-full bg-[#149DDB]/[0.045] blur-[120px]" />

      <div className="absolute -right-[220px] top-[30%] size-[550px] rounded-full bg-[#16A34A]/[0.045] blur-[120px]" />

      {/* Architectural line graphics */}
      <svg
        viewBox="0 0 650 350"
        fill="none"
        className="absolute -right-16 -top-16 hidden w-[550px] lg:block"
      >
        <circle
          cx="580"
          cy="0"
          r="170"
          stroke="#149DDB"
          strokeOpacity=".07"
        />

        <circle
          cx="580"
          cy="0"
          r="210"
          stroke="#089B92"
          strokeOpacity=".065"
        />

        <circle
          cx="580"
          cy="0"
          r="250"
          stroke="#16A34A"
          strokeOpacity=".055"
        />

        <path
          d="M0 350C200 140 480 230 650 0"
          stroke="#149DDB"
          strokeOpacity=".045"
          strokeWidth="14"
        />
      </svg>
    </div>
  );
}

/* =========================================================
   EDITORIAL SECTION HEADER
========================================================= */

function LibraryHeader({
  videoCount,
  categoryCount,
}: {
  videoCount: number;
  categoryCount: number;
}) {
  return (
    <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">

      {/* Heading */}
      <div className="max-w-[780px]">

        <div className="mb-3 flex items-center gap-2.5">

          <span className="relative flex size-2">

            <span className="absolute inline-flex size-full rounded-full bg-[#16A34A]/30" />

            <span className="relative inline-flex size-2 rounded-full bg-[#16A34A]" />
          </span>

          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#087F91] sm:text-[11px]">
            The Knowledge Library
          </span>

          <span className="h-px w-10 bg-gradient-to-r from-[#149DDB]/50 to-transparent" />
        </div>

        <h2
          id="talks-library-heading"
          className="text-[clamp(1.9rem,3.5vw,3.2rem)] font-bold leading-[1.12] tracking-[-0.045em] text-[#10475D]"
        >
          Discover. Learn.{" "}

          <span className="bg-[linear-gradient(110deg,#149DDB_0%,#089B92_50%,#16A34A_100%)] bg-clip-text text-transparent">
            Move better.
          </span>
        </h2>

        <p className="mt-3 max-w-[670px] text-[13px] leading-[1.75] text-[#617982] sm:text-sm lg:text-[15px]">
          Explore expert-led insights into sports medicine,
          orthopaedic rehabilitation, exercise and healthier
          living — all in one place.
        </p>
      </div>

      {/* Compact statistics */}
      <div className="hidden shrink-0 items-center divide-x divide-[#10475D]/10 lg:flex">

        <div className="pr-7 xl:pr-9">

          <div className="flex items-baseline gap-1">

            <span className="text-[34px] font-semibold leading-none tracking-[-0.05em] text-[#10475D]">
              {String(videoCount).padStart(2, "0")}
            </span>

            <span className="text-xl font-medium text-[#16A34A]">
              .
            </span>
          </div>

          <p className="mt-2 text-[11px] font-medium text-[#617982]">
            Published videos
          </p>
        </div>

        <div className="pl-7 xl:pl-9">

          <div className="flex items-baseline gap-1">

            <span className="text-[34px] font-semibold leading-none tracking-[-0.05em] text-[#10475D]">
              {String(categoryCount).padStart(2, "0")}
            </span>

            <span className="text-xl font-medium text-[#149DDB]">
              .
            </span>
          </div>

          <p className="mt-2 text-[11px] font-medium text-[#617982]">
            Knowledge areas
          </p>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   CATEGORY NAVIGATION

   Minimal editorial tabs instead of large category tiles.
========================================================= */

function CategoryTab({
  slug,
  name,
  count,
  active,
  onClick,
}: {
  slug: string;
  name: string;
  count: number;
  active: boolean;
  onClick: () => void;
}) {
  const theme = getTheme(slug);
  const Icon = theme.icon;

  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`group relative flex shrink-0 items-center justify-center gap-2.5 whitespace-nowrap px-3 py-4 outline-none transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#149DDB] sm:px-4 lg:flex-1 lg:px-2 xl:px-4 ${
        active
          ? "text-[#10475D]"
          : "text-[#617982] hover:text-[#087F91]"
      }`}
    >
      <span
        className={`flex size-8 shrink-0 items-center justify-center rounded-[8px] transition-all duration-300 ${
          active
            ? "bg-[#10475D] text-white"
            : "bg-transparent group-hover:bg-[#E5F4F3]"
        }`}
      >
        <Icon
          size={17}
          strokeWidth={1.7}
        />
      </span>

      <span className="text-[12px] font-semibold xl:text-[13px]">
        {name}
      </span>

      <span
        className={`rounded-md px-1.5 py-0.5 text-[10px] font-medium tabular-nums ${
          active
            ? "bg-[#E0F1E8] text-[#16843F]"
            : "bg-[#10475D]/[0.045] text-[#789096]"
        }`}
      >
        {count}
      </span>

      {/* Animated underline */}
      <span
        className={`absolute inset-x-2 bottom-0 h-[3px] origin-center rounded-full transition-transform duration-300 ease-out motion-reduce:transition-none ${
          active
            ? "scale-x-100"
            : "scale-x-0 group-hover:scale-x-50"
        }`}
        style={{
          background: theme.gradient,
        }}
      />
    </button>
  );
}

function CategoryNavigation({
  categories,
  videoCount,
  activeCategory,
  onChange,
}: {
  categories: TalkCategoryWithVideos[];
  videoCount: number;
  activeCategory: string;
  onChange: (slug: string) => void;
}) {
  return (
    <nav
      aria-label="Video categories"
      className="mt-6 border-y border-[#10475D]/10 sm:mt-8"
    >
      <div className="flex items-stretch overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">

        <CategoryTab
          slug="all"
          name="All videos"
          count={videoCount}
          active={activeCategory === "all"}
          onClick={() => onChange("all")}
        />

        {categories.map((category) => (
          <CategoryTab
            key={category.slug}
            slug={category.slug}
            name={category.name}
            count={category.videoCount}
            active={activeCategory === category.slug}
            onClick={() => onChange(category.slug)}
          />
        ))}
      </div>
    </nav>
  );
}

/* =========================================================
   FILTER SELECT
========================================================= */

function FilterSelect({
  label,
  value,
  onChange,
  options,
  icon: Icon,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: {
    label: string;
    value: string;
  }[];
  icon: typeof Clock3;
}) {
  return (
    <div className="relative min-w-0 flex-1 sm:flex-none">

      <Icon
        size={15}
        strokeWidth={1.7}
        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#087F91]"
      />

      <select
        aria-label={label}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-[42px] w-full cursor-pointer appearance-none rounded-[8px] border border-[#10475D]/10 bg-white pl-9 pr-8 text-[12px] font-medium text-[#10475D] outline-none transition-colors hover:border-[#087F91]/30 focus:border-[#149DDB] sm:min-w-[145px]"
      >
        {options.map((option) => (
          <option
            key={option.value}
            value={option.value}
          >
            {option.label}
          </option>
        ))}
      </select>

      <ChevronDown
        size={13}
        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#617982]"
      />
    </div>
  );
}

/* =========================================================
   SEARCH AND FILTER TOOLBAR
========================================================= */

function SearchToolbar({
  search,
  setSearch,
  duration,
  setDuration,
  sort,
  setSort,
}: {
  search: string;
  setSearch: (value: string) => void;
  duration: DurationOption;
  setDuration: (value: DurationOption) => void;
  sort: SortOption;
  setSort: (value: SortOption) => void;
}) {
  return (
    <div className="mt-5 flex flex-col gap-2.5 md:flex-row md:items-center md:justify-between">

      {/* Search input */}
      <div className="relative w-full md:max-w-[460px]">

        <Search
          size={17}
          strokeWidth={1.7}
          className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#087F91]"
        />

        <input
          type="search"
          aria-label="Search videos"
          placeholder="Search talks, exercises and topics..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          className="h-[42px] w-full rounded-[8px] border border-[#10475D]/10 bg-white pl-10 pr-10 text-[12px] text-[#10475D] outline-none transition-all placeholder:text-[#829599] focus:border-[#149DDB] focus:ring-2 focus:ring-[#149DDB]/10 [&::-webkit-search-cancel-button]:hidden"
        />

        {search && (
          <button
            type="button"
            aria-label="Clear search"
            onClick={() => setSearch("")}
            className="absolute right-2 top-1/2 flex size-7 -translate-y-1/2 items-center justify-center rounded-full text-[#617982] hover:bg-[#E5F4F3] hover:text-[#10475D]"
          >
            <X size={15} />
          </button>
        )}
      </div>

      {/* Filter controls */}
      <div className="flex items-center gap-2.5">

        <FilterSelect
          label="Filter by duration"
          icon={Clock3}
          value={duration}
          onChange={(value) =>
            setDuration(value as DurationOption)
          }
          options={[
            {
              value: "all",
              label: "Any duration",
            },
            {
              value: "under5",
              label: "Under 5 min",
            },
            {
              value: "5to20",
              label: "5–20 min",
            },
            {
              value: "over20",
              label: "Over 20 min",
            },
          ]}
        />

        <FilterSelect
          label="Sort videos"
          icon={SlidersHorizontal}
          value={sort}
          onChange={(value) =>
            setSort(value as SortOption)
          }
          options={[
            {
              value: "recommended",
              label: "Recommended",
            },
            {
              value: "newest",
              label: "Newest first",
            },
            {
              value: "shortest",
              label: "Shortest first",
            },
            {
              value: "longest",
              label: "Longest first",
            },
          ]}
        />
      </div>
    </div>
  );
}

/* =========================================================
   PROFESSIONAL VIDEO THUMBNAIL

   - Full-bleed photograph
   - No permanent dark overlay
   - Hover-only central play control
   - Compact duration badge
   - Category-specific accent line
========================================================= */

function VideoThumbnail({
  video,
  slug,
  large = false,
}: {
  video: TalkVideo;
  slug: string;
  large?: boolean;
}) {
  const theme = getTheme(slug);

  const fallbackThumbnail =
    `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`;

  const [failedSource, setFailedSource] =
    useState<string | null>(null);

  const [fallbackFailed, setFallbackFailed] =
    useState(false);

  const primarySource =
    video.thumbnail || fallbackThumbnail;

  const imageSource =
    failedSource === primarySource
      ? fallbackThumbnail
      : primarySource;

  const contentLabel = getContentLabel(video, slug);

  return (
    <div className="relative isolate aspect-video w-full overflow-hidden bg-[#10475D]">

      {/* Thumbnail */}
      {!fallbackFailed ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={imageSource}
          alt=""
          loading="lazy"
          decoding="async"
          onError={() => {
            if (imageSource === fallbackThumbnail) {
              setFallbackFailed(true);
            } else {
              setFailedSource(primarySource);
            }
          }}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045] group-focus-visible:scale-[1.045] motion-reduce:transform-none"
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center bg-[linear-gradient(135deg,#10475D,#087F91)]">

          <Film
            size={38}
            strokeWidth={1.2}
            className="text-white/50"
          />
        </div>
      )}

      {/* Small content-type label */}
      <div className="absolute left-2.5 top-2.5 z-20">

        <span
          className="inline-flex items-center gap-1.5 rounded-[4px] px-2 py-1 text-[8px] font-bold uppercase tracking-[0.08em] text-white shadow-sm sm:text-[9px]"
          style={{
            backgroundColor:
              slug === "exercises"
                ? "#167A3B"
                : "#10475D",
          }}
        >
          {video.featured ? (
            <>
              <span className="size-1.5 rounded-full bg-[#BDF477]" />

              Featured
            </>
          ) : (
            contentLabel
          )}
        </span>
      </div>

      {/* Hover overlay */}
      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 bg-[#062F3D]/0 opacity-0 transition-all duration-300 group-hover:bg-[#062F3D]/35 group-hover:opacity-100 group-focus-visible:bg-[#062F3D]/35 group-focus-visible:opacity-100 motion-reduce:transition-none">

        <span
          className={`relative flex scale-90 items-center justify-center rounded-full border border-white/80 bg-white text-[#10475D] shadow-[0_8px_30px_rgba(0,0,0,0.2)] transition-transform duration-300 group-hover:scale-100 group-focus-visible:scale-100 motion-reduce:transform-none ${
            large
              ? "size-16 sm:size-[72px]"
              : "size-12 sm:size-14"
          }`}
        >
          <span className="absolute -inset-2 rounded-full border border-white/40" />

          <Play
            size={large ? 25 : 21}
            fill="currentColor"
            strokeWidth={1.5}
            className="ml-0.5"
          />
        </span>

        <span className="text-[10px] font-semibold tracking-wide text-white">
          Watch now
        </span>
      </div>

      {/* Duration */}
      {video.duration && (
        <span className="absolute bottom-2.5 right-2.5 z-20 rounded-[4px] bg-[#071F29]/90 px-2 py-1 text-[10px] font-medium tabular-nums text-white backdrop-blur-sm sm:text-[11px]">
          {video.duration}
        </span>
      )}

      {/* Animated brand accent */}
      <span
        className="absolute inset-x-0 bottom-0 z-20 h-[3px] origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100 group-focus-visible:scale-x-100 motion-reduce:transition-none"
        style={{
          background: theme.gradient,
        }}
      />
    </div>
  );
}

/* =========================================================
   MINIMAL CATEGORY LABEL
========================================================= */

function CategoryLabel({
  slug,
  name,
}: {
  slug: string;
  name: string;
}) {
  const theme = getTheme(slug);

  return (
    <div className="flex min-w-0 items-center gap-1.5">

      <span
        className="size-[6px] shrink-0 rounded-full"
        style={{
          backgroundColor: theme.color,
        }}
      />

      <span
        className="truncate text-[9px] font-bold uppercase tracking-[0.065em] sm:text-[10px]"
        style={{
          color: theme.color,
        }}
      >
        {name || "FitSol Talks"}
      </span>
    </div>
  );
}

/* =========================================================
   PREMIUM VIDEO CARD
========================================================= */

function VideoCard({
  video,
  slug,
  onPlay,
}: {
  video: TalkVideo;
  slug: string;
  onPlay: (video: TalkVideo) => void;
}) {
  const theme = getTheme(slug);

  return (
    <button
      type="button"
      onClick={() => onPlay(video)}
      aria-label={`Watch ${video.title}`}
      className="group relative flex h-full min-w-0 flex-col overflow-hidden rounded-[12px] border border-[#10475D]/[0.09] bg-white text-left outline-none transition-[transform,border-color,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:border-[#087F91]/30 hover:shadow-[0_12px_30px_rgba(16,71,93,0.1)] focus-visible:ring-2 focus-visible:ring-[#149DDB] focus-visible:ring-offset-3 motion-reduce:transform-none motion-reduce:transition-none"
    >
      {/* Full-width thumbnail */}
      <VideoThumbnail
        key={`${video.id}-${video.thumbnail}`}
        video={video}
        slug={slug}
      />

      {/* Compact editorial content */}
      <div className="flex flex-1 flex-col px-3.5 pb-3.5 pt-3.5 sm:px-4 sm:pb-4 sm:pt-4">

        <CategoryLabel
          slug={slug}
          name={video.categoryName}
        />

        {/* Consistent two-line title area */}
        <h3 className="mt-2 min-h-[42px] line-clamp-2 text-[14px] font-semibold leading-[1.5] tracking-[-0.018em] text-[#10475D] transition-colors duration-300 group-hover:text-[#087F91] sm:min-h-[46px] sm:text-[15px] xl:text-[16px]">
          {video.title}
        </h3>

        {/* Card footer */}
        <div className="mt-auto pt-3.5">

          <div className="flex items-center justify-between gap-2 border-t border-[#10475D]/[0.075] pt-3">

            <div className="flex min-w-0 items-center gap-1.5">

              <span
                className="shrink-0"
                style={{
                  color: theme.color,
                }}
              >
                {slug === "exercises" ? (
                  <Dumbbell
                    size={14}
                    strokeWidth={1.6}
                  />
                ) : (
                  <Film
                    size={14}
                    strokeWidth={1.6}
                  />
                )}
              </span>

              <span className="truncate text-[10px] font-medium text-[#71858A] sm:text-[11px]">
                {theme.label}
              </span>
            </div>

            {/* Dedicated play action */}
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#10475D] text-white transition-all duration-300 group-hover:scale-105 group-hover:bg-[#16A34A] group-focus-visible:bg-[#16A34A] motion-reduce:transform-none sm:size-9">

              <Play
                size={13}
                fill="currentColor"
                strokeWidth={1.5}
                className="ml-0.5"
              />
            </span>
          </div>
        </div>
      </div>
    </button>
  );
}

/* =========================================================
   SINGLE VIDEO — EDITORIAL LAYOUT

   Avoids a large empty grid when only one result exists.
========================================================= */

function EditorialVideo({
  video,
  slug,
  onPlay,
}: {
  video: TalkVideo;
  slug: string;
  onPlay: (video: TalkVideo) => void;
}) {
  const description = cleanDescription(
    video.description
  );

  const theme = getTheme(slug);

  return (
    <article className="group grid overflow-hidden rounded-[14px] border border-[#10475D]/10 bg-white transition-shadow duration-300 hover:shadow-[0_12px_35px_rgba(16,71,93,0.08)] md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] xl:grid-cols-[minmax(0,460px)_minmax(0,1fr)]">

      {/* Thumbnail button */}
      <button
        type="button"
        onClick={() => onPlay(video)}
        aria-label={`Watch ${video.title}`}
        className="group relative block self-center overflow-hidden outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#149DDB]"
      >
        <VideoThumbnail
          key={`${video.id}-${video.thumbnail}`}
          video={video}
          slug={slug}
          large
        />
      </button>

      {/* Editorial content */}
      <div className="flex flex-col justify-center p-5 sm:p-7 lg:px-9 lg:py-6 xl:px-10">

        <div className="flex flex-wrap items-center gap-3">

          <CategoryLabel
            slug={slug}
            name={video.categoryName}
          />

          <span className="h-3 w-px bg-[#10475D]/15" />

          <span className="text-[10px] font-medium text-[#617982]">
            {theme.label}
          </span>
        </div>

        <h3 className="mt-3 text-[clamp(1.3rem,2.3vw,2rem)] font-bold leading-[1.25] tracking-[-0.035em] text-[#10475D]">
          {video.title}
        </h3>

        {description && (
          <p className="mt-3 line-clamp-3 max-w-[650px] text-[13px] leading-[1.7] text-[#617982] sm:text-sm">
            {description}
          </p>
        )}

        <div className="mt-4 flex flex-wrap items-center gap-4">

          <span className="flex items-center gap-1.5 text-[11px] font-medium text-[#617982]">

            <Activity
              size={15}
              className="text-[#087F91]"
            />

            {video.channelTitle || "FitSol Talks"}
          </span>

          {video.duration && (
            <span className="flex items-center gap-1.5 text-[11px] text-[#617982]">

              <Clock3 size={14} />

              {video.duration}
            </span>
          )}
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-[#10475D]/10 pt-4">

          <button
            type="button"
            onClick={() => onPlay(video)}
            className="group/play inline-flex items-center gap-2.5 rounded-full bg-[#10475D] py-2 pl-2 pr-4 text-[12px] font-semibold text-white transition-colors hover:bg-[#087F91] focus-visible:ring-2 focus-visible:ring-[#149DDB]"
          >
            <span className="flex size-7 items-center justify-center rounded-full bg-[#BDF477] text-[#10475D]">

              <Play
                size={12}
                fill="currentColor"
              />
            </span>

            Watch episode

            <ArrowRight
              size={14}
              className="transition-transform group-hover/play:translate-x-1 motion-reduce:transform-none"
            />
          </button>

          <a
            href={
              video.url ||
              `https://www.youtube.com/watch?v=${video.id}`
            }
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#087F91] hover:text-[#10475D]"
          >
            Watch on YouTube

            <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </article>
  );
}

/* =========================================================
   EMPTY STATE
========================================================= */

function EmptyState({
  hasFilters,
  categoryName,
  onReset,
}: {
  hasFilters: boolean;
  categoryName: string;
  onReset: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-between gap-5 rounded-[14px] border border-dashed border-[#087F91]/20 bg-white/65 p-6 sm:flex-row sm:p-8">

      <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">

        <span className="flex size-14 shrink-0 items-center justify-center rounded-[14px] bg-[#E5F4F3] text-[#087F91]">

          {hasFilters ? (
            <SearchX
              size={26}
              strokeWidth={1.5}
            />
          ) : (
            <Film
              size={26}
              strokeWidth={1.5}
            />
          )}
        </span>

        <div>

          <h3 className="text-lg font-semibold tracking-tight text-[#10475D]">
            {hasFilters
              ? "No matching videos"
              : "More knowledge is on the way"}
          </h3>

          <p className="mt-1.5 max-w-[500px] text-[13px] leading-relaxed text-[#617982]">
            {hasFilters
              ? "Try another search term or adjust your filters to discover more content."
              : `New videos in ${categoryName} will appear here when they are published.`}
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={onReset}
        className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#10475D]/10 bg-white px-4 py-2.5 text-[12px] font-semibold text-[#10475D] transition-colors hover:bg-[#10475D] hover:text-white"
      >
        {hasFilters
          ? "Reset filters"
          : "Explore all videos"}

        <ArrowRight size={15} />
      </button>
    </div>
  );
}

/* =========================================================
   LOAD MORE
========================================================= */

function LoadMore({
  visibleCount,
  totalCount,
  onLoad,
}: {
  visibleCount: number;
  totalCount: number;
  onLoad: () => void;
}) {
  const progress =
    totalCount > 0
      ? Math.min(
          (visibleCount / totalCount) * 100,
          100
        )
      : 0;

  return (
    <div className="mt-7 flex flex-col items-center gap-3 sm:mt-8">

      <button
        type="button"
        onClick={onLoad}
        className="group inline-flex items-center gap-3 rounded-full border border-[#10475D]/10 bg-white py-2 pl-5 pr-2 text-[12px] font-semibold text-[#10475D] transition-all duration-300 hover:border-[#10475D] hover:bg-[#10475D] hover:text-white focus-visible:ring-2 focus-visible:ring-[#149DDB]"
      >
        Discover more videos

        <span className="flex size-8 items-center justify-center rounded-full bg-[#E5F4F3] text-[#087F91] transition-colors group-hover:bg-[#BDF477] group-hover:text-[#10475D]">

          <ArrowDown
            size={16}
            className="transition-transform group-hover:translate-y-0.5 motion-reduce:transform-none"
          />
        </span>
      </button>

      <p className="text-[11px] text-[#617982]">
        Showing {visibleCount} of {totalCount} videos
      </p>

      <div
        role="progressbar"
        aria-label="Videos displayed"
        aria-valuemin={0}
        aria-valuemax={totalCount}
        aria-valuenow={visibleCount}
        className="h-[3px] w-[130px] overflow-hidden rounded-full bg-[#10475D]/10"
      >
        <div
          className="h-full rounded-full bg-[linear-gradient(90deg,#149DDB,#089B92,#16A34A)] transition-all duration-500"
          style={{
            width: `${progress}%`,
          }}
        />
      </div>
    </div>
  );
}

/* =========================================================
   MINIMAL CLOSING STRIP
========================================================= */

function LibraryClosingStrip({
  count,
}: {
  count: number;
}) {
  return (
    <div className="mt-7 flex flex-col items-center justify-between gap-3 border-t border-[#10475D]/10 pt-5 sm:flex-row">

      <div className="flex items-center gap-2.5">

        <span className="flex size-8 items-center justify-center rounded-full bg-[#E2F1E8] text-[#16843F]">

          <Check
            size={16}
            strokeWidth={2}
          />
        </span>

        <span className="text-[11px] font-medium text-[#617982]">
          Showing all {count}{" "}
          {count === 1 ? "video" : "videos"}
        </span>
      </div>

      <div
        aria-hidden="true"
        className="hidden flex-1 items-center justify-center gap-[3px] md:flex"
      >
        {[5, 9, 15, 8, 20, 27, 13, 22, 9, 15, 7].map(
          (height, index) => (
            <span
              key={index}
              className="w-[2px] rounded-full bg-gradient-to-t from-[#149DDB] to-[#16A34A] opacity-50"
              style={{
                height: `${height}px`,
              }}
            />
          )
        )}
      </div>

      <a
        href="#talks-social"
        className="group inline-flex items-center gap-2 text-[11px] font-semibold text-[#087F91] hover:text-[#10475D]"
      >
        Continue the conversation

        <ArrowRight
          size={14}
          className="transition-transform group-hover:translate-x-1 motion-reduce:transform-none"
        />
      </a>
    </div>
  );
}

/* =========================================================
   MAIN LIBRARY COMPONENT
========================================================= */

export default function TalksLibrary({
  categories,
  videos,
  onPlay,
}: TalksLibraryProps) {
  const [activeCategory, setActiveCategory] =
    useState("all");

  const [search, setSearch] =
    useState("");

  const [duration, setDuration] =
    useState<DurationOption>("all");

  const [sort, setSort] =
    useState<SortOption>("recommended");

  const [visibleCount, setVisibleCount] =
    useState(INITIAL_COUNT);

  /* -------------------------------------------------------
     Map each video to its category
  ------------------------------------------------------- */

  const categoryLookup = useMemo(() => {
    const lookup = new Map<string, string>();

    categories.forEach((category) => {
      category.videos.forEach((video) => {
        if (!lookup.has(video.id)) {
          lookup.set(video.id, category.slug);
        }
      });
    });

    return lookup;
  }, [categories]);

  function getVideoSlug(video: TalkVideo) {
    if (activeCategory !== "all") {
      return activeCategory;
    }

    return categoryLookup.get(video.id) || "all";
  }

  /* -------------------------------------------------------
     Category, search, duration and sorting
  ------------------------------------------------------- */

  const filteredVideos = useMemo(() => {
    let result = [...videos];

    // Category filtering
    if (activeCategory !== "all") {
      const selectedCategory = categories.find(
        (category) =>
          category.slug === activeCategory
      );

      const allowedIds = new Set(
        selectedCategory?.videos.map(
          (video) => video.id
        ) || []
      );

      result = result.filter((video) =>
        allowedIds.has(video.id)
      );
    }

    // Search filtering
    const keywords = search
      .toLowerCase()
      .trim()
      .split(/\s+/)
      .filter(Boolean);

    if (keywords.length > 0) {
      result = result.filter((video) => {
        const searchableContent = [
          video.title,
          video.description,
          video.categoryName,
          video.channelTitle,
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();

        return keywords.every((keyword) =>
          searchableContent.includes(keyword)
        );
      });
    }

    // Duration filtering
    if (duration !== "all") {
      result = result.filter((video) => {
        const seconds = getDuration(video);

        if (!seconds) return false;

        switch (duration) {
          case "under5":
            return seconds < 300;

          case "5to20":
            return (
              seconds >= 300 &&
              seconds <= 1200
            );

          case "over20":
            return seconds > 1200;

          default:
            return true;
        }
      });
    }

    // Sorting
    result.sort((a, b) => {
      switch (sort) {
        case "newest":
          return (
            getPublishedTime(b.publishedAt) -
            getPublishedTime(a.publishedAt)
          );

        case "shortest": {
          const aDuration =
            getDuration(a) || Number.MAX_SAFE_INTEGER;

          const bDuration =
            getDuration(b) || Number.MAX_SAFE_INTEGER;

          return aDuration - bDuration;
        }

        case "longest":
          return getDuration(b) - getDuration(a);

        case "recommended":
        default: {
          const featuredDifference =
            Number(Boolean(b.featured)) -
            Number(Boolean(a.featured));

          if (featuredDifference !== 0) {
            return featuredDifference;
          }

          const orderDifference =
            (a.order ?? Number.MAX_SAFE_INTEGER) -
            (b.order ?? Number.MAX_SAFE_INTEGER);

          if (orderDifference !== 0) {
            return orderDifference;
          }

          return (
            getPublishedTime(b.publishedAt) -
            getPublishedTime(a.publishedAt)
          );
        }
      }
    });

    return result;
  }, [
    videos,
    categories,
    activeCategory,
    search,
    duration,
    sort,
  ]);

  /* -------------------------------------------------------
     Pagination
  ------------------------------------------------------- */

  const visibleVideos = filteredVideos.slice(
    0,
    visibleCount
  );

  const totalResults = filteredVideos.length;

  const hasMore =
    visibleVideos.length < totalResults;

  const hasSearchFilters =
    search.trim() !== "" ||
    duration !== "all";

  const hasFilters =
    activeCategory !== "all" ||
    hasSearchFilters ||
    sort !== "recommended";

  const activeCategoryName =
    categories.find(
      (category) =>
        category.slug === activeCategory
    )?.name || "All videos";

  /* -------------------------------------------------------
     Filter handlers
  ------------------------------------------------------- */

  function handleCategoryChange(slug: string) {
    setActiveCategory(slug);
    setVisibleCount(INITIAL_COUNT);
  }

  function handleSearchChange(value: string) {
    setSearch(value);
    setVisibleCount(INITIAL_COUNT);
  }

  function handleDurationChange(
    value: DurationOption
  ) {
    setDuration(value);
    setVisibleCount(INITIAL_COUNT);
  }

  function handleSortChange(value: SortOption) {
    setSort(value);
    setVisibleCount(INITIAL_COUNT);
  }

  function resetFilters() {
    setActiveCategory("all");
    setSearch("");
    setDuration("all");
    setSort("recommended");
    setVisibleCount(INITIAL_COUNT);
  }

  /* -------------------------------------------------------
     Adaptive grid

     1 video  = editorial horizontal card
     2 videos = balanced two-column grid
     3 videos = three-column grid
     4+       = responsive four-column grid
  ------------------------------------------------------- */

  const gridClass =
    totalResults === 2
      ? "grid-cols-1 sm:grid-cols-2"
      : totalResults === 3
        ? "grid-cols-1 min-[420px]:grid-cols-2 md:grid-cols-3"
        : "grid-cols-1 min-[420px]:grid-cols-2 md:grid-cols-3 xl:grid-cols-4";

  /* =======================================================
     RENDER
  ======================================================= */

  return (
    <section
      id="talks-library"
      aria-labelledby="talks-library-heading"
      className="relative isolate w-full scroll-mt-24 overflow-hidden bg-[#F4F8F6] pb-9 pt-9 sm:pb-11 sm:pt-11 lg:pb-12 lg:pt-12"
    >
      <LibraryBackground />

      {/* Shared FitSol page container */}
      <div className="relative mx-auto w-full max-w-[1600px] px-5 sm:px-10 lg:px-16 xl:px-[6%]">

        {/* ================================================
            01 — EDITORIAL HEADER
        ================================================ */}

        <LibraryHeader
          videoCount={videos.length}
          categoryCount={categories.length}
        />

        {/* ================================================
            02 — CATEGORY NAVIGATION
        ================================================ */}

        <CategoryNavigation
          categories={categories}
          videoCount={videos.length}
          activeCategory={activeCategory}
          onChange={handleCategoryChange}
        />

        {/* ================================================
            03 — SEARCH AND FILTERS
        ================================================ */}

        <SearchToolbar
          search={search}
          setSearch={handleSearchChange}
          duration={duration}
          setDuration={handleDurationChange}
          sort={sort}
          setSort={handleSortChange}
        />

        {/* ================================================
            04 — RESULTS HEADER
        ================================================ */}

        <div className="mb-4 mt-6 flex items-center justify-between gap-3">

          <div className="flex flex-wrap items-center gap-2.5">

            <h3 className="text-[14px] font-semibold tracking-tight text-[#10475D] sm:text-[15px]">
              {activeCategory === "all"
                ? "Explore the library"
                : activeCategoryName}
            </h3>

            <span className="h-3 w-px bg-[#10475D]/15" />

            <span
              aria-live="polite"
              className="text-[11px] font-medium text-[#617982]"
            >
              {totalResults}{" "}
              {totalResults === 1
                ? "video"
                : "videos"}
            </span>
          </div>

          {hasFilters ? (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex shrink-0 items-center gap-1.5 text-[11px] font-semibold text-[#087F91] hover:text-[#10475D]"
            >
              <X size={13} />

              Clear filters
            </button>
          ) : (
            <span className="hidden items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.12em] text-[#829599] sm:flex">

              <span className="size-1.5 rounded-full bg-[#16A34A]" />

              FitSol Media Library
            </span>
          )}
        </div>

        {/* ================================================
            05 — ADAPTIVE VIDEO CONTENT
        ================================================ */}

        {totalResults === 0 ? (
          <EmptyState
            hasFilters={hasSearchFilters}
            categoryName={activeCategoryName}
            onReset={resetFilters}
          />
        ) : totalResults === 1 ? (
          <EditorialVideo
            video={visibleVideos[0]}
            slug={getVideoSlug(visibleVideos[0])}
            onPlay={onPlay}
          />
        ) : (
          <div
            className={`grid items-stretch gap-3.5 sm:gap-4 lg:gap-5 ${gridClass}`}
          >
            {visibleVideos.map((video) => (
              <VideoCard
                key={video.id}
                video={video}
                slug={getVideoSlug(video)}
                onPlay={onPlay}
              />
            ))}
          </div>
        )}

        {/* ================================================
            06 — PAGINATION
        ================================================ */}

        {hasMore && (
          <LoadMore
            visibleCount={visibleVideos.length}
            totalCount={totalResults}
            onLoad={() =>
              setVisibleCount(
                (previous) =>
                  previous + LOAD_MORE_COUNT
              )
            }
          />
        )}

        {/* ================================================
            07 — SEAMLESS CLOSING
        ================================================ */}

        {!hasMore &&
          totalResults > 0 &&
          !hasFilters && (
            <LibraryClosingStrip
              count={totalResults}
            />
          )}
      </div>
    </section>
  );
}
