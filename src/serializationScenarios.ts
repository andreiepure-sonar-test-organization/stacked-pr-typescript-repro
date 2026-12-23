import { burst01 } from "./serializationFixture.js";

type Scenario = { readonly name: string; readonly input: number };

export const scenarios: readonly Scenario[] = [
  { name: "case-01", input: 10 },
  { name: "case-02", input: 11 },
  { name: "case-03", input: 12 },
  { name: "case-04", input: 13 },
  { name: "case-05", input: 14 },
  { name: "case-06", input: 15 },
  { name: "case-07", input: 16 },
  { name: "case-08", input: 17 },
];

export function evaluateScenarios(): readonly number[] {
  return scenarios.map((scenario) => burst01(scenario.input));
}
