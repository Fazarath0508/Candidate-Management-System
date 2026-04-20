import React from "react";
import CandidateCard from "./CandidateCard";

const STAGE_CONFIG = {
  "Applying Period": { colorClass: "orange", totalCount: 27 },
  "Screening":       { colorClass: "purple", totalCount: 23 },
  "Interview":       { colorClass: "blue",   totalCount: 3  },
  "Test":            { colorClass: "teal",   totalCount: 2  },
};

function StageColumn({ title, candidates, onView, onDragStart, onDragEnd, onDrop, onDragOver, isDragging }) {
  const config = STAGE_CONFIG[title] || { colorClass: "orange", totalCount: 0 };
  const stageCount = candidates.length;

  return (
    <div
      className={`stage-col ${isDragging ? "drag-target" : ""}`}
      onDrop={(e) => onDrop(e, title)}
      onDragOver={onDragOver}
      id={`stage-${title.toLowerCase().replace(/\s+/g, "-")}`}
    >
      <div className="stage-hdr">
        <div className="stage-title-wrap">
          <span className={`stage-pill ${config.colorClass}`}>
            {title}
          </span>
          <span className="stage-count">{stageCount}</span>
        </div>
        <span className="stage-detail">Detail ›</span>
      </div>

      <div className="stage-cards">
        {candidates.length === 0 ? (
          <div className="stage-empty">No candidates</div>
        ) : (
          candidates.map((c) => (
            <CandidateCard
              key={c.id}
              candidate={c}
              onView={onView}
              onDragStart={onDragStart}
              onDragEnd={onDragEnd}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default StageColumn;
