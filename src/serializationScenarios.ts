import { burst01 } from "./serializationFixture.js";

type SerializationScenario = { readonly name: string; readonly input: number };

export const serializationScenarios: readonly SerializationScenario[] = [
  { name: "baseline", input: 0 },
{ name: "slow-burst-06", input: 6 },
{ name: "slow-burst-07", input: 7 },
{ name: "slow-burst-08", input: 8 },
{ name: "slow-burst-09", input: 9 },
{ name: "slow-burst-10", input: 10 },
];

export function evaluateSerializationScenarios(): readonly number[] {
  return serializationScenarios.map((scenario) => burst01(scenario.input));
}
