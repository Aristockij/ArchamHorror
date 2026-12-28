import getPath from "./pathfinding/getPath.ts";
import type { SkillType } from "./types.ts";

export const Investigator = (name: string, mapPosition: string) => {
  const investigatorState = {
    name,
    mapPosition,
    maxSteps: 2,
    clueCount: 0,
    health: 7,
    maxHealth: 7,
    sanity: 6,
    maxSanity: 6,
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
    money: 2,
  };

  const movePlayer = (
    direction: string,
    mapState: Record<string, string[]>,
  ) => {
    if (!mapState[direction]) {
      throw new Error("direction not found in map");
    }

    if (investigatorState.maxSteps > 0) {
      const result = getPath(mapState, mapPosition, direction);
      return result;
    } else {
      throw new Error("Invalid move");
    }
  };

  const getMoney = (amount: number) => {
    investigatorState.money += amount;
  };

  const getSkillValue = (skill: keyof SkillType) => {
    return (
      investigatorState.baseSkills[skill] +
      investigatorState.skillUpgrades[skill]
    );
  };

  const upgradeSkill = (skill: keyof SkillType) => {
    investigatorState.skillUpgrades[skill]++;
  };

  const takeDamage = (amount: number, type: "health" | "sanity") => {
    if (amount < 0) {
      throw new Error("Amount must be positive");
    }
    investigatorState[type] = Math.max(0, investigatorState[type] - amount);
  };

  const heal = (amount: number, type: "health" | "sanity") => {
    if (amount < 0) {
      throw new Error("Amount must be positive");
    }
    const currentValue =
      type === "health"
        ? investigatorState.maxHealth
        : investigatorState.maxSanity;

    investigatorState[type] = Math.min(
      investigatorState[type] + amount,
      currentValue,
    );
  };

  const isDefeated = () => {
    return investigatorState.health === 0 || investigatorState.sanity === 0;
  };

  return {
    investigatorState,
    movePlayer,
    getMoney,
    getSkillValue,
    upgradeSkill,
    takeDamage,
    heal,
    isDefeated,
  };
};
