/**
 * Same synthetic candidate logic as src/utils/candidateSeed.js (keep in sync)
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

function avatarFor(globalIndex) {
  if (globalIndex % 9 === 2 || globalIndex % 11 === 5) {
    return String.fromCharCode(65 + (globalIndex % 26));
  }
  return `https://i.pravatar.cc/150?img=${(globalIndex % 70) + 1}`;
}

function buildSyntheticExtras(needed, stage, dateList, nameOffset) {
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

module.exports = { buildSyntheticExtras, APPLYING_DATES, SCREENING_DATES };
