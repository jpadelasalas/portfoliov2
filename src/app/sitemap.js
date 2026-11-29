import { site } from "@/data/PortfolioData";

export default function sitemap() {
  return [
    { url: site.url, lastModified: new Date(), changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}/Resume.pdf`, lastModified: new Date(), changeFrequency: "yearly", priority: 0.6 },
  ];
}
