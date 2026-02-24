import { describe, it, expect } from "vitest";
import { evaluate } from "../src/types/order.js";

describe("Order evaluator", () => {
  const question = {
    id: "q7",
    type: "order",
    marks: 3,
    data: {
      correct: ["b", "c", "a"]
    }
  };

  it("returns correct when order matches exactly", () => {
    const result = evaluate(question, {
      questionId: "q7",
      value: ["b", "c", "a"]
    });

    expect(result.correct).toBe(true);
    expect(result.score).toBe(3);
  });

  it("returns wrong when order is incorrect", () => {
    const result = evaluate(question, {
      questionId: "q7",
      value: ["a", "b", "c"]
    });

    expect(result.correct).toBe(false);
    expect(result.score).toBe(0);
  });

  it("returns wrong when partially correct but wrong position", () => {
    const result = evaluate(question, {
      questionId: "q7",
      value: ["b", "a", "c"]
    });

    expect(result.correct).toBe(false);
  });

  it("returns wrong when incomplete", () => {
    const result = evaluate(question, {
      questionId: "q7",
      value: ["b", "c"]
    });

    expect(result.correct).toBe(false);
  });
});