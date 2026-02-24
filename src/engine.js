export function createEngine(registry) {
    function checkAnswer(question, answer) {
      const evaluator = registry.getEvaluator(question.type);
  
      if (!evaluator) {
        throw new Error(`Unknown question type: ${question.type}`);
      }
  
      return evaluator(question, answer);
    }
  
    function checkTest(test, answers = []) {
      const answerMap = new Map(
        answers.map(a => [a.questionId, a])
      );
  
      const results = [];
      let totalScore = 0;
      let maxScore = 0;
      let correctCount = 0;
      let attempted = 0;
  
      for (const question of test.questions) {
        const answer = answerMap.get(question.id);
  
        const result = checkAnswer(question, answer);
  
        if (answer) attempted++;
        if (result.correct) correctCount++;
  
        totalScore += result.score;
        maxScore += result.maxScore;
  
        results.push(result);
      }
  
      return {
        testId: test.id,
        totalQuestions: test.questions.length,
        attempted,
        correctCount,
        totalScore,
        maxScore,
        percentage: maxScore
          ? (totalScore / maxScore) * 100
          : 0,
        results
      };
    }
  
    return {
      checkAnswer,
      checkTest
    };
  }