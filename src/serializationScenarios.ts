import { burst01 } from "./serializationFixture.js";

type SerializationScenario = { readonly name: string; readonly input: number };

export const serializationScenarios: readonly SerializationScenario[] = [
  { name: "baseline", input: 0 },
  { name: "c2-r1-c1", input: 306 },
  { name: "c2-r1-c2", input: 272 },
  { name: "c2-r1-c3", input: 517 },
  { name: "c2-r2-c1", input: 877 },
  { name: "c2-r2-c2", input: 28 },
  { name: "c2-r2-c3", input: 51 },
  { name: "c2-r3-c1", input: 806 },
  { name: "c2-r3-c2", input: 193 },
  { name: "c2-r3-c3", input: 484 },
  { name: "c2-r4-c1", input: 276 },
  { name: "c2-r4-c2", input: 397 },
  { name: "c2-r4-c3", input: 311 },
  { name: "c2-r5-c1", input: 568 },
  { name: "c2-r5-c2", input: 508 },
  { name: "c2-r5-c3", input: 499 },
];

export function evaluateSerializationScenarios(): readonly number[] {
  return serializationScenarios.map((scenario) => burst01(scenario.input));
}
