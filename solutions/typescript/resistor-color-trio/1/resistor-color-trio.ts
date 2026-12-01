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
]

const getValue = (color: string): number => {
  const value: number = COLOR.indexOf(color)
  if (value == -1)
    throw new Error("Invalid color")
  return value
}

const getTens = (color: string): number => {
  let index: number = getValue(color)
  let value: number = 1

  if (index === 0)
    return value
  while (index > 0)
  {
    value = value * 10
    index--
  }
  return value
}

const getUnit = (multiplier: number): string => {
  switch(true){
    case multiplier == 1:
        return " kiloohms"
    case multiplier == 2:
        return " megaohms"
    case multiplier == 3:
        return " gigaohms"
    default:
        return " ohms"
  }
}

export function decodedResistorValue(color: string[]): string {
  let value: number = 0
  let unit: string = ""
  let multiplier: number = 0
  
  value = getValue(color[0]) * 10 + getValue(color[1])
  if (getTens(color[2]) > 0)
    value = value * getTens(color[2])
  while (value >= 1000) {
    value = value / 1000
    multiplier++
  }
  unit = getUnit(multiplier)
  return value.toString() + unit
}
