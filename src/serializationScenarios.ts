import { burst01 } from "./serializationFixture.js";

type SerializationScenario = { readonly name: string; readonly input: number };

export const serializationScenarios: readonly SerializationScenario[] = [
  { name: "baseline", input: 0 },
  { name: "c1-r1-c1", input: 241 },
  { name: "c1-r1-c2", input: 502 },
  { name: "c1-r1-c3", input: 699 },
  { name: "c1-r2-c1", input: 684 },
  { name: "c1-r2-c2", input: 782 },
  { name: "c1-r2-c3", input: 593 },
  { name: "c1-r3-c1", input: 364 },
  { name: "c1-r3-c2", input: 762 },
  { name: "c1-r3-c3", input: 193 },
  { name: "c1-r4-c1", input: 625 },
  { name: "c1-r4-c2", input: 122 },
  { name: "c1-r4-c3", input: 787 },
  { name: "c1-r5-c1", input: 348 },
  { name: "c1-r5-c2", input: 605 },
  { name: "c1-r5-c3", input: 236 },
  { name: "c1-r6-c1", input: 757 },
  { name: "c1-r6-c2", input: 865 },
  { name: "c1-r6-c3", input: 226 },
];

export function evaluateSerializationScenarios(): readonly number[] {
  return serializationScenarios.map((scenario) => burst01(scenario.input));
}
