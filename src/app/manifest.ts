import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Reform You Pilates Studio",
    short_name: "Reform You",
    description: "Reformer Pilates in Wassenberg und Wegberg: Kurse ansehen und online buchen.",
    start_url: "/",
    display: "standalone",
    background_color: "#FDF9F2",
    theme_color: "#FDF9F2",
    lang: "de",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
