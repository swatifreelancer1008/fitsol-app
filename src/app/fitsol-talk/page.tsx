
import type { Metadata } from "next";
import { Suspense } from "react";

import TalksExperience from "@/components/fitsol-talks/TalksExperience";

import {
  getCachedTalksContent,
} from "@/lib/fitsol-talks/cache";

export const metadata: Metadata = {
  title:
    "FitSol Talks | Sports Medicine, Rehabilitation & Wellness Videos",

  description:
    "Explore FitSol Talks with Dr. Tarun Sachdeva. Discover expert videos on sports medicine, orthopaedic rehabilitation, exercise, injury prevention and healthy living from FitSol, Panchsheel Enclave, New Delhi.",

  keywords: [
    "FitSol Talks",
    "Dr Tarun Sachdeva",
    "sports medicine podcast",
    "sports medicine videos",
    "orthopaedic rehabilitation videos",
    "physiotherapy education",
    "medical exercise",
    "injury prevention",
    "sports medicine Delhi",
    "health and wellness videos",
  ],

  alternates: {
    canonical: "/fitsol-talk",
  },

  openGraph: {
    title:
      "FitSol Talks — Knowledge that moves you.",

    description:
      "Expert insights, practical guidance and meaningful conversations on sports medicine, rehabilitation and wellness.",

    type: "website",

    url: "/fitsol-talk",
  },
};

function TalksSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading FitSol Talks"
      className="bg-[#f4f6f0]"
    >
      <section className="bg-[#edf7f3]">
        <div className="mx-auto grid w-full max-w-[1600px] items-center gap-10 px-5 py-16 sm:px-10 md:grid-cols-2 lg:px-16 lg:py-24 xl:px-[6%]">

          <div className="motion-safe:animate-pulse">

            <div className="mb-8 h-4 w-40 rounded-full bg-[#10475D]/10" />

            <div className="h-20 w-3/4 rounded-2xl bg-[#149DDB]/15 sm:h-28" />

            <div className="mt-4 h-20 w-4/5 rounded-2xl bg-[#10475D]/10 sm:h-28" />

            <div className="mt-8 h-5 w-3/4 rounded-full bg-[#087F91]/10" />

            <div className="mt-4 h-3 w-full rounded-full bg-[#10475D]/10" />

            <div className="mt-3 h-3 w-2/3 rounded-full bg-[#10475D]/10" />

            <div className="mt-8 h-12 w-48 rounded-full bg-[#10475D]/10" />
          </div>

          <div className="overflow-hidden rounded-[30px] border-[6px] border-white bg-[#10475D]/10 motion-safe:animate-pulse">

            <div className="aspect-video bg-[#10475D]/5" />

            <div className="space-y-3 p-7">
              <div className="h-3 w-1/3 rounded-full bg-[#10475D]/10" />

              <div className="h-5 w-4/5 rounded-full bg-[#10475D]/10" />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1600px] px-5 py-14 sm:px-10 lg:px-16 xl:px-[6%]">

        <div className="mb-8 h-10 w-2/3 rounded-xl bg-[#10475D]/10 motion-safe:animate-pulse" />

        <div className="flex gap-3 overflow-hidden">
          {Array.from({ length: 5 }, (_, index) => (
            <div
              key={index}
              className="h-16 w-40 shrink-0 rounded-2xl bg-white motion-safe:animate-pulse"
            />
          ))}
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }, (_, index) => (
            <div
              key={index}
              className="space-y-4 motion-safe:animate-pulse"
            >
              <div className="aspect-video rounded-2xl bg-[#10475D]/10" />

              <div className="h-4 w-4/5 rounded-full bg-[#10475D]/10" />

              <div className="h-3 w-1/2 rounded-full bg-[#10475D]/10" />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

async function TalksContentSection() {
  try {
    const content = await getCachedTalksContent();

    return <TalksExperience content={content} />;
  } catch {
    console.error(
      "[FitSol Talks] Unable to retrieve page content."
    );

    return (
      <section className="bg-[#edf7f3] px-5 py-24 text-center sm:py-32">

        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#087F91]">
          FitSol Talks
        </p>

        <h1 className="text-3xl font-semibold tracking-tight text-[#10475D] sm:text-5xl">
          Knowledge that moves you.
        </h1>

        <p className="mx-auto mt-5 max-w-lg text-sm leading-relaxed text-[#10475D]/65">
          Our video collection is temporarily unavailable.
          Please visit again shortly for more expert
          conversations and practical guidance.
        </p>

        <a
          href="/"
          className="mt-7 inline-flex rounded-full bg-[#10475D] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#087F91]"
        >
          Return to FitSol
        </a>
      </section>
    );
  }
}

export default function FitSolTalkPage() {
  return (
    <main className="min-h-screen bg-[#f4f6f0]">
      <Suspense fallback={<TalksSkeleton />}>
        <TalksContentSection />
      </Suspense>
    </main>
  );
}
