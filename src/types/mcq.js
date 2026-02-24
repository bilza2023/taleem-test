export const type = "mcq";

export function evaluate(question, answer) {
  const correctValue = question.data.correct;
  const isCorrect = answer?.value === correctValue;

  return {
    questionId: question.id,
    correct: isCorrect,
    score: isCorrect ? question.marks : 0,
    maxScore: question.marks
  };
}