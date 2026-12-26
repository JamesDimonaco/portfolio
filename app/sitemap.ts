import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://james.dimonaco.co.uk" },
    { url: "https://james.dimonaco.co.uk/cv" },
  ];
}
