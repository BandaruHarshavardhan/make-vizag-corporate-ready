import React from "react";
import { Link } from "react-router-dom";
import { ExternalLinkIcon } from "./Icons.jsx";

export default function JoinBanner({ siteConfig }) {
  if (!siteConfig) return null;
  const { joinCta, links } = siteConfig;
  const hasForm = Boolean(links?.joinFormUrl);

  return (
    <div className="cta-banner">
      <div style={{ position: "relative", zIndex: 1 }}>
        <h2 className="cta-banner__title">{joinCta.heading}</h2>
        <p className="cta-banner__subtitle mb-0">{joinCta.supportingText}</p>
      </div>
      <div className="cta-banner__actions">
        {hasForm ? (
          <a href={links.joinFormUrl} target="_blank" rel="noopener noreferrer" className="btn btn--white">
            {joinCta.buttonLabel} <ExternalLinkIcon />
          </a>
        ) : (
          <span className="btn btn--ghost-light" style={{ cursor: "default", opacity: 0.9 }}>
            {joinCta.unavailableLabel}
          </span>
        )}
        <Link to={joinCta.secondaryHref || "/join"} className="btn btn--ghost-light">
          {joinCta.secondaryLabel}
        </Link>
      </div>
    </div>
  );
}
