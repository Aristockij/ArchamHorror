export interface SimpleMapType {
  [key: string]: string[];
}

export interface SkillType {
  knowledge: number;
  communication: number;
  will: number;
  strength: number;
  attention: number;
}
export interface PlayerType {
  playerState: {
    mapPosition: string;
    maxSteps: number;
    money: number;
    actionsRemaining: number;
    actionsStory: Set<string>;
    baseSkills: SkillType;
    skillUpgrades: SkillType;
  };
  movePlayer: (direction: string, map: SimpleMapType) => void;
  endOfTurn: (fn: () => void) => void;
  getMoney: (amount: number) => void;
  getSkillValue: (skill: keyof SkillType) => number;
  upgradeSkill: (skill: keyof SkillType) => void;
}

export interface CurrentSkillTestType {
  playerIndex: number;
  skill: keyof SkillType | null;
  result: number[];
  countSuccesses: number;
}
export interface GameStateType {
  map: SimpleMapType;
  activePlayerIndex: number;
  playersState: PlayerType["playerState"][];
  currentSkillTest: CurrentSkillTestType;
}
