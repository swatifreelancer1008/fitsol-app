import type { Metadata } from "next";

import SportsHero from "@/components/services/sports-medicine/SportsHero";
import SportsOverview from "@/components/services/sports-medicine/SportsOverview";
import SportsWhenToVisit from "@/components/services/sports-medicine/SportsWhenToVisit";
import SportsClinicalPathway from "@/components/services/sports-medicine/SportsClinicalPathway";

export const metadata: Metadata = {
  title: "Sports Medicine & Orthopaedic Rehabilitation in Delhi | FitSol",
  description:
    "Specialist sports medicine, sports injury assessment, orthopaedic rehabilitation, injury prevention and personalised recovery care at FitSol in South Delhi.",
  keywords: [
    "Sports Medicine in Delhi",
    "Sports Injury Treatment in Delhi",
    "Sports Physiotherapy South Delhi",
    "Sports Injury Rehabilitation",
    "FitSol Delhi",
  ],
  alternates: {
    canonical: "/services/sports-medicine",
  },
  openGraph: {
    title: "Sports Medicine & Orthopaedic Rehabilitation in Delhi | FitSol",
    description:
      "Specialist sports medicine, sports injury assessment and personalised recovery care at FitSol in South Delhi.",
    url: "/services/sports-medicine",
    siteName: "FitSol",
    type: "website",
    locale: "en_IN",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function SportsMedicinePage() {
  return (
    <main className="bg-[#f4f6f0]">
      <SportsHero />
      <SportsOverview />
      <SportsWhenToVisit />
      <SportsClinicalPathway />
    </main>
  );
}