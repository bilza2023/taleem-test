import { describe, it, expect } from "vitest";
import { evaluate } from "../src/types/match.js";

describe("Match evaluator", () => {
  const question = {
    id: "q6",
    type: "match",
    marks: 4,
    data: {
      correct: {
        a: "2",
        b: "1"
      }
    }
  };

  it("returns correct when mappings match exactly", () => {
    const result = evaluate(question, {
      questionId: "q6",
      value: {
        a: "2",
        b: "1"
      }
    });

    expect(result.correct).toBe(true);
    expect(result.score).toBe(4);
  });

  it("returns wrong when one pair mismatches", () => {
    const result = evaluate(question, {
      questionId: "q6",
      value: {
        a: "1",
        b: "2"
      }
    });

    expect(result.correct).toBe(false);
    expect(result.score).toBe(0);
  });

  it("returns wrong when incomplete", () => {
    const result = evaluate(question, {
      questionId: "q6",
      value: {
        a: "2"
      }
    });

    expect(result.correct).toBe(false);
  });
});