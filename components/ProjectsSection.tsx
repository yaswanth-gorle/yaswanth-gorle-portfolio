"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { PROJECTS, type Project, type ProjectCategory } from "@/lib/data";
import { ArrowRightIcon, ArrowUpRightIcon, CloseIcon } from "./Icons";
import ProjectCover from "./ProjectCover";

type Filter = "All" | ProjectCategory;
const FILTERS: Filter[] = ["All", "Fitness Platform", "Event Management"];

export default function ProjectsSection() {
  const [filter, setFilter] = useState<Filter>("All");
  const [selected, setSelected] = useState<Project | null>(null);

  const visible =
    filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  useEffect(() => {
    if (!selected) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [selected]);

  return (
    <section className="section alt" id="projects">
      <div className="wrap">
        <div className="section-header reveal">
          <div className="section-header-copy">
            <p className="eyebrow">
              <span className="mono-index">03</span>
              <span aria-hidden="true">·</span>
              <span>Selected Work</span>
            </p>
            <h2>Featured <span className="text-red">projects</span></h2>
            <p className="section-sub">
              Flagship web platforms built with clean full-stack architecture, relational persistence, and modern user experience.
            </p>
          </div>

          <div className="filter-bar" role="tablist" aria-label="Filter projects by category">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                role="tab"
                aria-selected={filter === f}
                className={"filter-tab" + (filter === f ? " active" : "")}
                onClick={() => setFilter(f)}
              >
                {f === "All" ? "All Work" : f}
              </button>
            ))}
          </div>
        </div>

        <div className="projects-grid">
          {visible.map((project, idx) => (
            <article
              key={project.slug}
              className="project-card reveal"
              style={
                visible.length === 1
                  ? { gridColumn: "span 12" }
                  : { gridColumn: idx === 0 ? "span 7" : "span 5" }
              }
            >
              <div className="project-media">
                <ProjectCover project={project} />
                <div className="project-media-scrim" aria-hidden="true" />
              </div>

              <div className="project-body">
                <p className="project-meta-line">
                  <span className="mono-index">{project.index}</span>
                  <span className="sep" aria-hidden="true">·</span>
                  <span>{project.kind}</span>
                  <span className="sep" aria-hidden="true">·</span>
                  <span>{project.period}</span>
                </p>

                <h3>{project.title}</h3>
                <p className="project-desc">{project.description}</p>

                <ul className="project-features-preview">
                  {project.features.slice(0, 3).map((feat) => (
                    <li key={feat}>{feat}</li>
                  ))}
                </ul>

                <p className="inline-stack">{project.tags.join("  ·  ")}</p>

                <div className="project-actions">
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => setSelected(project)}
                  >
                    <span>View project details</span>
                    <ArrowRightIcon width={16} height={16} />
                  </button>
                  {project.link && (
                    <a
                      className="btn-text btn"
                      href={project.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span>{project.link.label}</span>
                      <ArrowUpRightIcon width={16} height={16} />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selected && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelected(null);
          }}
        >
          <div className="modal-panel">
            <div className="modal-cover">
              <ProjectCover project={selected} loading="eager" />
              <button
                type="button"
                className="modal-close"
                aria-label="Close project details"
                onClick={() => setSelected(null)}
              >
                <CloseIcon width={18} height={18} />
              </button>
            </div>

            <div className="modal-content">
              <p className="project-meta-line">
                <span className="mono-index">{selected.index}</span>
                <span className="sep" aria-hidden="true">·</span>
                <span>{selected.kind}</span>
                <span className="sep" aria-hidden="true">·</span>
                <span>{selected.period}</span>
              </p>

              <h2 id="project-modal-title">{selected.title}</h2>
              <p className="modal-lead">{selected.description}</p>

              <div className="modal-section">
                <h3>My contribution</h3>
                <p className="muted" style={{ lineHeight: 1.7 }}>{selected.contribution}</p>
              </div>

              <div className="modal-section">
                <h3>Key features</h3>
                <ul className="modal-list">
                  {selected.features.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="modal-section">
                <h3>Technology stack</h3>
                <p className="inline-stack" style={{ marginTop: 0 }}>
                  {selected.tags.join("  ·  ")}
                </p>
              </div>

              <div className="modal-footer">
                <Link
                  href={`/projects/${selected.slug}`}
                  className="btn btn-primary"
                  onClick={() => setSelected(null)}
                >
                  <span>Open full case study</span>
                  <ArrowRightIcon width={16} height={16} />
                </Link>
                {selected.link && (
                  <a
                    href={selected.link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary"
                  >
                    <span>{selected.link.label}</span>
                    <ArrowUpRightIcon width={16} height={16} />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
