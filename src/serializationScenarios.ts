import { burst01 } from "./serializationFixture.js";

type SerializationScenario = { readonly name: string; readonly input: number };

export const serializationScenarios: readonly SerializationScenario[] = [
  { name: "baseline", input: 0 },
  { name: "pr1277-run3-round1", input: 31 },
];

export function evaluateSerializationScenarios(): readonly number[] {
  return serializationScenarios.map((scenario) => burst01(scenario.input));
}
