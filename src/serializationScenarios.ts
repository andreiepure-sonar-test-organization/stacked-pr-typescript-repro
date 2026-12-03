type SerializationScenario = { readonly name: string; readonly input: number };

export const serializationScenarios: readonly SerializationScenario[] = [
  { name: "metrics-20261203T1038Z-b-01", input: 301 },
  { name: "metrics-20261203T1038Z-b-02", input: 302 },
  { name: "metrics-20261203T1038Z-b-03", input: 303 },
  { name: "metrics-20261203T1038Z-b-04", input: 304 },
  { name: "metrics-20261203T1038Z-b-05", input: 305 },
  { name: "metrics-20261203T1038Z-b-06", input: 306 },
  { name: "metrics-20261203T1038Z-b-07", input: 307 },
  { name: "metrics-20261203T1038Z-b-08", input: 308 },
  { name: "metrics-20261203T1038Z-b-09", input: 309 },
  { name: "metrics-20261203T1038Z-b-10", input: 310 },
  { name: "metrics-20261203T1038Z-b-11", input: 311 },
  { name: "metrics-20261203T1038Z-b-12", input: 312 },
  { name: "metrics-20261203T1038Z-b-13", input: 313 },
  { name: "metrics-20261203T1038Z-b-14", input: 314 },
  { name: "metrics-20261203T1038Z-b-15", input: 315 },
  { name: "metrics-20261203T1038Z-b-16", input: 316 },
  { name: "metrics-20261203T1038Z-b-17", input: 317 },
  { name: "metrics-20261203T1038Z-b-18", input: 318 },
  { name: "metrics-20261203T1038Z-b-19", input: 319 },
  { name: "metrics-20261203T1038Z-b-20", input: 320 },
  { name: "metrics-20261203T1038Z-b-21", input: 321 },
  { name: "metrics-20261203T1038Z-b-22", input: 322 },
  { name: "metrics-20261203T1038Z-b-23", input: 323 },
  { name: "metrics-20261203T1038Z-b-24", input: 324 },
  { name: "metrics-20261203T1038Z-b-25", input: 325 },
  { name: "metrics-20261203T1038Z-b-26", input: 326 },
  { name: "metrics-20261203T1038Z-b-27", input: 327 },
  { name: "metrics-20261203T1038Z-b-28", input: 328 },
  { name: "metrics-20261203T1038Z-b-29", input: 329 },
  { name: "metrics-20261203T1038Z-b-30", input: 330 },
];

export function evaluateSerializationScenarios(): readonly number[] {
  return serializationScenarios.map((scenario) => scenario.input);
}
