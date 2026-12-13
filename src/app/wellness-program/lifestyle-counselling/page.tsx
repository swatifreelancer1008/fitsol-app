import type { Metadata } from "next";

import LifestyleHero from "@/components/programs/lifestyle/LifestyleHero";
import LifestyleOverview from "@/components/programs/lifestyle/LifestyleOverview";
import AboutGallery from "@/components/about/AboutGallery";
import LifestyleJourney from "@/components/programs/lifestyle/LifestyleJourney";

/* =========================================
   PAGE SEO METADATA
========================================= */

export const metadata: Metadata = {
  title: "Lifestyle Counselling in Delhi | FitSol",

  description:
    "Discover personalised lifestyle counselling in South Delhi at FitSol. Build healthier habits, balanced routines and sustainable lifestyle changes to support long-term health and well-being.",

  alternates: {
    canonical:
      "https://www.fitsol.in/wellness-program/lifestyle-counselling",
  },

  openGraph: {
    title:
      "Lifestyle Counselling Program in Delhi | FitSol",

    description:
      "Small changes. Meaningful progress. Discover personalised lifestyle guidance, healthier daily routines and sustainable wellness at FitSol in South Delhi.",

    url:
      "https://www.fitsol.in/wellness-program/lifestyle-counselling",

    siteName: "FitSol",

    type: "website",

    locale: "en_IN",

    images: [
      {
        url: "https://www.fitsol.in/programs/lifestyle-hero.png",

        alt: "FitSol Lifestyle Counselling Program in South Delhi",
      },
    ],
  },
};

/* =========================================
   LIFESTYLE COUNSELLING PAGE
========================================= */

export default function LifestyleCounsellingPage() {
  return (
    <main
      className="
        relative overflow-hidden
        bg-[#f4f6f0]
      "
    >
      <LifestyleHero />
      <LifestyleOverview />
      <LifestyleJourney />
      <AboutGallery />

      {/* Upcoming sections */}

      {/* <LifestyleOverview /> */}

      {/* <LifestyleAudience /> */}

      {/* <LifestyleJourney /> */}

      {/* <LifestyleDailyRhythm /> */}

      {/* <LifestyleIntegratedWellness /> */}

      {/* <LifestyleFAQ /> */}

      {/* <LifestyleCTA /> */}
    </main>
  );
}