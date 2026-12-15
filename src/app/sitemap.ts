import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site-url";

const routes: { path: string; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"]; priority: number }[] = [
  { path: "/", changeFrequency: "weekly", priority: 1 },
  { path: "/servicos", changeFrequency: "monthly", priority: 0.9 },
  { path: "/sobre", changeFrequency: "monthly", priority: 0.8 },
  { path: "/precos", changeFrequency: "monthly", priority: 0.8 },
  { path: "/processo", changeFrequency: "monthly", priority: 0.7 },
  { path: "/equipe", changeFrequency: "monthly", priority: 0.7 },
  { path: "/contato", changeFrequency: "monthly", priority: 0.9 },
  { path: "/privacidade", changeFrequency: "yearly", priority: 0.3 },
  { path: "/termos", changeFrequency: "yearly", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return routes.map((route) => ({
    url: absoluteUrl(route.path),
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
