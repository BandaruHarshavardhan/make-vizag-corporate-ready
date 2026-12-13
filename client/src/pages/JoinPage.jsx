import React, { useEffect } from "react";
import { ExternalLinkIcon, LinkedInIcon, InstagramIcon, CalendarIcon, MapPinIcon } from "../components/Icons.jsx";
import Reveal from "../components/Reveal.jsx";

export default function JoinPage({ siteConfig }) {
  useEffect(() => {
    document.title = "Join Our Community · Make Vizag Corporate Ready (MVCR)";
  }, []);

  if (!siteConfig) return null;
  const { joinPage, links } = siteConfig;

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <span className="eyebrow hero-anim-1">{joinPage.eyebrow}</span>
              <h1 className="page-hero__title hero-anim-2">{joinPage.title}</h1>
              <p className="page-hero__subtitle hero-anim-3 mb-0">{joinPage.subtitle}</p>
            </div>

            <div className="col-lg-6 hero-anim-4">
              <div className="join-invitation-card">
                <span className="badge mvcr-badge-soft mb-3">Official Community Channel</span>
                <h2 className="h4 fw-bold mb-2">Connect with MVCR</h2>
                <p className="small mb-4" style={{ color: "var(--color-ink-secondary)" }}>
                  Join the Make Vizag Corporate Ready WhatsApp community for announcements and weekly meetup updates.
                </p>

                <div className="p-3 rounded-3 mb-4" style={{ background: "var(--color-offwhite)", border: "1px solid var(--color-border)" }}>
                  <div className="small fw-bold mb-1" style={{ color: "var(--color-indigo)" }}>
                    <CalendarIcon /> Weekly Sunday Meetup
                  </div>
                  <div className="small" style={{ color: "var(--color-ink-secondary)" }}>
                    <MapPinIcon /> Every Sunday at 10:00 AM · YSR Central Park, Visakhapatnam
                  </div>
                </div>

                <div className="d-flex flex-wrap gap-3">
                  {links?.joinFormUrl ? (
                    <a
                      href={links.joinFormUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-mvcr-primary"
                    >
                      Join MVCR WhatsApp Group <ExternalLinkIcon />
                    </a>
                  ) : (
                    <div className="empty-state text-start p-3 w-100">
                      <strong className="d-block mb-1" style={{ color: "var(--color-indigo)" }}>
                        Applications Not Yet Available
                      </strong>
                      <span className="small">Official membership application links have not been published yet.</span>
                    </div>
                  )}

                  {links?.linkedin && (
                    <a
                      href={links.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-mvcr-secondary"
                    >
                      <LinkedInIcon /> Follow on LinkedIn
                    </a>
                  )}

                  {links?.instagram && (
                    <a
                      href={links.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-mvcr-secondary"
                    >
                      <InstagramIcon /> Follow on Instagram
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {joinPage.benefits?.length > 0 && (
        <section className="section">
          <div className="container">
            <Reveal>
              <div className="section-header">
                <span className="eyebrow">Why Join MVCR</span>
                <h2 className="section-title">What You Gain as a Member</h2>
              </div>
            </Reveal>
            <div className="row g-4">
              {joinPage.benefits.map((b, idx) => (
                <div className="col-md-4" key={b.title}>
                  <Reveal delay={idx * 80} className="h-100">
                    <article className="card mvcr-card h-100 focus-card">
                      <span className="badge mvcr-badge-soft align-self-start">0{idx + 1}</span>
                      <h3 className="focus-card__title">{b.title}</h3>
                      <p className="focus-card__desc mb-0">{b.description}</p>
                    </article>
                  </Reveal>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
