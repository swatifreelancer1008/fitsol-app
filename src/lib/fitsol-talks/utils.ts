
export function cleanText(value: unknown): string {
  return String(value ?? "").trim();
}

export function parseBoolean(
  value: unknown,
  fallback = false
): boolean {
  const text = cleanText(value).toLowerCase();

  if (!text) return fallback;

  return ["true", "yes", "1", "checked"].includes(text);
}

export function parseOrder(
  value: unknown,
  fallback = 9999
): number {
  const text = cleanText(value);

  if (!text) return fallback;

  const number = Number(text);

  return Number.isFinite(number) && number >= 0
    ? number
    : fallback;
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function extractYouTubeId(
  value: string
): string | null {
  const input = value.trim();
  const validId = /^[a-zA-Z0-9_-]{11}$/;

  if (validId.test(input)) {
    return input;
  }

  try {
    const url = new URL(input);

    if (!["https:", "http:"].includes(url.protocol)) {
      return null;
    }

    const hostname = url.hostname
      .toLowerCase()
      .replace(/^www\./, "");

    let videoId: string | null = null;

    if (hostname === "youtu.be") {
      videoId = url.pathname.split("/")[1];
    } else if (
      [
        "youtube.com",
        "m.youtube.com",
        "music.youtube.com",
        "youtube-nocookie.com",
      ].includes(hostname)
    ) {
      if (url.pathname === "/watch") {
        videoId = url.searchParams.get("v");
      } else {
        const parts = url.pathname.split("/").filter(Boolean);

        if (
          ["shorts", "embed", "live", "v"].includes(parts[0])
        ) {
          videoId = parts[1] ?? null;
        }
      }
    }

    return videoId && validId.test(videoId)
      ? videoId
      : null;
  } catch {
    return null;
  }
}

export function extractPlaylistId(
  value: string
): string {
  const input = value.trim();

  if (!input) return "";

  if (/^[a-zA-Z0-9_-]+$/.test(input)) {
    return input;
  }

  try {
    const url = new URL(input);

    const hostname = url.hostname.replace(/^www\./, "");

    if (
      !["youtube.com", "m.youtube.com", "youtu.be"].includes(
        hostname
      )
    ) {
      return "";
    }

    const id = url.searchParams.get("list") ?? "";

    return /^[a-zA-Z0-9_-]+$/.test(id) ? id : "";
  } catch {
    return "";
  }
}

export function durationToSeconds(
  duration: string
): number {
  const match = duration.match(
    /^P(?:(\d+)D)?T?(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?$/
  );

  if (!match) return 0;

  const days = Number(match[1] ?? 0);
  const hours = Number(match[2] ?? 0);
  const minutes = Number(match[3] ?? 0);
  const seconds = Number(match[4] ?? 0);

  return (
    days * 86400 +
    hours * 3600 +
    minutes * 60 +
    seconds
  );
}

export function formatDuration(
  totalSeconds: number
): string {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  const pad = (value: number) =>
    String(value).padStart(2, "0");

  if (hours > 0) {
    return `${hours}:${pad(minutes)}:${pad(seconds)}`;
  }

  return `${minutes}:${pad(seconds)}`;
}

export function isValidSocialUrl(
  value: string
): boolean {
  try {
    const url = new URL(value);

    return (
      url.protocol === "https:" &&
      !url.username &&
      !url.password
    );
  } catch {
    return false;
  }
}

export function quoteSheetName(name: string): string {
  return `'${name.replace(/'/g, "''")}'`;
}
