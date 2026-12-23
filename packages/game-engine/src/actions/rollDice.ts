export const rollDice = (dice: number) => {
  return Array.from({ length: dice }, () => Math.floor(Math.random() * 6) + 1);
};
