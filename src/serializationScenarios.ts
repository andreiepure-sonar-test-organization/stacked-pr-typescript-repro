import { burst01 } from "./serializationFixture.js";

type SerializationScenario = { readonly name: string; readonly input: number };

export const serializationScenarios: readonly SerializationScenario[] = [
  { name: "baseline", input: 0 },
  { name: "pr1277-run1-round1", input: 11 },
  { name: "pr1277-run1-round2", input: 12 },
  { name: "pr1277-run1-round3", input: 13 },
  { name: "pr1277-run1-round4", input: 14 },
  { name: "pr1277-run1-round5", input: 15 },
];

export function evaluateSerializationScenarios(): readonly number[] {
  return serializationScenarios.map((scenario) => burst01(scenario.input));
}
