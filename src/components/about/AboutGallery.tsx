
import fs from "node:fs";
import path from "node:path";

import GalleryMarquee from "./GalleryMarquee";
import styles from "./AboutGallery.module.css";

const SUPPORTED_EXTENSIONS = new Set([
  ".jpg",
  ".jpeg",
  ".png",
  ".webp",
  ".avif",
]);

function getGalleryImages(): string[] {
  const galleryDirectory = path.join(
    process.cwd(),
    "public",
    "gallery"
  );

  if (!fs.existsSync(galleryDirectory)) {
    return [];
  }

  return fs
    .readdirSync(galleryDirectory, {
      withFileTypes: true,
    })
    .filter(
      (file) =>
        file.isFile() &&
        SUPPORTED_EXTENSIONS.has(
          path.extname(file.name).toLowerCase()
        )
    )
    .map((file) => file.name)
    .sort((a, b) =>
      a.localeCompare(b, undefined, {
        numeric: true,
        sensitivity: "base",
      })
    )
    .map(
      (filename) =>
        `/gallery/${encodeURIComponent(filename)}`
    );
}

export default function AboutGallery() {
  const images = getGalleryImages();

  if (images.length === 0) {
    return null;
  }

  return (
    <section
      id="our-gallery"
      aria-labelledby="about-gallery-heading"
      className={styles.section}
    >
      {/* =====================================
          GALLERY INTRODUCTION
      ===================================== */}

      <div className={styles.container}>

        <div className={styles.header}>

          <div>

            <div className={styles.eyebrow}>

              <span
                className={styles.eyebrowLine}
                aria-hidden="true"
              />

              <span>The FitSol journey</span>

            </div>

            <h2
              id="about-gallery-heading"
              className={styles.heading}
            >
              Beyond the clinic.

              <span>Moments that matter.</span>

            </h2>

          </div>

          <div className={styles.introduction}>

            <p className={styles.introTitle}>
              Medicine. Movement. Memories.
            </p>

            <p className={styles.description}>
              A glimpse into our journey through{" "}

              <strong>
                sports medicine, orthopaedic
                rehabilitation
              </strong>

              {" "}and meaningful human connections
              beyond the clinic.
            </p>

          </div>

        </div>

      </div>

      {/* =====================================
          INFINITE DIAGONAL GALLERY
      ===================================== */}

      <GalleryMarquee images={images} />

    </section>
  );
}
