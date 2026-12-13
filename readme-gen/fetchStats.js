const FALLBACK_STATS = {
  username: "th3Sisyphus",
  publicRepos: 12,
  totalStars: 5,
  commitsYear: 120,
  followers: 10,
  topLanguages: ["Python", "JavaScript", "PHP", "HTML"],
  source: "fallback",
  updatedAt: new Date().toISOString().slice(0, 10),
};

async function fetchWithGraphQL(username, token) {
  const query = `
    query ($login: String!) {
      user(login: $login) {
        followers { totalCount }
        repositories(first: 100, ownerAffiliations: OWNER, isFork: false) {
          totalCount
          nodes {
            stargazerCount
            primaryLanguage { name }
          }
        }
        contributionsCollection {
          totalCommitContributions
          restrictedContributionsCount
        }
      }
    }
  `;

  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      "User-Agent": "th3Sisyphus-readme-generator",
    },
    body: JSON.stringify({ query, variables: { login: username } }),
  });

  if (!res.ok) {
    throw new Error(`GraphQL HTTP ${res.status}`);
  }

  const json = await res.json();
  if (json.errors || !json.data?.user) {
    throw new Error(json.errors?.[0]?.message || "Invalid GraphQL response");
  }

  const user = json.data.user;
  const repos = user.repositories.nodes || [];
  const totalStars = repos.reduce((sum, r) => sum + (r.stargazerCount || 0), 0);

  const langCounts = new Map();
  for (const r of repos) {
    const lang = r.primaryLanguage?.name;
    if (lang) {
      langCounts.set(lang, (langCounts.get(lang) || 0) + 1);
    }
  }

  const topLanguages = [...langCounts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4)
    .map(([name]) => name);

  const commitsYear =
    (user.contributionsCollection.totalCommitContributions || 0) +
    (user.contributionsCollection.restrictedContributionsCount || 0);

  return {
    username,
    publicRepos: user.repositories.totalCount || 0,
    totalStars,
    commitsYear,
    followers: user.followers.totalCount || 0,
    topLanguages: topLanguages.length ? topLanguages : FALLBACK_STATS.topLanguages,
    source: "graphql",
    updatedAt: new Date().toISOString().slice(0, 10),
  };
}

async function fetchWithREST(username) {
  const headers = {
    Accept: "application/vnd.github+json",
    "User-Agent": "th3Sisyphus-readme-generator",
  };

  const [userRes, reposRes, eventsRes] = await Promise.all([
    fetch(`https://api.github.com/users/${username}`, { headers }),
    fetch(`https://api.github.com/users/${username}/repos?per_page=100&type=owner`, {
      headers,
    }),
    fetch(`https://api.github.com/users/${username}/events/public?per_page=100`, {
      headers,
    }),
  ]);

  if (!userRes.ok || !reposRes.ok) {
    throw new Error(`REST HTTP ${userRes.status}/${reposRes.status}`);
  }

  const user = await userRes.json();
  const repos = await reposRes.json();
  const events = eventsRes.ok ? await eventsRes.json() : [];

  const ownRepos = Array.isArray(repos) ? repos.filter((r) => !r.fork) : [];
  const totalStars = ownRepos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0);

  const langCounts = new Map();
  for (const r of ownRepos) {
    if (r.language) {
      langCounts.set(r.language, (langCounts.get(r.language) || 0) + 1);
    }
  }

  const topLanguages = [...langCounts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4)
    .map(([name]) => name);

  const recentCommits = Array.isArray(events)
    ? events
        .filter((e) => e.type === "PushEvent")
        .reduce((sum, e) => sum + (e.payload?.commits?.length || 1), 0)
    : 0;

  return {
    username,
    publicRepos: user.public_repos ?? ownRepos.length,
    totalStars,
    commitsYear: recentCommits > 0 ? recentCommits : FALLBACK_STATS.commitsYear,
    followers: user.followers ?? 0,
    topLanguages: topLanguages.length ? topLanguages : FALLBACK_STATS.topLanguages,
    source: "rest",
    updatedAt: new Date().toISOString().slice(0, 10),
  };
}

export async function fetchGithubStats(username = "th3Sisyphus") {
  const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN;

  try {
    if (token) {
      return await fetchWithGraphQL(username, token);
    }
    return await fetchWithREST(username);
  } catch (err) {
    console.warn(`[readme-gen] GitHub stats fetch failed (${err.message}), using fallback.`);
    return { ...FALLBACK_STATS, username };
  }
}
