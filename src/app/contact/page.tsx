
import type { Metadata } from "next";

import AppointmentHero from "@/components/appointment/AppointmentHero";
import AppointmentBodyExplorer from "@/components/appointment/AppointmentBodyExplorer";
import AppointmentJourney from "@/components/appointment/AppointmentJourney";
import HomeTestimonials from "@/components/patient-stories/HomeTestimonials";

export const metadata: Metadata = {
  title:
    "Book an Appointment | Dr. Tarun Sachdeva | FitSol Delhi",

  description:
    "Book a consultation with Dr. Tarun Sachdeva at FitSol, Panchsheel Enclave, New Delhi. Expert sports medicine, sports injury treatment and orthopaedic rehabilitation.",

  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#f4f6f0]">

      <AppointmentHero />
      <AppointmentBodyExplorer />
      <AppointmentJourney />
      <HomeTestimonials/>

      {/* Additional appointment sections */}

    </main>
  );
}
