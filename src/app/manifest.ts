import type { MetadataRoute } from "next";
import { BASE_PATH } from "@/lib/seo";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Apex MMA — Riverside, CA",
    short_name: "Apex MMA",
    description:
      "BJJ, Muay Thai, Wrestling, and MMA Striking in Riverside, CA.",
    start_url: `${BASE_PATH}/`,
    display: "standalone",
    background_color: "#09090B",
    theme_color: "#09090B",
    icons: [
      {
        src: `${BASE_PATH}/favicon.ico`,
        sizes: "any",
        type: "image/x-icon",
      },
      {
        src: `${BASE_PATH}/icon.svg`,
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
