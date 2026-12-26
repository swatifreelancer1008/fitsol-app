
import "server-only";

import { google } from "googleapis";

import type { YouTubeVideo } from "./types";

import {
  durationToSeconds,
  formatDuration,
} from "./utils";

export function getYouTubeClient() {
  const apiKey = process.env.YOUTUBE_API_KEY;

  if (!apiKey) {
    throw new Error("YOUTUBE_API_KEY is missing.");
  }

  return google.youtube({
    version: "v3",
    auth: apiKey.trim(),
  });
}

export async function getYouTubeVideos(
  videoIds: string[]
): Promise<YouTubeVideo[]> {
  const uniqueIds = Array.from(
    new Set(
      videoIds.filter((id) =>
        /^[a-zA-Z0-9_-]{11}$/.test(id)
      )
    )
  );

  if (!uniqueIds.length) return [];

  const youtube = getYouTubeClient();
  const videos: YouTubeVideo[] = [];

  // YouTube accepts up to 50 video IDs per request.
  for (let i = 0; i < uniqueIds.length; i += 50) {
    const batch = uniqueIds.slice(i, i + 50);

    const response = await youtube.videos.list({
      part: ["snippet", "contentDetails", "status"],
      id: batch,
    });

    for (const video of response.data.items ?? []) {
      if (!video.id || !video.snippet) continue;

      if (
        video.status?.privacyStatus !== "public" &&
        video.status?.privacyStatus !== "unlisted"
      ) {
        continue;
      }

      const snippet = video.snippet;
      const thumbnails = snippet.thumbnails;

      const durationSeconds = durationToSeconds(
        video.contentDetails?.duration ?? ""
      );

      videos.push({
        id: video.id,

        title: snippet.title ?? "",

        description: snippet.description ?? "",

        thumbnail:
          thumbnails?.maxres?.url ||
          thumbnails?.standard?.url ||
          thumbnails?.high?.url ||
          thumbnails?.medium?.url ||
          thumbnails?.default?.url ||
          `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`,

        duration: formatDuration(durationSeconds),

        durationSeconds,

        publishedAt: snippet.publishedAt ?? "",

        channelTitle: snippet.channelTitle ?? "",

        embeddable: video.status?.embeddable === true,
      });
    }
  }

  return videos;
}

export async function getYouTubeVideo(
  videoId: string
): Promise<YouTubeVideo> {
  const videos = await getYouTubeVideos([videoId]);

  if (!videos.length) {
    throw new Error("YouTube video not found.");
  }

  return videos[0];
}

export async function getPlaylistVideoIds(
  playlistId: string
): Promise<string[]> {
  if (!playlistId) return [];

  const youtube = getYouTubeClient();

  const videoIds: string[] = [];
  let pageToken: string | undefined;

  do {
    const response = await youtube.playlistItems.list({
      part: ["contentDetails"],
      playlistId,
      maxResults: 50,
      pageToken,
    });

    for (const item of response.data.items ?? []) {
      const videoId = item.contentDetails?.videoId;

      if (videoId) {
        videoIds.push(videoId);
      }
    }

    pageToken = response.data.nextPageToken ?? undefined;
  } while (pageToken);

  return Array.from(new Set(videoIds));
}
