
"use client";

import { useEffect, useRef, useState } from "react";

import {
  ArrowUpRight,
  AudioLines,
  ChevronLeft,
  ChevronRight,
  Clock,
  Headphones,
  Play,
  X,
} from "lucide-react";

import type { TalkVideo } from "@/lib/fitsol-talks/types";

import SocialIcon from "./SocialIcon";

interface TalksWatchRoomProps {
  video: TalkVideo | null;
  videos: TalkVideo[];
  onSelect: (video: TalkVideo) => void;
  onClose: () => void;
}

export default function TalksWatchRoom({
  video,
  videos,
  onSelect,
  onClose,
}: TalksWatchRoomProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const [expandedDescription, setExpandedDescription] =
    useState(false);

  const isOpen = Boolean(video);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    }

    if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const previous = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previous;
    };
  }, [isOpen]);

  const currentIndex = videos.findIndex(
    (item) => item.id === video?.id
  );

  const previousVideo =
    currentIndex > 0
      ? videos[currentIndex - 1]
      : null;

  const nextVideo =
    currentIndex >= 0 &&
    currentIndex < videos.length - 1
      ? videos[currentIndex + 1]
      : null;

  function selectVideo(item: TalkVideo) {
    setExpandedDescription(false);
    onSelect(item);
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="watch-room-heading"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 m-auto max-h-[94dvh] w-[calc(100%-20px)] max-w-[1250px] overflow-y-auto rounded-[24px] border border-white/10 bg-[#092F3D] p-0 text-white shadow-2xl outline-none backdrop:bg-[#041b24]/80 backdrop:backdrop-blur-md sm:w-[calc(100%-48px)] sm:rounded-[30px]"
    >
      {video && (
        <div className="relative">

          {/* Watch room heading */}
          <header className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-white/10 bg-[#092F3D]/95 px-4 py-4 backdrop-blur-xl sm:px-7 sm:py-5">

            <div className="flex items-center gap-3">

              <span className="flex size-10 items-center justify-center rounded-full border border-emerald-300/20 bg-emerald-300/10 text-emerald-300">
                <Headphones size={19} />
              </span>

              <div>
                <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-emerald-300">
                  FitSol Talks
                </p>

                <h2
                  id="watch-room-heading"
                  className="mt-1 text-base font-semibold sm:text-xl"
                >
                  The Watch Room
                </h2>
              </div>
            </div>

            <button
              type="button"
              aria-label="Close watch room"
              onClick={onClose}
              className="flex size-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/5 transition hover:bg-white hover:text-[#092F3D]"
            >
              <X size={21} />
            </button>
          </header>

          <div className="grid gap-6 p-4 sm:p-7 lg:grid-cols-[1.65fr_1fr]">

            {/* Main video player */}
            <div className="min-w-0">

              <div className="relative overflow-hidden rounded-2xl bg-black">

                {video.embeddable ? (
                  <iframe
                    key={video.id}
                    src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&playsinline=1&rel=0`}
                    title={video.title}
                    allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                    allowFullScreen
                    referrerPolicy="strict-origin-when-cross-origin"
                    className="block aspect-video min-h-[200px] w-full border-0"
                  />
                ) : (
                  <div className="flex aspect-video min-h-[200px] flex-col items-center justify-center gap-4 p-6 text-center">

                    <SocialIcon
                      platform="YouTube"
                      className="size-12"
                    />

                    <p className="text-sm text-white/70">
                      This video is available on YouTube.
                    </p>

                    <a
                      href={video.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#10475D]"
                    >
                      Watch on YouTube
                    </a>
                  </div>
                )}
              </div>

              {/* Episode information */}
              <div className="pt-6">

                <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-emerald-300">
                  {video.categoryName}
                </p>

                <h3 className="text-xl font-semibold leading-snug tracking-tight sm:text-2xl">
                  {video.title}
                </h3>

                <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-white/55">
                  <span className="flex items-center gap-2">
                    <Clock size={15} />
                    {video.duration}
                  </span>

                  <span>
                    {video.channelTitle || "FitSol"}
                  </span>
                </div>

                {video.description && (
                  <div className="mt-5 border-t border-white/10 pt-5">

                    <p
                      className={`whitespace-pre-line break-words text-sm leading-relaxed text-white/65 ${
                        expandedDescription
                          ? ""
                          : "line-clamp-3"
                      }`}
                    >
                      {video.description
                        .replace(/\*\*/g, "")
                        .trim()}
                    </p>

                    <button
                      type="button"
                      onClick={() =>
                        setExpandedDescription(
                          (previous) => !previous
                        )
                      }
                      aria-expanded={expandedDescription}
                      className="mt-3 cursor-pointer text-xs font-semibold text-emerald-300 hover:underline"
                    >
                      {expandedDescription
                        ? "Show less"
                        : "Read full description"}
                    </button>
                  </div>
                )}

                {/* Player controls */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">

                  <div className="flex items-center gap-2">

                    <button
                      type="button"
                      disabled={!previousVideo}
                      aria-label="Previous video"
                      onClick={() =>
                        previousVideo &&
                        selectVideo(previousVideo)
                      }
                      className="flex size-10 cursor-pointer items-center justify-center rounded-full border border-white/15 transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-25"
                    >
                      <ChevronLeft size={19} />
                    </button>

                    <button
                      type="button"
                      disabled={!nextVideo}
                      aria-label="Next video"
                      onClick={() =>
                        nextVideo &&
                        selectVideo(nextVideo)
                      }
                      className="flex size-10 cursor-pointer items-center justify-center rounded-full border border-white/15 transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-25"
                    >
                      <ChevronRight size={19} />
                    </button>
                  </div>

                  <a
                    href={video.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-xs font-semibold transition hover:bg-white hover:text-[#10475D]"
                  >
                    <SocialIcon
                      platform="YouTube"
                      className="size-5"
                    />

                    Watch on YouTube

                    <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>
            </div>

            {/* Episode playlist */}
            <aside className="min-w-0 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04]">

              <div className="flex items-center justify-between border-b border-white/10 p-4 sm:p-5">

                <div>
                  <h3 className="font-semibold">
                    Explore episodes
                  </h3>

                  <p className="mt-1 text-xs text-white/45">
                    {videos.length} available talks
                  </p>
                </div>

                <AudioLines
                  size={23}
                  className="text-emerald-300"
                />
              </div>

              <div className="max-h-[320px] space-y-2 overflow-y-auto p-3 lg:max-h-[550px]">

                {videos.map((item) => {
                  const active = item.id === video.id;

                  return (
                    <button
                      type="button"
                      key={item.id}
                      aria-current={
                        active ? "true" : undefined
                      }
                      onClick={() => selectVideo(item)}
                      className={`flex w-full cursor-pointer items-center gap-3 rounded-xl border p-2.5 text-left transition-all ${
                        active
                          ? "border-emerald-300/30 bg-emerald-300/10"
                          : "border-transparent hover:bg-white/5"
                      }`}
                    >
                      <div className="relative aspect-video w-[105px] shrink-0 overflow-hidden rounded-lg bg-black">

                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={item.thumbnail}
                          alt=""
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />

                        <span className="absolute bottom-1 right-1 rounded bg-black/75 px-1.5 py-0.5 text-[9px]">
                          {item.duration}
                        </span>

                        {active && (
                          <span className="absolute inset-0 flex items-center justify-center bg-black/25">
                            <AudioLines
                              size={24}
                              className="text-white"
                            />
                          </span>
                        )}
                      </div>

                      <div className="min-w-0 flex-1">

                        <p className="line-clamp-2 text-xs font-medium leading-relaxed sm:text-sm">
                          {item.title}
                        </p>

                        <p className="mt-1 line-clamp-1 text-[10px] text-white/45">
                          {active
                            ? "Selected episode"
                            : item.categoryName}
                        </p>
                      </div>

                      {!active && (
                        <Play
                          size={13}
                          className="shrink-0 text-white/40"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </aside>
          </div>
        </div>
      )}
    </dialog>
  );
}
