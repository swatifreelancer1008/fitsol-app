import type { MetadataRoute } from "next";

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.fitsol.in"
).replace(/\/$/, "");

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/about",
    "/services/sports-medicine",
    "/services/orthopaedic-rehabilitation",
    "/wellness-program",
    "/wellness-program/medical-nutrition",
    "/wellness-program/medical-exercise",
    "/wellness-program/lifestyle-counselling",
    "/wellness-program/geriatric-wellness",
    "/testimonials",
    "/fitsol-talk",
    "/contact",
  ];

  return routes.map((route) => ({
    url: `${siteUrl}${route}`,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
