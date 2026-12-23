import { countSuccesses } from "./actions/countSuccesses.ts";
import { rollDice } from "./actions/rollDice.ts";
import { SimpleMap } from "./map.ts";
import { Player } from "./Player.ts";
import type { GameStateType, PlayerType, SkillType } from "./types.ts";

export const gameEngine = () => {
  const map = SimpleMap();
  const player1 = Player();
  const player2 = Player();

  const players = [player1, player2];

  const gameState: GameStateType = {
    map,
    activePlayerIndex: 0,
    playersState: [player1.playerState, player2.playerState],
    currentSkillTest: {
      playerIndex: 0,
      skill: null,
      result: [],
      countSuccesses: 0,
    },
  };

  const getGameState = () => {
    return structuredClone(gameState);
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
    actionName: string,
    fn: (player: PlayerType) => void,
    customAction: boolean = true,
  ) => {
    if (
      gameState.playersState[playerIndex] &&
      gameState.activePlayerIndex === playerIndex
    ) {
      if (players[playerIndex].playerState.actionsStory.has(actionName)) {
        throw new Error("Action already performed");
      }
      if (!customAction) {
        fn(players[playerIndex]);
        return;
      }
      if (players[playerIndex].playerState.actionsRemaining > 0) {
        fn(players[playerIndex]);
        players[playerIndex].playerState.actionsRemaining--;
        players[playerIndex].playerState.actionsStory.add(actionName);
      } else {
        throw new Error("Player has no actions remaining");
      }
    } else {
      throw new Error("Player not found");
    }
  };

  const movePlayer = (playerIndex: number, direction: string) => {
    actionPlayer(playerIndex, "move", (player: PlayerType) =>
      player.movePlayer(direction, map),
    );
  };

  const endTurn = (playerIndex: number) => {
    actionPlayer(
      playerIndex,
      "endTurn",
      (player: PlayerType) => player.endOfTurn(() => nextPlayer()),
      false,
    );
  };

  const getPlayerMoney = (playerIndex: number) => {
    actionPlayer(playerIndex, "getMoney", (player: PlayerType) =>
      player.getMoney(2),
    );
  };

  const upgradePlayerSkill = (playerIndex: number, skill: keyof SkillType) => {
    actionPlayer(playerIndex, "upgradeSkill", (player: PlayerType) =>
      player.upgradeSkill(skill),
    );
  };

  const skillTest = (
    playerIndex: number,
    skill: keyof SkillType,
    modifier = 0,
  ) => {
    if (gameState.playersState[playerIndex]) {
      const skillValue = players[playerIndex].getSkillValue(skill);

      const skillValuesResult = skillValue + modifier;

      const dice = rollDice(skillValuesResult <= 0 ? 1 : skillValuesResult);
      const successes = countSuccesses(dice);

      gameState.currentSkillTest = {
        playerIndex,
        skill,
        result: dice,
        countSuccesses: successes,
      };
    } else {
      throw new Error("Player not found");
    }
  };

  return {
    movePlayer,
    endTurn,
    getGameState,
    getPlayerMoney,
    upgradePlayerSkill,
    skillTest,
  };
};

gameEngine();
