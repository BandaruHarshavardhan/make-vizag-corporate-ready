import React from "react";
import { CalendarIcon, MapPinIcon, ExternalLinkIcon } from "./Icons.jsx";

export default function EventCard({ event, onOpenPoster }) {
  const isUpcoming = event.status === "upcoming";
  const statusLabel = isUpcoming ? "Upcoming" : "Past Event";
  const statusClass = isUpcoming ? "event-card__status--upcoming" : "event-card__status--past";

  return (
    <div className="col-md-6 col-lg-6">
      <article className="card mvcr-card h-100 event-card">
        {event.poster ? (
          <div
            className="event-card__media poster-zoom-wrap"
            role="button"
            tabIndex={0}
            aria-label={`View poster for ${event.title}`}
            onClick={() => onOpenPoster?.(event.poster, event.title)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onOpenPoster?.(event.poster, event.title);
              }
            }}
          >
            <img src={event.poster} alt={event.title} loading="lazy" />
            <span className={`event-card__status ${statusClass}`}>{statusLabel}</span>
          </div>
        ) : (
          <div className="event-card__header-band">
            <span className="d-inline-flex align-items-center gap-2 fw-semibold small" style={{ color: "var(--color-indigo)" }}>
              <CalendarIcon /> Weekly Meetup
            </span>
            <span className={`badge ${isUpcoming ? "mvcr-badge-indigo" : "mvcr-badge-soft"}`}>
              {statusLabel}
            </span>
          </div>
        )}
        <div className="event-card__body">
          <div className="event-card__meta">
            <span className="event-card__meta-item">
              <CalendarIcon /> {event.date}
            </span>
            <span className="event-card__meta-item">
              <MapPinIcon /> {event.location}
            </span>
          </div>
          <h3 className="event-card__title">{event.title}</h3>
          <p className="event-card__desc">{event.description}</p>
          {(event.poster || (isUpcoming && event.registrationUrl) || (!isUpcoming && event.gallery?.length > 0)) && (
            <div className="event-card__footer">
              {isUpcoming && event.registrationUrl && (
                <a
                  href={event.registrationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-mvcr-primary btn-mvcr-sm"
                >
                  Register Now <ExternalLinkIcon />
                </a>
              )}
              {event.poster && (
                <button
                  type="button"
                  className="btn btn-mvcr-secondary btn-mvcr-sm"
                  onClick={() => onOpenPoster?.(event.poster, event.title)}
                >
                  View Full Poster
                </button>
              )}
              {!isUpcoming && event.gallery?.length > 0 && (
                <span className="text-muted small fw-semibold">{event.gallery.length} photos</span>
              )}
            </div>
          )}
        </div>
      </article>
    </div>
  );
}
