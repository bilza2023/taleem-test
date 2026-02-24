export const type = "match";

function deepEqual(objA = {}, objB = {}) {
  const keysA = Object.keys(objA);
  const keysB = Object.keys(objB);

  if (keysA.length !== keysB.length) return false;

  return keysA.every(key => objA[key] === objB[key]);
}

export function evaluate(question, answer) {
  const correctMap = question.data.correct || {};
  const userMap = answer?.value || {};

  const isCorrect = deepEqual(userMap, correctMap);

  return {
    questionId: question.id,
    correct: isCorrect,
    score: isCorrect ? question.marks : 0,
    maxScore: question.marks
  };
}