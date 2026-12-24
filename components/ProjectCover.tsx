"use client";

import { useState } from "react";
import type { Project } from "@/lib/data";

export default function ProjectCover({
  project,
  loading = "lazy",
}: {
  project: Project;
  loading?: "lazy" | "eager";
}) {
  const [failed, setFailed] = useState(false);

  if (project.coverVariant === "vytroniq") {
    return (
      <div className="vytroniq-cover" role="img" aria-label={project.imageAlt}>
        <svg
          className="vytroniq-grid-svg"
          viewBox="0 0 800 460"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="vy-line-red" x1="0" y1="0" x2="800" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#DC2626" stopOpacity="0" />
              <stop offset="28%" stopColor="#DC2626" stopOpacity="0.6" />
              <stop offset="52%" stopColor="#FF3030" stopOpacity="1" />
              <stop offset="76%" stopColor="#DC2626" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#DC2626" stopOpacity="0" />
            </linearGradient>
            <radialGradient id="vy-glow-red" cx="50%" cy="50%" r="52%">
              <stop offset="0%" stopColor="#DC2626" stopOpacity="0.28" />
              <stop offset="55%" stopColor="#DC2626" stopOpacity="0.06" />
              <stop offset="100%" stopColor="#080808" stopOpacity="0" />
            </radialGradient>
            <pattern id="vy-iso" width="52" height="90" patternUnits="userSpaceOnUse">
              <path
                d="M26 0 L52 15 L52 45 L26 60 L0 45 L0 15 Z M26 0 L26 30 M0 15 L26 30 L52 15 M26 30 L26 60"
                fill="none"
                stroke="rgba(220,38,38,0.12)"
                strokeWidth="0.7"
              />
            </pattern>
          </defs>
          <rect width="800" height="460" fill="url(#vy-iso)" />
          <circle cx="400" cy="230" r="260" fill="url(#vy-glow-red)" />
          <circle cx="400" cy="230" r="142" stroke="rgba(220,38,38,0.3)" strokeWidth="1" />
          <circle cx="400" cy="230" r="204" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
          <line x1="60" y1="230" x2="740" y2="230" stroke="rgba(255,255,255,0.09)" strokeWidth="1" />
          <path
            d="M20 230 H252 L290 230 L322 156 L364 316 L406 112 L446 282 L482 200 L516 230 H780"
            stroke="url(#vy-line-red)"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <div className="vytroniq-wordmark-wrap">
          <span className="vytroniq-eyebrow">Intelligent Fitness Platform</span>
          <span className="vytroniq-wordmark">VYTRONIQ</span>
        </div>
      </div>
    );
  }

  if (project.image && !failed) {
    return (
      <img
        src={project.image}
        alt={project.imageAlt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
      />
    );
  }

  return (
    <div className="vytroniq-cover" role="img" aria-label={project.imageAlt}>
      <div className="vytroniq-wordmark-wrap">
        <span className="vytroniq-eyebrow">{project.kind}</span>
        <span className="vytroniq-wordmark" style={{ fontSize: "clamp(1.5rem, 3vw, 2.2rem)" }}>
          {project.title}
        </span>
      </div>
    </div>
  );
}
