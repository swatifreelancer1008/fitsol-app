import type { Metadata } from "next";

import AboutHero from "@/components/about/about-hero";
import AboutFounder from "@/components/about/AboutFounder";
import AboutWelcome from "@/components/about/AboutWelcome";
import AboutGallery from "@/components/about/AboutGallery";

export const metadata: Metadata = {
  title: "About FitSol",
  description:
    "Learn about FitSol's specialist-led physiotherapy, sports medicine and multidisciplinary wellness care in South Delhi.",
  alternates: {
    canonical: "/about",
  },
};

export default function About() {
  return (
    <div>
      <AboutHero />
      <AboutWelcome />
      <AboutFounder/>
      <AboutGallery/>
    </div>
  );
}
