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

const UNITS = [
  {divisor: 1_000_000_000, label: "gigaohms"},
  {divisor: 1_000_000, label: "megaohms"},
  {divisor: 1_000, label: "kiloohms"},
  {divisor: 1, label: "ohms"},
] as const

type Color = typeof COLOR[number]

const getValue = (color: Color): number => COLOR.indexOf(color)

export function decodedResistorValue(color: Color[]): string {
  const digits: number = getValue(color[0]) * 10 + getValue(color[1])
  const exponent: number = getValue(color[2])
  const value: number = digits * 10 ** exponent

  const unit = UNITS.find(unit => value >= unit.divisor)
    ?? {divisor: 1, label: "ohms"}
  return `${value / unit.divisor} ${unit.label}`
}
