
export const type = "multi";

function arraysEqual(a = [], b = []) {
  if (a.length !== b.length) return false;

  const sortedA = [...a].sort();
  const sortedB = [...b].sort();

  return sortedA.every((val, i) => val === sortedB[i]);
}

export function evaluate(question, answer) {
  const correctValues = question.data.correct || [];
  const userValues = answer?.value || [];

  const isCorrect = arraysEqual(userValues, correctValues);

  return {
    questionId: question.id,
    correct: isCorrect,
    score: isCorrect ? question.marks : 0,
    maxScore: question.marks
  };
}