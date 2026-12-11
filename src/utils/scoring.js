import {
  SCALE_QUESTIONS,
  ESSAY_QUESTIONS,
  SCALE_CATEGORIES,
} from "../data/testData";

export function evaluateScaleResult(scaleAnswers = {}) {
  let totalScore = 0;
  let answeredCount = 0;

  SCALE_QUESTIONS.forEach((q) => {
    const val = scaleAnswers[q.id];
    if (typeof val === "number" && val >= 1 && val <= 5) {
      totalScore += val;
      answeredCount += 1;
    }
  });

  const averageNum = Number((totalScore / SCALE_QUESTIONS.length).toFixed(2));
  const averageFormatted = averageNum.toFixed(2).replace(".", ",");

  const matched =
    SCALE_CATEGORIES.find(
      (cat) => averageNum >= cat.min && averageNum <= cat.max
    ) || SCALE_CATEGORIES[0];

  return {
    totalScore,
    maxScore: SCALE_QUESTIONS.length * 5, // 50
    answeredCount,
    averageNum,
    averageFormatted,
    category: matched.level,
    badgeClass: matched.badgeClass,
  };
}

export function evaluateEssayResult(essayGrades = {}) {
  let totalScore = 0;
  let gradedCount = 0;

  ESSAY_QUESTIONS.forEach((q) => {
    const gradeObj = essayGrades[q.id];
    if (
      gradeObj &&
      typeof gradeObj.score === "number" &&
      gradeObj.score >= 1 &&
      gradeObj.score <= 5
    ) {
      totalScore += gradeObj.score;
      gradedCount += 1;
    }
  });

  const isComplete = gradedCount === ESSAY_QUESTIONS.length;
  const averageNum =
    gradedCount > 0
      ? Number((totalScore / ESSAY_QUESTIONS.length).toFixed(2))
      : 0;
  const averageFormatted = averageNum.toFixed(2).replace(".", ",");

  return {
    totalScore,
    maxScore: ESSAY_QUESTIONS.length * 5, // 25
    gradedCount,
    totalItems: ESSAY_QUESTIONS.length,
    isComplete,
    averageNum,
    averageFormatted,
  };
}

export function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}