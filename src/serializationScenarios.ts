import { burst01 } from "./serializationFixture.js";

type SerializationScenario = { readonly name: string; readonly input: number };

export const serializationScenarios: readonly SerializationScenario[] = [
  { name: "baseline", input: 0 },
  { name: "pr1277-run3-round1", input: 31 },
  { name: "pr1277-run3-round2", input: 32 },
  { name: "pr1277-run3-round3", input: 33 },
  { name: "pr1277-run3-round4", input: 34 },
  { name: "pr1277-run3-round5", input: 35 },
];

export function evaluateSerializationScenarios(): readonly number[] {
  return serializationScenarios.map((scenario) => burst01(scenario.input));
}
