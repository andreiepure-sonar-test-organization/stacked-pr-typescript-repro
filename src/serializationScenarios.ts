type SerializationScenario = { readonly name: string; readonly input: number };

export const serializationScenarios: readonly SerializationScenario[] = [
  { name: "metrics-20261203T1038Z-c-01", input: 301 },
  { name: "metrics-20261203T1038Z-c-02", input: 302 },
  { name: "metrics-20261203T1038Z-c-03", input: 303 },
  { name: "metrics-20261203T1038Z-c-04", input: 304 },
  { name: "metrics-20261203T1038Z-c-05", input: 305 },
  { name: "metrics-20261203T1038Z-c-06", input: 306 },
  { name: "metrics-20261203T1038Z-c-07", input: 307 },
  { name: "metrics-20261203T1038Z-c-08", input: 308 },
  { name: "metrics-20261203T1038Z-c-09", input: 309 },
  { name: "metrics-20261203T1038Z-c-10", input: 310 },
  { name: "metrics-20261203T1038Z-c-11", input: 311 },
  { name: "metrics-20261203T1038Z-c-12", input: 312 },
  { name: "metrics-20261203T1038Z-c-13", input: 313 },
  { name: "metrics-20261203T1038Z-c-14", input: 314 },
  { name: "metrics-20261203T1038Z-c-15", input: 315 },
  { name: "metrics-20261203T1038Z-c-16", input: 316 },
  { name: "metrics-20261203T1038Z-c-17", input: 317 },
  { name: "metrics-20261203T1038Z-c-18", input: 318 },
  { name: "metrics-20261203T1038Z-c-19", input: 319 },
  { name: "metrics-20261203T1038Z-c-20", input: 320 },
  { name: "metrics-20261203T1038Z-c-21", input: 321 },
  { name: "metrics-20261203T1038Z-c-22", input: 322 },
  { name: "metrics-20261203T1038Z-c-23", input: 323 },
  { name: "metrics-20261203T1038Z-c-24", input: 324 },
  { name: "metrics-20261203T1038Z-c-25", input: 325 },
  { name: "metrics-20261203T1038Z-c-26", input: 326 },
  { name: "metrics-20261203T1038Z-c-27", input: 327 },
  { name: "metrics-20261203T1038Z-c-28", input: 328 },
  { name: "metrics-20261203T1038Z-c-29", input: 329 },
  { name: "metrics-20261203T1038Z-c-30", input: 330 },
];

export function evaluateSerializationScenarios(): readonly number[] {
  return serializationScenarios.map((scenario) => scenario.input);
}
