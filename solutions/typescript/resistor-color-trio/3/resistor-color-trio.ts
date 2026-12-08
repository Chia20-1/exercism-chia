const COLOR = [
  "black",
  "brown",
  "red",
  "orange",
  "yellow",
  "green",
  "blue",
  "violet",
  "grey",
  "white",
] as const

type Colors = typeof COLOR[number]

const UNITS = [
  {"divisor": 1_000_000_000, "label": "gigaohms"},
  {"divisor": 1_000_000, "label": "megaohms"},
  {"divisor": 1_000, "label": "kiloohms"},
  {"divisor": 1, "label": "ohms"},
] as const

export const decodedResistorValue = ([band1, band2, band3]: Colors[]): string => {
  const digits = COLOR.indexOf(band1) * 10 + COLOR.indexOf(band2)
  const exponent = COLOR.indexOf(band3)
  const value = digits * 10 ** exponent
  const unit = UNITS.find(unit => value >= unit.divisor)
    ?? {divisor: 1, label: "ohms"}
  return `${value / unit.divisor} ${unit.label}`
}