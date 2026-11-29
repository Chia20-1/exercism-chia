export const colorCode = (color: string): number => {
  if (!COLORS.includes(color)) {
    throw new Error('Invalid color')
  }
  return COLORS.indexOf(color)  
}

export const COLORS: string[] = ["black", "brown", "red", "orange", "yellow", "green", "blue", "violet", "grey", "white"]
