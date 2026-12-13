import React, { useEffect } from "react";
import JoinBanner from "../components/JoinBanner.jsx";

export default function AboutPage({ siteConfig }) {
  useEffect(() => {
    document.title = "About Us · Make Vizag Corporate Ready (MVCR)";
  }, []);

  if (!siteConfig) return null;
  const aboutData = siteConfig.aboutPage;

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">{aboutData.eyebrow}</span>
          <h1 className="page-hero__title">{aboutData.title}</h1>
          <p className="page-hero__subtitle">{aboutData.subtitle}</p>
        </div>
      </section>

      {aboutData.cards && aboutData.cards.length > 0 && (
        <section className="section">
          <div className="container">
            <div className="row g-4 align-items-center">
              {aboutData.cards.map((c) => (
                <div className="col-lg-7" key={c.title}>
                  <article className={`editorial-card h-100 ${c.tinted ? "editorial-card--tinted" : ""}`}>
                    <h2>{c.title}</h2>
                    <p className="mb-0">{c.content}</p>
                  </article>
                </div>
              ))}
              <div className="col-lg-5">
                <div className="card mvcr-card overflow-hidden p-2">
                  <img
                    src="/assets/images/mvcr-banner.jpg"
                    alt="Making Vizag Corporate Ready — A movement to drive Vizag towards a strong corporate culture"
                    className="img-fluid rounded-3"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {aboutData.approach?.steps && aboutData.approach.steps.length > 0 && (
        <section className="section section--offwhite">
          <div className="container">
            <div className="section-header">
              <span className="eyebrow">Our Approach</span>
              <h2 className="section-title">{aboutData.approach.heading}</h2>
              <p className="section-subtitle">{aboutData.approach.subtitle}</p>
            </div>
            <div className="row g-4">
              {aboutData.approach.steps.map((step, idx) => (
                <div className="col-md-4" key={step.title}>
                  <article className="card mvcr-card h-100 focus-card">
                    <span className="badge mvcr-badge-soft align-self-start">0{idx + 1}</span>
                    <h3 className="focus-card__title">{step.title}</h3>
                    <p className="focus-card__desc mb-0">{step.description}</p>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section">
        <div className="container">
          <JoinBanner siteConfig={siteConfig} />
        </div>
      </section>
    </>
  );
}
