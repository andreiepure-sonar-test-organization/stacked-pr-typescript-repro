import { burst01 } from "./serializationFixture.js";

type SerializationScenario = { readonly name: string; readonly input: number };

export const serializationScenarios: readonly SerializationScenario[] = [
  { name: "baseline", input: 0 },
  { name: "s1-r1-c1", input: 732 },
  { name: "s1-r1-c2", input: 802 },
  { name: "s1-r1-c3", input: 129 },
  { name: "s1-r1-c4", input: 538 },
  { name: "s1-r1-c5", input: 334 },
];

export function evaluateSerializationScenarios(): readonly number[] {
  return serializationScenarios.map((scenario) => burst01(scenario.input));
}
