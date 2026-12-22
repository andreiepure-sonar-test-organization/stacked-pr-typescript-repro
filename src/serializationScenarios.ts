import { burst01 } from "./serializationFixture.js";

type SerializationScenario = { readonly name: string; readonly input: number };

export const serializationScenarios: readonly SerializationScenario[] = [
  { name: "baseline", input: 0 },
  { name: "pr1277-run2-round1", input: 21 },
  { name: "pr1277-run2-round2", input: 22 },
  { name: "pr1277-run2-round3", input: 23 },
  { name: "pr1277-run2-round4", input: 24 },
  { name: "pr1277-run2-round5", input: 25 },
];

export function evaluateSerializationScenarios(): readonly number[] {
  return serializationScenarios.map((scenario) => burst01(scenario.input));
}
