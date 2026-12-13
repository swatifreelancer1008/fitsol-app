import "server-only";

import { readdirSync, existsSync } from "node:fs";
import path from "node:path";

import type { GalleryImage } from "@/components/FitSolGallery";

const supportedExtensions = new Set([
  ".jpg",
  ".jpeg",
  ".png",
  ".webp",
  ".avif",
]);

const imageSizes: NonNullable<GalleryImage["size"]>[] = [
  "landscape",
  "portrait",
  "square",
  "portrait",
  "landscape",
];

export function getGalleryImages(): GalleryImage[] {
  const directory = path.join(
    process.cwd(),
    "public",
    "gallery"
  );

  if (!existsSync(directory)) {
    return [];
  }

  const files = readdirSync(directory, {
    withFileTypes: true,
  })
    .filter(
      (file) =>
        file.isFile() &&
        supportedExtensions.has(
          path.extname(file.name).toLowerCase()
        )
    )
    .map((file) => file.name)
    .sort((a, b) =>
      a.localeCompare(b, "en", {
        numeric: true,
        sensitivity: "base",
      })
    );

  return files.map((filename, index) => {
    const imageName = path
      .parse(filename)
      .name.replace(/[-_]+/g, " ")
      .replace(/\s+/g, " ")
      .trim();

    return {
      src: `/gallery/${encodeURIComponent(filename)}`,
      alt:
        imageName ||
        `FitSol gallery photograph ${index + 1}`,
      size: imageSizes[index % imageSizes.length],
    };
  });
}