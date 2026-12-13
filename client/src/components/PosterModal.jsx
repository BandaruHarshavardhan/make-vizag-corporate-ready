import React, { useEffect } from "react";

export default function PosterModal({ poster, onClose }) {
  useEffect(() => {
    if (!poster) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose?.();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [poster, onClose]);

  if (!poster) return null;

  return (
    <div
      className="modal fade show d-block"
      tabIndex="-1"
      role="dialog"
      aria-modal="true"
      aria-label={poster.title || "Event Poster"}
      style={{ backgroundColor: "rgba(23, 19, 32, 0.72)", zIndex: "var(--z-modal)" }}
      onClick={onClose}
    >
      <div className="modal-dialog modal-dialog-centered modal-lg" onClick={(e) => e.stopPropagation()}>
        <div className="modal-content border-0 shadow-lg overflow-hidden" style={{ borderRadius: "var(--radius-lg)" }}>
          <div className="modal-header border-bottom">
            <h5 className="modal-title fw-bold">{poster.title || "Event Poster"}</h5>
            <button type="button" className="btn-close" aria-label="Close modal" onClick={onClose}></button>
          </div>
          <div className="modal-body p-0 bg-light text-center">
            <img
              src={poster.src}
              alt={poster.title || "Event Poster"}
              className="img-fluid w-100"
              style={{ maxHeight: "80vh", objectFit: "contain" }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
