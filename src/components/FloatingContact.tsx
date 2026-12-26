
"use client";

import { useState } from "react";
import { Phone, MessageCircle, X } from "lucide-react";

/* =========================================
   CONTACT CONFIGURATION
========================================= */

const PHONE_NUMBER = "+919999454200";
const WHATSAPP_NUMBER = "919999454200";

const WHATSAPP_MESSAGE =
  "Hello FitSol, I would like to enquire about a consultation.";

const WHATSAPP_URL =
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    WHATSAPP_MESSAGE
  )}`;

/* =========================================
   WHATSAPP BRAND ICON
========================================= */

function WhatsAppIcon({
  className = "",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.372-.025-.521-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.076 4.487.709.306 1.262.489 1.693.626.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347M12.05 21.785h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884a9.82 9.82 0 0 1 6.988 2.898 9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884M20.464 3.488A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
    </svg>
  );
}

/* =========================================
   FLOATING CONTACT COMPONENT
========================================= */

export default function FloatingContact() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <aside
      aria-label="Quick contact FitSol"
      className="
        pointer-events-none
        fixed left-3
        bottom-[calc(12px+env(safe-area-inset-bottom))]
        z-[45]

        sm:left-5
        sm:bottom-[calc(20px+env(safe-area-inset-bottom))]

        lg:left-6
        lg:bottom-[calc(24px+env(safe-area-inset-bottom))]
      "
    >
      {/* ===================================
          DESKTOP & TABLET CONTACT BUTTONS
      ==================================== */}

      <div
        className="
          hidden flex-col
          items-center gap-3

          md:flex
        "
      >
        {/* Call button */}

        <a
          href={`tel:${PHONE_NUMBER}`}
          aria-label="Call FitSol clinic"
          className="
            group pointer-events-auto
            relative flex size-12
            items-center justify-center

            rounded-full
            border border-white/20
            bg-[#10475D]
            text-white

            shadow-[0_5px_20px_rgba(16,71,93,0.24)]

            transition-all duration-300

            hover:-translate-y-1
            hover:bg-[#087F91]
            hover:shadow-[0_8px_25px_rgba(16,71,93,0.30)]

            focus-visible:outline-none
            focus-visible:ring-2
            focus-visible:ring-[#149DDB]
            focus-visible:ring-offset-2

            motion-reduce:transform-none
          "
        >
          <Phone
            size={21}
            strokeWidth={1.8}
            aria-hidden="true"
          />

          {/* Call tooltip */}

          <span
            aria-hidden="true"
            className="
              pointer-events-none
              absolute left-full top-1/2
              ml-3

              -translate-y-1/2
              -translate-x-2

              whitespace-nowrap
              rounded-lg
              bg-[#10475D]
              px-3 py-2

              text-xs font-medium
              text-white

              opacity-0
              shadow-md

              transition-all duration-300

              group-hover:translate-x-0
              group-hover:opacity-100
              group-focus-visible:translate-x-0
              group-focus-visible:opacity-100

              motion-reduce:transition-none
            "
          >
            Call our clinic
          </span>
        </a>

        {/* WhatsApp button */}

        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with FitSol on WhatsApp"
          className="
            group pointer-events-auto
            relative flex size-[54px]
            items-center justify-center

            rounded-full
            border border-white/30
            bg-[#25D366]
            text-white

            shadow-[0_5px_22px_rgba(37,211,102,0.30)]

            transition-all duration-300

            hover:-translate-y-1
            hover:bg-[#1DB954]
            hover:shadow-[0_8px_28px_rgba(37,211,102,0.40)]

            focus-visible:outline-none
            focus-visible:ring-2
            focus-visible:ring-[#16A34A]
            focus-visible:ring-offset-2

            motion-reduce:transform-none
          "
        >
          <WhatsAppIcon className="size-[27px]" />

          {/* WhatsApp tooltip */}

          <span
            aria-hidden="true"
            className="
              pointer-events-none
              absolute left-full top-1/2
              ml-3

              -translate-y-1/2
              -translate-x-2

              whitespace-nowrap
              rounded-lg
              bg-[#10475D]
              px-3 py-2

              text-xs font-medium
              text-white

              opacity-0
              shadow-md

              transition-all duration-300

              group-hover:translate-x-0
              group-hover:opacity-100
              group-focus-visible:translate-x-0
              group-focus-visible:opacity-100

              motion-reduce:transition-none
            "
          >
            Chat on WhatsApp
          </span>
        </a>
      </div>

      {/* ===================================
          MOBILE CONTACT MENU
      ==================================== */}

      <div
        className="relative md:hidden"
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            setMobileOpen(false);
          }
        }}
      >
        {/* Expandable contact options */}

        <div
          id="floating-contact-options"
          inert={!mobileOpen}
          aria-hidden={!mobileOpen}
          className={`
            absolute bottom-full left-0
            mb-3

            flex flex-col items-start
            gap-3

            transition-all duration-300
            ease-[cubic-bezier(0.22,1,0.36,1)]

            motion-reduce:transition-none

            ${
              mobileOpen
                ? "visible translate-y-0 opacity-100"
                : "invisible translate-y-3 opacity-0"
            }
          `}
        >
          {/* Mobile call */}

          <a
            href={`tel:${PHONE_NUMBER}`}
            onClick={() => setMobileOpen(false)}
            aria-label="Call FitSol clinic"
            className="
              pointer-events-auto
              flex items-center gap-2
              whitespace-nowrap
            "
          >
            <span
              className="
                flex size-11 shrink-0
                items-center justify-center

                rounded-full
                bg-[#10475D]
                text-white

                shadow-[0_4px_15px_rgba(16,71,93,0.25)]
              "
            >
              <Phone
                size={19}
                strokeWidth={1.8}
                aria-hidden="true"
              />
            </span>

            <span
              className="
                rounded-lg
                border border-[#e3e9e2]
                bg-white

                px-3 py-2

                text-xs font-semibold
                text-[#10475D]

                shadow-[0_3px_12px_rgba(16,71,93,0.08)]
              "
            >
              Call clinic
            </span>
          </a>

          {/* Mobile WhatsApp */}

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileOpen(false)}
            aria-label="Chat with FitSol on WhatsApp"
            className="
              pointer-events-auto
              flex items-center gap-2
              whitespace-nowrap
            "
          >
            <span
              className="
                flex size-11 shrink-0
                items-center justify-center

                rounded-full
                bg-[#25D366]
                text-white

                shadow-[0_4px_15px_rgba(37,211,102,0.25)]
              "
            >
              <WhatsAppIcon className="size-[23px]" />
            </span>

            <span
              className="
                rounded-lg
                border border-[#e3e9e2]
                bg-white

                px-3 py-2

                text-xs font-semibold
                text-[#10475D]

                shadow-[0_3px_12px_rgba(16,71,93,0.08)]
              "
            >
              WhatsApp us
            </span>
          </a>
        </div>

        {/* Main mobile toggle */}

        <button
          type="button"
          onClick={() => setMobileOpen((current) => !current)}
          aria-label={
            mobileOpen
              ? "Close contact options"
              : "Contact FitSol"
          }
          aria-expanded={mobileOpen}
          aria-controls="floating-contact-options"
          className={`
            pointer-events-auto
            relative flex size-[50px]
            cursor-pointer
            items-center justify-center

            rounded-full
            border border-white/20
            text-white

            shadow-[0_5px_20px_rgba(16,71,93,0.25)]

            transition-all duration-300

            focus-visible:outline-none
            focus-visible:ring-2
            focus-visible:ring-[#149DDB]
            focus-visible:ring-offset-2

            ${
              mobileOpen
                ? "bg-[#10475D]"
                : "bg-[#16A34A]"
            }
          `}
        >
          <MessageCircle
            size={24}
            strokeWidth={1.8}
            aria-hidden="true"
            className={`
              absolute
              transition-all duration-300

              motion-reduce:transition-none

              ${
                mobileOpen
                  ? "rotate-90 scale-50 opacity-0"
                  : "rotate-0 scale-100 opacity-100"
              }
            `}
          />

          <X
            size={24}
            strokeWidth={1.8}
            aria-hidden="true"
            className={`
              absolute
              transition-all duration-300

              motion-reduce:transition-none

              ${
                mobileOpen
                  ? "rotate-0 scale-100 opacity-100"
                  : "-rotate-90 scale-50 opacity-0"
              }
            `}
          />
        </button>
      </div>
    </aside>
  );
}
