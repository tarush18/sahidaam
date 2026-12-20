import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "SahiDaam — Independent Buying & Repair Advisor",
    short_name: "SahiDaam",
    description:
      "Independent consumer guidance for purchases, repair quotations, warranties and servicing.",
    start_url: "/",
    display: "standalone",
    background_color: "#fcfaf4",
    theme_color: "#11392F",
    lang: "en-IN",
    icons: [
      { src: "/icon.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
