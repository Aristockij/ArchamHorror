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
    actionsRemaining: number;
    actionsStory: Set<string>;
  };
  assignInvestigator: (name: string, mapInit: string) => void;
  investigator: InvestigatorType | null;
  endOfTurn: (fn: () => void) => void;
}

export interface InvestigatorType {
  investigatorState: {
    name: string;
    mapPosition: string;
    maxSteps: number;
    money: number;
    clueCount: number;
    health: number;
    maxHealth: number;
    sanity: number;
    maxSanity: number;
    baseSkills: SkillType;
    skillUpgrades: SkillType;
  };
  movePlayer: (direction: string, map: SimpleMapType) => void;
  getMoney: (amount: number) => void;
  getSkillValue: (skill: keyof SkillType) => number;
  upgradeSkill: (skill: keyof SkillType) => void;
  takeDamage: (amount: number, type: "health" | "sanity") => void;
  heal: (amount: number, type: "health" | "sanity") => void;
  isDefeated: () => boolean;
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
  playersState: (PlayerType["playerState"] & {
    investigator: InvestigatorType["investigatorState"] | null;
  })[];
  currentSkillTest: CurrentSkillTestType | null;
}
