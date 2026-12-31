import React, { useEffect, useLayoutEffect, useState } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { api } from "./api/client.js";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import PosterModal from "./components/PosterModal.jsx";
import { ScrollProgress, BackToTop } from "./components/ScrollChrome.jsx";
import HomePage from "./pages/HomePage.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import TeamPage from "./pages/TeamPage.jsx";
import MemberProfilePage from "./pages/MemberProfilePage.jsx";
import InitiativesPage from "./pages/InitiativesPage.jsx";
import EventsPage from "./pages/EventsPage.jsx";
import JoinPage from "./pages/JoinPage.jsx";

if (typeof window !== "undefined" && "scrollRestoration" in window.history) {
  window.history.scrollRestoration = "manual";
}

function forceScrollTop() {
  window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
}

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useLayoutEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    forceScrollTop();
    const rafId = window.requestAnimationFrame(forceScrollTop);
    return () => window.cancelAnimationFrame(rafId);
  }, [pathname, hash]);

  return null;
}

export default function App() {
  const [siteConfig, setSiteConfig] = useState(null);
  const [team, setTeam] = useState([]);
  const [events, setEvents] = useState([]);
  const [initiatives, setInitiatives] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [posterModal, setPosterModal] = useState(null);

  useEffect(() => {
    Promise.all([
      api.getSiteConfig(),
      api.getTeam(),
      api.getEvents(),
      api.getInitiatives()
    ])
      .then(([cfg, teamData, eventsData, initData]) => {
        setSiteConfig(cfg);
        setTeam(teamData);
        setEvents(eventsData);
        setInitiatives(initData);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message || "Failed to load MVCR data");
        setLoading(false);
      });
  }, []);

  const handleOpenPoster = (src, title) => setPosterModal({ src, title });

  return (
    <BrowserRouter>
      <ScrollProgress />
      <ScrollToTop />
      <Navbar />
      <main id="main-content">
        {loading ? (
          <section className="section" aria-busy="true" aria-label="Loading MVCR content">
            <div className="container">
              <div className="row align-items-center g-5 placeholder-glow">
                <div className="col-lg-6">
                  <span className="placeholder col-4 rounded-pill mb-3" style={{ height: "28px" }}></span>
                  <span className="placeholder col-10 mb-2" style={{ height: "48px" }}></span>
                  <span className="placeholder col-8 mb-4" style={{ height: "48px" }}></span>
                  <span className="placeholder col-11 mb-2" style={{ height: "20px" }}></span>
                  <span className="placeholder col-9 mb-4" style={{ height: "20px" }}></span>
                  <div className="d-flex gap-3">
                    <span className="placeholder col-4 rounded-pill" style={{ height: "46px" }}></span>
                    <span className="placeholder col-4 rounded-pill" style={{ height: "46px" }}></span>
                  </div>
                </div>
                <div className="col-lg-6">
                  <span className="placeholder col-12 rounded-4" style={{ height: "340px" }}></span>
                </div>
              </div>
            </div>
          </section>
        ) : error ? (
          <section className="section">
            <div className="container">
              <div className="empty-state">
                <h3>Unable to Connect to Server</h3>
                <p className="mb-0">{error}</p>
              </div>
            </div>
          </section>
        ) : (
          <Routes>
            <Route
              path="/"
              element={
                <HomePage
                  siteConfig={siteConfig}
                  team={team}
                  initiatives={initiatives}
                  events={events}
                  onOpenPoster={handleOpenPoster}
                />
              }
            />
            <Route path="/about" element={<AboutPage siteConfig={siteConfig} />} />
            <Route path="/team" element={<TeamPage siteConfig={siteConfig} team={team} />} />
            <Route path="/team/:id" element={<MemberProfilePage team={team} />} />
            <Route
              path="/initiatives"
              element={<InitiativesPage siteConfig={siteConfig} initiatives={initiatives} />}
            />
            <Route
              path="/events"
              element={
                <EventsPage siteConfig={siteConfig} events={events} onOpenPoster={handleOpenPoster} />
              }
            />
            <Route path="/join" element={<JoinPage siteConfig={siteConfig} />} />
          </Routes>
        )}
      </main>
      <Footer siteConfig={siteConfig} />
      <BackToTop />
      <PosterModal poster={posterModal} onClose={() => setPosterModal(null)} />
    </BrowserRouter>
  );
}
