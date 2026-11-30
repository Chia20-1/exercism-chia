const COLORS = ["black", "brown", "red", "orange", "yellow", "green", "blue", "violet", "grey", "white"]

export function decodedValue(colors: string[]): number {
  if (!(colors.every(color => COLORS.includes(color))))
    throw new Error("One or more provided color is invalid.")
  let value: number = 0
  let index: number = 0

  while (index < 2)
  {
    value = value * 10 + COLORS.indexOf(colors[index])
    index++
  }
  return value
}
