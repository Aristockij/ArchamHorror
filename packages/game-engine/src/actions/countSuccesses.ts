export const countSuccesses = (countDice: number[]) => {
  return countDice.filter((dice) => dice >= 5).length;
};
