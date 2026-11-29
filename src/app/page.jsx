import Desktop from "@/components/Desktop";
import { site, profile, socialLinks, skillGroups, projectList, stats } from "@/data/PortfolioData";
import { getGithubStats, mergeStats } from "@/lib/github";

export const revalidate = 86400; // re-render daily with fresh GitHub stats

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: `${profile.name} · ${site.name}`,
      description: site.description,
      inLanguage: "en",
    },
    {
      "@type": "ProfilePage",
      "@id": `${site.url}/#profile`,
      url: site.url,
      name: site.title,
      isPartOf: { "@id": `${site.url}/#website` },
      mainEntity: { "@id": `${site.url}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${site.url}/#person`,
      name: profile.name,
      givenName: profile.givenName,
      familyName: profile.familyName,
      alternateName: profile.handle,
      jobTitle: profile.role,
      description: profile.tagline,
      email: `mailto:${profile.email}`,
      image: `${site.url}${profile.photo}`,
      url: site.url,
      sameAs: socialLinks.map((s) => s.url),
      alumniOf: { "@type": "CollegeOrUniversity", name: profile.school },
      nationality: { "@type": "Country", name: profile.country },
      knowsAbout: [...new Set(Object.values(skillGroups).flat())],
    },
    {
      "@type": "ItemList",
      name: "Projects",
      itemListElement: Object.values(projectList).map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "SoftwareApplication",
          name: p.title,
          description: p.label,
          applicationCategory: "WebApplication",
          ...(p.url ? { url: p.url } : {}),
          ...(p.image ? { image: `${site.url}${p.image}` } : {}),
          author: { "@id": `${site.url}/#person` },
        },
      })),
    },
  ],
};

export default async function Page() {
  const liveStats = mergeStats(stats, await getGithubStats(profile.handle));
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\u003c") }}
      />
      <Desktop stats={liveStats} />
    </>
  );
}
