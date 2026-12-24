import Navbar from "@/components/Navbar";
import IsometricBackground from "@/components/IsometricBackground";
import SocialLinks from "@/components/SocialLinks";
import SkillsSection from "@/components/SkillsSection";
import ProjectsSection from "@/components/ProjectsSection";
import ProfilesSection from "@/components/ProfilesSection";
import ContactForm, { EmailCard } from "@/components/ContactForm";
import {
  ArrowRightIcon,
  AwardIcon,
  DownloadIcon,
  GraduationIcon,
} from "@/components/Icons";
import {
  ABOUT_FACTS,
  CERTIFICATIONS,
  EDUCATION,
  ENGINEERING_STRENGTHS,
  EXPERIENCE,
  PROFILE,
  STATS,
} from "@/lib/data";

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Navbar name={PROFILE.name} />

      <main id="main">
        {/* HERO */}
        <section className="hero" id="top">
          <IsometricBackground />

          <div className="wrap hero-inner">
            <div className="hero-grid">
              <div className="hero-copy">
                <p className="hero-availability hero-enter">
                  <span className="availability-mark" aria-hidden="true" />
                  <span>{PROFILE.availability}</span>
                  <span className="sep" aria-hidden="true">·</span>
                  <span>{PROFILE.location}</span>
                </p>

                <p className="hero-name hero-enter hero-enter-delay-1">
                  {PROFILE.name}
                </p>

                <h1 className="hero-enter hero-enter-delay-1">
                  Software Engineer
                  <br />
                  <span className="hero-red">AI &amp; Full-Stack</span>
                  <br />
                  Developer
                </h1>

                <p className="hero-lead hero-enter hero-enter-delay-2">
                  {PROFILE.tagline}
                </p>

                <div className="hero-actions hero-enter hero-enter-delay-3">
                  <a className="btn btn-primary" href="#projects">
                    <span>Explore Projects</span>
                    <ArrowRightIcon width={16} height={16} />
                  </a>
                  <a
                    className="btn btn-secondary"
                    href={PROFILE.resume}
                    download={PROFILE.resumeFilename}
                  >
                    <DownloadIcon width={16} height={16} />
                    <span>Download Resume</span>
                  </a>
                  <a className="btn btn-text hero-contact-link" href="#contact">
                    <span>Contact Me</span>
                    <ArrowRightIcon width={15} height={15} />
                  </a>
                </div>

                <div className="hero-meta-row hero-enter hero-enter-delay-3">
                  <SocialLinks />
                </div>
              </div>

              <figure className="portrait hero-enter hero-enter-delay-2">
                <div className="portrait-glow" aria-hidden="true" />
                <div className="portrait-ring" aria-hidden="true" />
                <img
                  src="/images/profile.webp"
                  alt={`Portrait of ${PROFILE.name}`}
                  width={1072}
                  height={1180}
                  referrerPolicy="no-referrer"
                />
                <figcaption className="portrait-tag">
                  <strong>{PROFILE.name}</strong>
                  <span>
                    {PROFILE.role} · {PROFILE.location}
                  </span>
                </figcaption>
              </figure>
            </div>

            <dl className="stats hero-enter hero-enter-delay-3">
              {STATS.map((s) => (
                <div key={s.label}>
                  <dt>{s.label}</dt>
                  <dd>{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ABOUT */}
        <section className="section alt" id="about">
          <div className="wrap">
            <div className="section-header reveal">
              <div className="section-header-copy">
                <p className="eyebrow">
                  <span className="mono-index">01</span>
                  <span aria-hidden="true">·</span>
                  <span>About Me</span>
                </p>
                <h2>
                  Building software that works <span className="text-red">reliably</span> from database to browser.
                </h2>
              </div>
            </div>

            <div className="about-grid">
              <div className="reveal">
                <p className="about-narrative">{PROFILE.summary}</p>
                <p className="about-objective">{PROFILE.objective}</p>
              </div>

              <ul className="facts reveal">
                {ABOUT_FACTS.map((fact) => (
                  <li key={fact.label}>
                    <span className="fact-label">{fact.label}</span>
                    {"href" in fact && fact.href ? (
                      <a href={fact.href}>{fact.value}</a>
                    ) : (
                      <span>{fact.value}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            <div className="strengths-row reveal">
              {ENGINEERING_STRENGTHS.map((item) => (
                <div className="strength-item" key={item.index}>
                  <span className="mono-index">{item.index}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <SkillsSection />

        {/* FEATURED PROJECTS */}
        <ProjectsSection />

        {/* EXPERIENCE */}
        <section className="section" id="experience">
          <div className="wrap">
            <div className="section-header reveal">
              <div className="section-header-copy">
                <p className="eyebrow">
                  <span className="mono-index">04</span>
                  <span aria-hidden="true">·</span>
                  <span>Experience</span>
                </p>
                <h2>
                  Internship <span className="text-red">experience</span>
                </h2>
                <p className="section-sub">
                  Hands-on roles focused on backend Python/Flask development, responsive web implementation, and collaborative digital communication.
                </p>
              </div>
            </div>

            <ol className="timeline">
              {EXPERIENCE.map((job) => (
                <li className="job reveal" key={job.title + job.company}>
                  <div className="job-meta">
                    <span className="job-marker" aria-hidden="true" />
                    <span className="job-period">{job.period}</span>
                    <span className="job-mode">{job.mode}</span>
                  </div>
                  <div className="job-body">
                    <h3>{job.title}</h3>
                    <p className="job-company">{job.company}</p>
                    <p className="job-summary">{job.summary}</p>
                    <ul className="job-points">
                      {job.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                    <p className="inline-stack">{job.tags.join("  ·  ")}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* EDUCATION & CERTIFICATIONS */}
        <section className="section alt" id="education">
          <div className="wrap">
            <div className="section-header reveal">
              <div className="section-header-copy">
                <p className="eyebrow">
                  <span className="mono-index">05</span>
                  <span aria-hidden="true">·</span>
                  <span>Education &amp; Certifications</span>
                </p>
                <h2>
                  Academic <span className="text-red">foundation</span> &amp; credentials
                </h2>
              </div>
            </div>

            <div className="edu-grid">
              <article className="edu-card reveal">
                <div>
                  <div className="edu-card-top">
                    <span className="edu-icon" aria-hidden="true">
                      <GraduationIcon width={22} height={22} />
                    </span>
                    <span className="mono-index">{EDUCATION.period}</span>
                  </div>
                  <h3>{EDUCATION.school}</h3>
                  <p className="edu-degree">{EDUCATION.degree}</p>
                  <p className="edu-note">{EDUCATION.note}</p>
                </div>
                <p className="edu-place">{EDUCATION.place}</p>
              </article>

              <div className="certs-panel reveal">
                {CERTIFICATIONS.map((cert) => (
                  <article className="cert-item" key={cert.title}>
                    <div>
                      <h4>{cert.title}</h4>
                      <p className="cert-meta">
                        <span>{cert.issuer}</span>
                        <span className="sep" aria-hidden="true">·</span>
                        <span>{cert.area}</span>
                      </p>
                    </div>
                    <span className="cert-icon-wrap" aria-hidden="true">
                      <AwardIcon width={16} height={16} />
                    </span>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* GITHUB & CODING PROFILES */}
        <ProfilesSection />

        {/* CONTACT */}
        <section className="section alt" id="contact">
          <div className="wrap">
            <div className="contact-grid">
              <div className="reveal">
                <p className="eyebrow">
                  <span className="mono-index">07</span>
                  <span aria-hidden="true">·</span>
                  <span>Contact</span>
                </p>
                <h2>
                  Let&apos;s build something <span className="text-red">impactful</span> together.
                </h2>
                <p className="section-sub">
                  I&apos;m currently open to entry-level software developer roles. Send a message using the form or reach out directly by email.
                </p>

                <EmailCard />
                <SocialLinks className="social social-contact" />
              </div>

              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap foot-inner">
          <p className="muted">
            © {new Date().getFullYear()} {PROFILE.name}
            <span className="sep" aria-hidden="true">·</span>
            {PROFILE.location}
          </p>
          <div className="foot-links">
            <a href="#top">Home</a>
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#experience">Experience</a>
            <a href={PROFILE.resume} target="_blank" rel="noopener noreferrer">
              Resume
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
