import { NextResponse } from "next/server";
import { PROFILE } from "@/lib/data";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export type GitHubRepo = {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
};

type CachedPayload = {
  fetchedAt: number;
  data: {
    available: boolean;
    profile: {
      login: string;
      public_repos: number;
      followers: number;
      html_url: string;
    } | null;
    repos: GitHubRepo[];
  };
};

const CACHE_TTL_MS = 30 * 60 * 1000;
let cache: CachedPayload | null = null;

async function fetchWithTimeout(url: string, timeoutMs = 4500) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, {
      signal: controller.signal,
      headers: {
        Accept: "application/vnd.github+json",
        "User-Agent": "yaswanth-gorle-portfolio",
      },
      cache: "no-store",
    });
  } finally {
    clearTimeout(timer);
  }
}

export async function GET() {
  if (cache && Date.now() - cache.fetchedAt < CACHE_TTL_MS) {
    return NextResponse.json(cache.data);
  }

  const username = PROFILE.githubUsername;
  try {
    const [userRes, reposRes] = await Promise.all([
      fetchWithTimeout(`https://api.github.com/users/${username}`),
      fetchWithTimeout(`https://api.github.com/users/${username}/repos?sort=updated&per_page=6`),
    ]);

    if (!userRes.ok || !reposRes.ok) {
      return NextResponse.json({ available: false, profile: null, repos: [] });
    }

    const userJson = (await userRes.json()) as {
      login: string;
      public_repos: number;
      followers: number;
      html_url: string;
    };
    const reposJson = (await reposRes.json()) as Array<{
      id: number;
      name: string;
      description: string | null;
      html_url: string;
      language: string | null;
      stargazers_count: number;
      forks_count: number;
      updated_at: string;
      fork?: boolean;
    }>;

    const repos: GitHubRepo[] = Array.isArray(reposJson)
      ? reposJson
          .filter((r) => !r.fork)
          .slice(0, 6)
          .map((r) => ({
            id: r.id,
            name: r.name,
            description: r.description,
            html_url: r.html_url,
            language: r.language,
            stargazers_count: r.stargazers_count,
            forks_count: r.forks_count,
            updated_at: r.updated_at,
          }))
      : [];

    const payload = {
      available: true,
      profile: {
        login: userJson.login,
        public_repos: userJson.public_repos,
        followers: userJson.followers,
        html_url: userJson.html_url,
      },
      repos,
    };

    cache = { fetchedAt: Date.now(), data: payload };
    return NextResponse.json(payload);
  } catch {
    return NextResponse.json({ available: false, profile: null, repos: [] });
  }
}
