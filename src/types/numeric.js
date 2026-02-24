export const type = "numeric";

export function evaluate(question, answer) {
  const correctValue = question.data.correct;
  const tolerance = question.data.tolerance ?? 0;

  const userValue = Number(answer?.value);
  const isNumber = !Number.isNaN(userValue);

  const isCorrect =
    isNumber &&
    Math.abs(userValue - correctValue) <= tolerance;

  return {
    questionId: question.id,
    correct: isCorrect,
    score: isCorrect ? question.marks : 0,
    maxScore: question.marks
  };
}