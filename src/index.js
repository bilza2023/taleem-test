import { createRegistry } from "./registry.js";
import { createEngine } from "./engine.js";

export function createTestEngine() {
  const registry = createRegistry();
  const engine = createEngine(registry);

  return {
    checkAnswer: engine.checkAnswer,
    checkTest: engine.checkTest,
    registerType: registry.registerType
  };
}