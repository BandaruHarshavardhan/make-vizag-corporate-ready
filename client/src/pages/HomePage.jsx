import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRightIcon, SparklesIcon, getFocusIcon } from "../components/Icons.jsx";
import TeamSection from "../components/TeamSection.jsx";
import InitiativeCard from "../components/InitiativeCard.jsx";
import EventCard from "../components/EventCard.jsx";
import JoinBanner from "../components/JoinBanner.jsx";
import Reveal from "../components/Reveal.jsx";

export default function HomePage({ siteConfig, team, initiatives, events, onOpenPoster }) {
  useEffect(() => {
    document.title = "Make Vizag Corporate Ready (MVCR) · Your Potential. Your Skills. Your Future.";
  }, []);

  if (!siteConfig) return null;

  const { hero, aboutPreview, focusAreas, impact } = siteConfig;
  const upcoming = (events || []).filter((e) => e.status === "upcoming");
  const past = (events || []).filter((e) => e.status === "past");
  const displayEvents = upcoming.length ? upcoming : past.slice(0, 3);

  return (
    <>
      {/* SECTION 1: HERO */}
      <section className="hero" id="hero-section">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <span className="hero__eyebrow hero-anim-1">{hero.eyebrow}</span>
              <h1 className="hero__title hero-anim-2">
                Your Potential. <span className="hero__title-accent">Your Skills.</span> Your Future.
              </h1>
              <p className="hero__subtitle hero-anim-3">{hero.supportingText}</p>
              <div className="hero__actions hero-anim-4">
                <a href={hero.primaryCta.href} className="btn btn-mvcr-primary">
                  {hero.primaryCta.label} <ArrowRightIcon />
                </a>
                <Link to={hero.secondaryCta.href} className="btn btn-mvcr-secondary">
                  {hero.secondaryCta.label}
                </Link>
              </div>
              <div className="hero__pillars hero-anim-5">
                {hero.pillars.map((p) => (
                  <div className="hero__pillar" key={p}>
                    <span className="hero__pillar-dot"></span>
                    <span>{p}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="col-lg-6 hero__visual hero-anim-visual">
              <div className="hero__image-frame">
                <img src={hero.image} alt={hero.imageAlt} fetchPriority="high" />
              </div>
              <div className="hero__float-card">
                <div className="hero__float-icon">
                  <SparklesIcon />
                </div>
                <div>
                  <div className="hero__float-title">{hero.floatingCard.title}</div>
                  <div className="hero__float-sub">{hero.floatingCard.subtitle}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: ABOUT MVCR */}
      <section className="section section--offwhite" id="about">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <Reveal>
                <div className="about__media">
                  <img src={aboutPreview.image} alt={aboutPreview.imageAlt} loading="lazy" />
                  <span className="about__accent-box">{aboutPreview.badge}</span>
                </div>
              </Reveal>
            </div>
            <div className="col-lg-6">
              <Reveal delay={100}>
                <span className="eyebrow">{aboutPreview.eyebrow}</span>
                <h2 className="section-title">{aboutPreview.heading}</h2>
                <p className="about__text">{aboutPreview.description}</p>
                <Link to={aboutPreview.ctaHref} className="btn btn-mvcr-secondary">
                  {aboutPreview.ctaLabel} <ArrowRightIcon />
                </Link>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: OUR FOCUS AREAS */}
      <section className="section" id="focus-areas">
        <div className="container">
          <Reveal>
            <div className="section-header section-header--center">
              <span className="eyebrow">{focusAreas.eyebrow}</span>
              <h2 className="section-title">{focusAreas.heading}</h2>
              <p className="section-subtitle">{focusAreas.subtitle}</p>
            </div>
          </Reveal>
          <div className="row g-4">
            {focusAreas.items.map((item, idx) => (
              <div className="col-md-6 col-lg-3" key={item.id}>
                <Reveal delay={idx * 80} className="h-100">
                  <article className="card mvcr-card h-100 focus-card">
                    <div className="focus-card__header">
                      <div className="focus-card__icon">{getFocusIcon(item.icon)}</div>
                      <span className="focus-card__num">0{idx + 1}</span>
                    </div>
                    <h3 className="focus-card__title">{item.title}</h3>
                    <p className="focus-card__desc mb-0">{item.description}</p>
                  </article>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: OUR TEAM */}
      {team && team.length > 0 && (
        <section className="section section--lilac-tint" id="team">
          <div className="container">
            <Reveal>
              <div className="section-header">
                <span className="eyebrow">Leadership &amp; Core Team</span>
                <h2 className="section-title">Meet the People Behind MVCR</h2>
                <p className="section-subtitle">
                  Click any profile to explore their background, approach, and contributions.
                </p>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <TeamSection team={team} />
            </Reveal>
          </div>
        </section>
      )}

      {/* SECTION 5: INITIATIVES */}
      {initiatives && initiatives.length > 0 && (
        <section className="section" id="initiatives">
          <div className="container">
            <Reveal>
              <div className="section-header">
                <span className="eyebrow">Initiatives</span>
                <h2 className="section-title">What We Do</h2>
              </div>
            </Reveal>
            <div className="row g-4">
              {initiatives.map((item) => (
                <InitiativeCard key={item.id} item={item} />
              ))}
            </div>
            <div className="mt-5 text-center">
              <Link to="/initiatives" className="btn btn-mvcr-secondary">
                Explore All Initiatives
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* SECTION 6: COMMUNITY IMPACT */}
      {impact?.enabled && impact?.metrics?.length > 0 && (
        <section className="section impact-band" id="impact">
          <div className="container">
            <Reveal>
              <div className="section-header section-header--center">
                <span className="eyebrow">{impact.eyebrow}</span>
                <h2 className="section-title">{impact.heading}</h2>
                {impact.subtitle && <p className="section-subtitle">{impact.subtitle}</p>}
              </div>
            </Reveal>
            <div className="row g-4">
              {impact.metrics.map((m, idx) => (
                <div className="col-6 col-lg-3" key={m.label}>
                  <Reveal delay={idx * 70} className="h-100">
                    <div className="impact-card h-100">
                      <div className="impact-card__value">
                        {m.value}
                        {m.suffix || ""}
                      </div>
                      <div className="impact-card__label">{m.label}</div>
                    </div>
                  </Reveal>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* SECTION 7: EVENTS */}
      <section className="section" id="events">
        <div className="container">
          <Reveal>
            <div className="section-header">
              <span className="eyebrow">Events &amp; Sessions</span>
              <h2 className="section-title">Discover What's Happening</h2>
              <p className="section-subtitle">
                {upcoming.length
                  ? "Join upcoming workshops, meetups, and career sessions in Visakhapatnam."
                  : "Recent highlights and sessions from the MVCR community."}
              </p>
            </div>
          </Reveal>
          {displayEvents.length > 0 ? (
            <>
              <div className="row g-4">
                {displayEvents.map((ev) => (
                  <EventCard key={ev.id} event={ev} onOpenPoster={onOpenPoster} />
                ))}
              </div>
              <div className="mt-5 text-center">
                <Link to="/events" className="btn btn-mvcr-secondary">
                  View Full Events Calendar
                </Link>
              </div>
            </>
          ) : (
            <div className="empty-state">
              <h3>Events and community activities will be featured here.</h3>
              <p className="mb-0 mt-2">Check back for upcoming sessions and announcements.</p>
            </div>
          )}
        </div>
      </section>

      {/* SECTION 8: JOIN OUR COMMUNITY */}
      <section className="section section--offwhite" id="join">
        <div className="container">
          <Reveal>
            <JoinBanner siteConfig={siteConfig} />
          </Reveal>
        </div>
      </section>
    </>
  );
}
