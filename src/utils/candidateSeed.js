/**
 * Realistic synthetic candidates (names, avatars, dates) — keep logic aligned with server/data.js
 */

const GIVEN = [
  "Alice", "Benjamin", "Chloe", "Daniel", "Elena", "Felix", "Grace", "Hassan",
  "Isla", "Julian", "Kavya", "Leo", "Maya", "Nolan", "Priya", "Quentin",
  "Rosa", "Samir", "Tara", "Umar", "Vera", "Wyatt", "Yuki", "Zara",
];

const FAMILY = [
  "Martinez", "Thompson", "Nguyen", "Patel", "O'Connor", "Kim", "Silva",
  "Berg", "Yamamoto", "Carter", "Dubois", "Hansen", "Iyer", "Jensen",
  "Kowalski", "Lopez", "Murphy", "Nakamura", "Okonkwo", "Pereira", "Rossi",
  "Singh", "Tanaka", "Uwais", "Vazquez", "Walsh", "Zhou",
];

const APPLYING_DATES = [
  "28 Oct, 2023", "27 Oct, 2023", "26 Oct, 2023", "25 Oct, 2023", "24 Oct, 2023",
  "23 Oct, 2023", "22 Oct, 2023", "21 Oct, 2023", "20 Oct, 2023", "19 Oct, 2023",
];

const SCREENING_DATES = [
  "19 Oct, 2023", "18 Oct, 2023", "17 Oct, 2023", "16 Oct, 2023", "15 Oct, 2023",
  "14 Oct, 2023", "13 Oct, 2023", "12 Oct, 2023", "11 Oct, 2023", "10 Oct, 2023",
];

function displayName(globalIndex) {
  const g = GIVEN[globalIndex % GIVEN.length];
  const f = FAMILY[(globalIndex * 3 + Math.floor(globalIndex / 7)) % FAMILY.length];
  return `${g} ${f}`;
}

/** Mix photo URLs and initials for variety */
function avatarFor(globalIndex) {
  if (globalIndex % 9 === 2 || globalIndex % 11 === 5) {
    return String.fromCharCode(65 + (globalIndex % 26));
  }
  return `https://i.pravatar.cc/150?img=${(globalIndex % 70) + 1}`;
}

export function buildSyntheticExtras(needed, stage, dateList, nameOffset) {
  const extras = [];
  for (let i = 0; i < needed; i += 1) {
    const globalIndex = nameOffset + i;
    const score = i % 3 === 0 ? 0 : Number((2 + ((i % 6) * 0.5)).toFixed(1));
    extras.push({
      name: displayName(globalIndex),
      stage,
      appliedAt: dateList[i % dateList.length],
      score,
      isReferred: i % 5 === 2 || i % 7 === 0,
      assessmentStatus: score > 0 ? "Completed" : "Pending",
      avatar: avatarFor(globalIndex),
    });
  }
  return extras;
}

export function buildFallbackCandidates() {
  const applyingExtras = buildSyntheticExtras(23, "Applying Period", APPLYING_DATES, 10);
  const screeningExtras = buildSyntheticExtras(18, "Screening", SCREENING_DATES, 300);

  const rows = [
    // Applying Period (4 + 23)
    { name: "Marlon Reynolds", stage: "Applying Period", appliedAt: "29 Oct, 2023", score: 3.5, isReferred: true, assessmentStatus: "Completed", avatar: "https://i.pravatar.cc/150?img=51" },
    { name: "Regina Hane", stage: "Applying Period", appliedAt: "27 Oct, 2023", score: 2.0, isReferred: false, assessmentStatus: "Completed", avatar: "R" },
    { name: "Curtis Baumbach", stage: "Applying Period", appliedAt: "29 Oct, 2023", score: 3.0, isReferred: true, assessmentStatus: "Completed", avatar: "C" },
    { name: "Jaime Anderson", stage: "Applying Period", appliedAt: "29 Oct, 2023", score: 0, isReferred: false, assessmentStatus: "Pending", avatar: "https://i.pravatar.cc/150?img=59" },
    ...applyingExtras,
    // Screening (5 + 18)
    { name: "Kristi Sipes", stage: "Screening", appliedAt: "20 Oct, 2023", score: 4.0, isReferred: false, assessmentStatus: "Completed", avatar: "https://i.pravatar.cc/150?img=47" },
    { name: "Randy Dibbert", stage: "Screening", appliedAt: "18 Oct, 2023", score: 3.5, isReferred: false, assessmentStatus: "Completed", avatar: "https://i.pravatar.cc/150?img=14" },
    { name: "Jane Anderson", stage: "Screening", appliedAt: "18 Oct, 2023", score: 0, isReferred: false, assessmentStatus: "Pending", avatar: "J" },
    { name: "Shelia Doyle", stage: "Screening", appliedAt: "13 Oct, 2023", score: 4.5, isReferred: true, assessmentStatus: "Completed", avatar: "S" },
    { name: "Cassandra Hartmann", stage: "Screening", appliedAt: "16 Oct, 2023", score: 0, isReferred: false, assessmentStatus: "Pending", avatar: "C" },
    ...screeningExtras,
    { name: "Cameron Dickens", stage: "Interview", appliedAt: "03 Sep, 2023", score: 4.5, isReferred: false, assessmentStatus: "Completed", avatar: "https://i.pravatar.cc/150?img=15" },
    { name: "Merle Vandervoort", stage: "Interview", appliedAt: "09 Sep, 2023", score: 4.0, isReferred: false, assessmentStatus: "Completed", avatar: "https://i.pravatar.cc/150?img=23" },
    { name: "Jene Vandervort", stage: "Interview", appliedAt: "09 Sep, 2023", score: 0, isReferred: false, assessmentStatus: "Pending", avatar: "https://i.pravatar.cc/150?img=49" },
    { name: "Lola Kirlin", stage: "Test", appliedAt: "03 Sep, 2023", score: 4.5, isReferred: true, assessmentStatus: "Completed", avatar: "https://i.pravatar.cc/150?img=40" },
    { name: "Virgil Larkin", stage: "Test", appliedAt: "09 Sep, 2023", score: 0, isReferred: false, assessmentStatus: "Pending", avatar: "https://i.pravatar.cc/150?img=13" },
  ];

  return rows.map((c, index) => ({
    id: `fallback-${index + 1}`,
    ...c,
  }));
}
