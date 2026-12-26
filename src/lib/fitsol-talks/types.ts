
export interface TalkCategory {
  name: string;
  slug: string;
  sheetName: string;
  playlistId: string;
  active: boolean;
  order: number;
}

export interface SheetVideo {
  videoId: string;
  videoUrl: string;
  title: string;
  description: string;
  featured: boolean;
  published: boolean;
  order: number;
}

export interface YouTubeVideo {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  duration: string;
  durationSeconds: number;
  publishedAt: string;
  channelTitle: string;
  embeddable: boolean;
}

export interface TalkVideo extends YouTubeVideo {
  url: string;
  categorySlug: string;
  categoryName: string;
  featured: boolean;
  order: number;
  source: "sheet" | "playlist" | "hybrid";
}

export interface TalkCategoryWithVideos extends TalkCategory {
  videos: TalkVideo[];
  videoCount: number;
}

export interface SocialLink {
  platform: string;
  url: string;
  cta: string;
  active: boolean;
  order: number;
}

export interface TalksContent {
  categories: TalkCategoryWithVideos[];
  videos: TalkVideo[];
  featuredVideo: TalkVideo | null;
  socialLinks: SocialLink[];
  totalVideos: number;
  updatedAt: string;
}
