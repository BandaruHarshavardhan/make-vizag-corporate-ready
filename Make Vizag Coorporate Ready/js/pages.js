/**
 * ============================================================================
 * MVCR PAGE CONTROLLERS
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
      <div class="container hero__grid">
        <div data-reveal class="is-visible">
          <span class="hero__eyebrow">${h.eyebrow}</span>
          <h1 class="hero__title">
            Your Potential. <span class="hero__title-accent">Your Skills.</span> Your Future.
          </h1>
          <p class="hero__subtitle">${h.supportingText}</p>
          <div class="hero__actions">
            <a href="${h.primaryCta.href}" class="btn btn--primary">
              ${h.primaryCta.label} ${window.MVCR.icons.arrowRight}
            </a>
            <a href="${h.secondaryCta.href}" class="btn btn--secondary">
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
        <div class="hero__visual" data-reveal>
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
    `;
  }

  // 2. About Preview
  const aboutEl = document.getElementById("about-preview");
  if (aboutEl) {
    const a = cfg.aboutPreview;
    const highlightsHtml = a.highlights && a.highlights.length
      ? `
        <div class="about__highlights">
          ${a.highlights
            .map(
              (item) => `
            <div class="about__highlight-item">
              <strong>${item.title}</strong>
              <span>${item.text}</span>
            </div>
          `
            )
            .join("")}
        </div>
      `
      : "";

    aboutEl.innerHTML = `
      <div class="container about-grid">
        <div class="about__media" data-reveal>
          <img src="${a.image}" alt="${a.imageAlt}" loading="lazy" />
          <span class="about__accent-box">${a.badge}</span>
        </div>
        <div data-reveal>
          <span class="eyebrow">${a.eyebrow}</span>
          <h2 class="section-title">${a.heading}</h2>
          <p class="about__text">${a.description}</p>
          ${highlightsHtml}
          <a href="${a.ctaHref}" class="btn btn--secondary">
            ${a.ctaLabel} ${window.MVCR.icons.arrowRight}
          </a>
        </div>
      </div>
    `;
  }

  // 3. Focus Areas
  const focusEl = document.getElementById("focus-areas-grid");
  if (focusEl) {
    focusEl.innerHTML = cfg.focusAreas.items
      .map(
        (item) => `
      <article class="card focus-card" data-reveal>
        <div class="focus-card__icon">${window.MVCR.icons[item.icon] || window.MVCR.icons.sparkles}</div>
        <h3 class="focus-card__title">${item.title}</h3>
        <p class="focus-card__desc">${item.description}</p>
      </article>
    `
      )
      .join("");
  }

  // 4. Our Team (hidden on homepage until authentic team data is added)
  const teamSection = document.getElementById("team");
  if (teamSection) {
    if (!team.length) {
      teamSection.style.display = "none";
    } else {
      window.MVCR.renderTeamSection("home-team-container");
    }
  }

  // 5. Initiatives (hidden on homepage until verified initiatives are added)
  const initiativesSection = document.getElementById("initiatives");
  const initEl = document.getElementById("home-initiatives-grid");
  if (initiativesSection && initEl) {
    if (!initiatives.length) {
      initiativesSection.style.display = "none";
    } else {
      initEl.innerHTML = initiatives.map(window.MVCR.renderInitiativeCard).join("");
    }
  }

  // 6. Community Impact (hidden until verified statistics are provided)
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
          <div class="impact-grid">
            ${cfg.impact.metrics
              .map(
                (m) => `
              <div class="impact-card" data-reveal>
                <div class="impact-card__value">${m.value}${m.suffix || ""}</div>
                <div class="impact-card__label">${m.label}</div>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      `;
    }
  }

  // 7. Events (shows clean empty state if no authentic events exist)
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
      eventsEl.innerHTML = displayList.map(window.MVCR.renderEventCard).join("");
    } else {
      eventsEl.style.display = "block";
      eventsEl.innerHTML = `
        <div class="empty-state" data-reveal>
          <h3>Events and community activities will be featured here.</h3>
          <p style="margin-top: var(--space-2);">Check back for upcoming sessions and announcements.</p>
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
      cardsEl.innerHTML = aboutData.cards
        .map(
          (c) => `
        <article class="editorial-card ${c.tinted ? "editorial-card--tinted" : ""}" data-reveal>
          <h2>${c.title}</h2>
          <p>${c.content}</p>
        </article>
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
      approachEl.innerHTML = aboutData.approach.steps
        .map(
          (step, idx) => `
        <article class="card focus-card" data-reveal>
          <span class="tag tag--amethyst" style="width: fit-content;">0${idx + 1}</span>
          <h3 class="focus-card__title">${step.title}</h3>
          <p class="focus-card__desc">${step.description}</p>
        </article>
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
            <p style="margin-bottom: var(--space-6);">
              ${team.length ? "The requested team member profile could not be found." : "Verified team member profiles have not been published yet."}
            </p>
            <a href="team.html" class="btn btn--primary">${window.MVCR.icons.arrowLeft} Meet the MVCR Team</a>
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
    ? `<a href="${member.socials.linkedin}" target="_blank" rel="noopener noreferrer" class="btn btn--primary">${window.MVCR.icons.linkedin} Connect on LinkedIn</a>`
    : "";

  const visionHtml = member.isHead && member.vision
    ? `
      <div class="profile-block profile-block--vision" data-reveal>
        <span class="tag" style="background: rgba(255,255,255,0.16); color: #fff; margin-bottom: var(--space-3);">Leadership Vision</span>
        <h2>Vision for MVCR</h2>
        <p>${member.vision}</p>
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
        <div class="contributions-grid">
          ${member.contributions
            .map(
              (c) => `
            <div class="contribution-card">
              <div class="contribution-card__type">${c.type}</div>
              <div class="contribution-card__title">${c.title}</div>
              <div class="contribution-card__desc">${c.description}</div>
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
        <div class="skills-wrap">
          ${member.skills.map((s) => `<span class="tag">${s}</span>`).join("")}
        </div>
      </div>
    `
    : "";

  root.innerHTML = `
    <section class="profile-hero ${member.isHead ? "profile-hero--featured" : ""}">
      <div class="container">
        <div style="margin-bottom: var(--space-6);">
          <a href="team.html" class="btn btn--secondary btn--sm">
            ${window.MVCR.icons.arrowLeft} Meet the MVCR Team
          </a>
        </div>
        <div class="profile-hero__grid">
          <div class="profile-hero__portrait">
            ${window.MVCR.renderPortraitOrInitials(member)}
          </div>
          <div>
            ${member.isHead ? `<span class="team-featured__badge">Community Head · Leadership</span>` : `<span class="eyebrow">Core Team Profile</span>`}
            <h1 class="profile-hero__name">${member.name}</h1>
            <p class="profile-hero__designation">${member.designation}</p>
            ${member.affiliation ? `<p class="profile-hero__affiliation">${member.affiliation}</p>` : ""}
            ${member.tagline ? `<p class="profile-hero__tagline">${member.tagline}</p>` : ""}
            <div class="profile-hero__actions">
              ${linkedinHeroBtn}
              <a href="team.html" class="btn btn--secondary">Meet the MVCR Team</a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container profile-layout">
        <div>
          ${visionHtml}
          ${aboutHtml}
          ${roleHtml}
          ${contributionsHtml}
        </div>

        <aside>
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
                    <span style="display:inline-flex; align-items:center; gap:10px;">${s.icon} ${s.label}</span>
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
            <p style="font-size: var(--text-sm);">Return to the MVCR team directory.</p>
            <a href="team.html" class="btn btn--primary" style="width: 100%; margin-top: var(--space-2);">
              ${window.MVCR.icons.arrowLeft} Meet the MVCR Team
            </a>
          </div>
        </aside>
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
    gridEl.style.display = "block";
    gridEl.innerHTML = `
      <div class="empty-state" data-reveal>
        <h3>Initiatives Will Be Featured Here</h3>
        <p style="margin-top: var(--space-2);">Verified MVCR programs, workshops, and community projects will appear here once announced.</p>
      </div>
    `;
    window.MVCR.renderJoinBanner("initiatives-join-banner");
    return;
  }

  const categories = ["All", ...new Set(initiatives.map((i) => i.category))];
  let activeCategory = "All";

  function render() {
    tabsEl.innerHTML = categories
      .map(
        (cat) => `
      <button class="filter-tab ${cat === activeCategory ? "is-active" : ""}" data-cat="${cat}">${cat}</button>
    `
      )
      .join("");

    const filtered = activeCategory === "All"
      ? initiatives
      : initiatives.filter((i) => i.category === activeCategory);

    gridEl.innerHTML = filtered.length
      ? filtered.map(window.MVCR.renderInitiativeCard).join("")
      : `<div class="empty-state"><h3>No initiatives in this category yet</h3></div>`;

    tabsEl.querySelectorAll(".filter-tab").forEach((btn) => {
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
      upcomingEl.innerHTML = upcoming.map(window.MVCR.renderEventCard).join("");
    } else {
      upcomingEl.style.display = "block";
      upcomingEl.innerHTML = `
        <div class="empty-state" data-reveal>
          <h3>Events and community activities will be featured here.</h3>
          <p style="margin-top: var(--space-2);">Upcoming sessions and registration details will be published here once scheduled.</p>
        </div>
      `;
    }
  }

  if (pastSection && pastEl) {
    if (!past.length) {
      pastSection.style.display = "none";
    } else {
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
      benefitsEl.innerHTML = join.benefits
        .map(
          (b, idx) => `
        <article class="card focus-card" data-reveal>
          <span class="tag tag--amethyst" style="width:fit-content;">0${idx + 1}</span>
          <h3 class="focus-card__title">${b.title}</h3>
          <p class="focus-card__desc">${b.description}</p>
        </article>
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
        `<a href="${cfg.links.joinFormUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--primary">Join MVCR WhatsApp Group ${window.MVCR.icons.externalLink}</a>`
      );
    } else {
      actions.push(
        `<div class="empty-state" style="text-align:left; padding: var(--space-5) var(--space-6); width:100%; max-width:560px;">
          <strong style="display:block; color:var(--color-indigo); margin-bottom:4px;">Applications Not Yet Available</strong>
          <span style="font-size:var(--text-sm);">Official membership application links have not been published yet.</span>
        </div>`
      );
    }

    if (cfg.links?.linkedin) {
      actions.push(
        `<a href="${cfg.links.linkedin}" target="_blank" rel="noopener noreferrer" class="btn btn--secondary">${window.MVCR.icons.linkedin} Follow on LinkedIn</a>`
      );
    }

    if (cfg.links?.instagram) {
      actions.push(
        `<a href="${cfg.links.instagram}" target="_blank" rel="noopener noreferrer" class="btn btn--secondary">${window.MVCR.icons.instagram} Follow on Instagram</a>`
      );
    }

    ctaWrap.innerHTML = actions.join("");
  }
};
