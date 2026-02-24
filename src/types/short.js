
export const type = "short";

function normalize(text) {
  return String(text || "")
    .trim()
    .toLowerCase();
}

export function evaluate(question, answer) {
  const accepted = question.data.accepted || [];
  const userValue = normalize(answer?.value);

  const isCorrect = accepted
    .map(normalize)
    .includes(userValue);

  return {
    questionId: question.id,
    correct: isCorrect,
    score: isCorrect ? question.marks : 0,
    maxScore: question.marks
  };
}