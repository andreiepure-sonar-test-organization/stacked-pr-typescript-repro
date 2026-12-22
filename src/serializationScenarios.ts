import { burst01 } from "./serializationFixture.js";

type SerializationScenario = { readonly name: string; readonly input: number };

export const serializationScenarios: readonly SerializationScenario[] = [
  { name: "baseline", input: 0 },
  { name: "pr1277-run5-round1", input: 51 },
  { name: "pr1277-run5-round2", input: 52 },
  { name: "pr1277-run5-round3", input: 53 },
  { name: "pr1277-run5-round4", input: 54 },
  { name: "pr1277-run5-round5", input: 55 },
];

export function evaluateSerializationScenarios(): readonly number[] {
  return serializationScenarios.map((scenario) => burst01(scenario.input));
}
