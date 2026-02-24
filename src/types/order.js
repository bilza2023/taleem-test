export const type = "order";

function arraysEqual(a = [], b = []) {
  if (a.length !== b.length) return false;

  return a.every((val, i) => val === b[i]);
}

export function evaluate(question, answer) {
  const correctOrder = question.data.correct || [];
  const userOrder = answer?.value || [];

  const isCorrect = arraysEqual(userOrder, correctOrder);

  return {
    questionId: question.id,
    correct: isCorrect,
    score: isCorrect ? question.marks : 0,
    maxScore: question.marks
  };
}