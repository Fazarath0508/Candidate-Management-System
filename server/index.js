const express = require('express');
const cors = require('cors');
const initialData = require('./data');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// In-memory store (copy so we don't mutate the original)
let candidates = initialData.map(c => ({ ...c }));

// ─── GET all candidates (stage filter, sorting, pagination) ───────────────────
app.get('/api/candidates', (req, res) => {
  const { stage, sortBy, order, page, limit } = req.query;

  let result = [...candidates];

  // Filter by stage
  if (stage) {
    const normalizedStage = String(stage).trim().toLowerCase();
    result = result.filter(c => String(c.stage).toLowerCase() === normalizedStage);
  }

  // Sort
  if (sortBy) {
    const dir = order === 'desc' ? -1 : 1;
    result.sort((a, b) => {
      if (sortBy === 'name') return a.name.localeCompare(b.name) * dir;
      if (sortBy === 'score') return (a.score - b.score) * dir;
      if (sortBy === 'appliedAt') {
        return (new Date(a.appliedAt) - new Date(b.appliedAt)) * dir;
      }
      if (sortBy === 'stage') return a.stage.localeCompare(b.stage) * dir;
      return 0;
    });
  }

  // Pagination
  const total = result.length;
  const hasPagination = page != null || limit != null;
  if (hasPagination) {
    const p = Math.max(parseInt(page, 10) || 1, 1);
    const l = Math.max(parseInt(limit, 10) || 10, 1);
    const totalPages = Math.max(Math.ceil(total / l), 1);
    const safePage = Math.min(p, totalPages);
    const start = (safePage - 1) * l;
    const pagedData = result.slice(start, start + l);
    return res.json({
      data: pagedData,
      pagination: {
        page: safePage,
        limit: l,
        total,
        totalPages,
      },
    });
  }

  res.json(result);
});

// ─── GET single candidate ─────────────────────────────────────────────────────
app.get('/api/candidates/:id', (req, res) => {
  const candidate = candidates.find(c => c.id === req.params.id);
  if (!candidate) return res.status(404).json({ message: 'Candidate not found' });
  res.json(candidate);
});

// ─── POST create candidate ────────────────────────────────────────────────────
app.post('/api/candidates', (req, res) => {
  const {
    name,
    stage,
    applicationStage,
    appliedAt,
    applicationDate,
    score,
    overallScore,
    isReferred,
    referralStatus,
    assessmentStatus,
    avatar,
  } = req.body;
  const resolvedStage = stage || applicationStage;
  const resolvedAppliedAt = appliedAt || applicationDate;
  const resolvedScore = score ?? overallScore ?? 0;
  const resolvedReferral = isReferred ?? referralStatus ?? false;
  const resolvedAssessmentStatus = assessmentStatus || (resolvedScore > 0 ? 'Completed' : 'Pending');

  if (!name || !resolvedStage) {
    return res.status(400).json({ message: 'name and stage are required' });
  }
  const newCandidate = {
    id: Date.now().toString(),
    name,
    stage: resolvedStage || 'Applying Period',
    appliedAt: resolvedAppliedAt || new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
    score: resolvedScore,
    isReferred: resolvedReferral,
    assessmentStatus: resolvedAssessmentStatus,
    avatar: avatar || name.charAt(0).toUpperCase(),
  };
  candidates.push(newCandidate);
  res.status(201).json(newCandidate);
});

// ─── PUT update candidate (incl. stage change / drag-and-drop) ────────────────
app.put('/api/candidates/:id', (req, res) => {
  const index = candidates.findIndex(c => c.id === req.params.id);
  if (index === -1) return res.status(404).json({ message: 'Candidate not found' });
  const updatePayload = { ...req.body };
  if (req.body.applicationStage && !req.body.stage) {
    updatePayload.stage = req.body.applicationStage;
  }
  if (req.body.applicationDate && !req.body.appliedAt) {
    updatePayload.appliedAt = req.body.applicationDate;
  }
  if (req.body.overallScore != null && req.body.score == null) {
    updatePayload.score = req.body.overallScore;
  }
  if (req.body.referralStatus != null && req.body.isReferred == null) {
    updatePayload.isReferred = req.body.referralStatus;
  }
  if (updatePayload.score != null && updatePayload.assessmentStatus == null) {
    updatePayload.assessmentStatus = updatePayload.score > 0 ? 'Completed' : 'Pending';
  }
  candidates[index] = { ...candidates[index], ...updatePayload };
  res.json(candidates[index]);
});

// ─── PATCH update candidate stage (drag-and-drop endpoint) ────────────────────
app.patch('/api/candidates/:id/stage', (req, res) => {
  const { stage } = req.body;
  if (!stage) return res.status(400).json({ message: 'stage is required' });
  const index = candidates.findIndex(c => c.id === req.params.id);
  if (index === -1) return res.status(404).json({ message: 'Candidate not found' });
  candidates[index].stage = stage;
  res.json(candidates[index]);
});

// ─── DELETE candidate ─────────────────────────────────────────────────────────
app.delete('/api/candidates/:id', (req, res) => {
  const before = candidates.length;
  candidates = candidates.filter(c => c.id !== req.params.id);
  if (candidates.length === before) {
    return res.status(404).json({ message: 'Candidate not found' });
  }
  res.status(204).send();
});

app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
