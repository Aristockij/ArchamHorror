export const Player = () => {
  const playerState = {
    mapPosition: "A",
    maxSteps: 2,
  };

  const movePlayer = (
    direction: string,
    mapState: Record<string, string[]>,
  ) => {
    let startPos = mapState[playerState.mapPosition as keyof typeof mapState];

    if (!mapState[direction]) {
      throw new Error("direction not found in map");
    }

    if (
      Array.isArray(startPos) &&
      startPos.includes(direction) &&
      playerState.maxSteps > 0
    ) {
      playerState.mapPosition = direction as unknown as string;
      playerState.maxSteps--;
    } else {
      throw new Error("Invalid move");
    }
  };

  const endOfRound = (fn: () => void) => {
    playerState.maxSteps = 2;
    fn();
  };

  return { playerState, movePlayer, endOfRound };
};
