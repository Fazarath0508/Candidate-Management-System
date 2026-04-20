const { buildSyntheticExtras, APPLYING_DATES, SCREENING_DATES } = require("./candidateSeed");

const applyingBase = [
  { name: "Marlon Reynolds", stage: "Applying Period", appliedAt: "29 Oct, 2023", score: 3.5, isReferred: true, assessmentStatus: "Completed", avatar: "https://i.pravatar.cc/150?img=51" },
  { name: "Regina Hane", stage: "Applying Period", appliedAt: "27 Oct, 2023", score: 2.0, isReferred: false, assessmentStatus: "Completed", avatar: "R" },
  { name: "Curtis Baumbach", stage: "Applying Period", appliedAt: "29 Oct, 2023", score: 3.0, isReferred: true, assessmentStatus: "Completed", avatar: "C" },
  { name: "Jaime Anderson", stage: "Applying Period", appliedAt: "29 Oct, 2023", score: 0, isReferred: false, assessmentStatus: "Pending", avatar: "https://i.pravatar.cc/150?img=59" },
];

const screeningBase = [
  { name: "Kristi Sipes", stage: "Screening", appliedAt: "20 Oct, 2023", score: 4.0, isReferred: false, assessmentStatus: "Completed", avatar: "https://i.pravatar.cc/150?img=47" },
  { name: "Randy Dibbert", stage: "Screening", appliedAt: "18 Oct, 2023", score: 3.5, isReferred: false, assessmentStatus: "Completed", avatar: "https://i.pravatar.cc/150?img=14" },
  { name: "Jane Anderson", stage: "Screening", appliedAt: "18 Oct, 2023", score: 0, isReferred: false, assessmentStatus: "Pending", avatar: "J" },
  { name: "Shelia Doyle", stage: "Screening", appliedAt: "13 Oct, 2023", score: 4.5, isReferred: true, assessmentStatus: "Completed", avatar: "S" },
  { name: "Cassandra Hartmann", stage: "Screening", appliedAt: "16 Oct, 2023", score: 0, isReferred: false, assessmentStatus: "Pending", avatar: "C" },
];

const interviewBase = [
  { name: "Cameron Dickens", stage: "Interview", appliedAt: "03 Sep, 2023", score: 4.5, isReferred: false, assessmentStatus: "Completed", avatar: "https://i.pravatar.cc/150?img=15" },
  { name: "Merle Vandervoort", stage: "Interview", appliedAt: "09 Sep, 2023", score: 4.0, isReferred: false, assessmentStatus: "Completed", avatar: "https://i.pravatar.cc/150?img=23" },
  { name: "Jene Vandervort", stage: "Interview", appliedAt: "09 Sep, 2023", score: 0, isReferred: false, assessmentStatus: "Pending", avatar: "https://i.pravatar.cc/150?img=49" },
];

const testBase = [
  { name: "Lola Kirlin", stage: "Test", appliedAt: "03 Sep, 2023", score: 4.5, isReferred: true, assessmentStatus: "Completed", avatar: "https://i.pravatar.cc/150?img=40" },
  { name: "Virgil Larkin", stage: "Test", appliedAt: "09 Sep, 2023", score: 0, isReferred: false, assessmentStatus: "Pending", avatar: "https://i.pravatar.cc/150?img=13" },
];

const candidates = [
  ...applyingBase,
  ...buildSyntheticExtras(23, "Applying Period", APPLYING_DATES, 10),
  ...screeningBase,
  ...buildSyntheticExtras(18, "Screening", SCREENING_DATES, 300),
  ...interviewBase,
  ...testBase,
].map((candidate, index) => ({ id: String(index + 1), ...candidate }));

module.exports = candidates;
