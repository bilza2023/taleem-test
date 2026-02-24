import { describe, it, expect } from "vitest";
import { evaluate } from "../src/types/short.js";

describe("Short text evaluator", () => {
  const question = {
    id: "q5",
    type: "short",
    marks: 1,
    data: { accepted: ["paris", "paris france"] }
  };

  it("accepts exact match", () => {
    const result = evaluate(question, {
      questionId: "q5",
      value: "paris"
    });

    expect(result.correct).toBe(true);
    expect(result.score).toBe(1);
  });

  it("is case insensitive", () => {
    const result = evaluate(question, {
      questionId: "q5",
      value: "Paris"
    });

    expect(result.correct).toBe(true);
  });

  it("trims whitespace", () => {
    const result = evaluate(question, {
      questionId: "q5",
      value: "  paris  "
    });

    expect(result.correct).toBe(true);
  });

  it("fails for wrong answer", () => {
    const result = evaluate(question, {
      questionId: "q5",
      value: "london"
    });

    expect(result.correct).toBe(false);
    expect(result.score).toBe(0);
  });
});