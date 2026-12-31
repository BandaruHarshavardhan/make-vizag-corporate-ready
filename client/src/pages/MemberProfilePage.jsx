import React, { useEffect, useState } from "react";
import { useParams, useLocation, Link } from "react-router-dom";
import { api } from "../api/client.js";
import { PortraitOrInitials } from "../components/TeamSection.jsx";
import Reveal from "../components/Reveal.jsx";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  LinkedInIcon,
  GithubIcon,
  InstagramIcon,
  MailIcon
} from "../components/Icons.jsx";

export default function MemberProfilePage({ team }) {
  const { id } = useParams();
  const location = useLocation();
  const backTo = location.state?.from || "/team";
  const backLabel = backTo === "/" ? "Back to Home" : "Meet the MVCR Team";
  const [member, setMember] = useState(() => (team || []).find((m) => m.id === id) || null);
  const [loading, setLoading] = useState(!member);
  const [openIndex, setOpenIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [skillQuery, setSkillQuery] = useState("");

  useEffect(() => {
    const found = (team || []).find((m) => m.id === id);
    if (found) {
      setMember(found);
      setLoading(false);
      return;
    }
    setLoading(true);
    api
      .getTeamMember(id)
      .then((data) => {
        setMember(data);
        setLoading(false);
      })
      .catch(() => {
        setMember(null);
        setLoading(false);
      });
  }, [id, team]);

  useEffect(() => {
    if (member) {
      document.title = `${member.name} · ${member.designation} | MVCR`;
    } else {
      document.title = "Team Member Profile · MVCR";
    }
  }, [member]);

  if (loading) {
    return (
      <section className="section" aria-busy="true">
        <div className="container placeholder-glow">
          <span className="placeholder col-6 mb-3" style={{ height: "42px" }}></span>
          <span className="placeholder col-12 rounded-4" style={{ height: "260px" }}></span>
        </div>
      </section>
    );
  }

  if (!member) {
    return (
      <section className="section">
        <div className="container">
          <div className="empty-state">
            <h3>Profile Not Available</h3>
            <p className="mb-4">
              {team?.length
                ? "The requested team member profile could not be found."
                : "Verified team member profiles have not been published yet."}
            </p>
            <Link to={backTo} className="btn btn-mvcr-primary">
              <ArrowLeftIcon /> {backLabel}
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const socialItems = [];
  if (member.socials?.linkedin) {
    socialItems.push({ label: "LinkedIn", href: member.socials.linkedin, icon: <LinkedInIcon />, external: true });
  }
  if (member.socials?.github) {
    socialItems.push({ label: "GitHub", href: member.socials.github, icon: <GithubIcon />, external: true });
  }
  if (member.socials?.instagram) {
    socialItems.push({ label: "Instagram", href: member.socials.instagram, icon: <InstagramIcon />, external: true });
  }
  if (member.socials?.email) {
    socialItems.push({ label: member.socials.email, href: `mailto:${member.socials.email}`, icon: <MailIcon />, external: false, isEmail: true });
  }

  const handleCopyEmail = (email) => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(email).then(() => {
        setCopiedEmail(true);
        setTimeout(() => setCopiedEmail(false), 2000);
      });
    }
  };

  return (
    <>
      <section className={`profile-hero ${member.isHead ? "profile-hero--featured" : ""}`}>
        <div className="container">
          <div className="mb-4 hero-anim-1">
            <Link to={backTo} className="btn btn-mvcr-secondary btn-mvcr-sm">
              <ArrowLeftIcon /> {backLabel}
            </Link>
          </div>
          <div className="row align-items-center g-4 g-lg-5">
            <div className="col-md-4 col-lg-3 hero-anim-2">
              <div className="profile-hero__portrait">
                <PortraitOrInitials member={member} />
              </div>
            </div>
            <div className="col-md-8 col-lg-9 hero-anim-3">
              {member.isHead ? (
                <span className="badge mvcr-badge-indigo mb-3">Community Head · Leadership</span>
              ) : (
                <span className="eyebrow">Core Team Profile</span>
              )}
              <h1 className="profile-hero__name">{member.name}</h1>
              <p className="profile-hero__designation">{member.designation}</p>
              {member.affiliation && <p className="profile-hero__affiliation">{member.affiliation}</p>}
              {member.tagline && <p className="profile-hero__tagline">{member.tagline}</p>}
              <div className="profile-hero__actions">
                {member.socials?.linkedin && (
                  <a
                    href={member.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-mvcr-primary"
                  >
                    <LinkedInIcon /> Connect on LinkedIn
                  </a>
                )}
                <Link to="/team" className="btn btn-mvcr-secondary">
                  Meet the MVCR Team
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="row g-4 align-items-start">
            <div className="col-lg-8">
              {member.isHead && member.vision && (
                <Reveal>
                  <div className="profile-block profile-block--vision">
                    <span className="badge mb-3" style={{ background: "rgba(255,255,255,0.16)", color: "var(--color-white)" }}>
                      Leadership Vision
                    </span>
                    <h2>Vision for MVCR</h2>
                    <p className="mb-0">{member.vision}</p>
                  </div>
                </Reveal>
              )}

              {member.aboutMe?.length > 0 && (
                <Reveal>
                  <div className="profile-block">
                    <h2>About Me</h2>
                    {member.aboutMe.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                  </div>
                </Reveal>
              )}

              {(member.roleAtMvcr?.summary || member.roleAtMvcr?.responsibilities?.length > 0) && (
                <Reveal delay={80}>
                  <div className="profile-block">
                    <h2>My Role at MVCR</h2>
                    {member.roleAtMvcr.summary && <p>{member.roleAtMvcr.summary}</p>}
                    {member.roleAtMvcr.responsibilities?.length > 0 && (
                      <div className="d-flex flex-column gap-2 mt-3">
                        {member.roleAtMvcr.responsibilities.map((item, idx) => {
                          const colonIdx = item.indexOf(":");
                          const title = colonIdx > 0 ? item.slice(0, colonIdx) : `Focus ${idx + 1}`;
                          const body = colonIdx > 0 ? item.slice(colonIdx + 1).trim() : item;
                          const isOpen = openIndex === idx;

                          return (
                            <div key={idx} className={`mvcr-accordion-item ${isOpen ? "is-open" : ""}`}>
                              <button
                                type="button"
                                className="mvcr-accordion-btn"
                                aria-expanded={isOpen}
                                onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                              >
                                <span>{title}</span>
                                <svg
                                  className="mvcr-accordion-chevron"
                                  width="18"
                                  height="18"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="2.2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                >
                                  <path d="m6 9 6 6 6-6" />
                                </svg>
                              </button>
                              {isOpen && <div className="mvcr-accordion-body">{body}</div>}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </Reveal>
              )}

              {member.contributions?.length > 0 && (
                <Reveal delay={120}>
                  <div className="profile-block">
                    <h2>My Contributions</h2>
                    <div className="row g-3">
                      {member.contributions.map((c) => (
                        <div className="col-md-6" key={c.title}>
                          <div className="contribution-card h-100">
                            <div className="contribution-card__type">{c.type}</div>
                            <div className="contribution-card__title">{c.title}</div>
                            <div className="contribution-card__desc">{c.description}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </Reveal>
              )}
            </div>

            <aside className="col-lg-4">
              {member.skills?.length > 0 && (
                <Reveal>
                  <div className="profile-block">
                    <div className="d-flex align-items-center justify-content-between gap-2 mb-3">
                      <h2 className="mb-0">Skills &amp; Interests</h2>
                      <span className="badge mvcr-badge-soft">{member.skills.length}</span>
                    </div>
                    <input
                      type="search"
                      className="skill-search-input mb-3"
                      placeholder="Filter skills..."
                      aria-label="Filter skills"
                      value={skillQuery}
                      onChange={(e) => setSkillQuery(e.target.value)}
                    />
                    <div className="d-flex flex-wrap gap-2">
                      {member.skills
                        .filter((s) => s.toLowerCase().includes(skillQuery.trim().toLowerCase()))
                        .map((s) => (
                          <span className="badge mvcr-badge-soft" key={s}>
                            {s}
                          </span>
                        ))}
                    </div>
                  </div>
                </Reveal>
              )}

              {socialItems.length > 0 && (
                <Reveal delay={80}>
                  <div className="profile-block">
                    <h2>Connect</h2>
                    <div className="connect-links">
                      {socialItems.map((s) => (
                        <div key={s.label} className="d-flex flex-column gap-1">
                          <a
                            className="connect-link"
                            href={s.href}
                            target={s.external ? "_blank" : undefined}
                            rel={s.external ? "noopener noreferrer" : undefined}
                          >
                            <span className="d-inline-flex align-items-center gap-2 text-truncate">
                              {s.icon} {s.label}
                            </span>
                            <ArrowRightIcon />
                          </a>
                          {s.isEmail && (
                            <div className="d-flex align-items-center justify-content-between pt-1">
                              <button
                                type="button"
                                className="btn btn-mvcr-secondary btn-mvcr-sm"
                                style={{ minHeight: "44px" }}
                                onClick={() => handleCopyEmail(s.label)}
                              >
                                Copy email address
                              </button>
                              {copiedEmail && <span className="copy-toast-badge">Copied!</span>}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </Reveal>
              )}

              <Reveal delay={120}>
                <div className="profile-block" style={{ background: "var(--color-offwhite)" }}>
                  <h2>Explore More</h2>
                  <p className="small">Return to the MVCR team directory.</p>
                  <Link to="/team" className="btn btn-mvcr-primary w-100 mt-2">
                    <ArrowLeftIcon /> Meet the MVCR Team
                  </Link>
                </div>
              </Reveal>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
