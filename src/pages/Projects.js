import React from "react";
import { Link } from "react-router-dom";
import "./Projects.css";

// Edit these links to point at Kushpreet's actual GitHub repositories.
const projects = [
  {
    id: "predictive-maintenance",
    number: "01",
    year: "Mar — May 2025",
    title: "Hybrid Predictive Maintenance Pipeline",
    tagline:
      "An end-to-end ML pipeline that predicts aircraft-engine degradation and remaining useful life on NASA’s C-MAPSS dataset.",
    github: "https://github.com/NirmanPatel036/rul-engine-prediction-pipeline.git",
    role: "Sole author",
    domain: "Time-series ML · Aerospace",
    stack: [
      "Python",
      "XGBoost",
      "scikit-learn",
      "SMOTE",
      "Savitzky–Golay",
      "Pandas",
      "NumPy",
    ],
    body: [
      "Turbofan engines produce huge streams of sensor data — temperatures, pressures, fan speeds — and somewhere in that noise is the signal that says this one is about to fail. The pipeline I built ingests NASA’s C-MAPSS benchmark, engineers a rich feature set on top of it, and uses gradient-boosted trees to do two things at once: classify the engine’s degradation stage, and regress its Remaining Useful Life (RUL).",
      "The challenge wasn’t the model, it was everything around it. Imbalanced classes, noisy signals, and the fact that in maintenance a false negative on a critical failure is far more expensive than a false positive.",
    ],
    highlights: [
      {
        stat: "85",
        label: "engineered features",
        note:
          "Built from Savitzky–Golay smoothing, rolling statistics, and rate-of-change derivatives over the raw multivariate signal.",
      },
      {
        stat: "97%",
        label: "classification accuracy",
        note:
          "On held-out data, with an F1 of 98.9% after SMOTE balancing handled the skewed failure classes.",
      },
      {
        stat: "100%",
        label: "recall on critical failures",
        note:
          "A custom risk-scoring layer ensures no impending failure slips past — the cost of missing one was too high to optimise purely for accuracy.",
      },
    ],
  },
  {
    id: "moviemate",
    number: "02",
    year: "Feb — Apr 2026",
    title: "MovieMate — Conversational Movie Discovery",
    tagline:
      "A chatbot that takes free-form movie queries like “something slow and sad from the 70s, under two hours” and actually finds it.",
    github: "https://github.com/kushhhh13/MovieMate-NLP-Chatbot.git",
    role: "Sole author",
    domain: "NLP · Retrieval · RAG",
    stack: [
      "Python",
      "TF-IDF",
      "FAISS",
      "RAG",
      "Gradio",
      "Pandas",
      "scikit-learn",
    ],
    body: [
      "Every movie recommender I’ve used makes you pick a genre from a dropdown. I wanted something you could talk to — tell it what kind of evening you’re planning and have it respond like a friend who’s watched too much.",
      "MovieMate combines TF-IDF vector search (with FAISS under the hood) over the IMDb Top 1000 with a small intent parser that pulls structured filters out of natural language — genre, year range, minimum rating, runtime cap — and applies them after retrieval. The whole thing sits behind a Gradio chat interface.",
    ],
    highlights: [
      {
        stat: "1,000",
        label: "titles indexed",
        note:
          "IMDb’s Top 1000 dataset, vectorised and served through FAISS for sub-second similarity search.",
      },
      {
        stat: "5+",
        label: "filter dimensions",
        note:
          "Genre, year, rating, runtime, and keywords — parsed from free-form text and applied as post-retrieval refinement.",
      },
      {
        stat: "RAG",
        label: "retrieval-augmented",
        note:
          "Retrieved candidates are re-ranked against the user’s intent before being surfaced in the chat response.",
      },
    ],
  },
];

export default function Projects() {
  return (
    <div className="projects">
      {/* ============================================================
          Header
          ============================================================ */}
      <section className="projects-hero">
        <div className="container">
          <div className="projects-hero__meta">
            <span className="eyebrow">§ II — Selected Work · 2025 – 2026</span>
            <span className="projects-hero__count">
              <span className="projects-hero__count-num">
                {String(projects.length).padStart(2, "0")}
              </span>
              <span className="projects-hero__count-label">
                projects
                <br />
                on file
              </span>
            </span>
          </div>

          <h1 className="projects-hero__title display">
            Things I’ve<br />
            <em>actually built.</em>
          </h1>

          <p className="projects-hero__lede">
            A small catalogue, deliberately. Each entry is a project I took
            from raw data to a working system end-to-end, and each one taught
            me something I didn’t know before I started. Code for all of them
            lives on GitHub — the links sit at the bottom of each spread.
          </p>
        </div>
      </section>

      <hr className="rule container-rule" />

      {/* ============================================================
          Project list
          ============================================================ */}
      {projects.map((p, i) => (
        <ProjectSpread key={p.id} project={p} isLast={i === projects.length - 1} />
      ))}

      {/* ============================================================
          CTA back home
          ============================================================ */}
      <section className="projects-outro">
        <div className="container projects-outro__inner">
          <p className="eyebrow">End of catalogue</p>
          <Link to="/" className="projects-outro__link display">
            <span>
              ← Back to the <em>front matter</em>
            </span>
          </Link>
          <p className="projects-outro__note serif-italic">
            More projects in the oven. Check back in a semester.
          </p>
        </div>
      </section>
    </div>
  );
}

function ProjectSpread({ project, isLast }) {
  return (
    <>
      <article
        className="project"
        id={project.id}
        aria-labelledby={`${project.id}-title`}
      >
        <div className="container project__inner">
          {/* Top strip: № + year */}
          <header className="project__meta">
            <span className="project__num">
              <span className="project__num-sym">№</span>
              <span className="project__num-val">{project.number}</span>
            </span>

            <span className="project__year">{project.year}</span>
          </header>

          {/* Title + tagline */}
          <div className="project__head">
            <h2 id={`${project.id}-title`} className="project__title display">
              {project.title}
            </h2>
            <p className="project__tagline">{project.tagline}</p>
          </div>

          {/* Two-column body: metadata / narrative */}
          <div className="project__body">
            <aside className="project__sidebar">
              <dl className="project__specs">
                <div>
                  <dt>Role</dt>
                  <dd>{project.role}</dd>
                </div>
                <div>
                  <dt>Domain</dt>
                  <dd>{project.domain}</dd>
                </div>
                <div>
                  <dt>Timeline</dt>
                  <dd>{project.year}</dd>
                </div>
              </dl>

              <div className="project__stack">
                <p className="eyebrow">Stack</p>
                <ul>
                  {project.stack.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>
              </div>

              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="project__repo"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.93c.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.27-1.69-1.27-1.69-1.04-.7.08-.69.08-.69 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.69 1.25 3.34.95.1-.74.4-1.25.72-1.54-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.28 1.18-3.08-.12-.3-.51-1.47.11-3.06 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.78 0c2.21-1.49 3.18-1.18 3.18-1.18.62 1.59.23 2.76.11 3.06.74.8 1.18 1.82 1.18 3.08 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.07.78 2.16v3.2c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
                </svg>
                <span>View on GitHub</span>
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M7 17 17 7m0 0H9m8 0v8"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </aside>

            <div className="project__narrative">
              {project.body.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}

              <div className="project__highlights">
                <p className="eyebrow">Key numbers</p>
                <ul>
                  {project.highlights.map((h, idx) => (
                    <li key={idx} className="highlight">
                      <div className="highlight__stat display">{h.stat}</div>
                      <div className="highlight__text">
                        <h5>{h.label}</h5>
                        <p>{h.note}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </article>

      {!isLast && <hr className="rule container-rule" />}
    </>
  );
}
