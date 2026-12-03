// GitHub numbers for the landing page, read from the public GitHub API.
// The build prerenders /api/github.json as a snapshot, but Vercel builds with `nuxt build`, so pages
// are rendered on the server and call this handler directly: it refetches at most once an hour
// per server instance (cachedEventHandler below). Visitors' browsers never contact GitHub, and
// no visitor data goes into these requests, so the privacy page doesn't need to mention GitHub.
// Set GITHUB_TOKEN to raise the rate limit.
//
// Counts all my accounts together: the current one first, then older ones.

const USERS = ["pow4you", "Morplson"];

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
type Profile = { login: string; html_url: string; followers: number; created_at: string };

// GitHub lists at most 100 items per page: keep reading until a page comes back short
async function all<T>(url: string, headers: Record<string, string>): Promise<T[]> {
  const out: T[] = [];
  for (let page = 1; page <= 10; page++) {
    const batch = await $fetch<T[]>(`${url}${url.includes("?") ? "&" : "?"}per_page=100&page=${page}`, { headers });
    out.push(...batch);
    if (batch.length < 100) break;
  }
  return out;
}

export default cachedEventHandler(
  async () => {
    const headers: Record<string, string> = {
      Accept: "application/vnd.github+json",
      "User-Agent": "card-site",
    };
    if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

    try {
      const accounts = await Promise.all(USERS.map(async (user) => {
        const [profile, repos, followers] = await Promise.all([
          $fetch<Profile>(`https://api.github.com/users/${user}`, { headers }),
          all<Repo>(`https://api.github.com/users/${user}/repos?sort=pushed`, headers),
          all<{ login: string }>(`https://api.github.com/users/${user}/followers`, headers),
        ]);
        // Own work only: forks and the profile-config repo (named like the account) don't count
        const own = repos.filter(r => !r.fork && r.name.toLowerCase() !== user.toLowerCase());
        return { user, profile, own, followers: followers.map(f => f.login) };
      }));

      const own = accounts.flatMap(a => a.own);

      const byLanguage = new Map<string, number>();
      for (const r of own) if (r.language) byLanguage.set(r.language, (byLanguage.get(r.language) ?? 0) + 1);
      const languages = [...byLanguage]
        .map(([name, repos]) => ({ name, repos }))
        .sort((a, b) => b.repos - a.repos || a.name.localeCompare(b.name));

      // Someone following more than one of my accounts counts once
      const followers = new Set(accounts.flatMap(a => a.followers)).size;

      const since = accounts.map(a => a.profile.created_at).sort()[0];

      const recent = [...own]
        .sort((a, b) => b.pushed_at.localeCompare(a.pushed_at))
        .slice(0, 4)
        .map(r => ({
          name: r.name,
          url: r.html_url,
          description: r.description,
          language: r.language,
          pushedAt: r.pushed_at,
        }));

      return {
        user: USERS[0],
        url: accounts[0].profile.html_url,
        since,
        followers,
        repos: own.length,
        stars: own.reduce((sum, r) => sum + r.stargazers_count, 0),
        languages,
        recent,
        // Per account, for the links and the footnote under the numbers
        accounts: accounts.map(a => ({
          user: a.profile.login,
          url: a.profile.html_url,
          since: a.profile.created_at,
          repos: a.own.length,
        })),
        fetchedAt: new Date().toISOString(),
      };
    } catch {
      // Rate-limited or offline: the page hides the section instead of showing wrong numbers
      return null;
    }
  },
  { name: "github-stats", maxAge: 60 * 60, getKey: () => USERS.join(",") }
);
