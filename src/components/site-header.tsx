
"use client";

import {
  useEffect,
  useRef,
  useState,
} from "react";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  ChevronDown,
  Menu,
  X,
  ArrowUpRight,
} from "lucide-react";

import CTAButton from "./CTAButton";
import TopBar from "./TopBar";

/* =========================================
   TYPES
========================================= */

type DropdownItem = {
  href: string;
  label: string;
  description: string;
};

type DropdownKey = "services" | "wellness";

type DropdownConfig = {
  key: DropdownKey;
  href: string;
  label: string;
  heading: string;
  description: string;
  footerLabel: string;
  items: DropdownItem[];
};

/* =========================================
   MAIN NAVIGATION
========================================= */

const navigation = [
  {
    href: "/",
    label: "Home",
  },
  {
    href: "/about",
    label: "About",
  },
  {
    href: "/testimonials",
    label: "Patient Stories",
  },
  {
    href: "/fitsol-talk",
    label: "FitSol Talks",
  },
];

/* =========================================
   SERVICES
========================================= */

const services: DropdownItem[] = [
  {
    href: "/services/sports-medicine",
    label: "Sports Medicine",
    description:
      "Sports injury care and personalised rehabilitation",
  },
  {
    href: "/services/orthopaedic-rehabilitation",
    label: "Orthopaedic Rehabilitation",
    description:
      "Joint health, mobility and functional recovery",
  },
];

/* =========================================
   WELLNESS PROGRAMS
========================================= */

const wellnessPrograms: DropdownItem[] = [
  {
    href: "/wellness-program/medical-nutrition",
    label: "Medical Nutrition",
    description:
      "Personalised nutrition and healthier habits",
  },
  {
    href: "/wellness-program/medical-exercise",
    label: "Medical Exercise",
    description:
      "Movement, strength and mobility",
  },
  {
    href: "/wellness-program/lifestyle-counselling",
    label: "Lifestyle Counselling",
    description:
      "Sustainable routines and well-being",
  },
  {
    href: "/wellness-program/geriatric-wellness",
    label: "Geriatric Wellness",
    description:
      "Healthy ageing and independence",
  },
];

/* =========================================
   DROPDOWN CONFIGURATION
========================================= */

const dropdowns: DropdownConfig[] = [
  {
    key: "services",
    href: "/services",
    label: "Services",
    heading: "Explore our services",
    description:
      "Specialised care for better movement.",
    footerLabel: "",
    items: services,
  },
  {
    key: "wellness",
    href: "/wellness-program",
    label: "Wellness Programs",
    heading: "Explore our wellness programs",
    description:
      "Personalised pathways to healthier living.",
    footerLabel: "View all wellness programs",
    items: wellnessPrograms,
  },
];

/* =========================================
   HEADER COMPONENT
========================================= */

export default function SiteHeader() {
  const pathname = usePathname();

  const [mobileOpen, setMobileOpen] =
    useState(false);

  const [desktopDropdown, setDesktopDropdown] =
    useState<DropdownKey | null>(null);

  const [mobileDropdown, setMobileDropdown] =
    useState<DropdownKey | null>(null);

  const headerRef = useRef<HTMLElement>(null);

  const desktopNavRef =
    useRef<HTMLElement>(null);

  const servicesButtonRef =
    useRef<HTMLButtonElement>(null);

  const wellnessButtonRef =
    useRef<HTMLButtonElement>(null);

  const mobileButtonRef =
    useRef<HTMLButtonElement>(null);

  const closeTimerRef =
    useRef<ReturnType<typeof setTimeout> | null>(
      null
    );

  /* =======================================
     ACTIVE ROUTE DETECTION
  ======================================= */

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }

    return (
      pathname === href ||
      pathname.startsWith(`${href}/`)
    );
  };

  /* =======================================
     NAVIGATION CLASSES
  ======================================= */

  const linkClass = (href: string) =>
    `
      whitespace-nowrap
      rounded-full
      px-3 py-2.5

      text-[13px]
      font-semibold

      transition-colors duration-200

      ${
        isActive(href)
          ? "bg-[#edf5ef] text-[#245c4a]"
          : "text-[#52665f] hover:bg-[#f4f7f3] hover:text-[#183e34]"
      }
    `;

  const mobileLinkClass = (href: string) =>
    `
      block rounded-xl
      px-4 py-3

      text-sm font-semibold

      transition-colors duration-200

      ${
        isActive(href)
          ? "bg-[#edf5ef] text-[#245c4a]"
          : "text-[#52665f] hover:bg-[#f4f7f3]"
      }
    `;

  /* =======================================
     DROPDOWN CONTROLS
  ======================================= */

  function clearCloseTimer() {
    if (closeTimerRef.current !== null) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }

  function openDesktopDropdown(
    key: DropdownKey
  ) {
    clearCloseTimer();
    setDesktopDropdown(key);
  }

  function scheduleDropdownClose() {
    clearCloseTimer();

    closeTimerRef.current = setTimeout(() => {
      setDesktopDropdown(null);
      closeTimerRef.current = null;
    }, 160);
  }

  function closeAllMenus() {
    clearCloseTimer();

    setDesktopDropdown(null);
    setMobileDropdown(null);
    setMobileOpen(false);
  }

  /* =======================================
     CLOSE ON ROUTE CHANGE
  ======================================= */

  useEffect(() => {
    if (closeTimerRef.current !== null) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }

    setDesktopDropdown(null);
    setMobileDropdown(null);
    setMobileOpen(false);
  }, [pathname]);

  /* =======================================
     OUTSIDE CLICK & ESCAPE KEY
  ======================================= */

  useEffect(() => {
    function handlePointerDown(
      event: PointerEvent
    ) {
      if (!(event.target instanceof Node)) {
        return;
      }

      if (
        !desktopNavRef.current?.contains(
          event.target
        )
      ) {
        clearCloseTimer();
        setDesktopDropdown(null);
      }

      if (
        !headerRef.current?.contains(
          event.target
        )
      ) {
        setMobileOpen(false);
        setMobileDropdown(null);
      }
    }

    function handleKeyDown(
      event: KeyboardEvent
    ) {
      if (event.key !== "Escape") return;

      clearCloseTimer();

      if (desktopDropdown === "services") {
        servicesButtonRef.current?.focus();
      }

      if (desktopDropdown === "wellness") {
        wellnessButtonRef.current?.focus();
      }

      if (mobileOpen) {
        mobileButtonRef.current?.focus();
      }

      setDesktopDropdown(null);
      setMobileDropdown(null);
      setMobileOpen(false);
    }

    document.addEventListener(
      "pointerdown",
      handlePointerDown
    );

    document.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () => {
      document.removeEventListener(
        "pointerdown",
        handlePointerDown
      );

      document.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, [desktopDropdown, mobileOpen]);

  /* =======================================
     RESET MENUS ON BREAKPOINT CHANGE
  ======================================= */

  useEffect(() => {
    const mediaQuery = window.matchMedia(
      "(min-width: 1200px)"
    );

    function handleBreakpointChange() {
      clearCloseTimer();

      setDesktopDropdown(null);
      setMobileDropdown(null);
      setMobileOpen(false);
    }

    mediaQuery.addEventListener(
      "change",
      handleBreakpointChange
    );

    return () => {
      mediaQuery.removeEventListener(
        "change",
        handleBreakpointChange
      );

      clearCloseTimer();
    };
  }, []);

  return (
    <>
      <TopBar />
      <header
        ref={headerRef}
        className="
          sticky top-0 z-50
          w-full

          border-b border-[#e3e9e2]

          bg-white/95
          backdrop-blur-md

          shadow-[0_2px_12px_rgba(24,62,52,0.04)]
        "
      >
        {/* ===================================
            MAIN HEADER ROW
        ==================================== */}

        <div
          className="
            mx-auto flex
            h-[76px] max-w-[1360px]

            items-center
            justify-between

            gap-3

            px-5 sm:px-7 lg:px-9
          "
        >
          {/* =================================
              LEFT: LOGO & DOCTOR BRANDING
          ================================== */}

          <div
            className="
              flex shrink-0
              items-center

              gap-3 sm:gap-4
            "
          >
            {/* FitSol Logo */}

            <Link
              href="/"
              aria-label="FitSol home"
              onClick={closeAllMenus}
              className="
                flex h-14 w-14 shrink-0
                items-center justify-center
              "
            >
              <Image
                src="/fitsol-logo.png"
                alt="FitSol Sports Medicine and Rehabilitation"
                width={65}
                height={65}
                priority
                className="
                  h-[65px] w-[65px]
                  max-w-none
                  object-contain
                "
              />
            </Link>

            {/* Divider */}

            <div
              aria-hidden="true"
              className="
                hidden h-10 w-px
                bg-[#e1e9e1]

                sm:block
              "
            />

            {/* Doctor Branding */}

            <Link
              href="/about"
              onClick={closeAllMenus}
              className="
                hidden flex-col
                justify-center

                sm:flex
              "
            >
              <span
                className="
                  text-[18px]
                  font-bold
                  tracking-[-0.03em]

                  text-[#1A96F0]
                "
              >
                Dr. Tarun
              </span>

              <span
                className="
                  text-[10px]
                  font-medium
                  leading-[1.35]

                  text-[#46514b]
                "
              >
                Sports Medicine &
              </span>

              <span
                className="
                  text-[10px]
                  font-medium
                  leading-[1.35]

                  text-[#46514b]
                "
              >
                Rehabilitation Specialist
              </span>
            </Link>
          </div>

          {/* =================================
              CENTER: DESKTOP NAVIGATION
          ================================== */}

          <nav
            ref={desktopNavRef}
            aria-label="Main navigation"
            className="
              hidden flex-1
              items-center justify-center

              gap-0.5

              min-[1200px]:flex
            "
          >
            {/* Home & About */}

            {navigation
              .slice(0, 2)
              .map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeAllMenus}
                  aria-current={
                    pathname === item.href
                      ? "page"
                      : undefined
                  }
                  className={linkClass(item.href)}
                >
                  {item.label}
                </Link>
              ))}

            {/* ===============================
                SERVICES & WELLNESS DROPDOWNS
            ================================ */}

            {dropdowns.map((dropdown) => {
              const isOpen =
                desktopDropdown === dropdown.key;

              const active = isActive(
                dropdown.href
              );

              return (
                <div
                  key={dropdown.key}
                  className="relative"
                  onMouseEnter={() =>
                    openDesktopDropdown(
                      dropdown.key
                    )
                  }
                  onMouseLeave={
                    scheduleDropdownClose
                  }
                  onBlur={(event) => {
                    if (
                      !event.currentTarget.contains(
                        event.relatedTarget
                      )
                    ) {
                      scheduleDropdownClose();
                    }
                  }}
                  onFocus={clearCloseTimer}
                >
                  {/* =========================
                      SPLIT NAVIGATION BUTTON

                      Label = Page navigation
                      Chevron = Dropdown
                  ========================== */}

                  <div
                    className={`
                      flex items-center
                      whitespace-nowrap

                      rounded-full

                      transition-colors
                      duration-200

                      ${
                        active || isOpen
                          ? "bg-[#edf5ef] text-[#245c4a]"
                          : "text-[#52665f] hover:bg-[#f4f7f3] hover:text-[#183e34]"
                      }
                    `}
                  >
                    {/* Clickable Page Label */}

                    {dropdown.key === "services" ? (
  <button type="button" aria-expanded={isOpen} aria-controls={`desktop-${dropdown.key}-menu`} onClick={() => openDesktopDropdown(dropdown.key)} className="
                        rounded-l-full

                        py-2.5 pl-3 pr-1

                        text-[13px]
                        font-semibold

                        focus-visible:outline-none
                        focus-visible:ring-2
                        focus-visible:ring-[#149DDB]
                      cursor-pointer">{dropdown.label}</button>
  ) : (
  <Link
                      href={dropdown.href}
                      onClick={closeAllMenus}
                      aria-current={
                        pathname === dropdown.href
                          ? "page"
                          : undefined
                      }
                      className="
                        rounded-l-full

                        py-2.5 pl-3 pr-1

                        text-[13px]
                        font-semibold

                        focus-visible:outline-none
                        focus-visible:ring-2
                        focus-visible:ring-[#149DDB]
                      "
                    >
                      {dropdown.label}
                    </Link>
  )}

                    {/* Independent Dropdown Arrow */}

                    <button
                      ref={
                        dropdown.key === "services"
                          ? servicesButtonRef
                          : wellnessButtonRef
                      }
                      type="button"
                      aria-label={`Toggle ${dropdown.label} menu`}
                      aria-expanded={isOpen}
                      aria-controls={`desktop-${dropdown.key}-menu`}
                      onClick={() => {
                        clearCloseTimer();

                        setDesktopDropdown(
                          (current) =>
                            current === dropdown.key
                              ? null
                              : dropdown.key
                        );
                      }}
                      className="
                        flex items-center
                        justify-center

                        self-stretch

                        rounded-r-full

                        py-2.5 pl-1 pr-2.5

                        transition-colors

                        hover:text-[#087F91]

                        focus-visible:outline-none
                        focus-visible:ring-2
                        focus-visible:ring-[#149DDB]
                      "
                    >
                      <ChevronDown
                        size={14}
                        strokeWidth={1.8}
                        aria-hidden="true"
                        className={`
                          transition-transform
                          duration-300

                          ${
                            isOpen
                              ? "rotate-180"
                              : ""
                          }
                        `}
                      />
                    </button>
                  </div>

                  {/* =========================
                      DESKTOP DROPDOWN PANEL
                  ========================== */}

                  <div
                    id={`desktop-${dropdown.key}-menu`}
                    inert={!isOpen}
                    aria-hidden={!isOpen}
                    className={`
                      absolute left-1/2 top-full
                      z-50

                      w-[350px]
                      -translate-x-1/2

                      pt-3

                      transition-[opacity,transform,visibility]
                      duration-300

                      ease-[cubic-bezier(0.22,1,0.36,1)]

                      motion-reduce:transition-none

                      ${
                        isOpen
                          ? "visible translate-y-0 opacity-100"
                          : "invisible pointer-events-none translate-y-2 opacity-0"
                      }
                    `}
                  >
                    {/* Inner Panel */}

                    <div
                      className="
                        overflow-hidden

                        rounded-2xl
                        border border-[#e3e9e2]

                        bg-white p-3

                        shadow-[0_18px_50px_rgba(24,62,52,0.14)]
                      "
                    >
                      {/* Dropdown Introduction */}

                      <div className="px-3 pb-3 pt-2">
                        <p
                          className="
                            text-[11px]
                            font-bold uppercase

                            tracking-[0.14em]

                            text-[#245c4a]
                          "
                        >
                          {dropdown.heading}
                        </p>

                        <p
                          className="
                            mt-1 text-xs
                            leading-relaxed

                            text-[#64777a]
                          "
                        >
                          {dropdown.description}
                        </p>
                      </div>

                      {/* Dropdown Links */}

                      <div
                        className="
                          flex flex-col gap-0.5
                        "
                      >
                        {dropdown.items.map(
                          (item, index) => {
                            const itemActive =
                              isActive(item.href);

                            return (
                              <Link
                                key={item.href}
                                href={item.href}
                                onClick={closeAllMenus}
                                aria-current={
                                  pathname === item.href
                                    ? "page"
                                    : undefined
                                }
                                className={`
                                  group flex
                                  items-center
                                  justify-between

                                  gap-3

                                  rounded-xl
                                  px-3 py-3

                                  transition-colors
                                  duration-200

                                  focus-visible:outline-none
                                  focus-visible:ring-2
                                  focus-visible:ring-[#149DDB]

                                  ${
                                    itemActive
                                      ? "bg-[#edf5ef]"
                                      : "hover:bg-[#f0f8f6]"
                                  }
                                `}
                              >
                                <span
                                  className="
                                    flex items-start
                                    gap-3
                                  "
                                >
                                  {/* Item Number */}

                                  <span
                                    className="
                                      mt-0.5
                                      shrink-0

                                      text-[11px]
                                      font-bold

                                      text-[#149DDB]
                                    "
                                  >
                                    {String(
                                      index + 1
                                    ).padStart(2, "0")}
                                  </span>

                                  {/* Item Details */}

                                  <span>
                                    <span
                                      className="
                                        block
                                        text-sm
                                        font-semibold

                                        text-[#183e34]
                                      "
                                    >
                                      {item.label}
                                    </span>

                                    <span
                                      className="
                                        mt-1 block

                                        text-xs
                                        leading-relaxed

                                        text-[#64777a]
                                      "
                                    >
                                      {item.description}
                                    </span>
                                  </span>
                                </span>

                                <ArrowUpRight
                                  size={15}
                                  strokeWidth={1.7}
                                  aria-hidden="true"
                                  className="
                                    shrink-0

                                    text-[#245c4a]

                                    transition-transform
                                    duration-300

                                    group-hover:translate-x-0.5
                                    group-hover:-translate-y-0.5
                                  "
                                />
                              </Link>
                            );
                          }
                        )}
                      </div>

                      {/* View All Link */}

                      {dropdown.key !== "services" && (
  <Link
                        href={dropdown.href}
                        onClick={closeAllMenus}
                        className="
                          group mt-2 flex
                          items-center
                          justify-between

                          border-t
                          border-[#e3e9e2]

                          px-3 pb-1 pt-3

                          text-xs font-bold

                          text-[#245c4a]

                          transition-colors

                          hover:text-[#087F91]
                        "
                      >
                        {dropdown.footerLabel}

                        <ArrowUpRight
                          size={14}
                          aria-hidden="true"
                          className="
                            transition-transform
                            duration-300

                            group-hover:translate-x-0.5
                            group-hover:-translate-y-0.5
                          "
                        />
                      </Link>
  )}
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Patient Stories & Blog */}

            {navigation
              .slice(2)
              .map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeAllMenus}
                  aria-current={
                    pathname === item.href
                      ? "page"
                      : undefined
                  }
                  className={linkClass(item.href)}
                >
                  {item.label}
                </Link>
              ))}
          </nav>

          {/* =================================
              RIGHT: CONSULTATION CTA
          ================================== */}

          <div
            className="
              hidden shrink-0

              min-[1200px]:block
            "
          >
            <CTAButton
              href="/contact"
              text="Book a consultation"
              variant="solid"
              bgColor="#EE135B"
              size="sm"
              rounded="rounded-full"
              className="
                shadow-none
                hover:shadow-none
                hover:-translate-y-0.5
              "
            />
          </div>

          {/* =================================
              MOBILE & TABLET MENU TOGGLE
          ================================== */}

          <button
            ref={mobileButtonRef}
            type="button"
            onClick={() => {
              clearCloseTimer();
              setDesktopDropdown(null);

              if (mobileOpen) {
                setMobileDropdown(null);
              }

              setMobileOpen(!mobileOpen);
            }}
            aria-label={
              mobileOpen
                ? "Close navigation"
                : "Open navigation"
            }
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            className="
              flex h-10 w-10 shrink-0
              items-center justify-center

              rounded-full

              border border-[#e1e9e1]

              bg-[#f7f8f4]
              text-[#183e34]

              transition-colors
              duration-200

              hover:bg-[#edf5ef]

              focus-visible:outline-none
              focus-visible:ring-2
              focus-visible:ring-[#149DDB]

              min-[1200px]:hidden
            "
          >
            {mobileOpen ? (
              <X size={23} aria-hidden="true" />
            ) : (
              <Menu size={23} aria-hidden="true" />
            )}
          </button>
        </div>

        {/* ===================================
            MOBILE & TABLET NAVIGATION
        ==================================== */}

        <div
          id="mobile-navigation"
          inert={!mobileOpen}
          aria-hidden={!mobileOpen}
          className={`
            grid

            transition-[grid-template-rows,opacity,visibility]
            duration-300

            ease-[cubic-bezier(0.22,1,0.36,1)]

            motion-reduce:transition-none

            min-[1200px]:hidden

            ${
              mobileOpen
                ? "visible grid-rows-[1fr] opacity-100"
                : "invisible grid-rows-[0fr] opacity-0"
            }
          `}
        >
          <div className="min-h-0 overflow-hidden">
            <div
              className="
                max-h-[calc(100dvh-76px)]
                overflow-y-auto
                overscroll-contain

                border-t border-[#e3e9e2]

                bg-white

                px-5 py-4
                sm:px-7

                shadow-[0_16px_30px_rgba(24,62,52,0.08)]
              "
            >
              {/* =============================
                  MOBILE DOCTOR BRANDING
              ============================== */}

              <div
                className="
                  mb-4 flex
                  items-center gap-3

                  rounded-2xl

                  bg-[#f3f7f1]

                  p-3.5
                "
              >
                <div
                  className="
                    relative
                    h-11 w-11 shrink-0
                  "
                >
                  <Image
                    src="/fitsol-logo.png"
                    alt="FitSol"
                    fill
                    sizes="44px"
                    className="object-contain"
                  />
                </div>

                <div>
                  <p
                    className="
                      font-bold
                      text-[#183e34]
                    "
                  >
                    Dr. Tarun
                  </p>

                  <p
                    className="
                      text-xs
                      leading-relaxed

                      text-[#718078]
                    "
                  >
                    Sports Medicine &
                    Rehabilitation Specialist
                  </p>
                </div>
              </div>

              {/* =============================
                  MOBILE NAVIGATION LINKS
              ============================== */}

              <nav
                aria-label="Mobile navigation"
                className="
                  flex flex-col gap-1
                "
              >
                {/* Home & About */}

                {navigation
                  .slice(0, 2)
                  .map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={closeAllMenus}
                      aria-current={
                        pathname === item.href
                          ? "page"
                          : undefined
                      }
                      className={mobileLinkClass(
                        item.href
                      )}
                    >
                      {item.label}
                    </Link>
                  ))}

                {/* ===========================
                    MOBILE DROPDOWN GROUPS
                ============================ */}

                {dropdowns.map((dropdown) => {
                  const isOpen =
                    mobileDropdown === dropdown.key;

                  const active = isActive(
                    dropdown.href
                  );

                  return (
                    <div key={dropdown.key}>
                      {/* Split Navigation Row */}

                      <div
                        className={`
                          flex items-center
                          justify-between

                          overflow-hidden
                          rounded-xl

                          transition-colors
                          duration-200

                          ${
                            active || isOpen
                              ? "bg-[#edf5ef] text-[#245c4a]"
                              : "text-[#52665f] hover:bg-[#f4f7f3]"
                          }
                        `}
                      >
                        {/* Page Link */}

                        {dropdown.key === "services" ? (
  <button type="button" aria-expanded={isOpen} aria-controls={`mobile-${dropdown.key}-menu`} onClick={() => setMobileDropdown((current) => current === dropdown.key ? null : dropdown.key)} className="
                            flex-1

                            px-4 py-3

                            text-sm font-semibold

                            focus-visible:outline-none
                            focus-visible:ring-2
                            focus-visible:ring-inset
                            focus-visible:ring-[#149DDB]
                          text-left cursor-pointer">{dropdown.label}</button>
  ) : (
  <Link
                          href={dropdown.href}
                          onClick={closeAllMenus}
                          aria-current={
                            pathname === dropdown.href
                              ? "page"
                              : undefined
                          }
                          className="
                            flex-1

                            px-4 py-3

                            text-sm font-semibold

                            focus-visible:outline-none
                            focus-visible:ring-2
                            focus-visible:ring-inset
                            focus-visible:ring-[#149DDB]
                          "
                        >
                          {dropdown.label}
                        </Link>
  )}

                        {/* Separate Dropdown Arrow */}

                        <button
                          type="button"
                          aria-label={`Toggle ${dropdown.label} menu`}
                          aria-expanded={isOpen}
                          aria-controls={`mobile-${dropdown.key}-menu`}
                          onClick={() =>
                            setMobileDropdown(
                              (current) =>
                                current === dropdown.key
                                  ? null
                                  : dropdown.key
                            )
                          }
                          className="
                            flex min-h-[44px]
                            w-12 shrink-0

                            items-center
                            justify-center

                            border-l
                            border-[#245c4a]/10

                            transition-colors

                            hover:bg-[#dfeee4]

                            focus-visible:outline-none
                            focus-visible:ring-2
                            focus-visible:ring-inset
                            focus-visible:ring-[#149DDB]
                          "
                        >
                          <ChevronDown
                            size={17}
                            strokeWidth={1.8}
                            aria-hidden="true"
                            className={`
                              transition-transform
                              duration-300

                              ${
                                isOpen
                                  ? "rotate-180"
                                  : ""
                              }
                            `}
                          />
                        </button>
                      </div>

                      {/* Animated Mobile Accordion */}

                      <div
                        id={`mobile-${dropdown.key}-menu`}
                        inert={!isOpen}
                        aria-hidden={!isOpen}
                        className={`
                          grid

                          transition-[grid-template-rows,opacity,visibility]
                          duration-300

                          ease-[cubic-bezier(0.22,1,0.36,1)]

                          motion-reduce:transition-none

                          ${
                            isOpen
                              ? "visible grid-rows-[1fr] opacity-100"
                              : "invisible grid-rows-[0fr] opacity-0"
                          }
                        `}
                      >
                        <div
                          className="
                            min-h-0 overflow-hidden
                          "
                        >
                          <div
                            className="
                              my-2 ml-4

                              flex flex-col
                              gap-0.5

                              border-l-2
                              border-[#dce8dc]

                              pl-3
                            "
                          >
                            {dropdown.items.map(
                              (item) => (
                                <Link
                                  key={item.href}
                                  href={item.href}
                                  onClick={closeAllMenus}
                                  aria-current={
                                    pathname === item.href
                                      ? "page"
                                      : undefined
                                  }
                                  className={`
                                    group flex
                                    items-center
                                    justify-between

                                    gap-3

                                    rounded-lg

                                    px-3 py-2.5

                                    text-sm

                                    transition-colors
                                    duration-200

                                    ${
                                      isActive(item.href)
                                        ? "bg-[#edf5ef] font-semibold text-[#245c4a]"
                                        : "text-[#64736d] hover:bg-[#f4f7f3] hover:text-[#245c4a]"
                                    }
                                  `}
                                >
                                  {item.label}

                                  <ArrowUpRight
                                    size={13}
                                    aria-hidden="true"
                                    className="
                                      shrink-0
                                      text-[#245c4a]

                                      opacity-60

                                      transition-opacity

                                      group-hover:opacity-100
                                    "
                                  />
                                </Link>
                              )
                            )}

                            {/* View All */}

                            {dropdown.key !== "services" && (
  <Link
                              href={dropdown.href}
                              onClick={closeAllMenus}
                              className="
                                flex items-center
                                justify-between

                                gap-3

                                rounded-lg

                                px-3 py-2.5

                                text-sm font-semibold

                                text-[#245c4a]

                                transition-colors

                                hover:bg-[#f4f7f3]
                              "
                            >
                              {dropdown.footerLabel}

                              <ArrowUpRight
                                size={14}
                                aria-hidden="true"
                              />
                            </Link>
  )}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}

                {/* Patient Stories & Blog */}

                {navigation
                  .slice(2)
                  .map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={closeAllMenus}
                      aria-current={
                        pathname === item.href
                          ? "page"
                          : undefined
                      }
                      className={mobileLinkClass(
                        item.href
                      )}
                    >
                      {item.label}
                    </Link>
                  ))}
              </nav>

              {/* =============================
                  MOBILE CONSULTATION BUTTON
              ============================== */}

              <CTAButton
                href="/contact"
                text="Book a consultation"
                variant="solid"
                bgColor="#EE135B"
                fullWidth
                rounded="rounded-xl"
                className="
                  mt-4

                  shadow-none
                  hover:shadow-none
                "
              />
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
