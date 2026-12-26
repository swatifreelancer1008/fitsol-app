import type { Metadata } from "next";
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
import FloatingVideo from "@/components/FloatingVideo";

const homeTitle = "FitSol Clinic | Sports Medicine Doctor in South Delhi";
const homeDescription =
  "Visit Dr. Tarun Sachdeva at FitSol Clinic, Panchsheel Enclave, South Delhi for sports injury treatment, knee & joint pain care, and sports rehab.";

export const metadata: Metadata = {
  title: {
    absolute: homeTitle,
  },
  description: homeDescription,
  openGraph: {
    title: homeTitle,
    description: homeDescription,
    url: "/",
    siteName: "FitSol",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: homeTitle,
    description: homeDescription,
  },
};

export default function Home() {
  const galleryImages = getGalleryImages();

  return (
    <>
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
    <FloatingVideo/>
    </>
  );
}
