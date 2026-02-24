
import * as mcq from "./types/mcq.js";
import * as multi from "./types/multi.js";
import * as numeric from "./types/numeric.js";
import * as short from "./types/short.js";
import * as match from "./types/match.js";
import * as order from "./types/order.js";

export function createRegistry() {
  const registry = new Map();

  // register core types
  registry.set(mcq.type, mcq.evaluate);
  registry.set(multi.type, multi.evaluate);
  registry.set(numeric.type, numeric.evaluate);
  registry.set(short.type, short.evaluate);
  registry.set(match.type, match.evaluate);
  registry.set(order.type, order.evaluate);

  function registerType(type, evaluatorFn) {
    if (!type || typeof evaluatorFn !== "function") {
      throw new Error("Invalid type registration");
    }
    registry.set(type, evaluatorFn);
  }

  function getEvaluator(type) {
    return registry.get(type);
  }

  return {
    registerType,
    getEvaluator
  };
}