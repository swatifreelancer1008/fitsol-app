"use client";

import Image from "next/image";
import Link from "next/link";

import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Images,
  Maximize2,
  Pause,
  Play,
  X,
  Activity,
  HeartPulse,
} from "lucide-react";

import {
  useEffect,
  useId,
  useRef,
  useState,
} from "react";

/* =====================================================
   TYPES
===================================================== */

export type GalleryImage = {
  src: string;
  alt: string;
  caption?: string;
  size?: "portrait" | "landscape" | "square";
  position?: string;
};

type FitSolGalleryProps = {
  images?: GalleryImage[];
  variant?: "home" | "about";
  limit?: number;
  aboutHref?: string;
};

type IndexedImage = GalleryImage & {
  originalIndex: number;
};

type GalleryColumnProps = {
  images: IndexedImage[];
  reverse?: boolean;
  paused: boolean;
  reducedMotion: boolean;
  onImageClick: (index: number) => void;
};

/* =====================================================
   IMAGE ASPECT RATIOS
===================================================== */

const imageSizes = {
  portrait: "aspect-[4/5]",
  landscape: "aspect-[5/4]",
  square: "aspect-square",
};

/* =====================================================
   ORGANIC OPACITY MASK

   Gradual opacity transitions.
   No white overlay or background-dependent fading.
===================================================== */

const organicMask =
  "[mask-image:linear-gradient(to_bottom,transparent_0%,black_6%,black_97%,transparent_100%)]";

/* =====================================================
   INFINITE SCROLLING COLUMN
===================================================== */

function GalleryColumn({
  images,
  reverse = false,
  paused,
  reducedMotion,
  onImageClick,
}: GalleryColumnProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const sequenceRef = useRef<HTMLDivElement>(null);

  const animationRef = useRef<Animation | null>(null);
  const pausedRef = useRef(paused);

  const imageCount = images.length;

  const repeatCount = Math.max(
    1,
    Math.ceil(6 / Math.max(imageCount, 1))
  );

  const loopImages = Array.from(
    { length: repeatCount },
    () => images
  ).flat();

  const imageSignature = images
    .map(
      (image) =>
        `${image.src}:${image.size ?? ""}`
    )
    .join("|");

  /* ===================================================
     PAUSE / RESUME WITHOUT RESETTING POSITION
  =================================================== */

  useEffect(() => {
    pausedRef.current = paused;

    const animation = animationRef.current;

    if (!animation) return;

    if (paused) {
      animation.pause();
    } else {
      animation.play();
    }
  }, [paused]);

  /* ===================================================
     SMOOTH PIXEL-BASED INFINITE ANIMATION
  =================================================== */

  useEffect(() => {
    const track = trackRef.current;
    const sequence = sequenceRef.current;

    if (
      !track ||
      !sequence ||
      reducedMotion ||
      imageCount === 0
    ) {
      return;
    }

    let previousDistance = 0;

    const createAnimation = () => {
      const distance =
        sequence.getBoundingClientRect().height;

      if (distance <= 0) return;

      if (
        Math.abs(distance - previousDistance) < 0.5 &&
        animationRef.current
      ) {
        return;
      }

      previousDistance = distance;

      const previousAnimation = animationRef.current;

      const progress =
        previousAnimation?.effect?.getComputedTiming()
          .progress ?? 0;

      previousAnimation?.cancel();

      /*
       * Slow editorial movement.
       * Different speeds prevent mechanical symmetry.
       */

      const speed = reverse ? 12 : 15;

      const duration = (distance / speed) * 1000;

      const animation = track.animate(
        reverse
          ? [
              {
                transform: `translate3d(0, -${distance}px, 0)`,
              },
              {
                transform: "translate3d(0, 0, 0)",
              },
            ]
          : [
              {
                transform: "translate3d(0, 0, 0)",
              },
              {
                transform: `translate3d(0, -${distance}px, 0)`,
              },
            ],
        {
          duration,
          iterations: Infinity,
          easing: "linear",
          fill: "both",
        }
      );

      animation.currentTime = progress * duration;

      animationRef.current = animation;

      if (pausedRef.current) {
        animation.pause();
      }
    };

    createAnimation();

    const observer = new ResizeObserver(() => {
      createAnimation();
    });

    observer.observe(sequence);

    return () => {
      observer.disconnect();
      animationRef.current?.cancel();
      animationRef.current = null;
    };
  }, [
    reverse,
    reducedMotion,
    imageCount,
    imageSignature,
  ]);

  if (imageCount === 0) return null;

  /* ===================================================
     INDIVIDUAL PHOTOGRAPH
  =================================================== */

  const renderImage = (
    image: IndexedImage,
    index: number,
    copy: number
  ) => {
    const duplicate =
      copy > 0 || index >= imageCount;

    const size =
      image.size ??
      (image.originalIndex % 3 === 0
        ? "portrait"
        : image.originalIndex % 3 === 1
          ? "landscape"
          : "square");

    return (
      <button
        key={`${copy}-${index}-${image.src}`}
        type="button"
        tabIndex={
          reducedMotion && !duplicate ? 0 : -1
        }
        aria-hidden={duplicate || undefined}
        aria-label={`View ${image.alt}`}
        onClick={() =>
          onImageClick(image.originalIndex)
        }
        className={[
          "group relative block w-full shrink-0",
          "cursor-zoom-in overflow-hidden",
          "rounded-[12px] bg-[#dce8df]",
          "text-left outline-none",
          "focus-visible:ring-2",
          "focus-visible:ring-[#078dc2]",
          imageSizes[size],
        ].join(" ")}
      >
        <Image
          src={image.src}
          alt={duplicate ? "" : image.alt}
          fill
          sizes="(max-width: 639px) 48vw, (max-width: 767px) 45vw, (max-width: 1023px) 20vw, 25vw"
          style={{
            objectPosition:
              image.position ?? "center 35%",
          }}
          className={[
            "object-cover",
            "transition-transform duration-700",
            "ease-out",
            "group-hover:scale-[1.035]",
            "motion-reduce:transition-none",
          ].join(" ")}
        />

        {/* Subtle hover treatment */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-black/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />

        {/* Image preview indicator */}

        <span
          aria-hidden="true"
          className="absolute bottom-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#123f34] opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
        >
          <Maximize2
            size={14}
            strokeWidth={1.7}
          />
        </span>
      </button>
    );
  };

  return (
    <div
      className={[
        "relative min-h-0 min-w-0 flex-1",
        reducedMotion
          ? ""
          : `overflow-hidden ${organicMask}`,
      ].join(" ")}
    >
      <div
        ref={trackRef}
        className={
          reducedMotion
            ? ""
            : "will-change-transform"
        }
      >
        {reducedMotion ? (
          <div className="flex flex-col gap-3">
            {images.map((image, index) =>
              renderImage(image, index, 0)
            )}
          </div>
        ) : (
          <>
            {/* First sequence */}

            <div
              ref={sequenceRef}
              className="flex flex-col gap-3 pb-3"
            >
              {loopImages.map((image, index) =>
                renderImage(image, index, 0)
              )}
            </div>

            {/* Identical sequence for seamless looping */}

            <div
              aria-hidden="true"
              className="flex flex-col gap-3 pb-3"
            >
              {loopImages.map((image, index) =>
                renderImage(image, index, 1)
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

/* =====================================================
   MAIN FITSOL GALLERY
===================================================== */

export default function FitSolGallery({
  images = [],
  variant = "home",
  limit = 8,
  aboutHref = "/about",
}: FitSolGalleryProps) {
  const headingId = useId();

  const sectionRef = useRef<HTMLElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [inView, setInView] = useState(false);

  const [reducedMotion, setReducedMotion] =
    useState(false);

  const [activeIndex, setActiveIndex] =
    useState<number | null>(null);

  const isAbout = variant === "about";

  /* ===================================================
     SAFE IMAGE HANDLING
  =================================================== */

  const safeImages = Array.isArray(images)
    ? images
    : [];

  const visibleImages = (
    isAbout
      ? safeImages
      : safeImages.slice(0, Math.max(0, limit))
  ).map((image, index) => ({
    ...image,
    originalIndex: index,
  }));

  const totalImages = visibleImages.length;

  const leftColumn = visibleImages.filter(
    (_, index) => index % 2 === 0
  );

  const rightColumn = visibleImages.filter(
    (_, index) => index % 2 !== 0
  );

  const activeImage =
    activeIndex !== null
      ? visibleImages[activeIndex]
      : null;

  const lightboxOpen = Boolean(activeImage);

  const galleryPaused =
    paused ||
    hovered ||
    lightboxOpen ||
    !inView;

  /* ===================================================
     REDUCED MOTION SUPPORT
  =================================================== */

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

  /* ===================================================
     PAUSE WHEN GALLERY IS OFFSCREEN
  =================================================== */

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      {
        threshold: 0.05,
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  /* ===================================================
     LIGHTBOX NAVIGATION
  =================================================== */

  const showPrevious = () => {
    setActiveIndex((current) =>
      current === null || totalImages === 0
        ? null
        : (current - 1 + totalImages) %
          totalImages
    );
  };

  const showNext = () => {
    setActiveIndex((current) =>
      current === null || totalImages === 0
        ? null
        : (current + 1) % totalImages
    );
  };

  /* ===================================================
     NATIVE ACCESSIBLE DIALOG
  =================================================== */

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (lightboxOpen && !dialog.open) {
      dialog.showModal();
    }

    if (!lightboxOpen && dialog.open) {
      dialog.close();
    }
  }, [lightboxOpen]);

  /* ===================================================
     LIGHTBOX KEYBOARD CONTROLS
  =================================================== */

  useEffect(() => {
    if (!lightboxOpen) return;

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const handleKeyDown = (
      event: KeyboardEvent
    ) => {
      if (event.key === "Escape") {
        setActiveIndex(null);
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();

        setActiveIndex((current) =>
          current === null || totalImages === 0
            ? null
            : (current + 1) % totalImages
        );
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();

        setActiveIndex((current) =>
          current === null || totalImages === 0
            ? null
            : (current - 1 + totalImages) %
              totalImages
        );
      }
    };

    window.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () => {
      document.body.style.overflow =
        previousOverflow;

      window.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, [lightboxOpen, totalImages]);

  /* ===================================================
     COMPONENT RENDER
  =================================================== */

  return (
    <section
      ref={sectionRef}
      aria-labelledby={headingId}
      className={[
        "relative isolate w-full overflow-hidden bg-transparent pb-12",
        "sm:pb-16 lg:pb-20",
        isAbout
          ? "pt-4 sm:pt-6 lg:pt-4"
          : "pt-28 sm:pt-20 lg:pt-28 xl:pt-14",
      ].join(" ")}
    >
      {/* ===============================================
          AMBIENT BRAND COLOURS

          Transparent radial gradients.
          No independent section background.
      =============================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_78%_35%,rgba(22,163,74,0.045),transparent_48%),radial-gradient(ellipse_at_95%_65%,rgba(20,157,219,0.055),transparent_45%)]"
      />

      {/* ===============================================
          MAIN CONTAINER
      =============================================== */}

      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-20">
        <div
          className={[
            "grid items-start",
            "gap-5 md:gap-6 lg:gap-12 xl:gap-16",
            totalImages > 0
              ? "grid-cols-1 md:grid-cols-[1.15fr_0.85fr] lg:grid-cols-[0.82fr_1.18fr] lg:items-center"
              : "grid-cols-1",
          ].join(" ")}
        >
          {/* ===========================================
              LEFT — EDITORIAL CONTENT
          =========================================== */}

          <div className="relative isolate min-w-0 py-6 text-center sm:py-8 md:text-left lg:py-12">

            {/* Subtle brand movement curves */}

            <svg
              aria-hidden="true"
              viewBox="0 0 320 320"
              fill="none"
              className="pointer-events-none absolute -right-6 -top-8 -z-10 hidden h-[280px] w-[280px] opacity-[0.045] lg:block"
            >
              <path
                d="M85 24C208 -8 311 76 294 191C285 247 246 285 193 303"
                stroke="#149DDB"
                strokeWidth="17"
                strokeLinecap="round"
              />

              <path
                d="M65 57C170 9 271 73 266 173C263 220 231 258 187 278"
                stroke="#16A34A"
                strokeWidth="12"
                strokeLinecap="round"
              />
            </svg>

            {/* ===================================================
                EYEBROW
            =================================================== */}

            <div className="mb-6 flex items-center justify-center gap-3 sm:mb-7 md:justify-start">

              <span
                aria-hidden="true"
                className="h-[2px] w-8 shrink-0 rounded-full bg-[linear-gradient(90deg,#149DDB,#16A34A)]"
              />

              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#286452] sm:text-[11px]">
                The FitSol Journey
              </span>

            </div>

            {/* ===================================================
                SIGNATURE HEADLINE
                Strong typography and logo-inspired colour.
            =================================================== */}

            <h2
              id={headingId}
              className=" flex text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.055em]"
            >
              <span className="block text-[#124554]">
                From the field.
              </span>

              <span className="block bg-[linear-gradient(105deg,#087EB7_0%,#078E91_48%,#168B48_100%)] bg-clip-text pb-1 text-transparent">
                To a better life.
              </span>
            </h2>

            {/* ===================================================
                MINIMAL BRAND ACCENT
            =================================================== */}

            <div
              aria-hidden="true"
              className="mt-5 flex items-center justify-center gap-1.5 sm:mt-6 md:justify-start"
            >
              <span className="h-[3px] w-12 rounded-full bg-[#149DDB]" />

              <span className="h-[3px] w-5 rounded-full bg-[#16A34A]" />
            </div>

            {/* ===================================================
                EDITORIAL INTRODUCTION
            =================================================== */}

            <div className="mx-auto mt-6 max-w-[490px] sm:mt-7 md:mx-0">

              <p className="text-[17px] font-semibold leading-[1.55] tracking-[-0.025em] text-[#174F43] sm:text-[19px]">
                Experience that goes beyond the clinic.
              </p>

              <p className="mt-2 text-[15px] leading-[1.85] text-[#5C7169] sm:text-[14px] sm:leading-[1.85]">
                From competitive sports to everyday recovery,
                our journey reflects a commitment to restoring
                movement, rebuilding strength and helping people
                return to what they love through{" "}

                <strong className="font-semibold text-[#087EA5]">
                  sports medicine
                </strong>

                {" "}and{" "}

                <strong className="font-semibold text-[#16834B]">
                  orthopaedic rehabilitation.
                </strong>
              </p>

              {isAbout && (
                <p className="mt-4 text-[15px] leading-[1.85] text-[#5C7169] sm:text-base">
                  Explore the professional experiences, athlete
                  care and rehabilitation practice that shape
                  our approach at FitSol Clinic, New Delhi.
                </p>
              )}

            </div>

            {/* ===================================================
                CORE EXPERTISE
                Open editorial layout — not separate cards.
            =================================================== */}

            <div className="mx-auto mt-2 max-w-[490px] border-y border-[#CEDDD5]/80 py-2  sm:py-2 md:mx-0">

              <div className="grid grid-cols-2 gap-3 sm:gap-0 md:gap-4 lg:gap-0">

                {/* Sports Medicine */}

                <div className="group flex min-w-0 items-center justify-start gap-2 px-1 text-left sm:gap-3 sm:pr-3 md:pr-0 xl:gap-3 xl:pr-4">

                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[11px] bg-[#149DDB]/10 text-[#0788BD] transition-colors duration-300 group-hover:bg-[#149DDB]/15 sm:h-10 sm:w-10 xl:h-11 xl:w-11">

                    <Activity
                      size={20}
                      strokeWidth={1.65}
                    />

                  </div>

                  <div className="min-w-0 text-left">

                    <h3 className="text-[12px] font-semibold leading-snug tracking-[-0.02em] text-[#124554] sm:text-[13px] lg:text-[14px]">
                      Sports Medicine
                    </h3>

                    <p className="mt-1 text-[11px] leading-snug text-[#64786E] lg:text-[12px]">
                      Athlete care &amp; recovery
                    </p>

                  </div>

                </div>

                {/* Orthopaedic Rehabilitation */}

                <div className="group flex min-w-0 flex-row items-center justify-start gap-2 border-l border-[#CEDDD5]/80 pl-2 pr-1 text-right sm:gap-3 sm:pl-3 md:border-l-0 md:pl-1 xl:border-l xl:pl-4">

                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[11px] bg-[#16A34A]/10 text-[#168B4C] transition-colors duration-300 group-hover:bg-[#16A34A]/15 sm:h-10 sm:w-10 xl:h-11 xl:w-11">

                    <HeartPulse
                      size={20}
                      strokeWidth={1.65}
                    />

                  </div>

                  <div className="min-w-0 text-left">

                    <h3 className="text-[12px] font-semibold leading-snug tracking-[-0.02em] text-[#174F43] sm:text-[13px] lg:text-[14px]">
                      Orthopaedic Rehab
                    </h3>

                    <p className="mt-1 text-[11px] leading-snug text-[#64786E] lg:text-[12px]">
                      Mobility &amp; function
                    </p>

                  </div>

                </div>

              </div>

            </div>

            {/* ===================================================
                PRIMARY AND SECONDARY ACTIONS
            =================================================== */}

            {(!isAbout || totalImages > 0) && (

              <div className="mt-7 flex flex-nowrap items-center justify-center gap-1.5 sm:mt-8 sm:gap-3 md:justify-start">

                {/* Primary CTA */}

                {!isAbout && (

                  <Link
                    href={aboutHref}
                    className="group relative inline-flex min-h-[44px] items-center justify-center gap-2 overflow-hidden rounded-[10px] bg-[linear-gradient(110deg,#11894C_0%,#078A77_55%,#087FA8_100%)] px-3 py-3 text-[12px] font-semibold text-white shadow-[0_6px_20px_rgba(8,126,110,0.10)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_25px_rgba(8,126,110,0.18)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0788BD] motion-reduce:transform-none sm:min-h-[48px] sm:gap-5 sm:px-5 sm:py-3.5 sm:text-[14px]"
                  >

                    {/* Subtle hover highlight */}

                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-white/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    />

                    <span className="relative whitespace-nowrap">
                      Discover our journey
                    </span>

                    <ArrowRight
                      size={18}
                      strokeWidth={1.8}
                      className="relative h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transform-none sm:h-[18px] sm:w-[18px]"
                    />

                  </Link>

                )}

                {/* Open gallery */}

                {totalImages > 0 && (

                  <button
                    type="button"
                    onClick={() => setActiveIndex(0)}
                    className="group inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap text-[12px] font-semibold text-[#245E54] transition-colors duration-300 hover:text-[#0788BD] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0788BD] sm:gap-2 sm:text-[13px]"
                  >

                    <Images
                      size={17}
                      strokeWidth={1.7}
                      className="h-4 w-4 text-[#0788BD] sm:h-[17px] sm:w-[17px]"
                    />

                    <span className="border-b border-[#245E54]/25 pb-0.5 transition-colors group-hover:border-[#0788BD]">
                      View gallery
                    </span>

                    <ArrowUpRight
                      size={13}
                      strokeWidth={1.8}
                      className="h-3 w-3 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none sm:h-[13px] sm:w-[13px]"
                    />

                  </button>

                )}

              </div>

            )}

            {totalImages > 0 && (
              <p className="mx-auto mt-5 inline-flex min-h-11 items-center justify-center gap-2.5 text-[13px] font-semibold tracking-[-0.01em] text-[#285b4b] sm:mt-6 sm:text-sm md:mx-0 md:justify-start">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 shrink-0 rounded-full bg-[#16A34A]"
                />
                Real moments. Real experiences.
              </p>
            )}

          </div>

          {/* ===========================================
              RIGHT — ORGANIC INFINITE GALLERY
          =========================================== */}

          {totalImages > 0 && (
            <div
              className="relative mt-6 isolate min-w-0 max-sm:-mx-5"
              onPointerEnter={(event) => {
                if (event.pointerType === "mouse") {
                  setHovered(true);
                }
              }}
              onPointerLeave={() => setHovered(false)}
            >
              <div
                className={[
                  "relative grid min-w-0 gap-2 sm:gap-3",
                  rightColumn.length > 0
                    ? "grid-cols-2"
                    : "grid-cols-1",
                  reducedMotion
                    ? "h-auto"
                    : isAbout
                      ? "h-[400px] sm:h-[440px] md:h-[460px] lg:h-[650px]"
                      : "h-[400px] sm:h-[440px] md:h-[460px] lg:h-[660px] xl:h-[700px]",
                ].join(" ")}
              >
                <div
                  className={[
                    "flex min-h-0 min-w-0 flex-col",
                    reducedMotion ||
                    rightColumn.length === 0
                      ? ""
                      : "pb-4 sm:pb-8 lg:pb-16",
                  ].join(" ")}
                >
                  <GalleryColumn
                    images={leftColumn}
                    paused={galleryPaused}
                    reducedMotion={reducedMotion}
                    onImageClick={setActiveIndex}
                  />
                </div>

                {rightColumn.length > 0 && (
                  <div
                    className={[
                      "flex min-h-0 min-w-0 flex-col",
                      reducedMotion ? "" : "pt-5 sm:pt-8 lg:pt-20",
                    ].join(" ")}
                  >
                    <GalleryColumn
                      images={rightColumn}
                      reverse
                      paused={galleryPaused}
                      reducedMotion={reducedMotion}
                      onImageClick={setActiveIndex}
                    />
                  </div>
                )}
              </div>

              {!reducedMotion && (
                <button
                  type="button"
                  aria-pressed={paused}
                  aria-label={
                    paused
                      ? "Resume gallery animation"
                      : "Pause gallery animation"
                  }
                  onClick={() =>
                    setPaused((previous) => !previous)
                  }
                  className="relative z-20 mx-auto mt-3 flex w-fit min-h-11 items-center gap-2 px-1 text-[13px] font-semibold text-[#124554] drop-shadow-[0_1px_2px_rgba(255,255,255,0.95)] transition-colors hover:text-[#0788BD] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0788BD] md:mx-0 lg:absolute lg:bottom-3 lg:left-3 lg:mt-0"
                >
                  {paused ? (
                    <Play
                      aria-hidden="true"
                      size={16}
                      strokeWidth={1.8}
                      className="shrink-0 text-[#0788BD]"
                    />
                  ) : (
                    <Pause
                      aria-hidden="true"
                      size={16}
                      strokeWidth={1.8}
                      className="shrink-0 text-[#0788BD]"
                    />
                  )}

                  <span className="border-b-2 border-[#0788BD] pb-0.5">
                    {paused ? "Resume" : "Pause"} gallery
                  </span>
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* ===============================================
          FULLSCREEN IMAGE LIGHTBOX
      =============================================== */}

      <dialog
        ref={dialogRef}
        aria-label="FitSol photo gallery"
        onClose={() => setActiveIndex(null)}
        onCancel={() => setActiveIndex(null)}
        onClick={(event) => {
          if (
            event.target === event.currentTarget
          ) {
            setActiveIndex(null);
          }
        }}
        className="fixed inset-0 m-auto h-full max-h-none w-full max-w-none border-none bg-[#081d18]/95 p-0 text-white backdrop:bg-[#081d18]/80 backdrop:backdrop-blur-lg"
      >
        {activeImage && (
          <div className="pointer-events-none relative flex h-full w-full flex-col items-center justify-center px-5 py-20 sm:px-20">
            {/* Close button */}

            <button
              type="button"
              aria-label="Close photograph"
              onClick={() => setActiveIndex(null)}
              className="pointer-events-auto absolute right-5 top-5 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 transition-colors hover:bg-white/20"
            >
              <X
                size={22}
                strokeWidth={1.7}
              />
            </button>

            {/* Image counter */}

            <div className="absolute left-5 top-8 text-sm tabular-nums text-white/70 sm:left-10">
              {(activeIndex ?? 0) + 1} /{" "}
              {totalImages}
            </div>

            {/* Previous photograph */}

            {totalImages > 1 && (
              <button
                type="button"
                aria-label="Previous photograph"
                onClick={showPrevious}
                className="pointer-events-auto absolute left-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-white/10 backdrop-blur-md transition-colors hover:bg-white/20 sm:left-8 sm:h-12 sm:w-12"
              >
                <ChevronLeft
                  size={23}
                  strokeWidth={1.7}
                />
              </button>
            )}

            {/* Full photograph — no cropping */}

            <div className="pointer-events-auto relative h-[65dvh] w-full max-w-6xl">
              <Image
                key={activeImage.src}
                src={activeImage.src}
                alt={activeImage.alt}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </div>

            {/* Next photograph */}

            {totalImages > 1 && (
              <button
                type="button"
                aria-label="Next photograph"
                onClick={showNext}
                className="pointer-events-auto absolute right-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-white/10 backdrop-blur-md transition-colors hover:bg-white/20 sm:right-8 sm:h-12 sm:w-12"
              >
                <ChevronRight
                  size={23}
                  strokeWidth={1.7}
                />
              </button>
            )}

            {/* Optional image caption */}

            {activeImage.caption && (
              <p className="mt-5 max-w-2xl text-center text-sm leading-relaxed text-white/80 sm:text-base">
                {activeImage.caption}
              </p>
            )}
          </div>
        )}
      </dialog>
    </section>
  );
}