
"use client";

import Image from "next/image";
import {
  useEffect,
  useRef,
  useState,
} from "react";

import {
  Play,
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  X,
  AudioLines,
} from "lucide-react";

/* ==========================================
   VIDEO TESTIMONIAL DATA
========================================== */

interface VideoTestimonial {
  id: string;
  name: string;
  cover: string;
  initials: string;
  position: string;
  background: string;
}

const videoTestimonials: VideoTestimonial[] = [
  {
    id: "xhGg5Cq_CHU",
    name: "Akhil Bhasin",
    cover: "/testimonial/akhil-gallery.png",
    initials: "AB",
    position: "50% 40%",
    background: "#245c50",
  },
  {
    id: "Jup4NhFQ5vU",
    name: "Vaishali Gandhi",
    cover: "/testimonial/vaishali-gallery.png",
    initials: "VG",
    position: "50% 40%",
    background: "#386c65",
  },
  {
    id: "6C9xHtDPuao",
    name: "Sehran Sandhu",
    cover: "/testimonial/sandhu-gallery.png",
    initials: "SS",
    position: "50% 40%",
    background: "#10475d",
  },
  {
    id: "mKeq4nv0hg0",
    name: "Ritu Durga",
    cover: "/testimonial/ritu-gallery.png",
    initials: "RD",
    position: "50% 40%",
    background: "#3b7358",
  },
  {
    id: "UcCjbEaAl2Q",
    name: "Ashish Kumar",
    cover: "/testimonial/ashish-gallery.png",
    initials: "AK",
    position: "50% 40%",
    background: "#285f69",
  },
  {
    id: "WTrzI1vD0cI",
    name: "Megha Arora",
    cover: "/testimonial/megha-gallery.png",
    initials: "MA",
    position: "50% 40%",
    background: "#2d6657",
  },
  {
    id: "2rVyX6IeVcY",
    name: "Shipra Sharma",
    cover: "/testimonial/shipra-gallery.png",
    initials: "SS",
    position: "50% 40%",
    background: "#326c78",
  },
  {
    id: "nojhr3gWD80",
    name: "Dishti Sharma",
    cover: "/testimonial/dishti-gallery.png",
    initials: "DS",
    position: "50% 40%",
    background: "#48765f",
  },
];



const formatNumber = (value: number) =>
  String(value).padStart(2, "0");

/* ==========================================
   PATIENT VIDEO CARD
========================================== */

function PatientVideoCard({
  video,
  index,
  onPlay,
}: {
  video: VideoTestimonial;
  index: number;
  onPlay: () => void;
}) {
  const [imageError, setImageError] = useState(false);

  const staggered = index % 2 !== 0;

  return (
    <article
      className={`min-w-0 snap-start ${
        staggered ? "lg:pt-8 xl:pt-10" : ""
      }`}
    >

      <button
        type="button"
        onClick={onPlay}
        aria-label={`Watch ${video.name}'s video testimonial`}
        className="group block w-full rounded-[18px] text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#169650]"
      >

        {/* ==================================
            CINEMATIC VIDEO COVER
        ================================== */}

        <div
          className="relative isolate aspect-[3/4] overflow-hidden rounded-t-[18px] sm:rounded-t-[20px] xl:rounded-t-[24px]"
          style={{
            backgroundColor: video.background,
          }}
        >

          {/* Custom patient photograph */}

          {!imageError ? (

            <Image
              src={video.cover}
              alt=""
              fill
              sizes="(max-width: 639px) 65vw, (max-width: 1023px) 30vw, (max-width: 1600px) 18vw, 270px"
              onError={() => setImageError(true)}
              style={{
                objectPosition: video.position,
              }}
              className="object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.06] motion-reduce:transition-none"
            />

          ) : (

            /* Elegant fallback for missing images */

            <div className="absolute inset-0 flex items-center justify-center">

              <div
                aria-hidden="true"
                className="absolute -right-16 -top-16 h-56 w-56 rounded-full border border-white/15"
              />

              <div
                aria-hidden="true"
                className="absolute -right-10 -top-10 h-44 w-44 rounded-full border border-white/10"
              />

              <span
                aria-hidden="true"
                className="select-none font-serif text-[clamp(4rem,8vw,7rem)] italic tracking-[-0.08em] text-white/25"
              >

                {video.initials}

              </span>

              <AudioLines
                aria-hidden="true"
                strokeWidth={1}
                className="absolute bottom-14 h-14 w-14 text-white/25"
              />

            </div>

          )}

          {/* Soft cinematic gradient */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061e19]/75 via-transparent to-black/15"
          />

          {/* Film number */}

          <div className="absolute left-3 top-3 sm:left-4 sm:top-4">

            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/15 px-2.5 py-1.5 text-[9px] font-medium uppercase tracking-[0.12em] text-white backdrop-blur-md">

              Film

              <span className="tabular-nums">
                {formatNumber(index + 1)}
              </span>

            </span>

          </div>

          {/* Top-right arrow */}

          <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-md transition-colors duration-300 group-hover:bg-white group-hover:text-[#10475d] sm:right-4 sm:top-4 sm:h-9 sm:w-9">

            <ArrowUpRight
              size={16}
              strokeWidth={1.6}
              aria-hidden="true"
            />

          </span>

          {/* Small editorial caption */}

          <div className="absolute inset-x-4 bottom-4">

            <div className="flex items-center gap-2">

              <span className="h-px w-4 bg-white/60" />

              <span className="text-[8px] font-medium uppercase tracking-[0.15em] text-white/85 xl:text-[9px]">

                In their own words

              </span>

            </div>

          </div>

        </div>

        {/* ==================================
            DARK CINEMATIC CONTROL STRIP
        ================================== */}

        <div className="relative flex items-center justify-between overflow-hidden rounded-b-[18px] bg-[#123f34] px-3.5 py-3 sm:rounded-b-[20px] sm:px-4 xl:rounded-b-[24px] xl:px-5 xl:py-4">

          {/* Decorative glow */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-12 -top-12 h-28 w-28 rounded-full bg-[#169650]/20 blur-2xl"
          />

          <div className="relative flex items-center gap-2.5">

            {/* Play button */}

            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/35 bg-white/[0.07] text-white transition-all duration-300 group-hover:border-[#bce5a9] group-hover:bg-[#bce5a9] group-hover:text-[#123f34] sm:h-11 sm:w-11 xl:h-12 xl:w-12">

              <Play
                size={17}
                fill="currentColor"
                strokeWidth={1.5}
                aria-hidden="true"
                className="ml-0.5"
              />

            </span>

            <div className="min-w-0">

              <span className="block text-[10px] font-medium leading-snug text-white xl:text-[11px]">

                Watch story

              </span>

              <span className="mt-0.5 block text-[8px] text-[#b1cfc1] xl:text-[9px]">

                Video testimonial

              </span>

            </div>

          </div>

          <span className="relative font-serif text-[20px] italic tabular-nums text-[#bce5a9]/80 xl:text-[24px]">

            {formatNumber(index + 1)}

          </span>

        </div>

        {/* ==================================
            PATIENT NAME
        ================================== */}

        <div className="flex items-start justify-between gap-2 px-0.5 pb-1 pt-3.5 sm:pt-4">

          <div className="min-w-0">

            <h3 className="text-[17px] font-medium leading-tight tracking-[-0.035em] text-[#10475d] transition-colors duration-300 group-hover:text-[#169650] xl:text-[21px]">

              {video.name}

            </h3>

            <span className="mt-1.5 block text-[10px] text-[#687970] xl:text-[11px]">

              FitSol patient story

            </span>

          </div>

          <ArrowUpRight
            size={16}
            strokeWidth={1.5}
            aria-hidden="true"
            className="mt-0.5 shrink-0 text-[#169650] transition-transform duration-300 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
          />

        </div>

      </button>

    </article>
  );
}

/* ==========================================
   CINEMATIC VIDEO MODAL
========================================== */

function VideoModal({
  activeIndex,
  onClose,
  onChange,
}: {
  activeIndex: number;
  onClose: () => void;
  onChange: (index: number) => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const video = videoTestimonials[activeIndex];
  const total = videoTestimonials.length;

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    const previousOverflow =
      document.body.style.overflow;

    const previousFocus =
      document.activeElement as HTMLElement | null;

    if (!dialog.open) {
      dialog.showModal();
    }

    document.body.style.overflow = "hidden";

    closeButtonRef.current?.focus();

    return () => {
      if (dialog.open) {
        dialog.close();
      }

      document.body.style.overflow =
        previousOverflow;

      previousFocus?.focus();
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="patient-video-modal-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 m-auto max-h-[94dvh] w-[calc(100%-24px)] max-w-[1000px] overflow-y-auto rounded-[20px] border-0 bg-transparent p-0 text-white outline-none backdrop:bg-[#031c18]/90 backdrop:backdrop-blur-md sm:w-[calc(100%-64px)] sm:rounded-[26px]"
    >

      <div className="overflow-hidden rounded-[20px] border border-white/10 bg-[#123f34] shadow-2xl sm:rounded-[26px]">

        {/* Modal header */}

        <div className="flex items-center justify-between gap-4 px-4 py-4 sm:px-6 sm:py-5">

          <div className="min-w-0">

            <div className="mb-1.5 flex items-center gap-2">

              <span className="h-1.5 w-1.5 rounded-full bg-[#bce5a9]" />

              <span className="text-[9px] font-medium uppercase tracking-[0.15em] text-[#b5d5c7] sm:text-[10px]">

                In their own words

              </span>

            </div>

            <h3
              id="patient-video-modal-title"
              className="text-xl font-medium tracking-[-0.035em] sm:text-2xl"
            >

              {video.name}

            </h3>

          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close video"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/[0.05] text-white transition-colors hover:bg-white hover:text-[#10475d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#bce5a9]"
          >

            <X
              size={21}
              strokeWidth={1.6}
              aria-hidden="true"
            />

          </button>

        </div>

        {/* YouTube player */}

        <div className="relative aspect-video w-full bg-black">

          <iframe
            key={video.id}
            src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0&playsinline=1`}
            title={`${video.name} — FitSol video testimonial`}
            className="absolute inset-0 h-full w-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />

        </div>

        {/* Modal footer */}

        <div className="flex flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 sm:py-5">

          <a
            href={`https://www.youtube.com/watch?v=${video.id}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs text-[#c0ded1] transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#bce5a9] sm:text-sm"
          >

            Watch on YouTube

            <ArrowUpRight
              size={15}
              strokeWidth={1.6}
              aria-hidden="true"
            />

          </a>

          <div className="flex items-center gap-3">

            <button
              type="button"
              onClick={() =>
                onChange(
                  (activeIndex - 1 + total) % total
                )
              }
              aria-label="Previous video"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#bce5a9]"
            >

              <ArrowLeft
                size={18}
                strokeWidth={1.6}
                aria-hidden="true"
              />

            </button>

            <span
              aria-live="polite"
              className="text-xs tabular-nums text-[#b5d5c7]"
            >

              {formatNumber(activeIndex + 1)}

              <span className="mx-1 text-white/30">
                /
              </span>

              {formatNumber(total)}

            </span>

            <button
              type="button"
              onClick={() =>
                onChange(
                  (activeIndex + 1) % total
                )
              }
              aria-label="Next video"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[#bce5a9] text-[#123f34] transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >

              <ArrowRight
                size={18}
                strokeWidth={1.6}
                aria-hidden="true"
              />

            </button>

          </div>

        </div>

      </div>

    </dialog>
  );
}

/* ==========================================
   MAIN VIDEO TESTIMONIALS SECTION
========================================== */

export default function VideoTestimonials() {
  const [activeIndex, setActiveIndex] = useState<
    number | null
  >(null);

  const galleryRef = useRef<HTMLDivElement>(null);

  const [canScrollLeft, setCanScrollLeft] =
    useState(false);

  const [canScrollRight, setCanScrollRight] =
    useState(true);

  /* ========================================
     GALLERY SCROLL CONTROLS
  ======================================== */

  useEffect(() => {
    const gallery = galleryRef.current;

    if (!gallery) return;

    const updateScroll = () => {
      const maxScroll =
        gallery.scrollWidth - gallery.clientWidth;

      setCanScrollLeft(gallery.scrollLeft > 4);

      setCanScrollRight(
        gallery.scrollLeft < maxScroll - 4
      );
    };

    updateScroll();

    gallery.addEventListener(
      "scroll",
      updateScroll,
      { passive: true }
    );

    const resizeObserver =
      new ResizeObserver(updateScroll);

    resizeObserver.observe(gallery);

    return () => {
      gallery.removeEventListener(
        "scroll",
        updateScroll
      );

      resizeObserver.disconnect();
    };
  }, []);

  const scrollGallery = (
    direction: "left" | "right"
  ) => {
    const gallery = galleryRef.current;

    if (!gallery) return;

    const firstCard =
      gallery.firstElementChild as HTMLElement | null;

    const gap =
      parseFloat(
        window.getComputedStyle(gallery).columnGap
      ) || 16;

    const scrollAmount = firstCard
      ? firstCard.getBoundingClientRect().width + gap
      : gallery.clientWidth * 0.7;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    gallery.scrollBy({
      left:
        direction === "left"
          ? -scrollAmount
          : scrollAmount,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <>
      <section
        id="video-testimonials"
        aria-labelledby="video-testimonials-heading"
        className="relative isolate scroll-mt-28 overflow-hidden"
      >
        {/* ==================================
            SOFT BACKGROUND GRAPHICS
        ================================== */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-56 top-10 -z-10 h-[500px] w-[500px] rounded-full bg-[#169650]/[0.045] blur-[110px]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-56 bottom-0 -z-10 h-[550px] w-[550px] rounded-full bg-[#149ddb]/[0.055] blur-[110px]"
        />

        {/* Decorative elliptical orbit */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[46%] -z-10 hidden h-[260px] w-[110%] -translate-x-1/2 -rotate-[5deg] rounded-[50%] border border-[#169650]/[0.07] lg:block"
        />

        {/* ==================================
            SHARED WEBSITE CONTAINER
        ================================== */}

        <div className="relative mx-auto w-full max-w-[1600px] px-5 py-9 sm:px-10 sm:py-11 lg:px-16 lg:py-12 xl:px-[6%] xl:py-14">

          {/* ==================================
              CENTRED EDITORIAL HEADING
          ================================== */}

          <div className="mx-auto mb-7 max-w-[780px] text-center sm:mb-9 lg:mb-10">

            {/* Eyebrow */}

            <div className="mb-4 flex items-center justify-center gap-3">

              <span className="h-px w-5 bg-gradient-to-r from-transparent to-[#169650] sm:w-8" />

              <span className="text-[9px] font-medium uppercase tracking-[0.19em] text-[#426b5c] sm:text-[11px]">
                In their own words
              </span>

              <span className="h-px w-5 bg-gradient-to-l from-transparent to-[#169650] sm:w-8" />

            </div>

            {/* Heading */}

            <h2
              id="video-testimonials-heading"
              className="text-[clamp(2.2rem,7vw,4rem)] font-medium leading-[1.08] tracking-[-0.05em] text-[#10475d]"
            >
              Stories worth{" "}

              <span className="font-serif font-normal italic tracking-[-0.04em] text-[#169650]">
                hearing.
              </span>

            </h2>

            {/* Description */}

            <p className="mx-auto mt-3 max-w-[560px] text-[13px] leading-[1.8] text-[#64746b] sm:text-sm lg:mt-4 lg:text-[15px]">

              Hear directly from our patients as they
              share their personal experiences of sports
              medicine, rehabilitation and care at FitSol.

            </p>

          </div>

          {/* ==================================
              CENTRED CINEMATIC GALLERY

              Mobile: 1.5 visible cards
              Tablet: 3 visible cards
              Desktop: 5 cards per row
              Last row: Automatically centred
          ================================== */}

          <div
            ref={galleryRef}
            className="
              grid
              auto-cols-[64%]
              grid-flow-col
              snap-x
              snap-mandatory
              gap-3.5
              overflow-x-auto
              overscroll-x-contain
              px-1
              pb-4
              pt-1
              [scrollbar-width:none]
              [&::-webkit-scrollbar]:hidden

              sm:auto-cols-[calc((100%_-_32px)/3)]
              sm:gap-4

              lg:flex
              lg:flex-wrap
              lg:items-stretch
              lg:justify-center
              lg:snap-none
              lg:gap-4
              lg:overflow-visible
              lg:px-0
              lg:pb-0

              xl:gap-5

              2xl:gap-6
            "
          >

            {videoTestimonials.map((video, index) => (

              <div
                key={video.id}
                className="
                  min-w-0
                  snap-start

                  lg:w-[calc((100%_-_64px)/5)]
                  lg:shrink-0

                  xl:w-[calc((100%_-_80px)/5)]

                  2xl:w-[calc((100%_-_96px)/5)]
                "
              >

                <PatientVideoCard
                  video={video}
                  index={index}
                  onPlay={() => setActiveIndex(index)}
                />

              </div>

            ))}

          </div>

          {/* ==================================
              BOTTOM EDITORIAL NAVIGATION
          ================================== */}

          <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#10475d]/10 pt-4 sm:mt-6 sm:pt-5 lg:mt-8">

            {/* Left label */}

            <div className="flex items-center gap-2.5">

              <span className="relative flex h-2 w-2 shrink-0">

                <span className="absolute inset-0 rounded-full bg-[#169650]/20" />

                <span className="relative m-auto h-1.5 w-1.5 rounded-full bg-[#169650]" />

              </span>

              <span className="text-[9px] font-medium uppercase tracking-[0.12em] text-[#426b5c] sm:text-[10px]">

                The voices of FitSol

              </span>

            </div>

            {/* Desktop dynamic story count */}

            <div className="hidden items-center gap-3 lg:flex">

              <AudioLines
                size={20}
                strokeWidth={1.4}
                className="text-[#169650]"
                aria-hidden="true"
              />

              <span className="text-[10px] font-medium uppercase tracking-[0.13em] text-[#64746b]">

                {String(videoTestimonials.length).padStart(
                  2,
                  "0"
                )}{" "}
                personal stories

              </span>

            </div>

            {/* Mobile and tablet navigation */}

            <div className="flex items-center gap-2 lg:hidden">

              <span className="mr-1 hidden text-[10px] text-[#64746b] sm:inline">

                Explore stories

              </span>

              <button
                type="button"
                onClick={() => scrollGallery("left")}
                disabled={!canScrollLeft}
                aria-label="Scroll to previous patient stories"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#10475d]/20 text-[#10475d] transition-colors hover:bg-[#10475d] hover:text-white disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-[#10475d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#169650]"
              >

                <ArrowLeft
                  size={17}
                  strokeWidth={1.6}
                  aria-hidden="true"
                />

              </button>

              <button
                type="button"
                onClick={() => scrollGallery("right")}
                disabled={!canScrollRight}
                aria-label="Scroll to next patient stories"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#10475d] text-white transition-colors hover:bg-[#169650] disabled:cursor-not-allowed disabled:opacity-30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#169650]"
              >

                <ArrowRight
                  size={17}
                  strokeWidth={1.6}
                  aria-hidden="true"
                />

              </button>

            </div>

          </div>

        </div>

      </section>

      {/* ======================================
          VIDEO POPUP
      ====================================== */}

      {activeIndex !== null && (

        <VideoModal
          activeIndex={activeIndex}
          onClose={() => setActiveIndex(null)}
          onChange={setActiveIndex}
        />

      )}

    </>
  );
}
