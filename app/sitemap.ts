import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://growthwave.in",
      lastModified: new Date(),
    },
  ];
}
