import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Goldsmith Solutions",
    short_name: "Goldsmith",
    description:
      "Texas county technology support, services, secure remote support, and company information.",
    start_url: "/",
    display: "standalone",
    background_color: "#020812",
    theme_color: "#020812",
    orientation: "portrait-primary",
    categories: ["business", "productivity", "utilities"],
    icons: [
      {
        src: "/favicon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any maskable",
      },
    ],
  };
}
