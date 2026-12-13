import React, { useEffect, useState } from "react";
import InitiativeCard from "../components/InitiativeCard.jsx";
import JoinBanner from "../components/JoinBanner.jsx";

export default function InitiativesPage({ siteConfig, initiatives }) {
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    document.title = "Initiatives · Make Vizag Corporate Ready (MVCR)";
  }, []);

  const categories = ["All", ...new Set((initiatives || []).map((i) => i.category))];
  const filtered =
    activeCategory === "All"
      ? initiatives || []
      : (initiatives || []).filter((i) => i.category === activeCategory);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Initiatives &amp; Programs</span>
          <h1 className="page-hero__title">What We Do at MVCR</h1>
          <p className="page-hero__subtitle">
            Community initiatives and programs focused on corporate readiness for students in Visakhapatnam.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {initiatives && initiatives.length > 0 ? (
            <>
              <ul className="nav nav-pills mvcr-pills gap-2 mb-4" role="tablist" aria-label="Filter initiatives by category">
                {categories.map((cat) => (
                  <li className="nav-item" key={cat}>
                    <button
                      type="button"
                      className={`nav-link ${cat === activeCategory ? "active" : ""}`}
                      onClick={() => setActiveCategory(cat)}
                    >
                      {cat}
                    </button>
                  </li>
                ))}
              </ul>
              <div className="row g-4">
                {filtered.map((item) => (
                  <InitiativeCard key={item.id} item={item} />
                ))}
              </div>
            </>
          ) : (
            <div className="empty-state">
              <h3>Initiatives Will Be Featured Here</h3>
              <p className="mb-0 mt-2">
                Verified MVCR programs, workshops, and community projects will appear here once announced.
              </p>
            </div>
          )}
        </div>
      </section>

      <section className="section section--offwhite">
        <div className="container">
          <JoinBanner siteConfig={siteConfig} />
        </div>
      </section>
    </>
  );
}
