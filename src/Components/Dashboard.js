import React, { useState } from "react";
import StageColumn from "./StageColumn";
import initialCandidates from "../Data/candidates";

function Dashboard() {
  const [candidates, setCandidates] = useState(initialCandidates);
  const stages = ["Applying", "Screening", "Interview", "Test"];

  // Function to move candidate to a new stage
  const moveCandidate = (id, newStage) => {
    setCandidates((prev) =>
      prev.map((c) =>
        c.id === id ? { ...c, stage: newStage } : c
      )
    );
  };

  return (
    <div className="dashboard">
      {stages.map((stage) => (
        <StageColumn
          key={stage}
          title={stage}
          candidates={candidates.filter((c) => c.stage === stage)}
          moveCandidate={moveCandidate}
        />
      ))}
    </div>
  );
}

export default Dashboard;
