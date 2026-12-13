import type { Metadata } from "next";

import SportsHero from "@/components/services/sports-medicine/SportsHero";
import SportsOverview from "@/components/services/sports-medicine/SportsOverview";
import SportsWhenToVisit from "@/components/services/sports-medicine/SportsWhenToVisit";
import SportsClinicalPathway from "@/components/services/sports-medicine/SportsClinicalPathway";

export const metadata: Metadata = {
  title: "Sports Medicine & Orthopaedic Rehabilitation in Delhi | FitSol",
  description:
    "Specialist sports medicine, sports injury assessment, orthopaedic rehabilitation, injury prevention and personalised recovery care at FitSol in South Delhi.",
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