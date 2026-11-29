import { site, profile } from "@/data/PortfolioData";

export default function manifest() {
  return {
    name: `${profile.name} · ${site.name}`,
    short_name: site.name,
    description: site.description,
    start_url: "/",
    display: "standalone",
    background_color: "#237373",
    theme_color: "#237373",
    icons: [{ src: "/logo.png", sizes: "316x312", type: "image/png" }],
  };
}
