import React, { useEffect, useState } from "react";
import EventCard from "../components/EventCard.jsx";
import JoinBanner from "../components/JoinBanner.jsx";
import Reveal from "../components/Reveal.jsx";

export default function EventsPage({ siteConfig, events, onOpenPoster }) {
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    document.title = "Events · Make Vizag Corporate Ready (MVCR)";
  }, []);

  const upcoming = (events || []).filter((e) => e.status === "upcoming");
  const past = (events || []).filter((e) => e.status === "past");

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow hero-anim-1">Events &amp; Sessions</span>
          <h1 className="page-hero__title hero-anim-2">Discover What's Happening</h1>
          <p className="page-hero__subtitle hero-anim-3">
            Community events, sessions, and activities from Make Vizag Corporate Ready (MVCR).
          </p>

          <ul className="nav nav-pills mvcr-pills gap-2 mt-4 hero-anim-4" role="tablist" aria-label="Filter events">
            <li className="nav-item">
              <button type="button" className={`nav-link ${filter === "all" ? "active" : ""}`} onClick={() => setFilter("all")}>
                All Events ({(events || []).length})
              </button>
            </li>
            <li className="nav-item">
              <button type="button" className={`nav-link ${filter === "upcoming" ? "active" : ""}`} onClick={() => setFilter("upcoming")}>
                Upcoming ({upcoming.length})
              </button>
            </li>
            <li className="nav-item">
              <button type="button" className={`nav-link ${filter === "past" ? "active" : ""}`} onClick={() => setFilter("past")}>
                Past Highlights ({past.length})
              </button>
            </li>
          </ul>
        </div>
      </section>

      {(filter === "all" || filter === "upcoming") && (
        <section className="section">
          <div className="container">
            <Reveal>
              <div className="section-header">
                <span className="eyebrow">Upcoming</span>
                <h2 className="section-title">Upcoming Events</h2>
              </div>
            </Reveal>
            {upcoming.length > 0 ? (
              <div className="row g-4">
                {upcoming.map((ev) => (
                  <EventCard key={ev.id} event={ev} onOpenPoster={onOpenPoster} />
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <h3>Events and community activities will be featured here.</h3>
                <p className="mb-0 mt-2">
                  Upcoming sessions and registration details will be published here once scheduled.
                </p>
              </div>
            )}
          </div>
        </section>
      )}

      {(filter === "all" || filter === "past") && past.length > 0 && (
        <section className={`section ${filter === "all" ? "section--offwhite" : ""}`}>
          <div className="container">
            <Reveal>
              <div className="section-header">
                <span className="eyebrow">Archive</span>
                <h2 className="section-title">Past Events &amp; Highlights</h2>
              </div>
            </Reveal>
            <div className="row g-4">
              {past.map((ev) => (
                <EventCard key={ev.id} event={ev} onOpenPoster={onOpenPoster} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section">
        <div className="container">
          <Reveal>
            <JoinBanner siteConfig={siteConfig} />
          </Reveal>
        </div>
      </section>
    </>
  );
}
