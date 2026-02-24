import { describe, it, expect } from "vitest";
import { evaluate } from "../src/types/multi.js";

describe("Multi-select evaluator", () => {
  const question = {
    id: "q2",
    type: "multi",
    marks: 3,
    data: { correct: ["a", "c"] }
  };

  it("returns correct when selections match (order independent)", () => {
    const result = evaluate(question, {
      questionId: "q2",
      value: ["c", "a"]
    });

    expect(result.correct).toBe(true);
    expect(result.score).toBe(3);
  });

  it("returns wrong when selection is incomplete", () => {
    const result = evaluate(question, {
      questionId: "q2",
      value: ["a"]
    });

    expect(result.correct).toBe(false);
    expect(result.score).toBe(0);
  });

  it("returns wrong when selection has extra option", () => {
    const result = evaluate(question, {
      questionId: "q2",
      value: ["a", "c", "b"]
    });

    expect(result.correct).toBe(false);
  });
});