import { describe, it, expect } from "vitest";
import { evaluate } from "../src/types/mcq.js";

describe("MCQ evaluator", () => {
  const question = {
    id: "q1",
    type: "mcq",
    marks: 2,
    data: { correct: "b" }
  };

  it("returns correct when answer matches", () => {
    const result = evaluate(question, { questionId: "q1", value: "b" });

    expect(result.correct).toBe(true);
    expect(result.score).toBe(2);
  });

  it("returns wrong when answer mismatches", () => {
    const result = evaluate(question, { questionId: "q1", value: "a" });

    expect(result.correct).toBe(false);
    expect(result.score).toBe(0);
  });
});