import AboutHero from "@/components/about/about-hero";
import AboutFounder from "@/components/about/AboutFounder";
import AboutWelcome from "@/components/about/AboutWelcome";
import AboutGallery from "@/components/about/AboutGallery";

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
