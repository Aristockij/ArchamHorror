import { SimpleMap } from "./map.ts";
import { Player } from "./Player.ts";
import type { PlayerType } from "./types.ts";

export const gameEngine = () => {
  const map = SimpleMap();
  const player1 = Player();
  const player2 = Player();

  const players = [player1, player2];

  const gameState = {
    map,
    activePlayerIndex: 0,
    playersState: [player1.playerState, player2.playerState],
  };

  const copyGameState = () => {
    return JSON.parse(JSON.stringify(gameState));
  };

  const nextPlayer = () => {
    gameState.activePlayerIndex++;
    if (gameState.activePlayerIndex >= players.length) {
      gameState.activePlayerIndex = 0;
    }

    return gameState.activePlayerIndex;
  };

  const actionPlayer = (
    playerIndex: number,
    fn: (player: PlayerType) => void,
  ) => {
    if (
      gameState.playersState[playerIndex] &&
      gameState.activePlayerIndex === playerIndex
    ) {
      fn(players[playerIndex]);
    } else {
      throw new Error("Player not found");
    }
  };

  const movePlayer = (playerIndex: number, direction: string) => {
    actionPlayer(playerIndex, (player: PlayerType) =>
      player.movePlayer(direction, map),
    );
  };

  const endTurn = (playerIndex: number) => {
    actionPlayer(playerIndex, (player: PlayerType) =>
      player.endOfRound(() => nextPlayer()),
    );
  };

  return { movePlayer, endTurn, copyGameState };
};

gameEngine();
