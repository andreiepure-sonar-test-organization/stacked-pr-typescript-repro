import { burst01 } from "./serializationFixture.js";

type SerializationScenario = { readonly name: string; readonly input: number };

export const serializationScenarios: readonly SerializationScenario[] = [
  { name: "baseline", input: 0 },
  { name: "baseline-retry", input: -1 },
{ name: "debounce-burst-01", input: 1 },
{ name: "debounce-burst-02", input: 2 },
{ name: "debounce-burst-03", input: 3 },
{ name: "debounce-burst-04", input: 4 },
{ name: "debounce-burst-05", input: 5 },
{ name: "debounce-burst-06", input: 6 },
{ name: "debounce-burst-07", input: 7 },
{ name: "debounce-burst-08", input: 8 },
{ name: "debounce-burst-09", input: 9 },
{ name: "debounce-burst-10", input: 10 },
{ name: "debounce-burst-11", input: 11 },
{ name: "debounce-burst-12", input: 12 },
{ name: "debounce-burst-13", input: 13 },
{ name: "debounce-burst-14", input: 14 },
{ name: "debounce-burst-15", input: 15 },
{ name: "debounce-burst-16", input: 16 },
{ name: "debounce-burst-17", input: 17 },
{ name: "debounce-burst-18", input: 18 },
{ name: "debounce-burst-19", input: 19 },
{ name: "debounce-burst-20", input: 20 },
{ name: "debounce-burst-21", input: 21 },
{ name: "debounce-burst-22", input: 22 },
{ name: "debounce-burst-23", input: 23 },
{ name: "debounce-burst-24", input: 24 },
{ name: "debounce-burst-25", input: 25 },
{ name: "debounce-burst-26", input: 26 },
{ name: "debounce-burst-27", input: 27 },
{ name: "debounce-burst-28", input: 28 },
{ name: "debounce-burst-29", input: 29 },
{ name: "debounce-burst-30", input: 30 },
{ name: "sequenced-burst-01", input: 101 },
{ name: "sequenced-burst-02", input: 102 },
{ name: "sequenced-burst-03", input: 103 },
{ name: "sequenced-burst-04", input: 104 },
{ name: "sequenced-burst-05", input: 105 },
{ name: "sequenced-burst-06", input: 106 },
{ name: "sequenced-burst-07", input: 107 },
{ name: "sequenced-burst-08", input: 108 },
{ name: "sequenced-burst-09", input: 109 },
{ name: "sequenced-burst-10", input: 110 },
{ name: "sequenced-burst-11", input: 111 },
{ name: "sequenced-burst-12", input: 112 },
];

export function evaluateSerializationScenarios(): readonly number[] {
  return serializationScenarios.map((scenario) => burst01(scenario.input));
}
