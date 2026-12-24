"use client";

import { useEffect, useState } from "react";
import { SOCIALS, PROFILE } from "@/lib/data";
import {
  ArrowUpRightIcon,
  CodeBranchIcon,
  SOCIAL_ICONS,
  StarIcon,
} from "./Icons";

type GitHubRepo = {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
};

type GitHubPayload = {
  available: boolean;
  profile: {
    login: string;
    public_repos: number;
    followers: number;
    html_url: string;
  } | null;
  repos: GitHubRepo[];
};

function formatDate(iso: string) {
  try {
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      year: "numeric",
    }).format(new Date(iso));
  } catch {
    return "";
  }
}

export default function ProfilesSection() {
  const [gh, setGh] = useState<GitHubPayload | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetch("/api/github")
      .then((res) => res.json())
      .then((data: GitHubPayload) => {
        if (active) setGh(data);
      })
      .catch(() => {
        if (active) setGh({ available: false, profile: null, repos: [] });
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="section" id="profiles">
      <div className="wrap">
        <div className="section-header reveal">
          <div className="section-header-copy">
            <p className="eyebrow">
              <span className="mono-index">06</span>
              <span aria-hidden="true">·</span>
              <span>Developer Presence</span>
            </p>
            <h2>GitHub &amp; <span className="text-red">coding profiles</span></h2>
            <p className="section-sub">
              Direct links to public code repositories, algorithmic problem-solving practice, and professional background.
            </p>
          </div>
        </div>

        <div className="profiles-grid">
          {SOCIALS.map((social) => {
            const Icon = SOCIAL_ICONS[social.label];
            return (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="profile-card reveal"
              >
                <div className="profile-card-head">
                  <span className="profile-card-brand">
                    <Icon width={20} height={20} />
                    <span>{social.label}</span>
                  </span>
                  <ArrowUpRightIcon width={18} height={18} className="muted" />
                </div>
                <p className="profile-handle">{social.handle}</p>
                <p className="profile-desc">{social.description}</p>
              </a>
            );
          })}
        </div>

        <div className="github-repos-wrap reveal">
          <div className="github-repos-head">
            <h3>Public repositories on GitHub</h3>
            {gh?.available && gh.profile ? (
              <p className="muted" style={{ fontSize: "0.86rem" }}>
                <span className="tabular">{gh.profile.public_repos}</span> public repositories
                <span className="sep" aria-hidden="true">·</span>
                <a
                  href={gh.profile.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "var(--text)", textDecoration: "underline", textUnderlineOffset: 4 }}
                >
                  github.com/{gh.profile.login}
                </a>
              </p>
            ) : (
              <a
                href={`https://github.com/${PROFILE.githubUsername}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-text btn"
              >
                <span>Visit GitHub profile</span>
                <ArrowUpRightIcon width={15} height={15} />
              </a>
            )}
          </div>

          {loading ? (
            <div className="github-repos-grid" aria-label="Loading GitHub repositories">
              <div className="github-skeleton" />
              <div className="github-skeleton" />
              <div className="github-skeleton" />
            </div>
          ) : gh?.available && gh.repos.length > 0 ? (
            <div className="github-repos-grid">
              {gh.repos.map((repo) => (
                <a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="repo-card"
                >
                  <div className="repo-name">
                    <span>{repo.name}</span>
                    <ArrowUpRightIcon width={15} height={15} className="muted" />
                  </div>
                  <p className="repo-desc">
                    {repo.description || "Repository hosted on GitHub."}
                  </p>
                  <div className="repo-meta">
                    {repo.language && <span>{repo.language}</span>}
                    {repo.stargazers_count > 0 && (
                      <span className="repo-stat">
                        <StarIcon width={13} height={13} />
                        {repo.stargazers_count}
                      </span>
                    )}
                    {repo.forks_count > 0 && (
                      <span className="repo-stat">
                        <CodeBranchIcon width={13} height={13} />
                        {repo.forks_count}
                      </span>
                    )}
                    <span>{formatDate(repo.updated_at)}</span>
                  </div>
                </a>
              ))}
            </div>
          ) : (
            <div className="github-fallback">
              <div>
                <strong style={{ display: "block", marginBottom: 4 }}>
                  Live repository preview is currently unavailable.
                </strong>
                <p className="muted" style={{ fontSize: "0.9rem" }}>
                  Browse all source code, commits, and active repositories directly on GitHub.
                </p>
              </div>
              <a
                href={`https://github.com/${PROFILE.githubUsername}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                <span>Open @{PROFILE.githubUsername}</span>
                <ArrowUpRightIcon width={16} height={16} />
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
