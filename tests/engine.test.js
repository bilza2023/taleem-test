import { describe, it, expect } from "vitest";
import { createTestEngine } from "../src/index.js";

describe("taleem-test engine", () => {
  const engine = createTestEngine();

  const test = {
    id: "t1",
    questions: [
      {
        id: "q1",
        type: "mcq",
        marks: 2,
        data: {
          correct: "b"
        }
      }
    ]
  };

  it("checks single mcq question", () => {
    const answer = { questionId: "q1", value: "b" };

    const result = engine.checkAnswer(test.questions[0], answer);

    expect(result.correct).toBe(true);
    expect(result.score).toBe(2);
  });

  it("evaluates full test", () => {
    const answers = [{ questionId: "q1", value: "b" }];

    const result = engine.checkTest(test, answers);

    expect(result.totalScore).toBe(2);
    expect(result.correctCount).toBe(1);
    expect(result.percentage).toBe(100);
  });
});