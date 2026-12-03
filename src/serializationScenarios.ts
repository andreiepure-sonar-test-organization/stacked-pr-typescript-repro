type SerializationScenario = { readonly name: string; readonly input: number };

export const serializationScenarios: readonly SerializationScenario[] = [
  { name: "metrics-20261203T1038Z-c-01", input: 301 },
  { name: "metrics-20261203T1038Z-c-02", input: 302 },
];

export function evaluateSerializationScenarios(): readonly number[] {
  return serializationScenarios.map((scenario) => scenario.input);
}
