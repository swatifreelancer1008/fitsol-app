import type { Metadata } from "next";

import ExerciseHero from "@/components/programs/exercise/ExerciseHero";
import AboutGallery from "@/components/about/AboutGallery";
import ExerciseOverview from "@/components/programs/exercise/ExerciseOverview";
import ExerciseJourney from "@/components/programs/exercise/ExerciseJourney";

export const metadata: Metadata = {
  title: "Medical Exercise Program in Delhi | FitSol",

  description:
    "Discover FitSol's personalised Medical Exercise Program in South Delhi. Medically guided exercise, physical fitness, strength, mobility and sustainable active living in Panchsheel Enclave.",

  alternates: {
    canonical:
      "https://www.fitsol.in/wellness-program/medical-exercise",
  },

  openGraph: {
    title:
      "Medical Exercise Program in Delhi | FitSol",

    description:
      "Move better and live stronger with FitSol's personalised, medically guided exercise and wellness program in South Delhi.",

    url:
      "https://www.fitsol.in/wellness-program/medical-exercise",

    siteName: "FitSol",

    type: "website",

    locale: "en_IN",

    images: [
      {
        url:
          "https://www.fitsol.in/programs/exercise/hero.png",

        alt:
          "FitSol Medical Exercise Program in South Delhi",
      },
    ],
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function MedicalExercisePage() {
  return (
    <main className="relative overflow-hidden bg-[#f4f6f0]">
      <ExerciseHero />
      <ExerciseOverview />
      <ExerciseJourney />
      <AboutGallery />

      {/* Upcoming sections:

          <ExerciseOverview />

          <ExerciseConditions />

          <ExerciseJourney />

          <ExerciseBenefits />

      */}
    </main>
  );
}