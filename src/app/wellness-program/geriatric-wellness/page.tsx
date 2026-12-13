import type { Metadata } from "next";

import GeriatricHero from "@/components/programs/geriatric/GeriatricHero";
import GeriatricOverview from "@/components/programs/geriatric/GeriatricOverview";
import AboutGallery from "@/components/about/AboutGallery";

/* =========================================
   SEO METADATA
========================================= */

export const metadata: Metadata = {
  title: "Geriatric Wellness & Elderly Care in Delhi | FitSol",

  description:
    "Discover FitSol's Geriatric Wellness Program in South Delhi. Personalised elderly healthcare, joint pain management, nutrition counselling, medical exercise and healthy ageing support.",

  alternates: {
    canonical:
      "https://www.fitsol.in/wellness-program/geriatric-wellness",
  },

  openGraph: {
    title: "Geriatric Wellness Program in Delhi | FitSol",

    description:
      "Age gracefully. Live fully. Discover personalised multidisciplinary healthcare for older adults at FitSol's Healthy Ageing Club in South Delhi.",

    url: "https://www.fitsol.in/wellness-program/geriatric-wellness",

    siteName: "FitSol",

    type: "website",

    locale: "en_IN",

    images: [
      {
        url: "https://www.fitsol.in/programs/geriatric/hero.png",
        width: 1536,
        height: 1536,
        alt: "FitSol Geriatric Wellness and Healthy Ageing Program",
      },
    ],
  },
};

/* =========================================
   GERIATRIC WELLNESS PAGE
========================================= */

export default function GeriatricWellnessPage() {
  return (
    <main className="relative overflow-hidden bg-[#f4f6f0]">

      <GeriatricHero />
      <GeriatricOverview />
      <AboutGallery />

      {/* Upcoming sections */}

      {/* <GeriatricOverview /> */}

      {/* <GeriatricCareExplorer /> */}

      {/* <GeriatricIntegratedWellness /> */}

      {/* <GeriatricPersonalisedCare /> */}

      {/* <GeriatricJourney /> */}

      {/* <HealthyAgeingClub /> */}

      {/* <GeriatricFAQ /> */}

      {/* <GeriatricCTA /> */}

    </main>
  );
}