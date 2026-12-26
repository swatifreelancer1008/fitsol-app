
"use client";

import { useState } from "react";

const VIDEO_ID = "N_xWVxxQq0g";

export default function FloatingVideo() {
  const [closed, setClosed] = useState(false);

  if (closed) return null;

  return (
    <aside
      aria-label="Featured FitSol YouTube video"
      className="
        fixed z-[45]

        bottom-[calc(12px+env(safe-area-inset-bottom))]
        right-3

        w-[180px]

        sm:bottom-4
        sm:right-4
        sm:w-[240px]

        md:bottom-5
        md:right-5
        md:w-[280px]

        lg:bottom-6
        lg:right-6
        lg:w-[320px]

        max-w-[calc(100vw-24px)]

        overflow-hidden
        rounded-[10px]
        sm:rounded-xl

        bg-black

        shadow-[0_6px_25px_rgba(0,0,0,0.22)]
      "
    >
      {/* =================================
          RESPONSIVE YOUTUBE VIDEO
      ================================== */}

      <div
        className="
          relative
          aspect-video
          w-full
          overflow-hidden
        "
      >
        <iframe
          src={`https://www.youtube.com/embed/${VIDEO_ID}?autoplay=1&mute=1&controls=1&playsinline=1&loop=1&playlist=${VIDEO_ID}&rel=0`}
          title="Dr. Tarun Sachdeva - Featured Video"
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          loading="eager"
          referrerPolicy="strict-origin-when-cross-origin"
          className="
            absolute inset-0
            block
            h-full w-full
            border-0
          "
        />
      </div>

      {/* =================================
          CLOSE VIDEO BUTTON
      ================================== */}

      <button
        type="button"
        onClick={() => setClosed(true)}
        aria-label="Close floating video"
        title="Close video"
        className="
          absolute
          right-1.5 top-1.5
          z-10

          flex size-6
          cursor-pointer
          items-center justify-center

          rounded-full
          border border-white/10
          bg-black/65

          text-lg leading-none
          text-white

          backdrop-blur-sm

          transition-all duration-200

          hover:bg-black/90

          focus-visible:outline-2
          focus-visible:outline-white

          sm:right-2
          sm:top-2
          sm:size-7
        "
      >
        &times;
      </button>
    </aside>
  );
}
