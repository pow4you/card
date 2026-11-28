// GitHub numbers for the landing page, read from the public GitHub API.
// `pnpm generate` prerenders this route, so the static site carries a snapshot from build
// time and visitors never hit the API. Set GITHUB_TOKEN to raise the rate limit in CI.

const USER = "pow4you";

type Repo = {
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  fork: boolean;
  archived: boolean;
  stargazers_count: number;
  pushed_at: string;
};

export default cachedEventHandler(
  async () => {
    const headers: Record<string, string> = {
      Accept: "application/vnd.github+json",
      "User-Agent": "card-site",
    };
    if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

    try {
      const [profile, repos] = await Promise.all([
        $fetch<{ html_url: string; followers: number; created_at: string }>(
          `https://api.github.com/users/${USER}`, { headers }
        ),
        $fetch<Repo[]>(`https://api.github.com/users/${USER}/repos?per_page=100&sort=pushed`, { headers }),
      ]);

      // Own work only: forks and the profile-config repo don't count
      const own = repos.filter(r => !r.fork && r.name !== USER);

      const byLanguage = new Map<string, number>();
      for (const r of own) if (r.language) byLanguage.set(r.language, (byLanguage.get(r.language) ?? 0) + 1);
      const languages = [...byLanguage]
        .map(([name, repos]) => ({ name, repos }))
        .sort((a, b) => b.repos - a.repos || a.name.localeCompare(b.name));

      return {
        user: USER,
        url: profile.html_url,
        since: profile.created_at,
        followers: profile.followers,
        repos: own.length,
        stars: own.reduce((sum, r) => sum + r.stargazers_count, 0),
        languages,
        recent: own.slice(0, 4).map(r => ({
          name: r.name,
          url: r.html_url,
          description: r.description,
          language: r.language,
          pushedAt: r.pushed_at,
        })),
        fetchedAt: new Date().toISOString(),
      };
    } catch {
      // Rate-limited or offline: the page hides the section instead of showing wrong numbers
      return null;
    }
  },
  { name: "github-stats", maxAge: 60 * 60, getKey: () => USER }
);
