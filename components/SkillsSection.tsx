"use client";

import { useState } from "react";
import { SKILLS } from "@/lib/data";
import { TechIcon } from "./Icons";

const TABS = [
  { id: "all", label: "All" },
  { id: "languages", label: "Languages" },
  { id: "backend", label: "Backend" },
  { id: "frontend", label: "Frontend" },
  { id: "databases", label: "Databases" },
  { id: "core", label: "Core & AI" },
  { id: "tools", label: "Tools & Cloud" },
];

export default function SkillsSection() {
  const [activeTab, setActiveTab] = useState("all");

  const visibleGroups =
    activeTab === "all" ? SKILLS : SKILLS.filter((g) => g.id === activeTab);

  return (
    <section className="section" id="skills">
      <div className="wrap">
        <div className="section-header reveal">
          <div className="section-header-copy">
            <p className="eyebrow">
              <span className="mono-index">02</span>
              <span aria-hidden="true">·</span>
              <span>Technical Expertise</span>
            </p>
            <h2>Skills &amp; <span className="text-red">technology stack</span></h2>
            <p className="section-sub">
              Core languages, frameworks, database systems, and engineering practices applied across coursework, internships, and projects.
            </p>
          </div>
        </div>

        <div style={{ marginBottom: 32 }} className="reveal">
          <div className="filter-bar" role="tablist" aria-label="Filter skills by category">
            {TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={activeTab === t.id}
                className={"filter-tab" + (activeTab === t.id ? " active" : "")}
                onClick={() => setActiveTab(t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="skills-grid">
          {visibleGroups.map((group) => (
            <article
              key={group.id}
              className="skill-card reveal"
              style={visibleGroups.length === 1 ? { gridColumn: "span 3" } : undefined}
            >
              <h3>{group.group}</h3>
              <p className="skill-card-desc">{group.summary}</p>
              <ul className="skill-list">
                {group.items.map((item) => (
                  <li key={item.name} className="skill-row">
                    <span className="skill-icon-wrap" aria-hidden="true">
                      <TechIcon iconKey={item.iconKey} />
                    </span>
                    <span>{item.name}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
