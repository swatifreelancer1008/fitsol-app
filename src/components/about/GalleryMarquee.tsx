
"use client";

import Image from "next/image";

import {
  ArrowLeft,
  ArrowRight,
  Pause,
  Play,
  X,
  Maximize2,
} from "lucide-react";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";

import styles from "./AboutGallery.module.css";

interface GalleryMarqueeProps {
  images: string[];
}

interface GalleryRowProps {
  images: string[];
  allImages: string[];
  reverse?: boolean;
  onImageClick: (index: number) => void;
}

/* ==========================================
   REUSABLE GALLERY ROW
========================================== */

function GalleryRow({
  images,
  allImages,
  reverse = false,
  onImageClick,
}: GalleryRowProps) {
  if (images.length === 0) {
    return null;
  }

  // Ensure each row is wide enough for a
  // seamless loop, even with fewer images.

  const repeatCount = Math.max(
    1,
    Math.ceil(10 / images.length)
  );

  const rowImages = Array.from(
    { length: repeatCount },
    () => images
  ).flat();

  const duration = Math.max(
    35,
    rowImages.length * 4.5
  );

  return (
    <div className={styles.marqueeWindow}>

      <div
        className={[
          styles.track,
          reverse ? styles.reverse : "",
        ].join(" ")}
        style={
          {
            "--duration": `${duration}s`,
          } as CSSProperties
        }
      >

        {/* Duplicate groups for seamless looping */}

        {[0, 1].map((group) => (

          <div
            key={group}
            className={styles.imageGroup}
            aria-hidden={group === 1 ? true : undefined}
          >

            {rowImages.map((src, index) => {

              const imageIndex =
                allImages.indexOf(src);

              const isDuplicate =
                group === 1 ||
                index >= images.length;

              return (
                <button
                  key={`${group}-${index}-${src}`}
                  type="button"
                  className={styles.imageCard}
                  tabIndex={isDuplicate ? -1 : 0}
                  aria-hidden={
                    isDuplicate ? true : undefined
                  }
                  aria-label={
                    `View FitSol gallery photo ${imageIndex + 1}`
                  }
                  onClick={() =>
                    onImageClick(imageIndex)
                  }
                >

                  <Image
                    src={src}
                    alt={
                      `FitSol Clinic journey – gallery photograph ${imageIndex + 1}`
                    }
                    fill
                    sizes="(max-width: 639px) 190px, (max-width: 1023px) 250px, 320px"
                    className={styles.galleryImage}
                    draggable={false}
                  />

                  <span
                    className={styles.imageOverlay}
                    aria-hidden="true"
                  />

                  <span
                    className={styles.expandIcon}
                    aria-hidden="true"
                  >
                    <Maximize2
                      size={18}
                      strokeWidth={1.5}
                    />
                  </span>

                </button>
              );
            })}

          </div>

        ))}

      </div>

    </div>
  );
}

/* ==========================================
   MAIN GALLERY COMPONENT
========================================== */

export default function GalleryMarquee({
  images,
}: GalleryMarqueeProps) {
  const [paused, setPaused] = useState(false);

  const [activeIndex, setActiveIndex] =
    useState<number | null>(null);

  const dialogRef =
    useRef<HTMLDialogElement>(null);

  const previousFocus =
    useRef<HTMLElement | null>(null);

  /* Split all photographs into two rows */

  const firstRow = images.filter(
    (_, index) => index % 2 === 0
  );

  const secondRow = images.filter(
    (_, index) => index % 2 !== 0
  );

  const lightboxOpen = activeIndex !== null;

  /* =====================================
     LIGHTBOX OPEN / CLOSE
  ===================================== */

  function openImage(index: number) {
    previousFocus.current =
      document.activeElement as HTMLElement;

    setActiveIndex(index);
  }

  function closeImage() {
    setActiveIndex(null);
  }

  function previousImage() {
    setActiveIndex((current) =>
      current === null
        ? null
        : (current - 1 + images.length) %
          images.length
    );
  }

  function nextImage() {
    setActiveIndex((current) =>
      current === null
        ? null
        : (current + 1) % images.length
    );
  }

  /* Native dialog manages modal focus */

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (lightboxOpen) {
      if (!dialog.open) {
        dialog.showModal();
      }

      const previousOverflow =
        document.body.style.overflow;

      document.body.style.overflow = "hidden";

      return () => {
        document.body.style.overflow =
          previousOverflow;

        if (dialog.open) {
          dialog.close();
        }

        previousFocus.current?.focus();
      };
    }
  }, [lightboxOpen]);

  if (images.length === 0) {
    return null;
  }

  return (
    <>

      {/* =====================================
          ANIMATED GALLERY
      ===================================== */}

      <div
        className={[
          styles.galleryStage,
          paused || lightboxOpen
            ? styles.paused
            : "",
        ].join(" ")}
      >

        {/* Top row — moving left */}

        <GalleryRow
          images={firstRow}
          allImages={images}
          onImageClick={openImage}
        />

        {/* Bottom row — moving right */}

        <GalleryRow
          images={
            secondRow.length > 0
              ? secondRow
              : firstRow
          }
          allImages={images}
          reverse
          onImageClick={openImage}
        />

      </div>

      {/* =====================================
          GALLERY FOOTER
      ===================================== */}

      <div className={styles.container}>

        <div className={styles.galleryFooter}>

          <div className={styles.footerCaption}>

            <span
              className={styles.statusDot}
              aria-hidden="true"
            />

            <span>
              Real moments. Real connections.
            </span>

          </div>

          <div className={styles.galleryControls}>

            <span className={styles.imageCount}>
              {images.length} photographs
            </span>

            <button
              type="button"
              className={styles.pauseButton}
              onClick={() =>
                setPaused((current) => !current)
              }
              aria-label={
                paused
                  ? "Play gallery animation"
                  : "Pause gallery animation"
              }
            >

              {paused ? (
                <Play
                  size={17}
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
              ) : (
                <Pause
                  size={17}
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
              )}

            </button>

          </div>

        </div>

      </div>

      {/* =====================================
          FULLSCREEN IMAGE LIGHTBOX
      ===================================== */}

      <dialog
        ref={dialogRef}
        className={styles.lightbox}
        aria-label="FitSol gallery image viewer"
        onCancel={(event) => {
          event.preventDefault();
          closeImage();
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            closeImage();
          }
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            previousImage();
          }

          if (event.key === "ArrowRight") {
            event.preventDefault();
            nextImage();
          }
        }}
      >

        {activeIndex !== null && (

          <div className={styles.lightboxContent}>

            {/* Close button */}

            <button
              type="button"
              className={styles.closeButton}
              onClick={closeImage}
              aria-label="Close image viewer"
              autoFocus
            >
              <X size={24} />
            </button>

            {/* Previous image */}

            <button
              type="button"
              className={[
                styles.navigationButton,
                styles.previousButton,
              ].join(" ")}
              onClick={previousImage}
              aria-label="Previous photograph"
            >
              <ArrowLeft size={24} />
            </button>

            {/* Main photograph */}

            <div className={styles.lightboxImage}>

              <Image
                src={images[activeIndex]}
                alt={
                  `FitSol gallery photograph ${activeIndex + 1}`
                }
                fill
                sizes="90vw"
                className={styles.fullImage}
              />

            </div>

            {/* Next image */}

            <button
              type="button"
              className={[
                styles.navigationButton,
                styles.nextButton,
              ].join(" ")}
              onClick={nextImage}
              aria-label="Next photograph"
            >
              <ArrowRight size={24} />
            </button>

            {/* Image counter */}

            <div
              className={styles.lightboxCounter}
              aria-live="polite"
            >
              {activeIndex + 1} / {images.length}
            </div>

          </div>

        )}

      </dialog>

    </>
  );
}
