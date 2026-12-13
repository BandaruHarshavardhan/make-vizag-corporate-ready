/**
 * ============================================================================
 * MVCR REUSABLE UI COMPONENTS (Bootstrap 5.3 Enhanced)
 * Shared navbar (with Offcanvas mobile drawer), footer, cards, and poster modal.
 * ============================================================================
 */
window.MVCR = window.MVCR || {};

window.MVCR.icons = {
  briefcase: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/><path d="M2 12h20"/></svg>`,
  users: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  sparkles: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>`,
  compass: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>`,
  arrowRight: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`,
  arrowLeft: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></svg>`,
  calendar: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/></svg>`,
  mapPin: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`,
  linkedin: `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>`,
  instagram: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>`,
  github: `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z"/></svg>`,
  mail: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`,
  menu: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/></svg>`,
  externalLink: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`
};

window.MVCR.getInitials = function (name) {
  if (!name) return "MV";
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join("");
};

window.MVCR.renderNavbar = function (activePage) {
  const navItems = [
    { key: "home", label: "Home", href: "index.html" },
    { key: "about", label: "About", href: "about.html" },
    { key: "team", label: "Our Team", href: "team.html" },
    { key: "initiatives", label: "Initiatives", href: "initiatives.html" },
    { key: "events", label: "Events", href: "events.html" },
    { key: "join", label: "Join Us", href: "join.html" }
  ];

  const desktopLinks = navItems
    .map(
      (item) =>
        `<li class="nav-item"><a class="nav-link ${activePage === item.key ? "active" : ""}" href="${item.href}">${item.label}</a></li>`
    )
    .join("");

  const mobileLinks = navItems
    .map(
      (item) =>
        `<a class="nav-link ${activePage === item.key ? "active" : ""}" href="${item.href}">${item.label}</a>`
    )
    .join("");

  const headerEl = document.getElementById("site-header");
  if (!headerEl) return;

  headerEl.innerHTML = `
    <a href="#main-content" class="skip-link">Skip to content</a>
    <nav class="navbar navbar-expand-lg sticky-top mvcr-navbar" id="navbar" aria-label="Primary Navigation">
      <div class="container">
        <a href="index.html" class="navbar-brand brand-logo m-0" aria-label="Make Vizag Corporate Ready Home">
          <span class="brand-logo__mark">M</span>
          <span class="brand-logo__text">
            <span>MVCR</span>
            <span class="brand-logo__sub">Make Vizag Corporate Ready</span>
          </span>
        </a>

        <button class="navbar-toggler border-0 shadow-none p-2" type="button" data-bs-toggle="offcanvas" data-bs-target="#mvcrOffcanvas" aria-controls="mvcrOffcanvas" aria-label="Toggle navigation">
          <span style="color: var(--color-indigo);">${window.MVCR.icons.menu}</span>
        </button>

        <div class="collapse navbar-collapse">
          <ul class="navbar-nav mx-auto mb-2 mb-lg-0 gap-1">
            ${desktopLinks}
          </ul>
          <div class="d-flex align-items-center">
            <a href="join.html" class="btn btn-mvcr-primary btn-mvcr-sm">Join Us</a>
          </div>
        </div>
      </div>
    </nav>

    <div class="offcanvas offcanvas-end mvcr-offcanvas" tabindex="-1" id="mvcrOffcanvas" aria-labelledby="mvcrOffcanvasLabel">
      <div class="offcanvas-header border-bottom">
        <div class="brand-logo" id="mvcrOffcanvasLabel">
          <span class="brand-logo__mark">M</span>
          <span class="brand-logo__text">
            <span>MVCR</span>
            <span class="brand-logo__sub">Make Vizag Corporate Ready</span>
          </span>
        </div>
        <button type="button" class="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
      </div>
      <div class="offcanvas-body d-flex flex-column gap-2 p-4">
        ${mobileLinks}
        <a href="join.html" class="btn btn-mvcr-primary mt-3 w-100">Join Our Community</a>
      </div>
    </div>
  `;
};

window.MVCR.renderFooter = function () {
  const cfg = window.MVCR_DATA.siteConfig;
  const footerEl = document.getElementById("site-footer");
  if (!footerEl) return;

  const hasInstagram = Boolean(cfg.links?.instagram);
  const hasLinkedin = Boolean(cfg.links?.linkedin);
  const hasEmail = Boolean(cfg.brand?.email);
  const hasJoinForm = Boolean(cfg.links?.joinFormUrl);

  const socialButtons = [
    hasInstagram
      ? `<a class="footer__social-btn" href="${cfg.links.instagram}" target="_blank" rel="noopener noreferrer" aria-label="MVCR on Instagram">${window.MVCR.icons.instagram}</a>`
      : "",
    hasLinkedin
      ? `<a class="footer__social-btn" href="${cfg.links.linkedin}" target="_blank" rel="noopener noreferrer" aria-label="MVCR on LinkedIn">${window.MVCR.icons.linkedin}</a>`
      : "",
    hasEmail
      ? `<a class="footer__social-btn" href="mailto:${cfg.brand.email}" aria-label="Email MVCR">${window.MVCR.icons.mail}</a>`
      : ""
  ]
    .filter(Boolean)
    .join("");

  const connectLinks = [
    hasEmail
      ? `<li><a class="footer__link" href="mailto:${cfg.brand.email}">${window.MVCR.icons.mail} ${cfg.brand.email}</a></li>`
      : "",
    hasLinkedin
      ? `<li><a class="footer__link" href="${cfg.links.linkedin}" target="_blank" rel="noopener noreferrer">${window.MVCR.icons.linkedin} LinkedIn</a></li>`
      : "",
    hasInstagram
      ? `<li><a class="footer__link" href="${cfg.links.instagram}" target="_blank" rel="noopener noreferrer">${window.MVCR.icons.instagram} Instagram</a></li>`
      : ""
  ]
    .filter(Boolean)
    .join("");

  footerEl.innerHTML = `
    <footer class="footer">
      <div class="container">
        <div class="row g-4 pb-5 border-bottom border-light border-opacity-25">
          <div class="col-lg-5 col-md-6">
            <a href="index.html" class="brand-logo text-white">
              <span class="brand-logo__mark" style="background: rgba(255,255,255,0.16); box-shadow: none;">M</span>
              <span class="brand-logo__text">
                <span class="text-white">${cfg.brand.shortName}</span>
                <span class="brand-logo__sub" style="color: rgba(255,255,255,0.72);">${cfg.brand.fullName}</span>
              </span>
            </a>
            <p class="footer__brand-desc">
              Empowering Vizag's students to develop the skills, confidence and professional mindset needed to thrive in the corporate world.
            </p>
            ${socialButtons ? `<div class="footer__socials">${socialButtons}</div>` : ""}
          </div>

          <div class="col-lg-2 col-md-6">
            <h3 class="footer__heading">Explore</h3>
            <ul class="footer__links">
              <li><a class="footer__link" href="index.html">Home</a></li>
              <li><a class="footer__link" href="about.html">About Us</a></li>
              <li><a class="footer__link" href="team.html">Our Team</a></li>
              <li><a class="footer__link" href="initiatives.html">Initiatives</a></li>
            </ul>
          </div>

          <div class="col-lg-3 col-md-6">
            <h3 class="footer__heading">Community</h3>
            <ul class="footer__links">
              <li><a class="footer__link" href="events.html">Events</a></li>
              <li><a class="footer__link" href="join.html">Join Our Community</a></li>
              ${hasJoinForm ? `<li><a class="footer__link" href="${cfg.links.joinFormUrl}" target="_blank" rel="noopener noreferrer">Join WhatsApp Community</a></li>` : ""}
            </ul>
          </div>

          ${
            connectLinks
              ? `
            <div class="col-lg-2 col-md-6">
              <h3 class="footer__heading">Connect</h3>
              <ul class="footer__links">${connectLinks}</ul>
            </div>
          `
              : ""
          }
        </div>

        <div class="footer__bottom">
          <span>${cfg.brand.copyright}</span>
          <span>${cfg.brand.location}</span>
        </div>
      </div>
    </footer>
  `;
};

window.MVCR.renderPortraitOrInitials = function (member) {
  if (member.photo) {
    return `<img src="${member.photo}" alt="${member.name}, ${member.designation}" loading="lazy" />`;
  }
  return `
    <div style="width:100%; height:100%; display:grid; place-items:center; background: linear-gradient(135deg, var(--color-lilac-25), var(--color-amethyst-15)); color: var(--color-indigo); font-family: var(--font-display); font-size: 2.5rem; font-weight: 800;">
      ${window.MVCR.getInitials(member.name)}
    </div>
  `;
};

window.MVCR.renderTeamSection = function (containerId) {
  const container = document.getElementById(containerId);
  if (!container) return false;
  const team = window.MVCR_DATA.team || [];

  if (!team.length) {
    container.innerHTML = `
      <div class="empty-state" data-reveal>
        <h3>Team Profiles Coming Soon</h3>
        <p class="mb-0">Verified leadership and core team member profiles will be featured here once finalized.</p>
      </div>
    `;
    return false;
  }

  const head = team.find((m) => m.isHead);
  const members = team.filter((m) => !m.isHead);

  let html = "";

  if (head) {
    const linkedinBtn = head.socials?.linkedin
      ? `<a class="btn btn-mvcr-secondary btn-mvcr-sm" href="${head.socials.linkedin}" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation();">${window.MVCR.icons.linkedin} LinkedIn</a>`
      : "";

    html += `
      <article class="team-featured" data-reveal onclick="window.location.href='member.html?id=${encodeURIComponent(head.id)}'" role="link" tabindex="0" aria-label="View profile of ${head.name}">
        <div class="team-featured__media">
          ${window.MVCR.renderPortraitOrInitials(head)}
        </div>
        <div>
          <span class="badge mvcr-badge-indigo mb-3">Featured Leadership</span>
          <h3 class="team-featured__name">${head.name}</h3>
          <p class="team-featured__role">${head.designation}</p>
          <p class="team-featured__bio">${head.shortIntro || ""}</p>
          <div class="team-featured__actions">
            <a href="member.html?id=${encodeURIComponent(head.id)}" class="btn btn-mvcr-primary btn-mvcr-sm" onclick="event.stopPropagation();">
              View Profile ${window.MVCR.icons.arrowRight}
            </a>
            ${linkedinBtn}
          </div>
        </div>
      </article>
    `;
  }

  if (members.length) {
    html += `<div class="row g-4">`;
    members.forEach((member) => {
      const linkedinIcon = member.socials?.linkedin
        ? `<a class="icon-link" href="${member.socials.linkedin}" target="_blank" rel="noopener noreferrer" aria-label="${member.name} on LinkedIn" onclick="event.stopPropagation();">${window.MVCR.icons.linkedin}</a>`
        : "";

      html += `
        <div class="col-md-6 col-lg-4">
          <article class="card mvcr-card h-100 team-card" data-reveal onclick="window.location.href='member.html?id=${encodeURIComponent(member.id)}'" role="link" tabindex="0" aria-label="View profile of ${member.name}">
            <div class="team-card__media">
              ${window.MVCR.renderPortraitOrInitials(member)}
            </div>
            <div class="team-card__body">
              <h3 class="team-card__name">${member.name}</h3>
              <p class="team-card__role">${member.designation}</p>
              <p class="team-card__bio">${member.shortIntro || ""}</p>
              <div class="team-card__footer">
                <span>View Profile ${window.MVCR.icons.arrowRight}</span>
                ${linkedinIcon}
              </div>
            </div>
          </article>
        </div>
      `;
    });
    html += `</div>`;
  }

  container.innerHTML = html;
  return true;
};

window.MVCR.renderInitiativeCard = function (item) {
  const mediaHtml = item.image
    ? `
      <div class="initiative-card__media">
        <img src="${item.image}" alt="${item.title}" loading="lazy" />
        <span class="initiative-card__cat">${item.category}</span>
      </div>
    `
    : `<div class="px-4 pt-4"><span class="badge mvcr-badge-soft">${item.category}</span></div>`;

  return `
    <div class="col-md-6 col-lg-4">
      <article class="card mvcr-card h-100 initiative-card" data-reveal>
        ${mediaHtml}
        <div class="initiative-card__body">
          <h3 class="initiative-card__title">${item.title}</h3>
          <p class="initiative-card__desc">${item.description}</p>
          ${item.linkHref ? `<a class="initiative-card__link" href="${item.linkHref}">${item.linkLabel || "Learn More"} ${window.MVCR.icons.arrowRight}</a>` : ""}
        </div>
      </article>
    </div>
  `;
};

window.MVCR.ensurePosterModal = function () {
  if (document.getElementById("eventPosterModal")) return;
  const modalHtml = `
    <div class="modal fade" id="eventPosterModal" tabindex="-1" aria-labelledby="eventPosterModalLabel" aria-hidden="true">
      <div class="modal-dialog modal-dialog-centered modal-lg">
        <div class="modal-content border-0 shadow-lg overflow-hidden" style="border-radius: var(--radius-lg);">
          <div class="modal-header border-bottom">
            <h5 class="modal-title fw-bold" id="eventPosterModalLabel">Event Poster</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <div class="modal-body p-0 bg-light text-center">
            <img id="eventPosterModalImg" src="" alt="" class="img-fluid w-100" style="max-height: 80vh; object-fit: contain;" />
          </div>
        </div>
      </div>
    </div>
  `;
  document.body.insertAdjacentHTML("beforeend", modalHtml);
};

window.MVCR.openPosterModal = function (src, title) {
  window.MVCR.ensurePosterModal();
  const img = document.getElementById("eventPosterModalImg");
  const label = document.getElementById("eventPosterModalLabel");
  if (img) {
    img.src = src;
    img.alt = title || "Event Poster";
  }
  if (label) label.textContent = title || "Event Poster";
  if (window.bootstrap?.Modal) {
    const modal = window.bootstrap.Modal.getOrCreateInstance(document.getElementById("eventPosterModal"));
    modal.show();
  }
};

window.MVCR.renderEventCard = function (ev) {
  const isUpcoming = ev.status === "upcoming";
  const statusLabel = isUpcoming ? "Upcoming" : "Past Event";
  const statusClass = isUpcoming ? "event-card__status--upcoming" : "event-card__status--past";

  const mediaHtml = ev.poster
    ? `
      <div class="event-card__media poster-zoom-wrap" onclick="window.MVCR.openPosterModal('${ev.poster}', '${ev.title.replace(/'/g, "\\'")}')">
        <img src="${ev.poster}" alt="${ev.title}" loading="lazy" />
        <span class="event-card__status ${statusClass}">${statusLabel}</span>
        <span class="poster-zoom-badge">View Poster</span>
      </div>
    `
    : `<div class="px-4 pt-4 d-flex justify-content-end"><span class="badge ${isUpcoming ? "mvcr-badge-indigo" : "mvcr-badge-soft"}">${statusLabel}</span></div>`;

  const actionHtml = isUpcoming && ev.registrationUrl
    ? `<a href="${ev.registrationUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-mvcr-primary btn-mvcr-sm">Register Now ${window.MVCR.icons.externalLink}</a>`
    : "";

  const galleryHtml = !isUpcoming && ev.gallery && ev.gallery.length
    ? `<span class="text-muted small fw-semibold">${ev.gallery.length} photos</span>`
    : "";

  return `
    <div class="col-md-6 col-lg-6">
      <article class="card mvcr-card h-100 event-card" data-reveal>
        ${mediaHtml}
        <div class="event-card__body">
          <div class="event-card__meta">
            <span class="event-card__meta-item">${window.MVCR.icons.calendar} ${ev.date}</span>
            <span class="event-card__meta-item">${window.MVCR.icons.mapPin} ${ev.location}</span>
          </div>
          <h3 class="event-card__title">${ev.title}</h3>
          <p class="event-card__desc">${ev.description}</p>
          ${actionHtml || galleryHtml ? `<div class="event-card__footer">${actionHtml}${galleryHtml}</div>` : ""}
        </div>
      </article>
    </div>
  `;
};

window.MVCR.renderJoinBanner = function (containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  const cfg = window.MVCR_DATA.siteConfig;
  const cta = cfg.joinCta;
  const hasForm = Boolean(cfg.links?.joinFormUrl);

  const primaryBtn = hasForm
    ? `<a href="${cfg.links.joinFormUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--white">${cta.buttonLabel} ${window.MVCR.icons.externalLink}</a>`
    : `<span class="btn btn--ghost-light" style="cursor: default; opacity: 0.9;">${cta.unavailableLabel}</span>`;

  container.innerHTML = `
    <div class="cta-banner" data-reveal>
      <div style="position: relative; z-index: 1;">
        <h2 class="cta-banner__title">${cta.heading}</h2>
        <p class="cta-banner__subtitle mb-0">${cta.supportingText}</p>
      </div>
      <div class="cta-banner__actions">
        ${primaryBtn}
        <a href="${cta.secondaryHref}" class="btn btn--ghost-light">
          ${cta.secondaryLabel}
        </a>
      </div>
    </div>
  `;
};
