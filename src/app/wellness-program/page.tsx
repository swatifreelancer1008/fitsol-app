
import type { Metadata } from "next";
import ProgramsHero from "@/components/programs/ProgramsHero";
import ProgramsPhilosophy from "@/components/programs/ProgramsPhilosophy";
import ProgramsShowcase from "@/components/programs/ProgramsShowcase";

export const metadata: Metadata = {
  title: "Health & Wellness Programs in Delhi | FitSol",

  description:
    "Explore FitSol's Medical Nutrition Program, Medical Exercise Program, Lifestyle Counselling and Geriatric Wellness Program in Delhi. Discover a personalised approach to healthier living, movement and well-being.",

  alternates: {
    canonical:
      "https://www.fitsol.in/wellness-program",
  },

  openGraph: {
    title:
      "Health & Wellness Programs | FitSol",

    description:
      "Four specialised wellness programs. A personalised approach to nutrition, movement, lifestyle and healthy ageing.",

    type: "website",

    url:
      "https://www.fitsol.in/wellness-program",
  },
};

export default function WellnessProgramsPage() {
  return (
    <main className="overflow-hidden bg-[#f4f6f0]">
      <ProgramsHero />
      <ProgramsPhilosophy/>
      <ProgramsShowcase/>

      {/* ProgramsPhilosophy */}

      {/* ProgramsShowcase */}

      {/* ProgramFinder */}

      {/* WellnessEcosystem */}

      {/* ProgramsAudience */}

      {/* ProgramsApproach */}

      {/* ProgramsFAQ */}

      {/* ProgramsCTA */}
    </main>
  );
}
