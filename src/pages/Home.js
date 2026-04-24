import React from "react";
import { Link } from "react-router-dom";
import Monogram from "../components/Monogram";
import "./Home.css";

export default function Home() {
  return (
    <div className="home">
      {/* ============================================================
          HERO
          ============================================================ */}
      <section className="hero" aria-labelledby="hero-name">
        <div className="container">
          {/* Top meta strip */}
          <div className="hero__meta">
            <span className="eyebrow">Portfolio · Vol. I · 2026</span>
            <span className="hero__status">
              <span className="hero__dot" aria-hidden="true" />
              <span>Open to Summer&nbsp;’26 internships</span>
            </span>
          </div>

          {/* Main grid */}
          <div className="hero__grid">
            <div className="hero__text">
              <h1 id="hero-name" className="hero__name display">
                <span>Kushpreet</span>
                <span>
                  Singh<span className="hero__period">.</span>
                </span>
              </h1>

              <p className="hero__lede">
                Computer-science undergraduate at{" "}
                <em>Mahindra University</em>, Hyderabad — building{" "}
                <em>machine&#8209;learning systems</em> that turn noisy sensor
                streams and unstructured text into decisions somebody can
                actually use.
              </p>

              <div className="hero__tail">
                <div className="hero__location">
                  <span className="eyebrow">Currently</span>
                  <p>
                    3<sup>rd</sup>&#8209;year B.Tech · Hyderabad, IN · CGPA
                    7.00&nbsp;/&nbsp;10
                  </p>
                </div>

                <Link to="/projects" className="hero__cta">
                  <span>See selected work</span>
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M5 12h14m0 0-6-6m6 6-6 6"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </Link>
              </div>
            </div>

            <div className="hero__portrait">
              <Monogram />
              <p className="hero__portrait-note">
                <span className="eyebrow">Fig. 01 —</span>{" "}
                <em>
                  A monogram, standing in until a better photograph presents
                  itself.
                </em>
              </p>
            </div>
          </div>
        </div>
      </section>

      <hr className="rule container-rule" />

      {/* ============================================================
          ABOUT + RESEARCH INTERESTS
          ============================================================ */}
      <section className="section about" aria-labelledby="about-heading">
        <div className="container about__grid">
          <div className="about__heading">
            <p className="eyebrow">§ 01 — About</p>
            <h2 id="about-heading" className="about__title display">
              A quick<br />
              <em>introduction.</em>
            </h2>
          </div>

          <div className="about__body">
            <p className="lede">
              I’m a third-year B.Tech student in Computer Science at Mahindra
              University, Hyderabad. Most of what I build sits at the messy
              intersection of <em>data, models, and the real world</em> —
              whether that’s predicting when aircraft engines will fail, or
              translating natural-language queries into movie recommendations.
            </p>

            <p>
              Before university I went through Sri Chaitanya Institute for
              intermediate (92%) and Dr.&nbsp;KKR Gowtham for Grade&nbsp;10
              (86%). I’m currently top&nbsp;10% of my cohort, which earned me a
              merit scholarship, and I sit on the university’s student council.
            </p>

            <p>
              Outside coursework I spend time in the gym, sing when nobody
              serious is listening, and play enough cricket to keep up
              appearances.
            </p>
          </div>

          <aside className="about__interests" aria-labelledby="interests-heading">
            <p className="eyebrow">§ 02 — Research Interests</p>
            <h3 id="interests-heading" className="about__sub-title display">
              What I keep<br /><em>reading about.</em>
            </h3>

            <ol className="interests">
              <li>
                <span className="interests__num">01</span>
                <div>
                  <h4>Machine Learning &amp; Predictive Modeling</h4>
                  <p>
                    Classification, regression, feature engineering, class
                    imbalance — the whole pipeline from raw CSV to deployed
                    decision.
                  </p>
                </div>
              </li>
              <li>
                <span className="interests__num">02</span>
                <div>
                  <h4>Signal Processing on Sensor Streams</h4>
                  <p>
                    Savitzky–Golay smoothing, rolling statistics, and
                    rate-of-change features over noisy multivariate
                    time-series.
                  </p>
                </div>
              </li>
              <li>
                <span className="interests__num">03</span>
                <div>
                  <h4>Retrieval &amp; Conversational AI</h4>
                  <p>
                    TF-IDF, vector search (FAISS), intent parsing, and
                    retrieval-augmented generation for chat-style interfaces.
                  </p>
                </div>
              </li>
              <li>
                <span className="interests__num">04</span>
                <div>
                  <h4>Optimization Techniques for AI</h4>
                  <p>
                    Gradient methods, model selection, and sampling strategies
                    (SMOTE &amp; friends) for messy, imbalanced real-world
                    data.
                  </p>
                </div>
              </li>
            </ol>
          </aside>
        </div>
      </section>

      <hr className="rule container-rule" />

      {/* ============================================================
          PERSONAL DETAILS + SKILLS
          ============================================================ */}
      <section className="section details" aria-labelledby="details-heading">
        <div className="container details__grid">
          <div className="details__heading">
            <p className="eyebrow">§ 03 — Particulars</p>
            <h2 id="details-heading" className="details__title display">
              Personal<br /><em>details.</em>
            </h2>
            <p className="details__hint serif-italic">
              The official record — for recruiters, coursemates,
              <br />
              and the occasional long-lost friend.
            </p>
          </div>

          <dl className="details__list">
            <div className="details__row">
              <dt>Name</dt>
              <dd>Kushpreet Singh</dd>
            </div>
            <div className="details__row">
              <dt>Based in</dt>
              <dd>Hyderabad, India</dd>
            </div>
            <div className="details__row">
              <dt>Phone</dt>
              <dd>
                <a href="tel:+917207137051">+91 72071 37051</a>
              </dd>
            </div>
            <div className="details__row">
              <dt>Personal email</dt>
              <dd>
                <a href="mailto:singhkushpreetsandhu@gmail.com">
                  singhkushpreetsandhu@gmail.com
                </a>
              </dd>
            </div>
            <div className="details__row">
              <dt>College email</dt>
              <dd>
                <a href="mailto:se23ucse100@mahindrauniversity.edu.in">
                  se23ucse100@mahindrauniversity.edu.in
                </a>
              </dd>
            </div>
            <div className="details__row">
              <dt>Institution</dt>
              <dd>Mahindra University — B.Tech, CSE (2023–Present)</dd>
            </div>
          </dl>

          <div className="details__skills" aria-labelledby="skills-heading">
            <p className="eyebrow">§ 04 — Skills</p>
            <h3 id="skills-heading" className="details__sub-title display">
              The <em>toolbelt.</em>
            </h3>

            <div className="skills">
              <div className="skills__group">
                <h4>Languages</h4>
                <ul>
                  <li>C++</li>
                  <li>Python</li>
                  <li>Java</li>
                  <li>JavaScript</li>
                </ul>
              </div>

              <div className="skills__group">
                <h4>ML &amp; Data</h4>
                <ul>
                  <li>NumPy</li>
                  <li>Pandas</li>
                  <li>scikit-learn</li>
                  <li>TensorFlow</li>
                  <li>Matplotlib</li>
                  <li>Seaborn</li>
                </ul>
              </div>

              <div className="skills__group">
                <h4>Platforms &amp; Tools</h4>
                <ul>
                  <li>Git</li>
                  <li>GitHub</li>
                  <li>MySQL</li>
                  <li>Gradio</li>
                  <li>XGBoost</li>
                  <li>FAISS</li>
                </ul>
              </div>

              <div className="skills__group">
                <h4>Coursework</h4>
                <ul>
                  <li>Adv. DSA</li>
                  <li>DBMS</li>
                  <li>OS</li>
                  <li>OOP</li>
                  <li>AI / ML</li>
                  <li>Theory of Computation</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <hr className="rule container-rule" />

      {/* ============================================================
          OUTSIDE WORK
          ============================================================ */}
      <section className="section outside" aria-labelledby="outside-heading">
        <div className="container outside__grid">
          <div className="outside__heading">
            <p className="eyebrow">§ 05 — Outside the IDE</p>
            <h2 id="outside-heading" className="outside__title display">
              Elsewhere,<br /><em>off-screen.</em>
            </h2>
          </div>

          <div className="outside__items">
            <article className="outside__item">
              <p className="eyebrow">Award</p>
              <h4>Merit Scholarship — Top 10%</h4>
              <p>
                Awarded by Mahindra University for academic performance across
                semesters.
              </p>
            </article>

            <article className="outside__item">
              <p className="eyebrow">Training · 2025</p>
              <h4>IRM Level 1 — Enterprise Risk Management</h4>
              <p>
                Institute of Risk Management. Built a risk register, ran
                likelihood–impact analysis, and proposed mitigations for a
                case organisation.
              </p>
            </article>

            <article className="outside__item">
              <p className="eyebrow">Role · Aug 2025 — Present</p>
              <h4>Student Council, Mahindra University</h4>
              <p>
                Helping a team organise large-scale campus events — logistics,
                scheduling, and the occasional fire that needs putting out.
              </p>
            </article>

            <article className="outside__item">
              <p className="eyebrow">For fun</p>
              <h4>Gym · Singing · Cricket</h4>
              <p>
                Bodybuilding most mornings, singing whenever the mood lands,
                and cricket when a team is short a player.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* ============================================================
          CTA
          ============================================================ */}
      <section className="cta">
        <div className="container cta__inner">
          <p className="eyebrow">Next page</p>
          <Link to="/projects" className="cta__headline display">
            <span>
              Read the <em>projects</em> →
            </span>
          </Link>
          <p className="cta__note">
            Two shipped. One&nbsp;pipeline on NASA data, one&nbsp;chatbot on
            IMDb.
          </p>
        </div>
      </section>
    </div>
  );
}
