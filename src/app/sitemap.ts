import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

const paths: Array<[path: string, priority: number]> = [
  ["/", 1],
  ["/servicios", 0.9],
  ["/servicios-especiales", 0.8],
  ["/repuestos", 0.8],
  ["/representaciones/cvs-ferrari", 0.8],
  ["/representaciones/ram-spreaders", 0.8],
  ["/compania/acerca-de", 0.6],
  ["/compania/mision-y-vision", 0.5],
  ["/compania/codigo-de-conducta", 0.5],
  ["/contacto", 0.8],
  ["/denuncias", 0.4],
  ["/denuncias-internas", 0.4],
];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map(([path, priority]) => ({
    url: `${SITE_URL}${path === "/" ? "" : path}`,
    changeFrequency: "monthly" as const,
    priority,
  }));
}
