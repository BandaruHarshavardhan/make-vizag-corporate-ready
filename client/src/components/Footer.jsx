import React from "react";
import { Link } from "react-router-dom";
import { InstagramIcon, LinkedInIcon, MailIcon } from "./Icons.jsx";

export default function Footer({ siteConfig }) {
  if (!siteConfig) return null;
  const { brand, links } = siteConfig;
  const hasInstagram = Boolean(links?.instagram);
  const hasLinkedin = Boolean(links?.linkedin);
  const hasEmail = Boolean(brand?.email);
  const hasJoinForm = Boolean(links?.joinFormUrl);
  const hasConnect = hasInstagram || hasLinkedin || hasEmail;

  return (
    <footer className="footer">
      <div className="container">
        <div className="row g-4 pb-5 border-bottom border-light border-opacity-25">
          <div className="col-lg-5 col-md-6">
            <Link to="/" className="brand-logo text-white">
              <span className="brand-logo__mark" style={{ background: "rgba(255,255,255,0.16)", boxShadow: "none" }}>
                M
              </span>
              <span className="brand-logo__text">
                <span className="text-white">{brand.shortName}</span>
                <span className="brand-logo__sub" style={{ color: "rgba(255,255,255,0.72)" }}>
                  {brand.fullName}
                </span>
              </span>
            </Link>
            <p className="footer__brand-desc">
              Empowering Vizag's students to develop the skills, confidence and professional mindset needed to thrive in the corporate world.
            </p>
            {hasConnect && (
              <div className="footer__socials">
                {hasInstagram && (
                  <a className="footer__social-btn" href={links.instagram} target="_blank" rel="noopener noreferrer" aria-label="MVCR on Instagram">
                    <InstagramIcon />
                  </a>
                )}
                {hasLinkedin && (
                  <a className="footer__social-btn" href={links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="MVCR on LinkedIn">
                    <LinkedInIcon />
                  </a>
                )}
                {hasEmail && (
                  <a className="footer__social-btn" href={`mailto:${brand.email}`} aria-label="Email MVCR">
                    <MailIcon />
                  </a>
                )}
              </div>
            )}
          </div>

          <div className="col-lg-2 col-md-6">
            <h3 className="footer__heading">Explore</h3>
            <ul className="footer__links">
              <li><Link className="footer__link" to="/">Home</Link></li>
              <li><Link className="footer__link" to="/about">About Us</Link></li>
              <li><Link className="footer__link" to="/team">Our Team</Link></li>
              <li><Link className="footer__link" to="/initiatives">Initiatives</Link></li>
            </ul>
          </div>

          <div className="col-lg-3 col-md-6">
            <h3 className="footer__heading">Community</h3>
            <ul className="footer__links">
              <li><Link className="footer__link" to="/events">Events</Link></li>
              <li><Link className="footer__link" to="/join">Join Our Community</Link></li>
              {hasJoinForm && (
                <li>
                  <a className="footer__link" href={links.joinFormUrl} target="_blank" rel="noopener noreferrer">
                    Join WhatsApp Community
                  </a>
                </li>
              )}
            </ul>
          </div>

          {hasConnect && (
            <div className="col-lg-2 col-md-6">
              <h3 className="footer__heading">Connect</h3>
              <ul className="footer__links">
                {hasEmail && (
                  <li>
                    <a className="footer__link" href={`mailto:${brand.email}`}>
                      <MailIcon /> {brand.email}
                    </a>
                  </li>
                )}
                {hasLinkedin && (
                  <li>
                    <a className="footer__link" href={links.linkedin} target="_blank" rel="noopener noreferrer">
                      <LinkedInIcon /> LinkedIn
                    </a>
                  </li>
                )}
                {hasInstagram && (
                  <li>
                    <a className="footer__link" href={links.instagram} target="_blank" rel="noopener noreferrer">
                      <InstagramIcon /> Instagram
                    </a>
                  </li>
                )}
              </ul>
            </div>
          )}
        </div>

        <div className="footer__bottom">
          <span>{brand.copyright}</span>
          <span>{brand.location}</span>
        </div>
      </div>
    </footer>
  );
}
