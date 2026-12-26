import type { Metadata } from "next";
import { Manrope, Plus_Jakarta_Sans } from "next/font/google";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import "./tailwind.css";
import FloatingContact from "@/components/FloatingContact";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.fitsol.in"),
  title: {
    default: "FitSol | Physiotherapy & Wellness",
    template: "%s | FitSol",
  },
  description:
    "Physiotherapy, rehabilitation and wellness care from FitSol. Explore our services and find a care plan shaped around your goals.",
  applicationName: "FitSol",
  openGraph: {
    type: "website",
    siteName: "FitSol",
    title: "FitSol | Physiotherapy & Wellness",
    description:
      "Physiotherapy, rehabilitation and wellness care from FitSol. Explore our services and find a care plan shaped around your goals.",
  },
  twitter: {
    card: "summary_large_image",
    title: "FitSol | Physiotherapy & Wellness",
    description:
      "Physiotherapy, rehabilitation and wellness care from FitSol.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${plusJakartaSans.variable} min-w-[320px] scroll-smooth`}
    >
      <body className="flex min-h-screen flex-col bg-paper font-sans text-ink antialiased">
        <a
          className="absolute left-2 top-2 z-20 -translate-y-[160%] bg-green-dark px-3.5 py-2.5 text-white focus:translate-y-0"
          href="#main-content"
        >
          Skip to content
        </a>
        <SiteHeader />
        {children}
        <SiteFooter />
        <FloatingContact/>
      </body>
    </html>
  );
}
