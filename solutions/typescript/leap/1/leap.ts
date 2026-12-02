export function isLeap(year: number): boolean {
  let output: boolean = false
  
  if (year % 4 === 0)
    if (year % 100 !== 0)
      output = true
    else 
      if (year % 400 === 0)
        output = true
  return output
}
