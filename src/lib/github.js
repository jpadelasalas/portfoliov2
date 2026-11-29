import "server-only";

const QUERY = `query($login: String!) {
  user(login: $login) {
    pullRequests(states: MERGED) { totalCount }
    contributionsCollection { contributionCalendar { totalContributions } }
  }
}`;

// Live GitHub numbers keyed like `stats[].key` in PortfolioData.
// Returns null (caller keeps hardcoded fallbacks) when no token or GitHub fails.
export async function getGithubStats(login) {
  const token = process.env.GITHUB_TOKEN;
  if (!token) return null;
  try {
    const res = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: { Authorization: `bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({ query: QUERY, variables: { login } }),
      next: { revalidate: 86400 }, // refresh once a day
    });
    const { data } = await res.json();
    if (!res.ok || !data?.user) return null;
    return {
      prs: data.user.pullRequests.totalCount,
      contributions: data.user.contributionsCollection.contributionCalendar.totalContributions,
    };
  } catch {
    return null;
  }
}

export function mergeStats(stats, live) {
  return stats.map((s) =>
    live?.[s.key] != null ? { ...s, value: live[s.key].toLocaleString("en-US") } : s
  );
}
