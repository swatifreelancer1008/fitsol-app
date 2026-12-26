import type { Metadata } from "next";
import PatientStoriesHero from "@/components/patient-stories/PatientStoriesHero";
import VideoTestimonials from "@/components/patient-stories/VideoTestimonials";
import WrittenTestimonials from "@/components/patient-stories/WrittenTestimonials";

export const metadata: Metadata = {
  title: "Patient Testimonials",
  description:
    "Read patient experiences and recovery stories from FitSol physiotherapy and wellness care.",
  alternates: {
    canonical: "/testimonials",
  },
};



export default function TestimonialsPage() {
  return (
    <main id="main-content">
      <PatientStoriesHero />
      <VideoTestimonials/>
      <WrittenTestimonials/>
    </main>
  );
}
