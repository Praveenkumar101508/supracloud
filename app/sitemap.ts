import type { MetadataRoute } from "next";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://supracloud.co.uk";

function entry(
  path: string,
  priority: number,
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] = "monthly"
): MetadataRoute.Sitemap[number] {
  return { url: `${BASE_URL}${path}`, lastModified: new Date(), changeFrequency, priority };
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    entry("/",         1.0, "weekly"),
    entry("/matchr",   0.9, "monthly"),
    entry("/ira",      0.9, "monthly"),
    entry("/ira-care", 0.9, "monthly"),
    entry("/about",    0.7, "monthly"),
    entry("/security", 0.5, "monthly"),
    entry("/contact",  0.6, "yearly"),
    entry("/book",     0.5, "yearly"),
    entry("/privacy",  0.2, "yearly"),
    entry("/terms",    0.2, "yearly"),
  ];
}
