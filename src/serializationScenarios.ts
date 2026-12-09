import { burst01 } from "./serializationFixture.js";

type SerializationScenario = { readonly name: string; readonly input: number };

export const serializationScenarios: readonly SerializationScenario[] = [
  { name: "baseline", input: 0 },
  { name: "s2-r1-c1", input: 180 },
  { name: "s2-r1-c2", input: 823 },
  { name: "s2-r1-c3", input: 123 },
  { name: "s2-r1-c4", input: 118 },
  { name: "s2-r1-c5", input: 0 },
];

export function evaluateSerializationScenarios(): readonly number[] {
  return serializationScenarios.map((scenario) => burst01(scenario.input));
}
