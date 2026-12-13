import type { Metadata } from "next";

import NutritionHero from "@/components/programs/nutrition/NutritionHero";
import NutritionOverview from "@/components/programs/nutrition/NutritionOverview";
import NutritionJourney from "@/components/programs/nutrition/NutritionJourney";
import AboutGallery from "@/components/about/AboutGallery";

export const metadata: Metadata = {
  title: "Medical Nutrition Program in Delhi | FitSol",

  description:
    "Discover personalised medical nutrition at FitSol in Panchsheel Enclave, South Delhi. Individual nutritional assessment, dietary guidance and sustainable healthy eating habits.",

  alternates: {
    canonical:
      "https://www.fitsol.in/wellness-program/medical-nutrition",
  },

  openGraph: {
    title: "Medical Nutrition Program | FitSol",

    description:
      "A personalised approach to nutrition, healthier eating habits and long-term well-being in South Delhi.",

    url: "https://www.fitsol.in/wellness-program/medical-nutrition",

    siteName: "FitSol",

    images: [
      {
        url: "/programs/medical-nutrition.png",
        alt: "FitSol Medical Nutrition Program",
      },
    ],

    type: "website",
  },
};

export default function MedicalNutritionPage() {
  return (
    <main className="relative overflow-hidden bg-[#f4f6f0]">
      <NutritionHero />
      <NutritionOverview/>
      <NutritionJourney/>
      <AboutGallery/>
    </main>
  );
}