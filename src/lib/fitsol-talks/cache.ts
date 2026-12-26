import "server-only";

import { cacheLife, cacheTag } from "next/cache";
import { getTalksContent } from "./content";

export async function getCachedTalksContent() {
  "use cache";

  cacheTag("fitsol-talks-content");

  cacheLife({
    stale: 300,
    revalidate: 300,
    expire: 3600,
  });

  return getTalksContent();
}