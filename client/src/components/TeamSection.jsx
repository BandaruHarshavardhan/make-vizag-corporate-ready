import React from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { ArrowRightIcon, LinkedInIcon } from "./Icons.jsx";

function getInitials(name) {
  if (!name) return "MV";
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join("");
}

export function PortraitOrInitials({ member }) {
  if (member.photo) {
    return <img src={member.photo} alt={`${member.name}, ${member.designation}`} loading="lazy" />;
  }
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "grid",
        placeItems: "center",
        background: "linear-gradient(135deg, var(--color-lilac-25), var(--color-amethyst-15))",
        color: "var(--color-indigo)",
        fontFamily: "var(--font-display)",
        fontSize: "2.5rem",
        fontWeight: 800
      }}
    >
      {getInitials(member.name)}
    </div>
  );
}

export default function TeamSection({ team }) {
  const navigate = useNavigate();
  const location = useLocation();
  const openProfile = (memberId) => navigate(`/team/${memberId}`, { state: { from: location.pathname } });

  if (!team || !team.length) {
    return (
      <div className="empty-state">
        <h3>Team Profiles Coming Soon</h3>
        <p className="mb-0">Verified leadership and core team member profiles will be featured here once finalized.</p>
      </div>
    );
  }

  const head = team.find((m) => m.isHead);
  const members = team.filter((m) => !m.isHead);

  return (
    <>
      {head && (
        <article
          className="team-featured"
          onClick={() => openProfile(head.id)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              openProfile(head.id);
            }
          }}
          role="link"
          tabIndex={0}
          aria-label={`View profile of ${head.name}`}
        >
          <div className="team-featured__media">
            <PortraitOrInitials member={head} />
          </div>
          <div>
            <span className="badge mvcr-badge-indigo mb-3">Featured Leadership</span>
            <h3 className="team-featured__name">{head.name}</h3>
            <p className="team-featured__role">{head.designation}</p>
            <p className="team-featured__bio">{head.shortIntro || ""}</p>
            <div className="team-featured__actions">
              <Link
                to={`/team/${head.id}`}
                state={{ from: location.pathname }}
                className="btn btn-mvcr-primary btn-mvcr-sm"
                onClick={(e) => e.stopPropagation()}
              >
                View Profile <ArrowRightIcon />
              </Link>
              {head.socials?.linkedin && (
                <a
                  className="btn btn-mvcr-secondary btn-mvcr-sm"
                  href={head.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                >
                  <LinkedInIcon /> LinkedIn
                </a>
              )}
            </div>
          </div>
        </article>
      )}

      {members.length > 0 && (
        <div className="row g-4">
          {members.map((member) => (
            <div className="col-md-6 col-lg-4" key={member.id}>
              <article
                className="card mvcr-card h-100 team-card"
                onClick={() => openProfile(member.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    openProfile(member.id);
                  }
                }}
                role="link"
                tabIndex={0}
                aria-label={`View profile of ${member.name}`}
              >
                <div className="team-card__media">
                  <PortraitOrInitials member={member} />
                </div>
                <div className="team-card__body">
                  <h3 className="team-card__name">{member.name}</h3>
                  <p className="team-card__role">{member.designation}</p>
                  <p className="team-card__bio">{member.shortIntro || ""}</p>
                  <div className="team-card__footer">
                    <span>
                      View Profile <ArrowRightIcon />
                    </span>
                    {member.socials?.linkedin && (
                      <a
                        className="icon-link"
                        href={member.socials.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${member.name} on LinkedIn`}
                        onClick={(e) => e.stopPropagation()}
                      >
                        <LinkedInIcon />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
