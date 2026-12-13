
import type { Metadata } from "next";

import OrthoHero from "@/components/services/orthopaedic-rehabilitation/OrthoHero";
import OrthoAnatomy from "@/components/services/orthopaedic-rehabilitation/OrthoAnatomy";
import OrthoOverview from "@/components/services/orthopaedic-rehabilitation/OrthoOverview";
import AboutGallery from "@/components/about/AboutGallery";
import OrthoWhenToVisit from "@/components/services/orthopaedic-rehabilitation/OrthoWhenToVisit";
import OrthoJourney from "@/components/services/orthopaedic-rehabilitation/OrthoJourney";

export const metadata: Metadata = {
  title: "Orthopaedic Rehabilitation in Delhi | FitSol",

  description:
    "Discover specialist-led orthopaedic rehabilitation at FitSol in South Delhi. Personalised care for joint pain, musculoskeletal injuries, post-operative recovery, mobility and functional rehabilitation.",

  keywords: [
    "Orthopaedic Rehabilitation in Delhi",
    "Orthopedic Rehabilitation in Delhi",
    "Orthopaedic Rehabilitation South Delhi",
    "Post Operative Rehabilitation",
    "Joint Rehabilitation",
    "Musculoskeletal Rehabilitation",
    "Knee Rehabilitation",
    "Spine Rehabilitation",
    "Sports Medicine and Rehabilitation",
    "FitSol Delhi",
    "Dr Tarun Sachdeva",
  ],

  alternates: {
    canonical:
      "https://www.fitsol.in/services/orthopaedic-rehabilitation",
  },

  openGraph: {
    title: "Orthopaedic Rehabilitation in Delhi | FitSol",

    description:
      "Rediscover the freedom to move with specialist-led orthopaedic rehabilitation and personalised recovery care at FitSol, South Delhi.",

    url: "https://www.fitsol.in/services/orthopaedic-rehabilitation",

    siteName: "FitSol",

    type: "website",

    locale: "en_IN",

    images: [
      {
        url: "https://www.fitsol.in/services/orthopaedic-rehabilitation/hero.png",
        alt: "Orthopaedic rehabilitation and human musculoskeletal anatomy at FitSol",
      },
    ],
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function OrthopaedicRehabilitationPage() {
  return (
    <main
      id="main-content"
      className="overflow-hidden bg-[#f4f6f0]"
    >
      <OrthoHero />
      <OrthoOverview />
      <OrthoWhenToVisit />
      <OrthoJourney />
      <AboutGallery />
    </main>
  );
}
