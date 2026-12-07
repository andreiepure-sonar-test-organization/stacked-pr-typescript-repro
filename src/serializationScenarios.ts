type SerializationScenario = { readonly name: string; readonly input: number };

export const serializationScenarios: readonly SerializationScenario[] = [
  { name: "metrics-20261203T1038Z-a-01", input: 301 },
  { name: "metrics-20261203T1038Z-a-02", input: 302 },
  { name: "metrics-20261203T1038Z-a-03", input: 303 },
  { name: "metrics-20261203T1038Z-a-04", input: 304 },
  { name: "metrics-20261203T1038Z-a-05", input: 305 },
  { name: "metrics-20261203T1038Z-a-06", input: 306 },
  { name: "metrics-20261203T1038Z-a-07", input: 307 },
  { name: "metrics-20261203T1038Z-a-08", input: 308 },
  { name: "metrics-20261203T1038Z-a-09", input: 309 },
  { name: "metrics-20261203T1038Z-a-10", input: 310 },
  { name: "metrics-20261203T1038Z-a-11", input: 311 },
  { name: "metrics-20261203T1038Z-a-12", input: 312 },
  { name: "metrics-20261203T1038Z-a-13", input: 313 },
  { name: "metrics-20261203T1038Z-a-14", input: 314 },
  { name: "metrics-20261203T1038Z-a-15", input: 315 },
  { name: "metrics-20261203T1038Z-a-16", input: 316 },
  { name: "metrics-20261203T1038Z-a-17", input: 317 },
  { name: "metrics-20261203T1038Z-a-18", input: 318 },
  { name: "metrics-20261203T1038Z-a-19", input: 319 },
  { name: "metrics-20261203T1038Z-a-20", input: 320 },
  { name: "metrics-20261203T1038Z-a-21", input: 321 },
  { name: "metrics-20261203T1038Z-a-22", input: 322 },
  { name: "metrics-20261203T1038Z-a-23", input: 323 },
  { name: "metrics-20261203T1038Z-a-24", input: 324 },
  { name: "metrics-20261203T1038Z-a-25", input: 325 },
  { name: "metrics-20261203T1038Z-a-26", input: 326 },
  { name: "metrics-20261203T1038Z-a-27", input: 327 },
  { name: "metrics-20261203T1038Z-a-28", input: 328 },
  { name: "metrics-20261203T1038Z-a-29", input: 329 },
  { name: "metrics-20261203T1038Z-a-30", input: 330 },
  { name: "legacy-off-20261203T163323Z-01", input: 331 },
  { name: "legacy-off-20261203T163323Z-02", input: 332 },
  { name: "legacy-off-20261203T163323Z-03", input: 333 },
  { name: "legacy-off-20261203T163323Z-04", input: 334 },
  { name: "legacy-off-20261203T163323Z-05", input: 335 },
  { name: "legacy-retest-20261207T101901Z-01", input: 1036 },
];

export function evaluateSerializationScenarios(): readonly number[] {
  return serializationScenarios.map((scenario) => scenario.input);
}
