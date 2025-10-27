import React from 'react'
import Head from 'next/head'

import Script from 'dangerous-html/react'
import { useTranslations } from 'next-intl'

import Navigation from '../components/navigation'
import Footer from '../components/footer'

const Home = (props) => {
  return (
    <>
      <div className="home-container1">
        <Head>
          <title>Buttery Glittering Seal</title>
          <meta property="og:title" content="Buttery Glittering Seal" />
        </Head>
        <Navigation></Navigation>
        <div className="home-container2">
          <div className="home-container3">
            <Script
              html={`<style>
@media (prefers-reduced-motion: reduce) {
*, *::before, *::after {
  animation-duration: 0.01ms !important;
  animation-iteration-count: 1 !important;
  transition-duration: 0.01ms !important;
}
}
</style>`}
            ></Script>
          </div>
        </div>
        <section id="hero-section" className="hero">
          <div className="hero__content">
            <h1 className="hero__headline">Master the CAT with Confidence</h1>
            <p className="hero__subhead">
              {' '}
              Personalized plans, expert-curated content, and real-time peer
              support tailored to your goals.
              <span
                dangerouslySetInnerHTML={{
                  __html: ' ',
                }}
              />
            </p>
            <ul className="hero__credentials">
              <li className="credential-badge">
                <svg
                  width="20"
                  xmlns="http://www.w3.org/2000/svg"
                  height="20"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="M20 6L9 17l-5-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  ></path>
                </svg>
                <span>10,000+ Questions</span>
              </li>
              <li className="credential-badge">
                <svg
                  width="20"
                  xmlns="http://www.w3.org/2000/svg"
                  height="20"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="M20 6L9 17l-5-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  ></path>
                </svg>
                <span>Expert Faculty</span>
              </li>
              <li className="credential-badge">
                <svg
                  width="20"
                  xmlns="http://www.w3.org/2000/svg"
                  height="20"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="M20 6L9 17l-5-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  ></path>
                </svg>
                <span>99+ Percentile Achievers</span>
              </li>
            </ul>
            <button
              role="button"
              aria-label="Get started with CatClub personalized study path"
              className="btn-primary hero__cta btn"
            >
              {' '}
              Get Started — Build Your Path
              <span
                dangerouslySetInnerHTML={{
                  __html: ' ',
                }}
              />
            </button>
          </div>
          <div className="hero__preview">
            <div className="preview-card">
              <div className="preview-card__header">
                <h3 className="preview-card__title">Your Dashboard</h3>
                <span className="preview-card__status">Active</span>
              </div>
              <div className="preview-card__progress">
                <div className="progress-info">
                  <span className="progress-label">Weekly Progress</span>
                  <span className="progress-value">68%</span>
                </div>
                <div
                  role="progressbar"
                  aria-valuemax="100"
                  aria-valuemin="0"
                  aria-valuenow="68"
                  className="progress-bar"
                >
                  <div className="progress-bar__fill"></div>
                </div>
              </div>
              <div className="preview-card__actions">
                <button aria-label="Access mock tests" className="action-btn">
                  <svg
                    width="20"
                    xmlns="http://www.w3.org/2000/svg"
                    height="20"
                    viewBox="0 0 24 24"
                  >
                    <g
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <circle r="10" cx="12" cy="12"></circle>
                      <circle r="6" cx="12" cy="12"></circle>
                      <circle r="2" cx="12" cy="12"></circle>
                    </g>
                  </svg>
                  <span>Mocks</span>
                </button>
                <button
                  aria-label="Access question bank"
                  className="action-btn"
                >
                  <svg
                    width="20"
                    xmlns="http://www.w3.org/2000/svg"
                    height="20"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    ></path>
                  </svg>
                  <span>Questions</span>
                </button>
                <button aria-label="Access forums" className="action-btn">
                  <svg
                    width="20"
                    xmlns="http://www.w3.org/2000/svg"
                    height="20"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092a10 10 0 1 0-4.777-4.719"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    ></path>
                  </svg>
                  <span>Forums</span>
                </button>
              </div>
            </div>
          </div>
        </section>
        <section
          id="key-features-section"
          role="region"
          aria-labelledby="features-heading"
          className="key-features"
        >
          <div className="key-features__container">
            <h2 id="features-heading" className="home-section-title">
              {' '}
              Comprehensive Tools for CAT Success
              <span
                dangerouslySetInnerHTML={{
                  __html: ' ',
                }}
              />
            </h2>
            <div className="features-grid">
              <article
                aria-describedby="feature-question-bank-desc"
                className="feature-card--hero feature-card"
              >
                <div className="feature-card__image-wrapper">
                  <img
                    alt="Student focused on learning with books"
                    src="https://images.pexels.com/photos/3768122/pexels-photo-3768122.jpeg?auto=compress&amp;cs=tinysrgb&amp;w=1500"
                    loading="lazy"
                    className="feature-card__image"
                  />
                  <div className="feature-card__overlay"></div>
                </div>
                <div className="feature-card__content">
                  <div className="feature-card__badge">
                    <span>Most Popular</span>
                  </div>
                  <h3 className="feature-card__title">
                    Comprehensive Question Bank
                  </h3>
                  <p
                    id="feature-question-bank-desc"
                    className="feature-card__description"
                  >
                    {' '}
                    10,000+ curated questions aligned to CAT patterns, each
                    tagged by topic, difficulty, and skill so you can target
                    weaknesses with surgical precision.
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </p>
                  <button className="btn-primary btn">Explore Questions</button>
                </div>
              </article>
              <article
                aria-describedby="feature-mock-tests-desc"
                className="feature-card"
              >
                <div className="feature-card__icon">
                  <svg
                    width="32"
                    xmlns="http://www.w3.org/2000/svg"
                    height="32"
                    viewBox="0 0 24 24"
                  >
                    <g
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M12 6v6l4 2"></path>
                      <circle r="10" cx="12" cy="12"></circle>
                    </g>
                  </svg>
                </div>
                <h3 className="feature-card__title">Timed Mock Tests</h3>
                <p
                  id="feature-mock-tests-desc"
                  className="feature-card__description"
                >
                  {' '}
                  Full-length, sectional, and customizable mock exams that
                  replicate real CAT conditions with percentile projections.
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </p>
              </article>
              <article
                aria-describedby="feature-learning-paths-desc"
                className="feature-card"
              >
                <div className="feature-card__icon">
                  <svg
                    width="32"
                    xmlns="http://www.w3.org/2000/svg"
                    height="32"
                    viewBox="0 0 24 24"
                  >
                    <g
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2"></path>
                      <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0m1 7v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"></path>
                    </g>
                  </svg>
                </div>
                <h3 className="feature-card__title">
                  Personalized Learning Paths
                </h3>
                <p
                  id="feature-learning-paths-desc"
                  className="feature-card__description"
                >
                  {' '}
                  AI-driven study plans that adapt to your performance, setting
                  weekly milestones and focused revision cycles.
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </p>
              </article>
              <article
                aria-describedby="feature-forums-desc"
                className="feature-card"
              >
                <div className="feature-card__icon">
                  <svg
                    width="32"
                    xmlns="http://www.w3.org/2000/svg"
                    height="32"
                    viewBox="0 0 24 24"
                  >
                    <g
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M16 3.128a4 4 0 0 1 0 7.744M22 21v-2a4 4 0 0 0-3-3.87"></path>
                      <circle r="4" cx="9" cy="7"></circle>
                    </g>
                  </svg>
                </div>
                <h3 className="feature-card__title">Real-Time Doubt Forums</h3>
                <p
                  id="feature-forums-desc"
                  className="feature-card__description"
                >
                  {' '}
                  Expert-moderated discussion threads and live doubt-solving
                  sessions that turn every question into a learning opportunity.
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </p>
              </article>
              <article
                aria-describedby="feature-analytics-desc"
                className="feature-card"
              >
                <div className="feature-card__icon">
                  <svg
                    width="32"
                    xmlns="http://www.w3.org/2000/svg"
                    height="32"
                    viewBox="0 0 24 24"
                  >
                    <g
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M3 3v16a2 2 0 0 0 2 2h16"></path>
                      <path d="m19 9l-5 5l-4-4l-3 3"></path>
                    </g>
                  </svg>
                </div>
                <h3 className="feature-card__title">Performance Analytics</h3>
                <p
                  id="feature-analytics-desc"
                  className="feature-card__description"
                >
                  {' '}
                  In-depth reports highlighting concept gaps, time-management
                  trends, and prioritized practice tasks.
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </p>
              </article>
              <article
                aria-describedby="feature-support-desc"
                className="feature-card"
              >
                <div className="feature-card__icon">
                  <svg
                    width="32"
                    xmlns="http://www.w3.org/2000/svg"
                    height="32"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    ></path>
                  </svg>
                </div>
                <h3 className="feature-card__title">Expert Support</h3>
                <p
                  id="feature-support-desc"
                  className="feature-card__description"
                >
                  {' '}
                  Professional guidance and faculty-reviewed clarifications
                  available when you need them most.
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </p>
              </article>
            </div>
          </div>
        </section>
        <section
          id="dashboard-section"
          role="region"
          aria-labelledby="dashboard-heading"
          className="dashboard-preview"
        >
          <div className="dashboard-preview__container">
            <h2 id="dashboard-heading" className="home-section-title">
              {' '}
              Your Personalized CAT Dashboard
              <span
                dangerouslySetInnerHTML={{
                  __html: ' ',
                }}
              />
            </h2>
            <p className="home-section-subtitle">
              {' '}
              A concise roadmap built for focused progress and confident
              outcomes
              <span
                dangerouslySetInnerHTML={{
                  __html: ' ',
                }}
              />
            </p>
            <div className="dashboard-panel">
              <div className="dashboard-column">
                <div className="dashboard-card dashboard-card--progress">
                  <h3 className="dashboard-card__title">Progress Snapshot</h3>
                  <div className="metric-display">
                    <div className="metric-number">
                      <span>68</span>
                    </div>
                    <div className="metric-label">
                      <span>Weekly Mastery Score</span>
                    </div>
                  </div>
                  <div
                    role="progressbar"
                    aria-label="Weekly progress 68 percent"
                    aria-valuemax="100"
                    aria-valuemin="0"
                    aria-valuenow="68"
                    className="progress-bar"
                  >
                    <div className="progress-bar__track">
                      <div className="home-progress-barfill2 progress-bar__fill"></div>
                    </div>
                  </div>
                  <ul className="metric-list">
                    <li className="metric-item">
                      <span className="metric-item__label">Time on Topic</span>
                      <span className="metric-item__value">14.5 hrs</span>
                    </li>
                    <li className="metric-item">
                      <span className="metric-item__label">
                        Reliability Index
                      </span>
                      <span className="metric-item__value">87%</span>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="dashboard-column--center dashboard-column">
                <div className="dashboard-card dashboard-card--next-action">
                  <span className="dashboard-card__tag">Recommended</span>
                  <h3 className="dashboard-card__title">
                    Continue Adaptive Practice
                  </h3>
                  <p className="dashboard-card__description">
                    {' '}
                    Targeted questions that tighten weak areas without wasting
                    time.
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </p>
                  <div className="dashboard-card__meta">
                    <span className="meta-item">
                      <svg
                        width="16"
                        xmlns="http://www.w3.org/2000/svg"
                        height="16"
                        viewBox="0 0 24 24"
                      >
                        <g
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M12 6v6l4 2"></path>
                          <circle r="10" cx="12" cy="12"></circle>
                        </g>
                      </svg>
                      <span>
                        {' '}
                        10 min
                        <span
                          dangerouslySetInnerHTML={{
                            __html: ' ',
                          }}
                        />
                      </span>
                    </span>
                  </div>
                  <button
                    role="button"
                    aria-label="Start adaptive practice session"
                    className="btn-primary btn"
                  >
                    {' '}
                    Start Now
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </button>
                </div>
                <div className="dashboard-card dashboard-card--links">
                  <h4 className="dashboard-card__subtitle">Fast Links</h4>
                  <div className="quick-links">
                    <button
                      aria-label="Go to practice section"
                      className="quick-link-btn"
                    >
                      <svg
                        width="20"
                        xmlns="http://www.w3.org/2000/svg"
                        height="20"
                        viewBox="0 0 24 24"
                      >
                        <path
                          d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        ></path>
                      </svg>
                      <span>Practice</span>
                    </button>
                    <button
                      aria-label="Go to mock tests"
                      className="quick-link-btn"
                    >
                      <svg
                        width="20"
                        xmlns="http://www.w3.org/2000/svg"
                        height="20"
                        viewBox="0 0 24 24"
                      >
                        <g
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <circle r="10" cx="12" cy="12"></circle>
                          <circle r="6" cx="12" cy="12"></circle>
                          <circle r="2" cx="12" cy="12"></circle>
                        </g>
                      </svg>
                      <span>Mock Tests</span>
                    </button>
                    <button
                      aria-label="Go to forums"
                      className="quick-link-btn"
                    >
                      <svg
                        width="20"
                        xmlns="http://www.w3.org/2000/svg"
                        height="20"
                        viewBox="0 0 24 24"
                      >
                        <path
                          d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092a10 10 0 1 0-4.777-4.719"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        ></path>
                      </svg>
                      <span>Forums</span>
                    </button>
                  </div>
                </div>
              </div>
              <div className="dashboard-column">
                <div className="dashboard-card">
                  <h3 className="dashboard-card__title">Upcoming</h3>
                  <div className="upcoming-item">
                    <div className="upcoming-item__icon">
                      <svg
                        width="20"
                        xmlns="http://www.w3.org/2000/svg"
                        height="20"
                        viewBox="0 0 24 24"
                      >
                        <g
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M8 2v4m8-4v4"></path>
                          <rect
                            x="3"
                            y="4"
                            rx="2"
                            width="18"
                            height="18"
                          ></rect>
                          <path d="M3 10h18"></path>
                        </g>
                      </svg>
                    </div>
                    <div className="upcoming-item__content">
                      <div className="upcoming-item__title">
                        <span>Full-length Mock</span>
                      </div>
                      <div className="upcoming-item__meta">
                        <span>In 3 days</span>
                      </div>
                    </div>
                    <span className="status-tag">Scheduled</span>
                  </div>
                </div>
                <div className="dashboard-card">
                  <h3 className="dashboard-card__title">Recommended for You</h3>
                  <ul className="recommendation-list">
                    <li className="recommendation-item">
                      <svg
                        width="16"
                        xmlns="http://www.w3.org/2000/svg"
                        height="16"
                        viewBox="0 0 24 24"
                      >
                        <path
                          d="M15 14c.2-1 .7-1.7 1.5-2.5c1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5c.7.7 1.3 1.5 1.5 2.5m0 4h6m-5 4h4"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        ></path>
                      </svg>
                      <span>Probability deep dive</span>
                    </li>
                    <li className="recommendation-item">
                      <svg
                        width="16"
                        xmlns="http://www.w3.org/2000/svg"
                        height="16"
                        viewBox="0 0 24 24"
                      >
                        <path
                          d="M15 14c.2-1 .7-1.7 1.5-2.5c1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5c.7.7 1.3 1.5 1.5 2.5m0 4h6m-5 4h4"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        ></path>
                      </svg>
                      <span>RC inference strategies</span>
                    </li>
                  </ul>
                </div>
                <div className="dashboard-card">
                  <h3 className="dashboard-card__title">Quick Support</h3>
                  <p className="dashboard-card__description">
                    {' '}
                    Real-time doubt escalation available
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </p>
                  <button className="btn-outline btn-sm btn">
                    Ask a Question
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section
          id="practice-mock-section"
          role="region"
          aria-labelledby="practice-mock-heading"
          className="practice-mock-access"
        >
          <div className="practice-mock-access__container">
            <h2 id="practice-mock-heading" className="home-section-title">
              {' '}
              Practice &amp; Mock Access
              <span
                dangerouslySetInnerHTML={{
                  __html: ' ',
                }}
              />
            </h2>
            <p className="home-section-subtitle">
              {' '}
              Sharpen concepts with precision. Jump into topic-wise practice or
              full-length mocks built to mirror actual CAT difficulty and
              timing.
              <span
                dangerouslySetInnerHTML={{
                  __html: ' ',
                }}
              />
            </p>
            <div className="resources-grid">
              <article
                role="article"
                aria-labelledby="quick-practice-title"
                className="resource-card--primary resource-card"
              >
                <div className="resource-card__image-wrapper">
                  <img
                    alt="Student studying at desk with books"
                    src="https://images.pexels.com/photos/3059654/pexels-photo-3059654.jpeg?auto=compress&amp;cs=tinysrgb&amp;w=1500"
                    loading="lazy"
                    className="resource-card__image"
                  />
                  <div className="resource-card__overlay"></div>
                </div>
                <div className="resource-card__content">
                  <h3
                    id="quick-practice-title"
                    className="resource-card__title"
                  >
                    {' '}
                    Quick Practice
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </h3>
                  <p className="resource-card__description">
                    {' '}
                    Targeted question sets curated by expert faculty. Adaptive
                    difficulty, detailed solutions, and time tracking for
                    focused improvement.
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </p>
                  <div className="resource-card__features">
                    <div className="feature-badge">
                      <svg
                        width="16"
                        xmlns="http://www.w3.org/2000/svg"
                        height="16"
                        viewBox="0 0 24 24"
                      >
                        <g
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <circle r="10" cx="12" cy="12"></circle>
                          <circle r="6" cx="12" cy="12"></circle>
                          <circle r="2" cx="12" cy="12"></circle>
                        </g>
                      </svg>
                      <span>Topic-wise</span>
                    </div>
                    <div className="feature-badge">
                      <svg
                        width="16"
                        xmlns="http://www.w3.org/2000/svg"
                        height="16"
                        viewBox="0 0 24 24"
                      >
                        <g
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M12 6v6l4 2"></path>
                          <circle r="10" cx="12" cy="12"></circle>
                        </g>
                      </svg>
                      <span>Timed</span>
                    </div>
                    <div className="feature-badge">
                      <svg
                        width="16"
                        xmlns="http://www.w3.org/2000/svg"
                        height="16"
                        viewBox="0 0 24 24"
                      >
                        <g
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M3 3v16a2 2 0 0 0 2 2h16"></path>
                          <path d="m19 9l-5 5l-4-4l-3 3"></path>
                        </g>
                      </svg>
                      <span>Analytics</span>
                    </div>
                  </div>
                  <button
                    aria-label="Start practice session with 20 questions"
                    className="btn-primary btn"
                  >
                    {' '}
                    Start Practice
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </button>
                </div>
              </article>
              <article
                role="article"
                aria-labelledby="full-mocks-title"
                className="resource-card--primary resource-card"
              >
                <div className="resource-card__image-wrapper">
                  <img
                    alt="Student using laptop with headphones in focused study session"
                    src="https://images.pexels.com/photos/6958518/pexels-photo-6958518.jpeg?auto=compress&amp;cs=tinysrgb&amp;w=1500"
                    loading="lazy"
                    className="resource-card__image"
                  />
                  <div className="resource-card__overlay"></div>
                </div>
                <div className="resource-card__content">
                  <h3 id="full-mocks-title" className="resource-card__title">
                    Full Mocks
                  </h3>
                  <p className="resource-card__description">
                    {' '}
                    Real exam environment with proctored timing, sectional
                    limits, and analytics-matched scoring. Run a single timed
                    simulation or a series to benchmark progress.
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </p>
                  <div className="resource-card__features">
                    <div className="feature-badge">
                      <svg
                        width="16"
                        xmlns="http://www.w3.org/2000/svg"
                        height="16"
                        viewBox="0 0 24 24"
                      >
                        <path
                          d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        ></path>
                      </svg>
                      <span>Proctored</span>
                    </div>
                    <div className="feature-badge">
                      <svg
                        width="16"
                        xmlns="http://www.w3.org/2000/svg"
                        height="16"
                        viewBox="0 0 24 24"
                      >
                        <g
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="m15.477 12.89l1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"></path>
                          <circle r="6" cx="12" cy="8"></circle>
                        </g>
                      </svg>
                      <span>Percentile</span>
                    </div>
                    <div className="feature-badge">
                      <svg
                        width="16"
                        xmlns="http://www.w3.org/2000/svg"
                        height="16"
                        viewBox="0 0 24 24"
                      >
                        <g
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M16 7h6v6"></path>
                          <path d="m22 7l-8.5 8.5l-5-5L2 17"></path>
                        </g>
                      </svg>
                      <span>Benchmark</span>
                    </div>
                  </div>
                  <button
                    aria-label="Run full-length mock test"
                    className="btn-primary btn"
                  >
                    {' '}
                    Run Mock
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </button>
                </div>
              </article>
              <div className="resource-card--secondary resource-card">
                <div className="resource-card__content">
                  <h4 className="resource-card__subtitle">
                    Recommended for You
                  </h4>
                  <p className="resource-card__description">
                    {' '}
                    Personalized practice path based on your recent performance
                    and target percentile. One-tap start, instant results.
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </p>
                  <button className="btn-outline btn-sm btn">View Path</button>
                </div>
              </div>
              <div className="resource-card--secondary resource-card--stats resource-card">
                <div className="stat-item">
                  <div className="stat-item__number">
                    <span>2,847</span>
                  </div>
                  <div className="stat-item__label">
                    <span>Questions Solved</span>
                  </div>
                </div>
                <div className="stat-item">
                  <div className="stat-item__number">
                    <span>12</span>
                  </div>
                  <div className="stat-item__label">
                    <span>Mocks Completed</span>
                  </div>
                </div>
                <div className="stat-item">
                  <div className="stat-item__number">
                    <span>89.3</span>
                  </div>
                  <div className="stat-item__label">
                    <span>Avg Percentile</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section
          id="doubt-forum-section"
          role="region"
          aria-labelledby="doubt-forum-heading"
          className="doubt-forum-preview"
        >
          <div className="doubt-forum-preview__container">
            <h2 id="doubt-forum-heading" className="home-section-title">
              {' '}
              Doubt Forum — Real-time Clarity
              <span
                dangerouslySetInnerHTML={{
                  __html: ' ',
                }}
              />
            </h2>
            <p className="home-section-subtitle">
              {' '}
              Explore threads where top scorers, faculty, and active learners
              resolve concepts fast
              <span
                dangerouslySetInnerHTML={{
                  __html: ' ',
                }}
              />
            </p>
            <div className="forum-grid">
              <article
                role="article"
                aria-labelledby="thread-1-title"
                className="forum-card--featured forum-card"
              >
                <div className="forum-card__header">
                  <div className="forum-card__meta">
                    <span className="contributor">
                      <svg
                        width="16"
                        xmlns="http://www.w3.org/2000/svg"
                        height="16"
                        viewBox="0 0 24 24"
                      >
                        <g
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="m15.477 12.89l1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"></path>
                          <circle r="6" cx="12" cy="8"></circle>
                        </g>
                      </svg>
                      <span>Faculty Mentor</span>
                    </span>
                    <span
                      aria-label="Thread resolved"
                      className="status-chip--resolved status-chip"
                    >
                      <svg
                        width="14"
                        xmlns="http://www.w3.org/2000/svg"
                        height="14"
                        viewBox="0 0 24 24"
                      >
                        <path
                          d="M20 6L9 17l-5-5"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        ></path>
                      </svg>
                      <span>
                        {' '}
                        Resolved
                        <span
                          dangerouslySetInnerHTML={{
                            __html: ' ',
                          }}
                        />
                      </span>
                    </span>
                  </div>
                  <time datetime="2025-01-15" className="forum-card__time">
                    {' '}
                    2 hours ago
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </time>
                </div>
                <h3 id="thread-1-title" className="forum-card__title">
                  {' '}
                  Probability shortcut for independent events
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </h3>
                <p className="forum-card__excerpt">
                  {' '}
                  Explained with stepwise reasoning and visual hints that make
                  conditional probability intuitive. Includes worked examples
                  from past CAT papers.
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </p>
                <div className="forum-card__stats">
                  <span className="stat">
                    <svg
                      width="16"
                      xmlns="http://www.w3.org/2000/svg"
                      height="16"
                      viewBox="0 0 24 24"
                    >
                      <path
                        d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092a10 10 0 1 0-4.777-4.719"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      ></path>
                    </svg>
                    <span>
                      {' '}
                      24 responses
                      <span
                        dangerouslySetInnerHTML={{
                          __html: ' ',
                        }}
                      />
                    </span>
                  </span>
                  <span className="stat">
                    <svg
                      width="16"
                      xmlns="http://www.w3.org/2000/svg"
                      height="16"
                      viewBox="0 0 24 24"
                    >
                      <g
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M16 3.128a4 4 0 0 1 0 7.744M22 21v-2a4 4 0 0 0-3-3.87"></path>
                        <circle r="4" cx="9" cy="7"></circle>
                      </g>
                    </svg>
                    <span>
                      {' '}
                      156 views
                      <span
                        dangerouslySetInnerHTML={{
                          __html: ' ',
                        }}
                      />
                    </span>
                  </span>
                </div>
                <button className="btn-outline btn-sm btn">View Thread</button>
              </article>
              <article
                role="article"
                aria-labelledby="thread-2-title"
                className="forum-card"
              >
                <div className="forum-card__header">
                  <div className="forum-card__meta">
                    <span className="contributor">High-percentile peer</span>
                    <span
                      aria-label="Thread active"
                      className="status-chip--active status-chip"
                    >
                      {' '}
                      Active
                      <span
                        dangerouslySetInnerHTML={{
                          __html: ' ',
                        }}
                      />
                    </span>
                  </div>
                  <time datetime="2025-01-15" className="forum-card__time">
                    {' '}
                    4 hours ago
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </time>
                </div>
                <h3 id="thread-2-title" className="forum-card__title">
                  {' '}
                  Interpreting inference-based RC questions
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </h3>
                <p className="forum-card__excerpt">
                  {' '}
                  Responses from 99+ scorers with faculty review scheduled for
                  tomorrow morning.
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </p>
                <div className="forum-card__stats">
                  <span className="stat">
                    <svg
                      width="16"
                      xmlns="http://www.w3.org/2000/svg"
                      height="16"
                      viewBox="0 0 24 24"
                    >
                      <path
                        d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092a10 10 0 1 0-4.777-4.719"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      ></path>
                    </svg>
                    <span>
                      {' '}
                      18 responses
                      <span
                        dangerouslySetInnerHTML={{
                          __html: ' ',
                        }}
                      />
                    </span>
                  </span>
                </div>
                <button className="btn-outline btn-sm btn">
                  Join Discussion
                </button>
              </article>
              <article
                role="article"
                aria-labelledby="thread-3-title"
                className="forum-card"
              >
                <div className="forum-card__header">
                  <div className="forum-card__meta">
                    <span className="contributor">99+ Scorer</span>
                    <span
                      aria-label="Thread resolved"
                      className="status-chip--resolved status-chip"
                    >
                      <svg
                        width="14"
                        xmlns="http://www.w3.org/2000/svg"
                        height="14"
                        viewBox="0 0 24 24"
                      >
                        <path
                          d="M20 6L9 17l-5-5"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        ></path>
                      </svg>
                      <span>
                        {' '}
                        Resolved
                        <span
                          dangerouslySetInnerHTML={{
                            __html: ' ',
                          }}
                        />
                      </span>
                    </span>
                  </div>
                  <time datetime="2025-01-14" className="forum-card__time">
                    Yesterday
                  </time>
                </div>
                <h3 id="thread-3-title" className="forum-card__title">
                  {' '}
                  Time-management strategy for full-length mocks
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </h3>
                <p className="forum-card__excerpt">
                  {' '}
                  Compare approaches from multiple 99+ scorers with detailed
                  breakdowns.
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </p>
                <div className="forum-card__stats">
                  <span className="stat">
                    <svg
                      width="16"
                      xmlns="http://www.w3.org/2000/svg"
                      height="16"
                      viewBox="0 0 24 24"
                    >
                      <path
                        d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092a10 10 0 1 0-4.777-4.719"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      ></path>
                    </svg>
                    <span>
                      {' '}
                      32 responses
                      <span
                        dangerouslySetInnerHTML={{
                          __html: ' ',
                        }}
                      />
                    </span>
                  </span>
                </div>
                <button className="btn-outline btn-sm btn">View Thread</button>
              </article>
              <article
                role="article"
                aria-labelledby="thread-4-title"
                className="forum-card"
              >
                <div className="forum-card__header">
                  <div className="forum-card__meta">
                    <span className="contributor">Community</span>
                    <span
                      aria-label="Thread active"
                      className="status-chip--active status-chip"
                    >
                      {' '}
                      Active
                      <span
                        dangerouslySetInnerHTML={{
                          __html: ' ',
                        }}
                      />
                    </span>
                  </div>
                  <time datetime="2025-01-15" className="forum-card__time">
                    {' '}
                    6 hours ago
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </time>
                </div>
                <h3 id="thread-4-title" className="forum-card__title">
                  {' '}
                  Matrix and determinant trick for elimination
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </h3>
                <p className="forum-card__excerpt">
                  {' '}
                  Community-sourced shortcuts with proof links and practice
                  recommendations.
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </p>
                <div className="forum-card__stats">
                  <span className="stat">
                    <svg
                      width="16"
                      xmlns="http://www.w3.org/2000/svg"
                      height="16"
                      viewBox="0 0 24 24"
                    >
                      <path
                        d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092a10 10 0 1 0-4.777-4.719"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      ></path>
                    </svg>
                    <span>
                      {' '}
                      12 responses
                      <span
                        dangerouslySetInnerHTML={{
                          __html: ' ',
                        }}
                      />
                    </span>
                  </span>
                </div>
                <button className="btn-outline btn-sm btn">
                  Join Discussion
                </button>
              </article>
              <article
                role="article"
                aria-labelledby="thread-5-title"
                className="forum-card"
              >
                <div className="forum-card__header">
                  <div className="forum-card__meta">
                    <span className="contributor">
                      <svg
                        width="16"
                        xmlns="http://www.w3.org/2000/svg"
                        height="16"
                        viewBox="0 0 24 24"
                      >
                        <g
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="m15.477 12.89l1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"></path>
                          <circle r="6" cx="12" cy="8"></circle>
                        </g>
                      </svg>
                      <span>Senior Tutor</span>
                    </span>
                    <span
                      aria-label="Thread resolved"
                      className="status-chip--resolved status-chip"
                    >
                      <svg
                        width="14"
                        xmlns="http://www.w3.org/2000/svg"
                        height="14"
                        viewBox="0 0 24 24"
                      >
                        <path
                          d="M20 6L9 17l-5-5"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        ></path>
                      </svg>
                      <span>
                        {' '}
                        Answered
                        <span
                          dangerouslySetInnerHTML={{
                            __html: ' ',
                          }}
                        />
                      </span>
                    </span>
                  </div>
                  <time datetime="2025-01-14" className="forum-card__time">
                    Yesterday
                  </time>
                </div>
                <h3 id="thread-5-title" className="forum-card__title">
                  {' '}
                  Verbal ability: para-jumbles common patterns
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </h3>
                <p className="forum-card__excerpt">
                  {' '}
                  Includes practice set with pattern recognition techniques and
                  timing strategies.
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </p>
                <div className="forum-card__stats">
                  <span className="stat">
                    <svg
                      width="16"
                      xmlns="http://www.w3.org/2000/svg"
                      height="16"
                      viewBox="0 0 24 24"
                    >
                      <path
                        d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092a10 10 0 1 0-4.777-4.719"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      ></path>
                    </svg>
                    <span>
                      {' '}
                      28 responses
                      <span
                        dangerouslySetInnerHTML={{
                          __html: ' ',
                        }}
                      />
                    </span>
                  </span>
                </div>
                <button className="btn-outline btn-sm btn">View Thread</button>
              </article>
              <article
                role="article"
                aria-labelledby="thread-6-title"
                className="forum-card"
              >
                <div className="forum-card__header">
                  <div className="forum-card__meta">
                    <span className="contributor">Community</span>
                    <span
                      aria-label="Thread active"
                      className="status-chip--active status-chip"
                    >
                      {' '}
                      Active
                      <span
                        dangerouslySetInnerHTML={{
                          __html: ' ',
                        }}
                      />
                    </span>
                  </div>
                  <time datetime="2025-01-15" className="forum-card__time">
                    {' '}
                    8 hours ago
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </time>
                </div>
                <h3 id="thread-6-title" className="forum-card__title">
                  {' '}
                  Data Interpretation: Percentage to fraction conversion
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </h3>
                <p className="forum-card__excerpt">
                  {' '}
                  Quick conversion tips to save calculation time during exam
                  sections.
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </p>
                <div className="forum-card__stats">
                  <span className="stat">
                    <svg
                      width="16"
                      xmlns="http://www.w3.org/2000/svg"
                      height="16"
                      viewBox="0 0 24 24"
                    >
                      <path
                        d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092a10 10 0 1 0-4.777-4.719"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      ></path>
                    </svg>
                    <span>
                      {' '}
                      9 responses
                      <span
                        dangerouslySetInnerHTML={{
                          __html: ' ',
                        }}
                      />
                    </span>
                  </span>
                </div>
                <button className="btn-outline btn-sm btn">
                  Join Discussion
                </button>
              </article>
            </div>
            <div className="forum-cta">
              <div className="forum-cta__content">
                <h3 className="forum-cta__title">Get Involved</h3>
                <p className="forum-cta__description">
                  {' '}
                  Ask a question, attach problem snapshots, tag topic area, and
                  select urgency. Receive prioritized responses from mentors
                  during peak hours.
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </p>
              </div>
              <button
                aria-label="Start a new discussion thread"
                className="btn-primary btn"
              >
                {' '}
                Start a Thread
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </button>
            </div>
          </div>
        </section>
        <section
          id="performance-insights-section"
          role="region"
          aria-labelledby="performance-insights-heading"
          className="performance-insights"
        >
          <div className="performance-insights__container">
            <div className="performance-insights__header">
              <h2
                id="performance-insights-heading"
                className="home-section-title"
              >
                {' '}
                Performance Insights
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </h2>
              <p className="home-section-subtitle">
                {' '}
                Track progress with confidence — analytics that translate every
                practice session into clear, actionable metrics
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </p>
            </div>
            <div className="insights-grid">
              <article className="insight-card insight-card--featured">
                <div className="insight-card__visual">
                  <img
                    alt="Student analyzing performance data on laptop"
                    src="https://images.pexels.com/photos/9489915/pexels-photo-9489915.jpeg?auto=compress&amp;cs=tinysrgb&amp;w=1500"
                    loading="lazy"
                    className="insight-card__image"
                  />
                  <div className="insight-card__overlay"></div>
                </div>
                <div className="insight-card__content">
                  <div className="insight-card__icon">
                    <svg
                      width="32"
                      xmlns="http://www.w3.org/2000/svg"
                      height="32"
                      viewBox="0 0 24 24"
                    >
                      <g
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M3 3v16a2 2 0 0 0 2 2h16"></path>
                        <path d="m19 9l-5 5l-4-4l-3 3"></path>
                      </g>
                    </svg>
                  </div>
                  <h3 className="insight-card__title">
                    Personalized Study Signals
                  </h3>
                  <p className="insight-card__description">
                    {' '}
                    Receive intelligent recommendations that adapt to your
                    performance: targeted topic drills, optimal mock schedules,
                    and remediation paths crafted by our expert pedagogues.
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </p>
                  <button className="btn-primary btn">
                    View Recommendations
                  </button>
                </div>
              </article>
              <article className="insight-card">
                <div className="insight-card__icon">
                  <svg
                    width="28"
                    xmlns="http://www.w3.org/2000/svg"
                    height="28"
                    viewBox="0 0 24 24"
                  >
                    <g
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <circle r="10" cx="12" cy="12"></circle>
                      <circle r="6" cx="12" cy="12"></circle>
                      <circle r="2" cx="12" cy="12"></circle>
                    </g>
                  </svg>
                </div>
                <h3 className="insight-card__title">
                  Strength &amp; Focus Areas
                </h3>
                <p className="insight-card__description">
                  {' '}
                  Our dashboard translates every session into clear
                  metrics—strength areas, time management, sectional trends, and
                  predicted CAT percentile.
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </p>
              </article>
              <article className="insight-card">
                <div className="insight-card__icon">
                  <svg
                    width="28"
                    xmlns="http://www.w3.org/2000/svg"
                    height="28"
                    viewBox="0 0 24 24"
                  >
                    <g
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M16 3.128a4 4 0 0 1 0 7.744M22 21v-2a4 4 0 0 0-3-3.87"></path>
                      <circle r="4" cx="9" cy="7"></circle>
                    </g>
                  </svg>
                </div>
                <h3 className="insight-card__title">
                  Benchmarking That Matters
                </h3>
                <p className="insight-card__description">
                  {' '}
                  Compare your progress against peer cohorts and past CAT cycles
                  to gauge readiness with industry-standard rigor and
                  transparent scoring.
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </p>
              </article>
              <article className="insight-card">
                <div className="insight-card__icon">
                  <svg
                    width="28"
                    xmlns="http://www.w3.org/2000/svg"
                    height="28"
                    viewBox="0 0 24 24"
                  >
                    <g
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M8 2v4m8-4v4"></path>
                      <rect x="3" y="4" rx="2" width="18" height="18"></rect>
                      <path d="M3 10h18"></path>
                    </g>
                  </svg>
                </div>
                <h3 className="insight-card__title">Milestone Reporting</h3>
                <p className="insight-card__description">
                  {' '}
                  Weekly and monthly reports highlight gains, forecast readiness
                  windows, and provide concise next-step plans to keep your
                  preparation on track.
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </p>
              </article>
              <article className="insight-card">
                <div className="insight-card__icon">
                  <svg
                    width="28"
                    xmlns="http://www.w3.org/2000/svg"
                    height="28"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    ></path>
                  </svg>
                </div>
                <h3 className="insight-card__title">
                  Secure, Exportable Insights
                </h3>
                <p className="insight-card__description">
                  {' '}
                  Download performance reports for mentors or admissions
                  consultants, and integrate progress data with your CatClub
                  dashboard for seamless coaching conversations.
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </p>
              </article>
              <article className="insight-card">
                <div className="insight-card__icon">
                  <svg
                    width="28"
                    xmlns="http://www.w3.org/2000/svg"
                    height="28"
                    viewBox="0 0 24 24"
                  >
                    <g
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M16 7h6v6"></path>
                      <path d="m22 7l-8.5 8.5l-5-5L2 17"></path>
                    </g>
                  </svg>
                </div>
                <h3 className="insight-card__title">Strategic Planning</h3>
                <p className="insight-card__description">
                  {' '}
                  Forecast readiness windows with data-driven insights that tell
                  you exactly when you&apos;re exam-ready and what final
                  adjustments to make.
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </p>
              </article>
            </div>
            <div className="insights-stats">
              <div className="stat-showcase">
                <div className="stat-showcase__number">
                  <span>94.2%</span>
                </div>
                <div className="stat-showcase__label">
                  <span>Average Prediction Accuracy</span>
                </div>
              </div>
              <div className="stat-showcase">
                <div className="stat-showcase__number">
                  <span>15,000+</span>
                </div>
                <div className="stat-showcase__label">
                  <span>Performance Reports Generated</span>
                </div>
              </div>
              <div className="stat-showcase">
                <div className="stat-showcase__number">
                  <span>98%</span>
                </div>
                <div className="stat-showcase__label">
                  <span>Student Satisfaction Rate</span>
                </div>
              </div>
            </div>
          </div>
        </section>
        <div className="home-container4">
          <div className="home-container5">
            <Script
              html={`<style>
        @keyframes fadeSlideUp {from {opacity: 0;
transform: translateY(8px);}
to {opacity: 1;
transform: translateY(0);}}
        </style> `}
            ></Script>
          </div>
        </div>
        <div className="home-container6">
          <div className="home-container7">
            <Script
              html={`<script defer data-name="homepage-interactions">
(function(){
  // Progress bar animation on scroll
  const observeProgressBars = () => {
    const progressBars = document.querySelectorAll(".progress-bar__fill")

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.width = entry.target.style.width || "68%"
          }
        })
      },
      {
        threshold: 0.5,
      }
    )

    progressBars.forEach((bar) => observer.observe(bar))
  }

  // Stagger animation for cards on scroll
  const observeCards = () => {
    const cards = document.querySelectorAll(
      ".feature-card, .resource-card, .forum-card, .insight-card"
    )

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.opacity = "1"
            entry.target.style.transform = "translateY(0)"
          }
        })
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px",
      }
    )

    cards.forEach((card) => observer.observe(card))
  }

  // Initialize interactions
  observeProgressBars()
  observeCards()

  // Enhance accessibility for interactive elements
  const interactiveElements = document.querySelectorAll(
    '.action-btn, .quick-link-btn, button[class*="btn"]'
  )
  interactiveElements.forEach((element) => {
    element.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault()
        element.click()
      }
    })
  })

  // Update progress bar ARIA attributes dynamically
  const updateProgressAria = () => {
    const progressBars = document.querySelectorAll('[role="progressbar"]')
    progressBars.forEach((bar) => {
      const value = bar.getAttribute("aria-valuenow")
      if (value) {
        bar.setAttribute("aria-label", \`Progress: \${value} percent\`)
      }
    })
  }

  updateProgressAria()
})()
</script>`}
            ></Script>
          </div>
        </div>
        <Footer></Footer>
        <a href="https://play.teleporthq.io/signup">
          <div aria-label="Sign up to TeleportHQ" className="home-container8">
            <svg
              width="24"
              height="24"
              viewBox="0 0 19 21"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="home-icon232"
            >
              <path
                d="M9.1017 4.64355H2.17867C0.711684 4.64355 -0.477539 5.79975 -0.477539 7.22599V13.9567C-0.477539 15.3829 0.711684 16.5391 2.17867 16.5391H9.1017C10.5687 16.5391 11.7579 15.3829 11.7579 13.9567V7.22599C11.7579 5.79975 10.5687 4.64355 9.1017 4.64355Z"
                fill="#B23ADE"
              ></path>
              <path
                d="M10.9733 12.7878C14.4208 12.7878 17.2156 10.0706 17.2156 6.71886C17.2156 3.3671 14.4208 0.649963 10.9733 0.649963C7.52573 0.649963 4.73096 3.3671 4.73096 6.71886C4.73096 10.0706 7.52573 12.7878 10.9733 12.7878Z"
                fill="#FF5C5C"
              ></path>
              <path
                d="M17.7373 13.3654C19.1497 14.1588 19.1497 15.4634 17.7373 16.2493L10.0865 20.5387C8.67402 21.332 7.51855 20.6836 7.51855 19.0968V10.5141C7.51855 8.92916 8.67402 8.2807 10.0865 9.07221L17.7373 13.3654Z"
                fill="#2874DE"
              ></path>
            </svg>
            <span className="home-text57">Built in TeleportHQ</span>
          </div>
        </a>
      </div>
      <style jsx>
        {`
          .home-container1 {
            width: 100%;
            display: block;
            min-height: 100vh;
          }
          .home-container2 {
            display: none;
          }
          .home-container3 {
            display: contents;
          }
          .home-progress-barfill2 {
            width: 68%;
          }
          .home-container4 {
            display: none;
          }
          .home-container5 {
            display: contents;
          }
          .home-container6 {
            display: none;
          }
          .home-container7 {
            display: contents;
          }
          .home-container8 {
            right: 50px;
            border: 1px solid #ffffff5c;
            bottom: 30px;
            display: flex;
            z-index: 22;
            position: fixed;
            box-shadow: 5px 5px 10px 0px rgba(31, 31, 31, 0.4);
            min-height: auto;
            align-items: center;
            padding-top: 8px;
            padding-left: 12px;
            border-radius: 8px;
            padding-right: 12px;
            padding-bottom: 8px;
            backdrop-filter: blur(6px);
            background-color: rgba(41, 41, 41, 0.41);
          }
          .home-icon232 {
            width: 24px;
            margin-right: 4px;
          }
          .home-text57 {
            color: white;
            font-size: 13px;
            font-style: normal;
            font-weight: 500;
            line-height: 24px;
          }
        `}
      </style>
    </>
  )
}

export default Home
