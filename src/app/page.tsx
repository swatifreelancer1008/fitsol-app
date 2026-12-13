import Link from "next/link";
import Eyebrow from "@/components/eyebrow";
import HomeHero from "@/components/home-hero";
import SiteWidth from "@/components/site-width";
import DoctorIntro from "@/components/doctor-intro";
import FitSolGallery from "@/components/FitSolGallery";
import { getGalleryImages } from "@/lib/gallery";
import HomeTestimonials from "@/components/patient-stories/HomeTestimonials";
import HomeWellnessPrograms from "@/components/HomeWellnessPrograms";
import HomeClinicalServices from "@/components/HomeClinicalServices";


export default function Home() {
  const galleryImages = getGalleryImages();

  return (
    <main id="main-content">
      <HomeHero />
      <DoctorIntro/>
      <FitSolGallery
        images={galleryImages}
        variant="home"
        limit={12}
        aboutHref="/about"
      />
      <HomeWellnessPrograms />
      <HomeClinicalServices />
      <HomeTestimonials/>
    </main>
  );
}
