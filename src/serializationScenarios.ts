import { burst01 } from "./serializationFixture.js";

type SerializationScenario = { readonly name: string; readonly input: number };

export const serializationScenarios: readonly SerializationScenario[] = [
  { name: "baseline", input: 0 },
  { name: "pr1277-run4-round1", input: 41 },
  { name: "pr1277-run4-round2", input: 42 },
  { name: "pr1277-run4-round3", input: 43 },
  { name: "pr1277-run4-round4", input: 44 },
  { name: "pr1277-run4-round5", input: 45 },
];

export function evaluateSerializationScenarios(): readonly number[] {
  return serializationScenarios.map((scenario) => burst01(scenario.input));
}
