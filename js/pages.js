/**
 * ============================================================================
 * MVCR PAGE CONTROLLERS (Bootstrap 5.3 Grid & Components)
 * Strictly data-driven rendering: unavailable sections or empty datasets
 * are cleanly hidden or replaced with neutral empty states.
 * ============================================================================
 */
window.MVCR = window.MVCR || {};

window.MVCR.initHomePage = function () {
  const cfg = window.MVCR_DATA.siteConfig;
  const team = window.MVCR_DATA.team || [];
  const initiatives = window.MVCR_DATA.initiatives || [];
  const events = window.MVCR_DATA.events || [];

  // 1. Hero
  const heroEl = document.getElementById("hero-section");
  if (heroEl) {
    const h = cfg.hero;
    heroEl.innerHTML = `
      <div class="container">
        <div class="row align-items-center g-5">
          <div class="col-lg-6" data-reveal>
            <span class="hero__eyebrow">${h.eyebrow}</span>
            <h1 class="hero__title">
              Your Potential. <span class="hero__title-accent">Your Skills.</span> Your Future.
            </h1>
            <p class="hero__subtitle">${h.supportingText}</p>
            <div class="hero__actions">
              <a href="${h.primaryCta.href}" class="btn btn-mvcr-primary">
                ${h.primaryCta.label} ${window.MVCR.icons.arrowRight}
              </a>
              <a href="${h.secondaryCta.href}" class="btn btn-mvcr-secondary">
                ${h.secondaryCta.label}
              </a>
            </div>
            <div class="hero__pillars">
              ${h.pillars
                .map(
                  (p) =>
                    `<div class="hero__pillar"><span class="hero__pillar-dot"></span><span>${p}</span></div>`
                )
                .join("")}
            </div>
          </div>
          <div class="col-lg-6 hero__visual" data-reveal>
            <div class="hero__image-frame">
              <img src="${h.image}" alt="${h.imageAlt}" />
            </div>
            <div class="hero__float-card">
              <div class="hero__float-icon">${window.MVCR.icons.sparkles}</div>
              <div>
                <div class="hero__float-title">${h.floatingCard.title}</div>
                <div class="hero__float-sub">${h.floatingCard.subtitle}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // 2. About Preview
  const aboutEl = document.getElementById("about-preview");
  if (aboutEl) {
    const a = cfg.aboutPreview;
    const highlightsHtml = a.highlights && a.highlights.length
      ? `
        <div class="row g-3 mb-4">
          ${a.highlights
            .map(
              (item) => `
            <div class="col-sm-6">
              <div class="about__highlight-item h-100">
                <strong>${item.title}</strong>
                <span>${item.text}</span>
              </div>
            </div>
          `
            )
            .join("")}
        </div>
      `
      : "";

    aboutEl.innerHTML = `
      <div class="container">
        <div class="row align-items-center g-5">
          <div class="col-lg-6" data-reveal>
            <div class="about__media">
              <img src="${a.image}" alt="${a.imageAlt}" loading="lazy" />
              <span class="about__accent-box">${a.badge}</span>
            </div>
          </div>
          <div class="col-lg-6" data-reveal>
            <span class="eyebrow">${a.eyebrow}</span>
            <h2 class="section-title">${a.heading}</h2>
            <p class="about__text">${a.description}</p>
            ${highlightsHtml}
            <a href="${a.ctaHref}" class="btn btn-mvcr-secondary">
              ${a.ctaLabel} ${window.MVCR.icons.arrowRight}
            </a>
          </div>
        </div>
      </div>
    `;
  }

  // 3. Focus Areas
  const focusEl = document.getElementById("focus-areas-grid");
  if (focusEl) {
    focusEl.className = "row g-4";
    focusEl.innerHTML = cfg.focusAreas.items
      .map(
        (item) => `
      <div class="col-md-6 col-lg-3">
        <article class="card mvcr-card h-100 focus-card" data-reveal>
          <div class="focus-card__icon">${window.MVCR.icons[item.icon] || window.MVCR.icons.sparkles}</div>
          <h3 class="focus-card__title">${item.title}</h3>
          <p class="focus-card__desc mb-0">${item.description}</p>
        </article>
      </div>
    `
      )
      .join("");
  }

  // 4. Our Team
  const teamSection = document.getElementById("team");
  if (teamSection) {
    if (!team.length) {
      teamSection.style.display = "none";
    } else {
      window.MVCR.renderTeamSection("home-team-container");
    }
  }

  // 5. Initiatives
  const initiativesSection = document.getElementById("initiatives");
  const initEl = document.getElementById("home-initiatives-grid");
  if (initiativesSection && initEl) {
    if (!initiatives.length) {
      initiativesSection.style.display = "none";
    } else {
      initEl.className = "row g-4";
      initEl.innerHTML = initiatives.map(window.MVCR.renderInitiativeCard).join("");
    }
  }

  // 6. Community Impact
  const impactSection = document.getElementById("impact");
  if (impactSection) {
    if (!cfg.impact || !cfg.impact.enabled || !cfg.impact.metrics?.length) {
      impactSection.style.display = "none";
    } else {
      impactSection.innerHTML = `
        <div class="container">
          <div class="section-header section-header--center" data-reveal>
            <span class="eyebrow">${cfg.impact.eyebrow}</span>
            <h2 class="section-title">${cfg.impact.heading}</h2>
            ${cfg.impact.subtitle ? `<p class="section-subtitle">${cfg.impact.subtitle}</p>` : ""}
          </div>
          <div class="row g-4">
            ${cfg.impact.metrics
              .map(
                (m) => `
              <div class="col-6 col-lg-3">
                <div class="impact-card h-100" data-reveal>
                  <div class="impact-card__value">${m.value}${m.suffix || ""}</div>
                  <div class="impact-card__label">${m.label}</div>
                </div>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      `;
    }
  }

  // 7. Events
  const eventsEl = document.getElementById("home-events-grid");
  const eventsSubEl = document.getElementById("home-events-subtitle");
  const eventsCtaEl = document.getElementById("home-events-cta");
  if (eventsEl) {
    const upcoming = events.filter((e) => e.status === "upcoming");
    const past = events.filter((e) => e.status === "past");
    const displayList = upcoming.length ? upcoming : past.slice(0, 3);

    if (displayList.length) {
      if (!upcoming.length && eventsSubEl) {
        eventsSubEl.textContent = "Recent highlights and sessions from the MVCR community.";
      }
      eventsEl.className = "row g-4";
      eventsEl.innerHTML = displayList.map(window.MVCR.renderEventCard).join("");
    } else {
      eventsEl.className = "";
      eventsEl.innerHTML = `
        <div class="empty-state" data-reveal>
          <h3>Events and community activities will be featured here.</h3>
          <p class="mb-0 mt-2">Check back for upcoming sessions and announcements.</p>
        </div>
      `;
      if (eventsCtaEl) eventsCtaEl.style.display = "none";
    }
  }

  // 8. Join CTA
  window.MVCR.renderJoinBanner("home-join-banner");
};

window.MVCR.initAboutPage = function () {
  const aboutData = window.MVCR_DATA.siteConfig.aboutPage;

  const cardsSection = document.getElementById("about-cards-section");
  const cardsEl = document.getElementById("about-editorial-grid");
  if (cardsSection && cardsEl) {
    if (!aboutData.cards || !aboutData.cards.length) {
      cardsSection.style.display = "none";
    } else {
      cardsEl.className = "row g-4";
      cardsEl.innerHTML = aboutData.cards
        .map(
          (c) => `
        <div class="col-md-6 col-lg-12">
          <article class="editorial-card ${c.tinted ? "editorial-card--tinted" : ""}" data-reveal>
            <h2>${c.title}</h2>
            <p class="mb-0">${c.content}</p>
          </article>
        </div>
      `
        )
        .join("");
    }
  }

  const approachSection = document.getElementById("about-approach-section");
  const approachEl = document.getElementById("about-approach-grid");
  if (approachSection && approachEl) {
    if (!aboutData.approach?.steps || !aboutData.approach.steps.length) {
      approachSection.style.display = "none";
    } else {
      approachEl.className = "row g-4";
      approachEl.innerHTML = aboutData.approach.steps
        .map(
          (step, idx) => `
        <div class="col-md-4">
          <article class="card mvcr-card h-100 focus-card" data-reveal>
            <span class="badge mvcr-badge-soft align-self-start">0${idx + 1}</span>
            <h3 class="focus-card__title">${step.title}</h3>
            <p class="focus-card__desc mb-0">${step.description}</p>
          </article>
        </div>
      `
        )
        .join("");
    }
  }

  window.MVCR.renderJoinBanner("about-join-banner");
};

window.MVCR.initTeamPage = function () {
  window.MVCR.renderTeamSection("team-page-container");
  window.MVCR.renderJoinBanner("team-join-banner");
};

window.MVCR.initMemberPage = function () {
  const params = new URLSearchParams(window.location.search);
  const memberId = params.get("id");
  const team = window.MVCR_DATA.team || [];
  const member = memberId ? team.find((m) => m.id === memberId) : null;
  const root = document.getElementById("member-profile-root");
  if (!root) return;

  if (!member) {
    document.title = "Team Member Profile · MVCR";
    root.innerHTML = `
      <section class="section">
        <div class="container">
          <div class="empty-state">
            <h3>Profile Not Available</h3>
            <p class="mb-4">
              ${team.length ? "The requested team member profile could not be found." : "Verified team member profiles have not been published yet."}
            </p>
            <a href="team.html" class="btn btn-mvcr-primary">${window.MVCR.icons.arrowLeft} Meet the MVCR Team</a>
          </div>
        </div>
      </section>
    `;
    return;
  }

  document.title = `${member.name} · ${member.designation} | MVCR`;

  const socialItems = [];
  if (member.socials?.linkedin) {
    socialItems.push({ label: "LinkedIn", href: member.socials.linkedin, icon: window.MVCR.icons.linkedin, external: true });
  }
  if (member.socials?.github) {
    socialItems.push({ label: "GitHub", href: member.socials.github, icon: window.MVCR.icons.github, external: true });
  }
  if (member.socials?.instagram) {
    socialItems.push({ label: "Instagram", href: member.socials.instagram, icon: window.MVCR.icons.instagram, external: true });
  }
  if (member.socials?.email) {
    socialItems.push({ label: member.socials.email, href: `mailto:${member.socials.email}`, icon: window.MVCR.icons.mail, external: false });
  }

  const linkedinHeroBtn = member.socials?.linkedin
    ? `<a href="${member.socials.linkedin}" target="_blank" rel="noopener noreferrer" class="btn btn-mvcr-primary">${window.MVCR.icons.linkedin} Connect on LinkedIn</a>`
    : "";

  const visionHtml = member.isHead && member.vision
    ? `
      <div class="profile-block profile-block--vision" data-reveal>
        <span class="badge mb-3" style="background: rgba(255,255,255,0.16); color: #fff;">Leadership Vision</span>
        <h2>Vision for MVCR</h2>
        <p class="mb-0">${member.vision}</p>
      </div>
    `
    : "";

  const aboutHtml = member.aboutMe && member.aboutMe.length
    ? `
      <div class="profile-block" data-reveal>
        <h2>About Me</h2>
        ${member.aboutMe.map((p) => `<p>${p}</p>`).join("")}
      </div>
    `
    : "";

  const roleHtml = member.roleAtMvcr && (member.roleAtMvcr.summary || member.roleAtMvcr.responsibilities?.length)
    ? `
      <div class="profile-block" data-reveal>
        <h2>My Role at MVCR</h2>
        ${member.roleAtMvcr.summary ? `<p>${member.roleAtMvcr.summary}</p>` : ""}
        ${
          member.roleAtMvcr.responsibilities?.length
            ? `<ul class="profile-list">${member.roleAtMvcr.responsibilities.map((r) => `<li>${r}</li>`).join("")}</ul>`
            : ""
        }
      </div>
    `
    : "";

  const contributionsHtml = member.contributions && member.contributions.length
    ? `
      <div class="profile-block" data-reveal>
        <h2>My Contributions</h2>
        <div class="row g-3">
          ${member.contributions
            .map(
              (c) => `
            <div class="col-md-6">
              <div class="contribution-card h-100">
                <div class="contribution-card__type">${c.type}</div>
                <div class="contribution-card__title">${c.title}</div>
                <div class="contribution-card__desc">${c.description}</div>
              </div>
            </div>
          `
            )
            .join("")}
        </div>
      </div>
    `
    : "";

  const skillsHtml = member.skills && member.skills.length
    ? `
      <div class="profile-block" data-reveal>
        <h2>Skills &amp; Interests</h2>
        <div class="d-flex flex-wrap gap-2">
          ${member.skills.map((s) => `<span class="badge mvcr-badge-soft">${s}</span>`).join("")}
        </div>
      </div>
    `
    : "";

  root.innerHTML = `
    <section class="profile-hero ${member.isHead ? "profile-hero--featured" : ""}">
      <div class="container">
        <div class="mb-4">
          <a href="team.html" class="btn btn-mvcr-secondary btn-mvcr-sm">
            ${window.MVCR.icons.arrowLeft} Meet the MVCR Team
          </a>
        </div>
        <div class="row align-items-center g-4 g-lg-5">
          <div class="col-md-4 col-lg-3">
            <div class="profile-hero__portrait">
              ${window.MVCR.renderPortraitOrInitials(member)}
            </div>
          </div>
          <div class="col-md-8 col-lg-9">
            ${member.isHead ? `<span class="badge mvcr-badge-indigo mb-3">Community Head · Leadership</span>` : `<span class="eyebrow">Core Team Profile</span>`}
            <h1 class="profile-hero__name">${member.name}</h1>
            <p class="profile-hero__designation">${member.designation}</p>
            ${member.affiliation ? `<p class="profile-hero__affiliation">${member.affiliation}</p>` : ""}
            ${member.tagline ? `<p class="profile-hero__tagline">${member.tagline}</p>` : ""}
            <div class="profile-hero__actions">
              ${linkedinHeroBtn}
              <a href="team.html" class="btn btn-mvcr-secondary">Meet the MVCR Team</a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="row g-4 align-items-start">
          <div class="col-lg-8">
            ${visionHtml}
            ${aboutHtml}
            ${roleHtml}
            ${contributionsHtml}
          </div>

          <aside class="col-lg-4">
            ${skillsHtml}

            ${
              socialItems.length
                ? `
              <div class="profile-block" data-reveal>
                <h2>Connect</h2>
                <div class="connect-links">
                  ${socialItems
                    .map(
                      (s) => `
                    <a class="connect-link" href="${s.href}" ${s.external ? 'target="_blank" rel="noopener noreferrer"' : ""}>
                      <span class="d-inline-flex align-items-center gap-2 text-truncate">${s.icon} ${s.label}</span>
                      ${window.MVCR.icons.arrowRight}
                    </a>
                  `
                    )
                    .join("")}
                </div>
              </div>
            `
                : ""
            }

            <div class="profile-block" style="background: var(--color-offwhite);" data-reveal>
              <h2>Explore More</h2>
              <p class="small">Return to the MVCR team directory.</p>
              <a href="team.html" class="btn btn-mvcr-primary w-100 mt-2">
                ${window.MVCR.icons.arrowLeft} Meet the MVCR Team
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  `;
};

window.MVCR.initInitiativesPage = function () {
  const initiatives = window.MVCR_DATA.initiatives || [];
  const tabsEl = document.getElementById("initiatives-tabs");
  const gridEl = document.getElementById("initiatives-page-grid");
  if (!tabsEl || !gridEl) return;

  if (!initiatives.length) {
    tabsEl.style.display = "none";
    gridEl.className = "";
    gridEl.innerHTML = `
      <div class="empty-state" data-reveal>
        <h3>Initiatives Will Be Featured Here</h3>
        <p class="mb-0 mt-2">Verified MVCR programs, workshops, and community projects will appear here once announced.</p>
      </div>
    `;
    window.MVCR.renderJoinBanner("initiatives-join-banner");
    return;
  }

  const categories = ["All", ...new Set(initiatives.map((i) => i.category))];
  let activeCategory = "All";

  function render() {
    tabsEl.className = "nav nav-pills mvcr-pills gap-2 mb-4";
    tabsEl.innerHTML = categories
      .map(
        (cat) => `
      <li class="nav-item">
        <button class="nav-link ${cat === activeCategory ? "active" : ""}" data-cat="${cat}">${cat}</button>
      </li>
    `
      )
      .join("");

    const filtered = activeCategory === "All"
      ? initiatives
      : initiatives.filter((i) => i.category === activeCategory);

    if (filtered.length) {
      gridEl.className = "row g-4";
      gridEl.innerHTML = filtered.map(window.MVCR.renderInitiativeCard).join("");
    } else {
      gridEl.className = "";
      gridEl.innerHTML = `<div class="empty-state"><h3>No initiatives in this category yet</h3></div>`;
    }

    tabsEl.querySelectorAll("button").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.getAttribute("data-cat");
        render();
        window.MVCR.observeReveals();
      });
    });

    window.MVCR.observeReveals();
  }

  render();
  window.MVCR.renderJoinBanner("initiatives-join-banner");
};

window.MVCR.initEventsPage = function () {
  const events = window.MVCR_DATA.events || [];
  const upcoming = events.filter((e) => e.status === "upcoming");
  const past = events.filter((e) => e.status === "past");

  const upcomingEl = document.getElementById("upcoming-events-grid");
  const pastSection = document.getElementById("past-events-section");
  const pastEl = document.getElementById("past-events-grid");

  if (upcomingEl) {
    if (upcoming.length) {
      upcomingEl.className = "row g-4";
      upcomingEl.innerHTML = upcoming.map(window.MVCR.renderEventCard).join("");
    } else {
      upcomingEl.className = "";
      upcomingEl.innerHTML = `
        <div class="empty-state" data-reveal>
          <h3>Events and community activities will be featured here.</h3>
          <p class="mb-0 mt-2">Upcoming sessions and registration details will be published here once scheduled.</p>
        </div>
      `;
    }
  }

  if (pastSection && pastEl) {
    if (!past.length) {
      pastSection.style.display = "none";
    } else {
      pastEl.className = "row g-4";
      pastEl.innerHTML = past.map(window.MVCR.renderEventCard).join("");
    }
  }

  window.MVCR.renderJoinBanner("events-join-banner");
};

window.MVCR.initJoinPage = function () {
  const cfg = window.MVCR_DATA.siteConfig;
  const join = cfg.joinPage;

  const benefitsSection = document.getElementById("join-benefits-section");
  const benefitsEl = document.getElementById("join-benefits-grid");
  if (benefitsSection && benefitsEl) {
    if (!join.benefits || !join.benefits.length) {
      benefitsSection.style.display = "none";
    } else {
      benefitsEl.className = "row g-4";
      benefitsEl.innerHTML = join.benefits
        .map(
          (b, idx) => `
        <div class="col-md-4">
          <article class="card mvcr-card h-100 focus-card" data-reveal>
            <span class="badge mvcr-badge-soft align-self-start">0${idx + 1}</span>
            <h3 class="focus-card__title">${b.title}</h3>
            <p class="focus-card__desc mb-0">${b.description}</p>
          </article>
        </div>
      `
        )
        .join("");
    }
  }

  const ctaWrap = document.getElementById("join-primary-actions");
  if (ctaWrap) {
    const actions = [];

    if (cfg.links?.joinFormUrl) {
      actions.push(
        `<a href="${cfg.links.joinFormUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-mvcr-primary">Join MVCR WhatsApp Group ${window.MVCR.icons.externalLink}</a>`
      );
    } else {
      actions.push(
        `<div class="empty-state text-start p-4 w-100" style="max-width:560px;">
          <strong class="d-block mb-1" style="color:var(--color-indigo);">Applications Not Yet Available</strong>
          <span class="small">Official membership application links have not been published yet.</span>
        </div>`
      );
    }

    if (cfg.links?.linkedin) {
      actions.push(
        `<a href="${cfg.links.linkedin}" target="_blank" rel="noopener noreferrer" class="btn btn-mvcr-secondary">${window.MVCR.icons.linkedin} Follow on LinkedIn</a>`
      );
    }

    if (cfg.links?.instagram) {
      actions.push(
        `<a href="${cfg.links.instagram}" target="_blank" rel="noopener noreferrer" class="btn btn-mvcr-secondary">${window.MVCR.icons.instagram} Follow on Instagram</a>`
      );
    }

    ctaWrap.innerHTML = actions.join("");
  }
};
