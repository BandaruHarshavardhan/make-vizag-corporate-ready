import React, { useEffect } from "react";
import TeamSection from "../components/TeamSection.jsx";
import JoinBanner from "../components/JoinBanner.jsx";

export default function TeamPage({ siteConfig, team }) {
  useEffect(() => {
    document.title = "Our Team · Make Vizag Corporate Ready (MVCR)";
  }, []);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Leadership &amp; Core Team</span>
          <h1 className="page-hero__title">Meet the People Behind MVCR</h1>
          <p className="page-hero__subtitle">The leadership and core team behind Make Vizag Corporate Ready (MVCR).</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <TeamSection team={team} />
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
