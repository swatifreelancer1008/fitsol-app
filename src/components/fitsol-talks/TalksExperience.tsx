
"use client";

import { useState } from "react";

import type {
  TalkVideo,
  TalksContent,
} from "@/lib/fitsol-talks/types";

import TalksHero from "./TalksHero";
import TalksLibrary from "./TalksLibrary";
import TalksWatchRoom from "./TalksWatchRoom";
import TalksSocial from "./TalksSocial";

interface TalksExperienceProps {
  content: TalksContent;
}

export default function TalksExperience({
  content,
}: TalksExperienceProps) {
  const [selectedVideo, setSelectedVideo] =
    useState<TalkVideo | null>(null);

  return (
    <>
      <TalksHero
        featuredVideo={content.featuredVideo}
        socialLinks={content.socialLinks}
        onPlay={setSelectedVideo}
      />

      <TalksLibrary
        categories={content.categories}
        videos={content.videos}
        onPlay={setSelectedVideo}
      />

      <TalksSocial
        socialLinks={content.socialLinks}
      />

      <TalksWatchRoom
        video={selectedVideo}
        videos={content.videos}
        onSelect={setSelectedVideo}
        onClose={() => setSelectedVideo(null)}
      />
    </>
  );
}
