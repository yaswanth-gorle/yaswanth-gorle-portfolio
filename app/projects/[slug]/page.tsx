import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import ProjectCover from "@/components/ProjectCover";
import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon } from "@/components/Icons";
import { getProjectBySlug, PROFILE, PROJECTS } from "@/lib/data";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: `Project Not Found — ${PROFILE.name}` };
  return {
    title: `${project.title} — ${PROFILE.name}`,
    description: project.shortDescription,
  };
}

export default async function ProjectDetailPage({ params }: { params: Params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const currentIdx = PROJECTS.findIndex((p) => p.slug === slug);
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length];

  return (
    <>
      <Navbar name={PROFILE.name} />
      <main id="main">
        <section className="case-hero">
          <div className="wrap">
            <Link href="/#projects" className="back-link">
              <ArrowLeftIcon width={16} height={16} />
              <span>Back to all projects</span>
            </Link>

            <p className="project-meta-line">
              <span className="mono-index">{project.index}</span>
              <span className="sep" aria-hidden="true">·</span>
              <span>{project.kind}</span>
              <span className="sep" aria-hidden="true">·</span>
              <span>{project.period}</span>
            </p>

            <h1>{project.title}</h1>
            <p className="section-sub" style={{ fontSize: "1.12rem", maxWidth: "60ch" }}>
              {project.shortDescription}
            </p>

            <div className="case-cover-frame">
              <ProjectCover project={project} loading="eager" />
            </div>
          </div>
        </section>

        <section className="case-body">
          <div className="wrap">
            <div className="case-grid">
              <div>
                <div className="case-block">
                  <h2>Overview</h2>
                  <p>{project.description}</p>
                </div>

                <div className="case-block">
                  <h2>My contribution</h2>
                  <p>{project.contribution}</p>
                </div>

                <div className="case-block">
                  <h2>Key features</h2>
                  <ul className="modal-list">
                    {project.features.map((feat) => (
                      <li key={feat}>{feat}</li>
                    ))}
                  </ul>
                </div>

                {project.modules && (
                  <div className="case-block">
                    <h2>Included applications</h2>
                    <div className="module-grid">
                      {project.modules.map((mod) => (
                        <div key={mod.name} className="module-item">
                          <strong>{mod.name}</strong>
                          <p>{mod.detail}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <aside className="case-aside">
                <p className="eyebrow" style={{ marginBottom: 18 }}>
                  <span>Project details</span>
                </p>
                <ul className="facts">
                  <li>
                    <span className="fact-label">Category</span>
                    <span>{project.category}</span>
                  </li>
                  <li>
                    <span className="fact-label">Context</span>
                    <span>{project.period}</span>
                  </li>
                  <li>
                    <span className="fact-label">Stack</span>
                    <span>{project.tags.join(", ")}</span>
                  </li>
                </ul>

                <div className="case-aside-actions">
                  {project.link && (
                    <a
                      href={project.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary"
                    >
                      <span>{project.link.label}</span>
                      <ArrowUpRightIcon width={16} height={16} />
                    </a>
                  )}
                  <Link href="/#contact" className="btn btn-secondary">
                    <span>Discuss this project</span>
                  </Link>
                </div>
              </aside>
            </div>

            {nextProject && nextProject.slug !== project.slug && (
              <div className="next-project-bar">
                <div>
                  <p className="muted" style={{ fontSize: "0.84rem", marginBottom: 4 }}>
                    Next project
                  </p>
                  <strong style={{ fontFamily: "var(--display)", fontSize: "1.35rem" }}>
                    {nextProject.title}
                  </strong>
                </div>
                <Link href={`/projects/${nextProject.slug}`} className="btn btn-secondary">
                  <span>View case study</span>
                  <ArrowRightIcon width={16} height={16} />
                </Link>
              </div>
            )}
          </div>
        </section>
      </main>
    </>
  );
}
