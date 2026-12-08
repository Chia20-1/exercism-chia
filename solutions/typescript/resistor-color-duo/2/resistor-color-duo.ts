const COLORS = [
    "black",
    "brown",
    "red",
    "orange",
    "yellow",
    "green",
    "blue",
    "violet",
    "grey",
    "white"
] as const

export type COLOR = typeof COLORS[number]

export const decodedValue = ([band1, band2]: COLOR[]): number => COLORS.indexOf(band1) * 10 + COLORS.indexOf(band2)

