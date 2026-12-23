import getPath from "./pathfinding/getPath.ts";
import type { SkillType } from "./types.ts";

export const Player = () => {
  const playerState = {
    mapPosition: "A",
    maxSteps: 2,
    actionsRemaining: 2,
    money: 2,
    actionsStory: new Set<string>(),
    baseSkills: {
      knowledge: 0,
      communication: 0,
      will: 0,
      strength: 0,
      attention: 0,
    },
    skillUpgrades: {
      knowledge: 0,
      communication: 0,
      will: 0,
      strength: 0,
      attention: 0,
    },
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
      // Array.isArray(startPos) &&
      // startPos.includes(direction) &&
      playerState.maxSteps > 0 &&
      playerState.actionsRemaining > 0
    ) {
      const result = getPath(mapState, "A", direction);
      return result;
    } else {
      throw new Error("Invalid move");
    }
  };

  const getMoney = (amount: number) => {
    playerState.money += amount;
  };

  const endOfTurn = (fn: () => void) => {
    playerState.maxSteps = 2;
    playerState.actionsRemaining = 2;
    playerState.actionsStory.clear();
    fn();
  };

  const getSkillValue = (skill: keyof SkillType) => {
    return playerState.baseSkills[skill] + playerState.skillUpgrades[skill];
  };

  const upgradeSkill = (skill: keyof SkillType) => {
    playerState.skillUpgrades[skill]++;
  };

  return {
    playerState,
    movePlayer,
    endOfTurn,
    getMoney,
    getSkillValue,
    upgradeSkill,
  };
};
