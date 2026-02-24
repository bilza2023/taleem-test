import { describe, it, expect } from "vitest";
import { evaluate } from "../src/types/numeric.js";

describe("Numeric evaluator", () => {
  const questionExact = {
    id: "q3",
    type: "numeric",
    marks: 2,
    data: { correct: 30, tolerance: 0 }
  };

  const questionTolerance = {
    id: "q4",
    type: "numeric",
    marks: 2,
    data: { correct: 30, tolerance: 1 }
  };

  it("returns correct for exact match", () => {
    const result = evaluate(questionExact, {
      questionId: "q3",
      value: 30
    });

    expect(result.correct).toBe(true);
    expect(result.score).toBe(2);
  });

  it("returns wrong for incorrect value", () => {
    const result = evaluate(questionExact, {
      questionId: "q3",
      value: 31
    });

    expect(result.correct).toBe(false);
    expect(result.score).toBe(0);
  });

  it("respects tolerance", () => {
    const result = evaluate(questionTolerance, {
      questionId: "q4",
      value: 31
    });

    expect(result.correct).toBe(true);
  });

  it("fails if not a number", () => {
    const result = evaluate(questionExact, {
      questionId: "q3",
      value: "abc"
    });

    expect(result.correct).toBe(false);
  });
});