
import "server-only";

import {
  getCategories,
  getAllCategoryVideos,
  getSocialLinks,
  getSpreadsheetInfo,
} from "./google-sheets";

import {
  getYouTubeVideos,
  getPlaylistVideoIds,
} from "./youtube";

import type {
  TalkVideo,
  TalkCategoryWithVideos,
  TalksContent,
} from "./types";

export async function getTalksContent(): Promise<TalksContent> {
  // Step 1: Retrieve categories, tabs and social links.
  const [categories, spreadsheet, socialLinks] =
    await Promise.all([
      getCategories(),
      getSpreadsheetInfo(),
      getSocialLinks(),
    ]);

  // Step 2: Validate configured category tabs.
  const availableTabs = new Set(spreadsheet.tabs);

  const missingCategories = categories.filter(
    (category) => !availableTabs.has(category.sheetName)
  );

  if (missingCategories.length) {
    console.warn(
      "[FitSol Talks] Missing category tabs:",
      missingCategories.map((category) => category.sheetName)
    );
  }

  const validCategories = categories.filter(
    (category) => availableTabs.has(category.sheetName)
  );

  // Step 3: Retrieve all category video rows in one batch.
  const sheetVideos =
    await getAllCategoryVideos(validCategories);

  // Step 4: Retrieve optional YouTube playlists.
  const uniquePlaylistIds = Array.from(
    new Set(
      validCategories
        .map((category) => category.playlistId)
        .filter(Boolean)
    )
  );

  const playlistEntries = await Promise.all(
    uniquePlaylistIds.map(async (playlistId) => {
      const videoIds = await getPlaylistVideoIds(playlistId);

      return [playlistId, videoIds] as const;
    })
  );

  const playlists = new Map(playlistEntries);

  // Step 5: Collect published video IDs.
  const allVideoIds = new Set<string>();

  for (const category of validCategories) {
    const rows = sheetVideos[category.slug] ?? [];

    const overrides = new Map(
      rows.map((row) => [row.videoId, row])
    );

    const playlistIds =
      playlists.get(category.playlistId) ?? [];

    for (const videoId of playlistIds) {
      const override = overrides.get(videoId);

      // Unpublished sheet rows override playlist visibility.
      if (override && !override.published) continue;

      allVideoIds.add(videoId);
    }

    for (const row of rows) {
      if (row.published) {
        allVideoIds.add(row.videoId);
      }
    }
  }

  // Step 6: Fetch metadata once for every unique video.
  const youtubeVideos = await getYouTubeVideos(
    Array.from(allVideoIds)
  );

  const youtubeMap = new Map(
    youtubeVideos.map((video) => [video.id, video])
  );

  // Step 7: Merge videos category by category.
  const categoriesWithVideos: TalkCategoryWithVideos[] =
    validCategories.map((category) => {
      const rows = sheetVideos[category.slug] ?? [];

      const overrides = new Map(
        rows.map((row) => [row.videoId, row])
      );

      const playlistIds =
        playlists.get(category.playlistId) ?? [];

      const playlistSet = new Set(playlistIds);

      const categoryVideoIds = Array.from(
        new Set([
          ...playlistIds,
          ...rows.map((row) => row.videoId),
        ])
      );

      const videos: TalkVideo[] = [];

      categoryVideoIds.forEach((videoId, index) => {
        const override = overrides.get(videoId);
        const youtubeVideo = youtubeMap.get(videoId);

        if (override && !override.published) return;
        if (!youtubeVideo) return;

        const source =
          override && playlistSet.has(videoId)
            ? "hybrid"
            : override
              ? "sheet"
              : "playlist";

        videos.push({
          ...youtubeVideo,

          title:
            override?.title || youtubeVideo.title,

          description:
            override?.description ||
            youtubeVideo.description,

          url: `https://www.youtube.com/watch?v=${videoId}`,

          categorySlug: category.slug,

          categoryName: category.name,

          featured: override?.featured ?? false,

          order: override?.order ?? 10000 + index,

          source,
        });
      });

      videos.sort(
        (a, b) =>
          a.order - b.order ||
          b.publishedAt.localeCompare(a.publishedAt)
      );

      return {
        ...category,
        videos,
        videoCount: videos.length,
      };
    });

  // Step 8: Create a globally deduplicated video library.
  const uniqueVideos = new Map<string, TalkVideo>();

  for (const category of categoriesWithVideos) {
    for (const video of category.videos) {
      const existing = uniqueVideos.get(video.id);

      if (!existing || (video.featured && !existing.featured)) {
        uniqueVideos.set(video.id, video);
      }
    }
  }

  const videos = Array.from(uniqueVideos.values());

  // Step 9: Determine the featured hero video.
  const featuredVideos = videos
    .filter((video) => video.featured)
    .sort(
      (a, b) =>
        a.order - b.order ||
        b.publishedAt.localeCompare(a.publishedAt)
    );

  const latestVideos = [...videos].sort(
    (a, b) => b.publishedAt.localeCompare(a.publishedAt)
  );

  const featuredVideo =
    featuredVideos[0] ??
    latestVideos[0] ??
    null;

  // Step 10: Return the complete page content.
  return {
    categories: categoriesWithVideos,
    videos,
    featuredVideo,
    socialLinks,
    totalVideos: videos.length,
    updatedAt: new Date().toISOString(),
  };
}
