
import "server-only";

import { google } from "googleapis";

import type {
  TalkCategory,
  SheetVideo,
  SocialLink,
} from "./types";

import {
  cleanText,
  parseBoolean,
  parseOrder,
  slugify,
  extractYouTubeId,
  extractPlaylistId,
  isValidSocialUrl,
  quoteSheetName,
} from "./utils";

function getSpreadsheetId(): string {
  const spreadsheetId = process.env.GOOGLE_SHEET_ID;

  if (!spreadsheetId) {
    throw new Error("GOOGLE_SHEET_ID is missing.");
  }

  return spreadsheetId.trim();
}

export function getGoogleSheetsClient() {
  const email = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  const privateKey = process.env.GOOGLE_PRIVATE_KEY;

  if (!email || !privateKey) {
    throw new Error("Google Sheets credentials are missing.");
  }

  const auth = new google.auth.JWT({
    email: email.trim(),
    key: privateKey.replace(/\\n/g, "\n").trim(),
    scopes: [
      "https://www.googleapis.com/auth/spreadsheets.readonly",
    ],
  });

  return google.sheets({
    version: "v4",
    auth,
  });
}

export async function getSpreadsheetInfo() {
  const sheets = getGoogleSheetsClient();

  const response = await sheets.spreadsheets.get({
    spreadsheetId: getSpreadsheetId(),
    fields: "properties(title),sheets(properties(title))",
  });

  return {
    title: response.data.properties?.title ?? "",
    tabs:
      response.data.sheets
        ?.map((sheet) => sheet.properties?.title)
        .filter((title): title is string => Boolean(title)) ?? [],
  };
}

export async function getSheetRows(
  sheetName: string,
  columns = "A:F"
): Promise<unknown[][]> {
  const sheets = getGoogleSheetsClient();

  const response = await sheets.spreadsheets.values.get({
    spreadsheetId: getSpreadsheetId(),
    range: `${quoteSheetName(sheetName)}!${columns}`,
    valueRenderOption: "UNFORMATTED_VALUE",
  });

  return response.data.values ?? [];
}

export async function getCategories(): Promise<
  TalkCategory[]
> {
  const rows = await getSheetRows("Settings", "A:F");

  const categories = rows
    .slice(1)
    .map((row, index): TalkCategory => {
      const name = cleanText(row[0]);

      return {
        name,
        slug: slugify(cleanText(row[1]) || name),
        sheetName: cleanText(row[2]),
        playlistId: extractPlaylistId(cleanText(row[3])),
        active: parseBoolean(row[4]),
        order: parseOrder(row[5], index + 1),
      };
    })
    .filter(
      (category) =>
        category.name &&
        category.slug &&
        category.sheetName &&
        category.active
    )
    .sort((a, b) => a.order - b.order);

  const uniqueCategories = new Map<string, TalkCategory>();

  for (const category of categories) {
    if (!uniqueCategories.has(category.slug)) {
      uniqueCategories.set(category.slug, category);
    }
  }

  return Array.from(uniqueCategories.values());
}

function parseVideoRows(
  rows: unknown[][]
): SheetVideo[] {
  const videos = new Map<string, SheetVideo>();

  rows.slice(1).forEach((row, index) => {
    const videoUrl = cleanText(row[0]);
    const videoId = extractYouTubeId(videoUrl);

    if (!videoId) return;

    videos.set(videoId, {
      videoId,
      videoUrl,
      title: cleanText(row[1]),
      description: cleanText(row[2]),
      featured: parseBoolean(row[3]),
      published: parseBoolean(row[4]),
      order: parseOrder(row[5], index + 1),
    });
  });

  return Array.from(videos.values());
}

export async function getCategoryVideos(
  sheetName: string
): Promise<SheetVideo[]> {
  const rows = await getSheetRows(sheetName, "A:F");

  return parseVideoRows(rows);
}

export async function getAllCategoryVideos(
  categories: TalkCategory[]
): Promise<Record<string, SheetVideo[]>> {
  if (!categories.length) return {};

  const sheets = getGoogleSheetsClient();

  const response = await sheets.spreadsheets.values.batchGet({
    spreadsheetId: getSpreadsheetId(),
    ranges: categories.map(
      (category) =>
        `${quoteSheetName(category.sheetName)}!A:F`
    ),
    valueRenderOption: "UNFORMATTED_VALUE",
  });

  const ranges = response.data.valueRanges ?? [];

  const result: Record<string, SheetVideo[]> =
    Object.create(null);

  categories.forEach((category, index) => {
    result[category.slug] = parseVideoRows(
      ranges[index]?.values ?? []
    );
  });

  return result;
}

export async function getSocialLinks(): Promise<
  SocialLink[]
> {
  const rows = await getSheetRows("Social Media", "A:E");

  return rows
    .slice(1)
    .map((row, index): SocialLink => ({
      platform: cleanText(row[0]),
      url: cleanText(row[1]),
      cta: cleanText(row[2]) || "Follow us",
      active: parseBoolean(row[3]),
      order: parseOrder(row[4], index + 1),
    }))
    .filter(
      (social) =>
        social.platform &&
        social.active &&
        isValidSocialUrl(social.url)
    )
    .sort((a, b) => a.order - b.order);
}
