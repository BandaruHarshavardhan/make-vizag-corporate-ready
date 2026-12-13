import React from "react";
import { Link } from "react-router-dom";
import { ArrowRightIcon } from "./Icons.jsx";

export default function InitiativeCard({ item }) {
  return (
    <div className="col-md-6 col-lg-4">
      <article className="card mvcr-card h-100 initiative-card">
        {item.image ? (
          <div className="initiative-card__media">
            <img src={item.image} alt={item.title} loading="lazy" />
            <span className="initiative-card__cat">{item.category}</span>
          </div>
        ) : (
          <div className="px-4 pt-4">
            <span className="badge mvcr-badge-soft">{item.category}</span>
          </div>
        )}
        <div className="initiative-card__body">
          <h3 className="initiative-card__title">{item.title}</h3>
          <p className="initiative-card__desc">{item.description}</p>
          {item.linkHref && (
            <Link className="initiative-card__link" to={item.linkHref}>
              {item.linkLabel || "Learn More"} <ArrowRightIcon />
            </Link>
          )}
        </div>
      </article>
    </div>
  );
}
