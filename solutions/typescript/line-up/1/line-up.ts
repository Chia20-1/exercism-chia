const getQueue = (number: number): string => {
  let numeral: string = "th"
  if (![11, 12, 13].includes(number % 100))
    if (number % 10 === 1)
      numeral = "st"
    else if (number % 10 === 2)
      numeral = "nd"
    else if (number % 10 === 3)
      numeral = "rd"
  return `${number}${numeral}`
}
  
export function format(name: string, number: number): string {
  const queue: string = getQueue(number)

  return `${name}, you are the ${queue} customer we serve today. Thank you!`
}
