import { countSuccesses } from "./actions/countSuccesses.ts";
import { rollDice } from "./actions/rollDice.ts";
import { SimpleMap } from "./map.ts";
import { Player } from "./Player.ts";
import type {
  GameStateType,
  InvestigatorType,
  PlayerType,
  SkillType,
} from "./types.ts";

export const gameEngine = () => {
  const map = SimpleMap();

  const players: PlayerType[] = [];

  const gameState: GameStateType = {
    map,
    activePlayerIndex: 0,
    currentSkillTest: null,

    get playersState() {
      return players.map((player) => {
        return {
          actionsRemaining: player.playerState.actionsRemaining,
          actionsStory: player.playerState.actionsStory,
          investigator: player.investigator?.investigatorState ?? null,
        };
      });
    },
  };

  const addPlayer = () => {
    const player = Player();
    players.push(player);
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
    fn: (player: PlayerType, investigator: InvestigatorType) => void,
    customAction: boolean = true,
  ) => {
    if (
      gameState.playersState[playerIndex] &&
      gameState.activePlayerIndex === playerIndex
    ) {
      if (players[playerIndex].playerState.actionsStory.has(actionName)) {
        throw new Error("Action already performed");
      }
      if (!players[playerIndex].investigator) {
        throw new Error("Player has no investigator");
      }
      if (!customAction) {
        fn(players[playerIndex], players[playerIndex].investigator);
        return;
      }
      if (players[playerIndex].playerState.actionsRemaining > 0) {
        fn(players[playerIndex], players[playerIndex].investigator);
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
    actionPlayer(
      playerIndex,
      "move",
      (player: PlayerType, investigator: InvestigatorType) =>
        investigator.movePlayer(direction, map),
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
    actionPlayer(
      playerIndex,
      "getMoney",
      (player: PlayerType, investigator: InvestigatorType) =>
        investigator.getMoney(2),
    );
  };

  const upgradePlayerSkill = (playerIndex: number, skill: keyof SkillType) => {
    actionPlayer(
      playerIndex,
      "upgradeSkill",
      (player: PlayerType, investigator: InvestigatorType) =>
        investigator.upgradeSkill(skill),
    );
  };

  const skillTest = (
    playerIndex: number,
    skill: keyof SkillType,
    modifier = 0,
  ) => {
    if (!players[playerIndex].investigator) {
      throw new Error("Player not found");
    }
    if (gameState.currentSkillTest !== null) {
      throw new Error("Skill test already in progress");
    }
    if (!players[playerIndex].investigator) {
      throw new Error("Player has no investigator");
    }

    const skillValue = players[playerIndex].investigator.getSkillValue(skill);

    const skillValuesResult = skillValue + modifier;

    const dice = rollDice(skillValuesResult <= 0 ? 1 : skillValuesResult);
    const successes = countSuccesses(dice);

    gameState.currentSkillTest = {
      playerIndex,
      skill,
      result: dice,
      countSuccesses: successes,
    };
  };

  const finishSkillTest = () => {
    if (!gameState.currentSkillTest) {
      throw new Error("Skill test not in progress");
    }
    if (!gameState.currentSkillTest.skill) {
      throw new Error("Skill test not in progress");
    }
    gameState.currentSkillTest = null;
    return true;
  };

  const rerollDice = (indexDice: number) => {
    if (!gameState.currentSkillTest) {
      throw new Error("Skill test not in progress");
    }
    if (!gameState.currentSkillTest.result[indexDice]) {
      throw new Error("Dice not found");
    }
    if (gameState.currentSkillTest.result[indexDice] < 5) {
      gameState.currentSkillTest.result[indexDice] = rollDice(1)[0];
      gameState.currentSkillTest.countSuccesses = countSuccesses(
        gameState.currentSkillTest.result,
      );
    } else {
      throw new Error("Dice is already a success");
    }
  };

  const rerollWithSomeSkills = (indexDice: number, skill: keyof SkillType) => {
    if (!gameState.currentSkillTest) {
      throw new Error("Skill test not in progress");
    }

    const playerIndex = gameState.currentSkillTest.playerIndex;

    if (!players[playerIndex].investigator) {
      throw new Error("Player has no investigator");
    }
    if (
      !players[playerIndex].investigator.investigatorState.skillUpgrades[skill]
    ) {
      throw new Error("Player has no skill upgrades");
    }
    if (
      players[playerIndex].investigator.investigatorState.skillUpgrades[
        skill
      ] <= 0
    ) {
      throw new Error("No skill upgrades remaining");
    }

    rerollDice(indexDice);
    players[playerIndex].investigator.investigatorState.skillUpgrades[skill]--;
  };

  const rerollWithClue = (indexDice: number, skill: keyof SkillType) => {
    if (!gameState.currentSkillTest) {
      throw new Error("Skill test not in progress");
    }
    if (!gameState.currentSkillTest.playerIndex) {
      throw new Error("Player index not found");
    }
    const playerIndex = gameState.currentSkillTest.playerIndex;
    if (!players[playerIndex].investigator) {
      throw new Error("Player has no investigator");
    }
    if (players[playerIndex].investigator.investigatorState.clueCount <= 0) {
      throw new Error("No clues remaining");
    }
    rerollDice(indexDice);
    players[playerIndex].investigator.investigatorState.clueCount--;
  };

  const assignInvestigator = (
    playerIndex: number,
    investigatorName: string,
    mapPosition: string,
  ) => {
    if (!players[playerIndex]) {
      throw new Error("Player not found");
    }
    if (
      players.some(
        (player) =>
          player.investigator?.investigatorState.name === investigatorName,
      )
    ) {
      throw new Error("investigatorState is already assigned");
    }
    if (players[playerIndex].investigator) {
      throw new Error("Investigator is already assigned");
    }
    players[playerIndex].assignInvestigator(investigatorName, mapPosition);
  };

  return {
    movePlayer,
    endTurn,
    getGameState,
    getPlayerMoney,
    upgradePlayerSkill,
    skillTest,
    finishSkillTest,
    rerollWithSomeSkills,
    rerollWithClue,
    addPlayer,
    assignInvestigator,
  };
};

gameEngine();
