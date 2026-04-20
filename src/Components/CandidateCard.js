import React from "react";

// Palette for initial-letter avatars
const AVATAR_COLORS = {
  R: "#a855f7",
  C: "#14b8a6",
  J: "#f59e0b",
  S: "#3b82f6",
  M: "#ef4444",
  K: "#0d9488",
  V: "#6366f1",
  L: "#ec4899",
};

function getInitialColor(initial) {
  return AVATAR_COLORS[initial] || "#6b7280";
}

function CandidateCard({ candidate, onView, onDragStart, onDragEnd }) {
  const isImageUrl = candidate.avatar && candidate.avatar.startsWith("http");

  return (
    <div
      className="cand-card"
      onClick={() => onView(candidate)}
      draggable
      onDragStart={(e) => onDragStart(e, candidate.id)}
      onDragEnd={onDragEnd}
      id={`candidate-${candidate.id}`}
    >
      {/* ── Top: Avatar + Name + Date ──────────────────────── */}
      <div className="cand-top">
        {isImageUrl ? (
          <div className="cand-avatar">
            <img src={candidate.avatar} alt={candidate.name} />
          </div>
        ) : (
          <div
            className="cand-initial"
            style={{ background: getInitialColor(candidate.avatar) }}
          >
            {candidate.avatar}
          </div>
        )}
        <div className="cand-info">
          <div className="cand-name">{candidate.name}</div>
          <div className="cand-date">Applied at {candidate.appliedAt}</div>
        </div>
      </div>

      {/* ── Bottom: Score + Actions ────────────────────────── */}
      <div className="cand-bottom">
        <div className="cand-score">
          {candidate.score > 0 ? (
            <span className="cand-score-pill">
              <span className="cand-star">★</span>
              <span className="cand-score-num">{candidate.score}</span>
              <span className="cand-score-label">Overall</span>
            </span>
          ) : (
            <span
              className="cand-assessment"
              onClick={(e) => e.stopPropagation()}
            >
              + Add Assessment
            </span>
          )}
        </div>

        <div className="cand-actions">
          {candidate.isReferred && (
            <span className="cand-referred">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 17L17 7M17 7H7M17 7v10"/>
              </svg>
              Referred
            </span>
          )}
          <button
            className="cand-dots"
            onClick={(e) => e.stopPropagation()}
            title="More options"
            aria-label={`More options for ${candidate.name}`}
          >
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <circle cx="5" cy="12" r="1.75" />
              <circle cx="12" cy="12" r="1.75" />
              <circle cx="19" cy="12" r="1.75" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

export default CandidateCard;
