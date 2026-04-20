import React, { useState, useEffect, useCallback } from "react";
import StageColumn from "./StageColumn";
import { buildFallbackCandidates } from "../utils/candidateSeed";

const STAGES = ["Applying Period", "Screening", "Interview", "Test"];
const INITIAL_FORM = {
  name: "",
  stage: "Applying Period",
  appliedAt: "",
  score: 0,
  isReferred: false,
  assessmentStatus: "Pending",
  avatar: "",
};

/* ─── Candidate Detail Modal ─────────────────────────────────────────────────── */
function CandidateModal({ candidate, onClose, onUpdate, onDelete, saving }) {
  const [form, setForm] = useState({
    name: candidate.name,
    stage: candidate.stage,
    appliedAt: candidate.appliedAt,
    score: candidate.score,
    isReferred: candidate.isReferred,
    assessmentStatus: candidate.assessmentStatus || (candidate.score > 0 ? "Completed" : "Pending"),
  });

  useEffect(() => {
    setForm({
      name: candidate.name,
      stage: candidate.stage,
      appliedAt: candidate.appliedAt,
      score: candidate.score,
      isReferred: candidate.isReferred,
      assessmentStatus: candidate.assessmentStatus || (candidate.score > 0 ? "Completed" : "Pending"),
    });
  }, [candidate]);

  const onSubmit = (e) => {
    e.preventDefault();
    onUpdate(candidate.id, {
      ...candidate,
      ...form,
      score: Number(form.score) || 0,
      assessmentStatus: form.assessmentStatus || ((Number(form.score) || 0) > 0 ? "Completed" : "Pending"),
    });
  };

  return (
    <div className="modal-bg" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <div className="modal-hdr">
          <h2>Candidate Details</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        <form className="modal-fields" onSubmit={onSubmit}>
          <div className="modal-field">
            <label>Name</label>
            <input
              className="modal-input"
              value={form.name}
              onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
              required
            />
          </div>
          <div className="modal-field">
            <label>Current Stage</label>
            <select
              className="modal-input"
              value={form.stage}
              onChange={(e) => setForm((prev) => ({ ...prev, stage: e.target.value }))}
            >
              {STAGES.map((stage) => (
                <option key={stage} value={stage}>{stage}</option>
              ))}
            </select>
          </div>
          <div className="modal-field">
            <label>Applied At</label>
            <input
              className="modal-input"
              value={form.appliedAt}
              onChange={(e) => setForm((prev) => ({ ...prev, appliedAt: e.target.value }))}
            />
          </div>
          <div className="modal-field">
            <label>Overall Score</label>
            <input
              className="modal-input"
              type="number"
              step="0.1"
              min="0"
              max="5"
              value={form.score}
              onChange={(e) => setForm((prev) => ({ ...prev, score: e.target.value }))}
            />
          </div>
          <div className="modal-field">
            <label>Referral Status</label>
            <select
              className="modal-input"
              value={form.isReferred ? "yes" : "no"}
              onChange={(e) => setForm((prev) => ({ ...prev, isReferred: e.target.value === "yes" }))}
            >
              <option value="no">Not Referred</option>
              <option value="yes">Referred</option>
            </select>
          </div>
          <div className="modal-field">
            <label>Assessment</label>
            <select
              className="modal-input"
              value={form.assessmentStatus}
              onChange={(e) => setForm((prev) => ({ ...prev, assessmentStatus: e.target.value }))}
            >
              <option value="Pending">Pending</option>
              <option value="Completed">Completed</option>
            </select>
          </div>
          <div className="modal-actions">
            <button
              type="button"
              className="modal-danger-btn"
              onClick={() => onDelete(candidate.id)}
              disabled={saving}
            >
              Delete
            </button>
            <button type="submit" className="modal-save-btn" disabled={saving}>
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function CandidateCreateModal({ onClose, onCreate, saving }) {
  const [form, setForm] = useState(INITIAL_FORM);

  const onSubmit = (e) => {
    e.preventDefault();
    onCreate({
      ...form,
      score: Number(form.score) || 0,
      assessmentStatus: form.assessmentStatus || ((Number(form.score) || 0) > 0 ? "Completed" : "Pending"),
      avatar: form.avatar || form.name.trim().charAt(0).toUpperCase(),
    });
  };

  return (
    <div className="modal-bg" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <div className="modal-hdr">
          <h2>Create Candidate</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        <form className="modal-fields" onSubmit={onSubmit}>
          <div className="modal-field">
            <label>Name</label>
            <input
              className="modal-input"
              value={form.name}
              onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
              required
            />
          </div>
          <div className="modal-field">
            <label>Application Stage</label>
            <select
              className="modal-input"
              value={form.stage}
              onChange={(e) => setForm((prev) => ({ ...prev, stage: e.target.value }))}
            >
              {STAGES.map((stage) => (
                <option key={stage} value={stage}>{stage}</option>
              ))}
            </select>
          </div>
          <div className="modal-field">
            <label>Application Date</label>
            <input
              className="modal-input"
              value={form.appliedAt}
              placeholder="e.g. 21 Apr, 2026"
              onChange={(e) => setForm((prev) => ({ ...prev, appliedAt: e.target.value }))}
            />
          </div>
          <div className="modal-field">
            <label>Overall Score</label>
            <input
              className="modal-input"
              type="number"
              step="0.1"
              min="0"
              max="5"
              value={form.score}
              onChange={(e) => setForm((prev) => ({ ...prev, score: e.target.value }))}
            />
          </div>
          <div className="modal-field">
            <label>Referral Status</label>
            <select
              className="modal-input"
              value={form.isReferred ? "yes" : "no"}
              onChange={(e) => setForm((prev) => ({ ...prev, isReferred: e.target.value === "yes" }))}
            >
              <option value="no">Not Referred</option>
              <option value="yes">Referred</option>
            </select>
          </div>
          <div className="modal-actions">
            <button type="button" className="modal-secondary-btn" onClick={onClose} disabled={saving}>
              Cancel
            </button>
            <button type="submit" className="modal-save-btn" disabled={saving}>
              {saving ? "Creating..." : "Create Candidate"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

/* ─── Main Kanban Board ──────────────────────────────────────────────────────── */
function KanbanBoard({ showCreateModal, onCloseCreate }) {
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [draggedId, setDraggedId] = useState(null);
  const [saving, setSaving] = useState(false);

  const fallbackCandidates = useCallback(() => buildFallbackCandidates(), []);

  // Fetch all candidates on mount
  useEffect(() => {
    fetch("/api/candidates")
      .then((res) => res.json())
      .then((data) => {
        const parsed = Array.isArray(data) ? data : data.data || [];
        setCandidates(parsed.length ? parsed : fallbackCandidates());
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to fetch candidates:", err);
        setCandidates(fallbackCandidates());
        setLoading(false);
      });
  }, [fallbackCandidates]);

  // Move candidate to a new stage (used by drag-and-drop)
  const moveCandidate = useCallback((id, newStage) => {
    // Optimistic UI update
    setCandidates((prev) =>
      prev.map((c) => (c.id === id ? { ...c, stage: newStage } : c))
    );
    // Sync with API
    fetch(`/api/candidates/${id}/stage`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ stage: newStage }),
    }).catch((err) => console.error("Error updating stage:", err));
  }, []);

  const viewCandidate = useCallback((candidate) => {
    fetch(`/api/candidates/${candidate.id}`)
      .then((res) => res.json())
      .then((data) => setSelectedCandidate(data))
      .catch((err) => {
        console.error("Error loading candidate details:", err);
        setSelectedCandidate(candidate);
      });
  }, []);

  const createCandidate = useCallback((payload) => {
    setSaving(true);
    fetch("/api/candidates", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    })
      .then((res) => res.json())
      .then((created) => {
        setCandidates((prev) => [created, ...prev]);
        onCloseCreate();
      })
      .catch((err) => console.error("Error creating candidate:", err))
      .finally(() => setSaving(false));
  }, [onCloseCreate]);

  const updateCandidate = useCallback((id, payload) => {
    setSaving(true);
    fetch(`/api/candidates/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    })
      .then((res) => res.json())
      .then((updated) => {
        setCandidates((prev) => prev.map((c) => (c.id === id ? updated : c)));
        setSelectedCandidate(updated);
      })
      .catch((err) => console.error("Error updating candidate:", err))
      .finally(() => setSaving(false));
  }, []);

  const deleteCandidate = useCallback((id) => {
    setSaving(true);
    fetch(`/api/candidates/${id}`, { method: "DELETE" })
      .then((res) => {
        if (!res.ok && res.status !== 204) {
          throw new Error("Delete failed");
        }
        setCandidates((prev) => prev.filter((c) => c.id !== id));
        setSelectedCandidate(null);
      })
      .catch((err) => console.error("Error deleting candidate:", err))
      .finally(() => setSaving(false));
  }, []);

  /* ── Drag-and-Drop handlers ──────────────────────────────────────────────── */
  const handleDragStart = useCallback((e, candidateId) => {
    setDraggedId(candidateId);
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", candidateId);
    // Make the card semi-transparent while dragging
    setTimeout(() => {
      if (e.target) e.target.style.opacity = "0.4";
    }, 0);
  }, []);

  const handleDragEnd = useCallback((e) => {
    e.target.style.opacity = "1";
    setDraggedId(null);
  }, []);

  const handleDrop = useCallback(
    (e, targetStage) => {
      e.preventDefault();
      const id = e.dataTransfer.getData("text/plain");
      if (id && targetStage) {
        moveCandidate(id, targetStage);
      }
      setDraggedId(null);
    },
    [moveCandidate]
  );

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  }, []);

  if (loading) {
    return <div className="loading-msg">Loading candidates…</div>;
  }

  return (
    <>
      <div className="kanban-board" id="kanban-board">
        {STAGES.map((stage) => (
          <StageColumn
            key={stage}
            title={stage}
            candidates={candidates.filter((c) => c.stage === stage)}
            onView={viewCandidate}
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            isDragging={draggedId !== null}
          />
        ))}
      </div>

      {selectedCandidate && (
        <CandidateModal
          candidate={selectedCandidate}
          onClose={() => setSelectedCandidate(null)}
          onUpdate={updateCandidate}
          onDelete={deleteCandidate}
          saving={saving}
        />
      )}
      {showCreateModal && (
        <CandidateCreateModal
          onClose={onCloseCreate}
          onCreate={createCandidate}
          saving={saving}
        />
      )}
    </>
  );
}

export default KanbanBoard;
